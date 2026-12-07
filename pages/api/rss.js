import BLOG from '@/blog.config'
import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'
import { attachFeedStylesheet, createFeed, selectRssPosts } from '@/lib/utils/rss'

/**
 * In-memory RSS cache to avoid regenerating on every request.
 * Survives across ISR revalidations within the same serverless instance.
 */
let rssCache = {
  xml: null,
  atomXml: null,
  json: null,
  updatedAt: 0
}

const CACHE_TTL_MS = 10 * 60 * 1000 // 10 minutes

function isCacheFresh() {
  return rssCache.xml && Date.now() - rssCache.updatedAt < CACHE_TTL_MS
}

/**
 * Generate RSS feed content from site data.
 * Reuses the same data pipeline as the homepage getStaticProps.
 */
async function generateRssContent() {
  const locale = BLOG.LANG
  const pageId = BLOG.NOTION_PAGE_ID

  // Parse the first (default) page ID for data fetching
  const pageIds = pageId.split(',')
  const targetId = pageIds[0].includes(':')
    ? pageIds[0].split(':')[1]
    : pageIds[0]

  const props = await fetchGlobalAllData({ from: 'rss-api', pageId: targetId, locale })
  if (!props) {
    return null
  }

  const { siteInfo, allPages, latestPosts, NOTION_CONFIG } = props
  const subPath = NOTION_CONFIG?.SUB_PATH || BLOG.SUB_PATH

  // 复用构建时同一份文章列表，保证兜底 feed 与静态 feed 的条数与顺序一致
  const posts = selectRssPosts({ allPages, latestPosts }).filter(
    post => post?.type === 'Post' && post.status === 'Published'
  )

  if (posts.length === 0) {
    return null
  }

  // 与构建时的静态 feed 共用同一套渲染逻辑，保证兜底输出与静态文件内容一致
  const feed = await createFeed({
    siteInfo,
    NOTION_CONFIG,
    posts,
    allPages,
    subPath
  })

  return {
    xml: attachFeedStylesheet(feed.rss2(), subPath),
    atomXml: attachFeedStylesheet(feed.atom1(), subPath),
    json: feed.json1()
  }
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method Not Allowed' })
  }

  try {
    if (!isCacheFresh()) {
      const content = await generateRssContent()
      if (content) {
        rssCache = {
          ...content,
          updatedAt: Date.now()
        }
      }
    }

    if (!rssCache.xml) {
      return res.status(503).json({ message: 'RSS feed not available' })
    }

    const format = req.query.format || 'rss'

    res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=3600')

    if (format === 'json') {
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      return res.status(200).send(rssCache.json)
    }

    // Browser navigations need a generic XML MIME type to apply the stylesheet.
    const isAtom = format === 'atom'
    const isBrowser = req.headers?.accept?.includes('text/html')
    const feedType = isAtom ? 'application/atom+xml' : 'application/rss+xml'
    res.setHeader('Vary', 'Accept')
    res.setHeader('Content-Type', `${isBrowser ? 'application/xml' : feedType}; charset=utf-8`)
    return res.status(200).send(isAtom ? rssCache.atomXml : rssCache.xml)
  } catch (error) {
    console.error('[RSS API] Error generating feed:', error)
    return res.status(500).json({ message: 'Failed to generate RSS feed' })
  }
}
