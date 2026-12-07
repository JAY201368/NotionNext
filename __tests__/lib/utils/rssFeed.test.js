import { createFeed, createFeedFileUrl, selectRssPosts } from '@/lib/utils/rss'

const addItemMock = jest.fn()
const rss2Mock = jest.fn(() => '<rss>ok</rss>')
const atom1Mock = jest.fn(() => '<atom>ok</atom>')
const json1Mock = jest.fn(() => '{"ok":true}')
const feedCtorMock = jest.fn()

jest.mock('feed', () => ({
  Feed: jest.fn().mockImplementation(options => {
    feedCtorMock(options)
    return {
      addItem: addItemMock,
      rss2: rss2Mock,
      atom1: atom1Mock,
      json1: json1Mock
    }
  })
}))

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
  link: 'https://example.com/'
}

const NOTION_CONFIG = {
  AUTHOR: 'Tester',
  LANG: 'zh-CN',
  CONTACT_EMAIL: 'a@example.com'
}

describe('createFeedFileUrl', () => {
  it('never produces double slashes', () => {
    expect(createFeedFileUrl('https://example.com/', '', 'rss/feed.xml')).toBe(
      'https://example.com/rss/feed.xml'
    )
    expect(
      createFeedFileUrl('https://example.com', 'blog', 'rss/feed.xml')
    ).toBe('https://example.com/blog/rss/feed.xml')
    expect(
      createFeedFileUrl('https://example.com/', '/blog/', 'rss/feed.xml')
    ).toBe('https://example.com/blog/rss/feed.xml')
  })

  it('returns the site root when no file is given', () => {
    expect(createFeedFileUrl('https://example.com/', '')).toBe(
      'https://example.com'
    )
    expect(createFeedFileUrl('https://example.com/', 'blog', '')).toBe(
      'https://example.com/blog'
    )
  })

  it('normalizes bare and protocol-relative domains', () => {
    expect(createFeedFileUrl(' www.jay2312.top/ ', '', 'rss/feed.xml')).toBe(
      'https://www.jay2312.top/rss/feed.xml'
    )
    expect(createFeedFileUrl('//www.jay2312.top/', '/blog/')).toBe(
      'https://www.jay2312.top/blog'
    )
    expect(createFeedFileUrl('http://example.com/')).toBe('http://example.com')
  })
})

describe('selectRssPosts', () => {
  const post = { type: 'Post', status: 'Published' }

  it('selects the full published archive by publish time without changing allPages', () => {
    const archive = Array.from({ length: 8 }, (_entry, index) => ({
      ...post,
      slug: `article/${index + 1}`,
      publishDate: Date.UTC(2024, 0, index + 1),
      publishDay: '2020-01-01'
    }))
    const newest = { ...post, slug: 'newest', publishDay: '2024-01-10' }
    const undated = { ...post, slug: 'undated', publishDay: 'unknown' }
    const allPages = [
      ...archive,
      null,
      { ...post, type: 'Page' },
      { ...post, status: 'Invisible' },
      { ...post, status: 'Draft' },
      { ...post, slug: 'article/profile' },
      { ...post, slug: '/article/profile' },
      { slug: 'missing-type-and-status' },
      newest,
      undated
    ]
    const original = [...allPages]
    expect(selectRssPosts({ allPages, latestPosts: archive.slice(0, 6) })).toEqual([
      newest,
      ...archive.slice().reverse(),
      undated
    ])
    expect(allPages).toEqual(original)
  })

  it('uses latestPosts when allPages is empty or omitted', () => {
    const latestPosts = [post]
    expect(selectRssPosts({ allPages: [], latestPosts })).toBe(latestPosts)
    expect(selectRssPosts({ latestPosts })).toBe(latestPosts)
    expect(selectRssPosts({ allPages: [], latestPosts: {} })).toEqual([])
    expect(selectRssPosts()).toEqual([])
  })

  it('keeps an empty published archive when allPages only contains other entries', () => {
    expect(selectRssPosts({ allPages: [null], latestPosts: [post] })).toEqual([])
  })
})

describe('createFeed', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders article content so fallback feeds are not title-only', async () => {
    await createFeed({
      siteInfo,
      NOTION_CONFIG,
      posts: [
        {
          id: 'post-1',
          title: 'Hello',
          slug: 'hello',
          summary: 'summary text',
          publishDay: '2024-01-02'
        }
      ],
      allPages: [],
      subPath: '',
      renderContent: post => Promise.resolve(`<p>${post.summary}</p>`)
    })

    expect(addItemMock).toHaveBeenCalledTimes(1)
    expect(addItemMock.mock.calls[0][0]).toMatchObject({
      title: 'Hello',
      link: 'https://example.com/hello',
      description: 'summary text',
      content: '<p>summary text</p>'
    })
  })

  it('falls back to publishDate when publishDay is missing', async () => {
    await createFeed({
      siteInfo,
      NOTION_CONFIG,
      posts: [
        {
          id: 'post-2',
          title: 'Dated',
          slug: 'dated',
          summary: 's',
          publishDate: '2023-05-06'
        }
      ],
      allPages: [],
      renderContent: () => Promise.resolve('content')
    })

    expect(addItemMock.mock.calls[0][0].date).toEqual(new Date('2023-05-06'))
  })

  it('declares a feed id and a slash-safe site link', async () => {
    await createFeed({
      siteInfo,
      NOTION_CONFIG,
      posts: [],
      allPages: [],
      subPath: 'blog'
    })

    expect(feedCtorMock).toHaveBeenCalledTimes(1)
    expect(feedCtorMock.mock.calls[0][0]).toMatchObject({
      id: 'https://example.com/blog/rss/feed.xml',
      link: 'https://example.com/blog',
      title: 'Demo Site',
      language: 'zh-CN'
    })
  })
})
