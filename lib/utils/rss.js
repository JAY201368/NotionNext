import { getPublicPostBlockMap } from '@/lib/utils/publicPost'
import BLOG from '@/blog.config'
import NotionPage from '@/components/NotionPage'
import { siteConfig } from '@/lib/config'
import { getPostBlocks } from '@/lib/db/SiteDataApi'
import { formatNotionBlock } from '@/lib/db/notion/getPostBlocks'
import { adapterNotionBlockMap } from '@/lib/utils/notion.util'
import { Feed } from 'feed'
import fs from 'fs'
import ReactDOMServer from 'react-dom/server'
import { decryptEmail } from '@/lib/plugins/mailEncrypt'

export function shouldGenerateRssForLocale({
  locale,
  defaultLocale = BLOG.LANG
} = {}) {
  return !locale || locale === defaultLocale
}

/**
 * 生成RSS内容
 * @param {*} post
 * @returns
 */
const createFeedContent = async (post, rssFullContent = true, allPages) => {
  // 关闭RSS全文或文章已加密时，只返回摘要
  if (!rssFullContent || (post.password && post.password !== '')) {
    return post.summary
  }
  const blockMap = await getPostBlocks(post.id, 'rss-content')
  if (blockMap) {
    // Notion修改了数据格式再次做统一兼容
    const publicBlockMap = getPublicPostBlockMap(
      post,
      adapterNotionBlockMap(blockMap),
      allPages
    )
    // 格式化内容，部分的样式字段格式在此处理
    if (publicBlockMap.block) {
      publicBlockMap.block = formatNotionBlock(publicBlockMap.block)
    }

    const content = ReactDOMServer.renderToString(
      <NotionPage post={{ ...post, blockMap: publicBlockMap }} />
    )
    const regexExp =
      /<div class="notion-collection-row"><div class="notion-collection-row-body"><div class="notion-collection-row-property"><div class="notion-collection-column-title"><svg.*?class="notion-collection-column-title-icon">.*?<\/svg><div class="notion-collection-column-title-body">.*?<\/div><\/div><div class="notion-collection-row-value">.*?<\/div><\/div><\/div><\/div>/g
    return content.replace(regexExp, '')
  }
}

/**
 * 去掉站点地址末尾的斜杠，避免拼出 `https://site//rss/feed.xml`
 * @param {*} link
 * @returns
 */
const trimTrailingSlash = link =>
  typeof link === 'string' ? link.replace(/\/+$/, '') : ''

function ensureHttpsScheme(siteUrl) {
  const value = trimTrailingSlash(typeof siteUrl === 'string' ? siteUrl.trim() : '')
  return value && !/^https?:\/\//i.test(value)
    ? `https://${value.replace(/^\/+/, '')}`
    : value
}

/**
 * 拼接订阅文件在站点上的绝对地址
 * @param {*} siteUrl 站点根地址
 * @param {*} subPath 子路径部署前缀
 * @param {*} file 订阅文件名，例如 feed.xml；为空时返回站点首页
 * @returns
 */
export function createFeedFileUrl(siteUrl, subPath, file) {
  const base = ensureHttpsScheme(siteUrl)
  const prefix = trimTrailingSlash(
    String(subPath || '')
      .trim()
      .replace(/^\/+/, '')
  )
  const segments = [base, prefix, file]
  return segments.filter(segment => segment).join('/')
}

export function attachFeedStylesheet(xml, subPath) {
  if (typeof xml !== 'string' || xml.includes('xml-stylesheet')) return xml

  const document = xml.trimStart()
  if (!document.startsWith('<?xml')) return xml

  const rssPath = `/${createFeedFileUrl('', subPath, 'rss')}`
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  const stylesheet = `<?xml-stylesheet type="text/xsl" href="${rssPath}/pretty-feed.xsl"?>`
  // Browsers without native XSLT can transform the same feed via this XHTML extension.
  const polyfill = `<script xmlns="http://www.w3.org/1999/xhtml" src="${rssPath}/vendor/xslt-polyfill.min.js"></script>`
  const feedOpening = /^(<\?xml\s[\s\S]*?\?>)(\s*(?:<rss\b[^>]*>\s*<channel>|<feed\b[^>]*>))?/
  return document.replace(feedOpening, (_match, declaration, opening = '') => {
    const extension = opening ? `\n    ${polyfill}` : ''
    return `${declaration}\n${stylesheet}${opening}${extension}`
  })
}

const getPublishTime = post =>
  new Date(post.publishDate || post.publishDay).getTime() || 0

export function selectRssPosts({ allPages, latestPosts } = {}) {
  if (!Array.isArray(allPages) || allPages.length === 0) {
    return Array.isArray(latestPosts) ? latestPosts : []
  }

  return allPages
    .filter(post =>
      post?.type === 'Post' && post.status === 'Published' &&
      post.slug !== 'article/profile' && post.slug !== '/article/profile'
    )
    .sort((a, b) => getPublishTime(b) - getPublishTime(a))
}

/**
 * 构建站点订阅数据（RSS 2.0 / Atom / JSON Feed 共用同一份 Feed 实例）
 *
 * 静态生成（构建时写 public/rss/*）与 /api/rss 兜底共用此函数，
 * 避免两条链路产出的订阅内容不一致。
 * 帖子筛选、排序与条数由调用方决定，这里只负责渲染。
 *
 * @param {object} params
 * @param {object} params.siteInfo 站点信息
 * @param {object} params.NOTION_CONFIG Notion 配置表
 * @param {Array} params.posts 待输出的文章列表（调用方已完成筛选排序）
 * @param {Array} params.allPages 全站页面，用于解析文章内部链接
 * @param {string} params.subPath 子路径部署前缀
 * @param {Function} [params.renderContent] 自定义正文渲染函数
 * @returns {Promise<{rss2: Function, atom1: Function, json1: Function}>}
 */
export async function createFeed({
  siteInfo,
  NOTION_CONFIG,
  posts = [],
  allPages,
  subPath,
  renderContent = createFeedContent
} = {}) {
  const LINK = ensureHttpsScheme(siteInfo?.link) || ensureHttpsScheme(BLOG.LINK)
  const TITLE = siteInfo?.title
  const DESCRIPTION = siteInfo?.description
  const AUTHOR = NOTION_CONFIG?.AUTHOR || BLOG.AUTHOR
  const LANG = NOTION_CONFIG?.LANG || BLOG.LANG
  const RSS_FULL_CONTENT = siteConfig('RSS_FULL_CONTENT', true, NOTION_CONFIG)
  const CONTACT_EMAIL = decryptEmail(
    NOTION_CONFIG?.CONTACT_EMAIL || BLOG.CONTACT_EMAIL
  )
  const year = new Date().getFullYear()

  const feed = new Feed({
    // Atom 与 JSON Feed 的 feed 级 id 缺失时会输出空的 <id/>
    id: createFeedFileUrl(LINK, subPath, 'rss/feed.xml'),
    title: TITLE,
    description: DESCRIPTION,
    link: createFeedFileUrl(LINK, subPath, ''),
    language: LANG,
    favicon: `${LINK}/favicon.png`,
    copyright: `All rights reserved ${year}, ${AUTHOR}`,
    author: {
      name: AUTHOR,
      email: CONTACT_EMAIL,
      link: LINK
    }
  })

  const pages = Array.isArray(allPages) ? allPages.filter(Boolean) : undefined
  for (const post of posts) {
    feed.addItem({
      title: post.title,
      link: createFeedFileUrl(LINK, subPath, post.slug?.replace(/^\/+/, '')),
      description: post.summary,
      content: await renderContent(post, RSS_FULL_CONTENT, pages),
      date: new Date(getPublishTime(post))
    })
  }

  return feed
}

/**
 * 生成RSS数据
 * @param {*} props
 */
export async function generateRss(props) {
  const { NOTION_CONFIG, siteInfo, allPages, latestPosts } = props
  const subPath = NOTION_CONFIG?.SUB_PATH || BLOG.SUB_PATH

  // 检查 feed 文件是否在10分钟内更新过
  if (isFeedRecentlyUpdated('./public/rss/feed.xml', 10)) {
    return
  }

  console.log('[RSS订阅] 生成/rss/feed.xml')
  const feed = await createFeed({
    siteInfo,
    NOTION_CONFIG,
    posts: selectRssPosts({ allPages, latestPosts }),
    allPages,
    subPath
  })

  try {
    fs.mkdirSync('./public/rss', { recursive: true })
    fs.writeFileSync('./public/rss/feed.xml', attachFeedStylesheet(feed.rss2(), subPath))
    fs.writeFileSync('./public/rss/atom.xml', attachFeedStylesheet(feed.atom1(), subPath))
    fs.writeFileSync('./public/rss/feed.json', feed.json1())
  } catch (error) {
    // 在vercel运行环境是只读的，这里会报错；
    // 但在vercel编译阶段、或VPS等其他平台这行代码会成功执行
    // RSS被高频词访问将大量消耗服务端资源，故作为静态文件
  }
}

/**
 * 检查上次更新，如果60分钟内更新过就不操作。
 * @param {*} filePath
 * @param {*} intervalMinutes
 * @returns
 */
function isFeedRecentlyUpdated(filePath, intervalMinutes = 60) {
  try {
    const stats = fs.statSync(filePath)
    const now = new Date()
    const lastModified = new Date(stats.mtime)
    const timeDifference = (now - lastModified) / (1000 * 60) // 转换为分钟
    return timeDifference < intervalMinutes
  } catch (error) {
    // 如果文件不存在，我们需要创建它
    return false
  }
}
