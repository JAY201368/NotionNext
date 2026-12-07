import fs from 'fs'
import path from 'path'
import { attachFeedStylesheet, createFeed, generateRss } from '@/lib/utils/rss'

jest.mock('react-dom/server', () => ({
  __esModule: true,
  default: {
    renderToString: jest.fn(() => '<div>rss-content</div>')
  }
}))

jest.mock('@/components/NotionPage', () => ({
  __esModule: true,
  default: () => null
}))

jest.mock('@/lib/db/SiteDataApi', () => ({
  getPostBlocks: jest.fn(() => Promise.resolve(null))
}))

jest.mock('@/lib/db/notion/getPostBlocks', () => ({
  formatNotionBlock: jest.fn(block => block)
}))

jest.mock('@/lib/utils/notion.util', () => ({
  adapterNotionBlockMap: jest.fn(blockMap => blockMap)
}))

jest.mock('@/lib/plugins/mailEncrypt', () => ({
  decryptEmail: jest.fn(() => 'a@example.com')
}))

const siteInfo = {
  title: 'Demo Site',
  description: 'Demo description',
  link: ' www.jay2312.top/ '
}

const NOTION_CONFIG = { AUTHOR: 'Tester', LANG: 'zh-CN' }

const posts = [
  {
    id: 'post-1',
    title: 'Hello',
    slug: 'hello',
    summary: 'summary text',
    publishDay: '2024-01-02'
  }
]

const build = () =>
  createFeed({
    siteInfo,
    NOTION_CONFIG,
    posts,
    allPages: [],
    subPath: '',
    renderContent: post => Promise.resolve(`<p>${post.summary}</p>`)
  })

describe('rendered feed output', () => {
  it('includes article bodies in content:encoded', async () => {
    const feed = await build()
    const xml = feed.rss2()

    expect(xml).toContain('<content:encoded>')
    expect(xml).toContain('<![CDATA[<p>summary text</p>]]>')
  })

  it('declares a non-empty feed id for atom consumers', async () => {
    const feed = await build()
    const atom = feed.atom1()

    expect(atom).toContain('<id>https://www.jay2312.top/rss/feed.xml</id>')
    expect(atom).toContain('<id>https://www.jay2312.top/hello</id>')
    expect(atom).toContain('<icon>https://www.jay2312.top/favicon.png</icon>')
    expect(atom).toContain('<uri>https://www.jay2312.top</uri>')
    expect(atom).not.toContain('<id/>')
  })

  it('keeps the site link free of trailing and double slashes', async () => {
    const feed = await build()
    const xml = feed.rss2()

    expect(xml).toContain('<link>https://www.jay2312.top</link>')
    expect(xml).toContain('<link>https://www.jay2312.top/hello</link>')
    expect(xml).toContain('<guid>https://www.jay2312.top/hello</guid>')
    expect(xml).not.toContain('https://www.jay2312.top//')
  })

  it('keeps protected posts to their summary without reading blocks', async () => {
    const { getPostBlocks } = require('@/lib/db/SiteDataApi')

    const feed = await createFeed({
      siteInfo,
      NOTION_CONFIG,
      posts: [
        {
          id: 'locked',
          title: 'Locked',
          slug: 'locked',
          summary: 'only summary',
          password: 'secret',
          publishDay: '2024-02-03'
        }
      ],
      allPages: [],
      subPath: ''
    })

    expect(getPostBlocks).not.toHaveBeenCalled()
    expect(feed.rss2()).toContain('<![CDATA[only summary]]>')
  })

  it('writes the entire archive to the three static feeds and styles XML only', async () => {
    jest.spyOn(fs, 'statSync').mockImplementation(() => {
      throw new Error('ENOENT')
    })
    jest.spyOn(fs, 'mkdirSync').mockImplementation(() => {})
    const writes = jest.spyOn(fs, 'writeFileSync').mockImplementation(() => {})
    const allPages = Array.from({ length: 8 }, (_entry, index) => ({
      ...posts[0],
      type: 'Post',
      status: 'Published',
      title: `Article ${index + 1}`,
      slug: `/article/${index + 1}`,
      publishDate: Date.UTC(2024, 0, index + 1)
    }))
    await generateRss({
      siteInfo,
      NOTION_CONFIG: { ...NOTION_CONFIG, RSS_FULL_CONTENT: false },
      allPages,
      latestPosts: allPages.slice(0, 6)
    })

    const files = Object.fromEntries(writes.mock.calls)
    for (const [filename, root, tag] of [['feed.xml', 'rss', 'item'], ['atom.xml', 'feed', 'entry']]) {
      const xml = files[`./public/rss/${filename}`]
      const document = new DOMParser().parseFromString(xml, 'application/xml')
      expect(document.documentElement.localName).toBe(root)
      expect(xml.split('\n')[1]).toBe('<?xml-stylesheet type="text/xsl" href="/rss/pretty-feed.xsl"?>')
      expect(document.getElementsByTagNameNS('http://www.w3.org/1999/xhtml', 'script')).toHaveLength(1)
      const items = Array.from(document.getElementsByTagName(tag))
      expect(items.map(item => item.querySelector('title').textContent)).toEqual(
        allPages.map(post => post.title).reverse()
      )
    }
    const json = JSON.parse(files['./public/rss/feed.json'])
    expect(json.items.map(item => item.url)).toEqual(
      allPages.map(post => `https://www.jay2312.top${post.slug}`).reverse()
    )
  })
})

describe('feed stylesheet', () => {
  const xml = '<?xml version="1.0" encoding="utf-8"?>\n<rss/>'

  it('adds the stylesheet after the declaration and is idempotent', () => {
    const styled = attachFeedStylesheet(`  ${xml}`)
    expect(styled).toBe('<?xml version="1.0" encoding="utf-8"?>\n<?xml-stylesheet type="text/xsl" href="/rss/pretty-feed.xsl"?>\n<rss/>')
    expect(attachFeedStylesheet(styled)).toBe(styled)
  })

  it('supports a deployment prefix and preserves XML stubs without declarations', () => {
    expect(attachFeedStylesheet(xml, '/blog/')).toContain('href="/blog/rss/pretty-feed.xsl"')
    expect(attachFeedStylesheet('<rss>ok</rss>')).toBe('<rss>ok</rss>')
    expect(attachFeedStylesheet(null)).toBeNull()
  })

  it('ships a well-formed XSLT 1.0 stylesheet', () => {
    const stylesheet = fs.readFileSync(path.join(process.cwd(), 'public/rss/pretty-feed.xsl'), 'utf8')
    const document = new DOMParser().parseFromString(stylesheet, 'application/xml')
    expect(document.documentElement.localName).toBe('stylesheet')
    expect(document.documentElement.namespaceURI).toBe('http://www.w3.org/1999/XSL/Transform')
    expect(document.documentElement.getAttribute('version')).toBe('1.0')
  })
})
