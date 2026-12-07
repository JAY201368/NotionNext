import { siteConfig } from '@/lib/config'
import CONFIG from '../config'

export function textValue(value) {
  return typeof value === 'string' || typeof value === 'number'
    ? String(value).trim()
    : ''
}

export function names(value) {
  const values = Array.isArray(value) ? value : [value]
  return [
    ...new Set(
      values.map(item => textValue(item?.name ?? item)).filter(Boolean)
    )
  ]
}

export function getPostExt(post) {
  try {
    const value =
      typeof post?.ext === 'string' ? JSON.parse(post.ext) : post?.ext
    return value && typeof value === 'object' && !Array.isArray(value)
      ? value
      : {}
  } catch {
    return {}
  }
}

export function categoryAliases(kind, notionConfig) {
  const key =
    kind === 'portfolio'
      ? 'FIELDBOOK_PORTFOLIO_CATEGORIES'
      : 'FIELDBOOK_PHOTO_CATEGORIES'
  const aliases = siteConfig(key, CONFIG[key], notionConfig)
  return names(typeof aliases === 'string' ? aliases.split(/[,，]/) : aliases)
}

export function findMatchedCategoryName(categoryOptions, aliases) {
  const options = names(categoryOptions)
  for (const alias of names(aliases)) {
    const match = options.find(
      name => name.toLowerCase() === alias.toLowerCase()
    )
    if (match) return match
  }
}

export function isPortfolioPost(post, notionConfig) {
  return (
    getPostExt(post).kind === 'portfolio' ||
    Boolean(
      findMatchedCategoryName(
        post?.category,
        categoryAliases('portfolio', notionConfig)
      )
    )
  )
}

export function isPhotoPost(post, notionConfig) {
  return (
    getPostExt(post).kind === 'photo' ||
    Boolean(
      findMatchedCategoryName(
        post?.category,
        categoryAliases('photo', notionConfig)
      )
    )
  )
}

export function postKind(post, notionConfig) {
  const kind = getPostExt(post).kind
  if (kind === 'portfolio' || kind === 'photo') return kind
  if (isPortfolioPost(post, notionConfig)) return 'portfolio'
  return isPhotoPost(post, notionConfig) ? 'photo' : 'blog'
}

function isPublishedEntry(post) {
  if (!post || typeof post !== 'object') return false
  // getNavPages drops type and status after filtering published Post records.
  if (post.type == null && post.status == null) {
    return Boolean(
      post.slug || post.href || post.id || post.short_id || post.title
    )
  }
  return (
    post.status === 'Published' &&
    (post.type === 'Post' || post.type === 'Page')
  )
}

export function isBlogPost(post, notionConfig) {
  return (
    isPublishedEntry(post) &&
    isEssayEntry(post) &&
    postKind(post, notionConfig) === 'blog'
  )
}

function isEssayEntry(post) {
  return (
    post.type !== 'Page' &&
    post.slug !== 'article/profile' &&
    postHref(post) !== '/article/profile'
  )
}

export function partitionSitePosts(allNavPages, notionConfig) {
  const groups = { portfolioPosts: [], photoPosts: [], blogPosts: [] }
  for (const post of Array.isArray(allNavPages) ? allNavPages : []) {
    if (!isPublishedEntry(post)) continue
    const kind = postKind(post, notionConfig)
    if (kind !== 'blog' || isEssayEntry(post))
      groups[kind + 'Posts'].push(post)
  }
  return groups
}

// Use the full navigation list, supplementing its compact summaries with route data.
export function sitePosts({ allNavPages, posts, latestPosts } = {}) {
  const entries = new Map()
  for (const list of [allNavPages, latestPosts, posts]) {
    for (const post of Array.isArray(list) ? list : []) {
      if (!isPublishedEntry(post)) continue
      const key = post.slug || post.href || post.id || post.title
      entries.set(key, { ...entries.get(key), ...post })
    }
  }
  return [...entries.values()]
}

export function isHomeMenuEntry(menu) {
  return (
    postHref(menu) === '/' ||
    ['首页', 'home'].includes(textValue(menu?.name || menu?.title).toLowerCase())
  )
}

export function isProfileMenuEntry(menu, profileHref) {
  const href = postHref(menu)
  return (
    textValue(menu?.name || menu?.title).toLowerCase() === 'profile' ||
    Boolean(profileHref && href === profileHref) ||
    /\/profile\/?$/i.test(href)
  )
}

export function sectionLinks(categoryOptions, notionConfig, customMenu) {
  const link = (kind, tab) => {
    const name = findMatchedCategoryName(
      categoryOptions,
      categoryAliases(kind, notionConfig)
    )
    return name ? '/category/' + encodeURIComponent(name) : '/?tab=' + tab
  }
  const profile = (Array.isArray(customMenu) ? customMenu : [])
    .filter(menu => menu && menu.show !== false)
    .flatMap(menu => [
      menu,
      ...(Array.isArray(menu.subMenus) ? menu.subMenus : [])
    ])
    .find(menu => {
      const href = postHref(menu)
      return (
        menu?.show !== false &&
        href &&
        href !== '/#' &&
        !isHomeMenuEntry(menu) &&
        isProfileMenuEntry(menu)
      )
    })
  return {
    Overview: '/',
    Portfolio: link('portfolio', 'portfolio'),
    Blog: '/?tab=blog',
    Photos: link('photo', 'photos'),
    Archive: '/archive',
    Profile: postHref(profile) || '/article/profile'
  }
}

export function postHref(post) {
  const href = textValue(post?.href || post?.slug)
  if (!href || href === '#') return ''
  return /^(?:\/|[a-z][a-z\d+.-]*:)/i.test(href) ? href : '/' + href
}

export function dateLabel(post) {
  if (textValue(post?.publishDay)) return textValue(post.publishDay)
  if (!post?.publishDate) return ''
  const date = new Date(post.publishDate)
  return Number.isFinite(date.getTime()) ? date.toISOString().slice(0, 10) : ''
}

export function extractPhotoItemsFromPost(post) {
  if (!post) return []
  const ext = getPostExt(post)
  return [
    {
      id: post.id || post.short_id || post.slug || post.href,
      title: textValue(post.title) || '未命名相册',
      src: textValue(post.pageCover || post.pageCoverThumbnail),
      thumbnail: textValue(post.pageCoverThumbnail || post.pageCover),
      date: textValue(ext.date) || dateLabel(post),
      frame: textValue(ext.frame),
      location: textValue(ext.location),
      camera: textValue(ext.camera),
      film: textValue(ext.film),
      tags: names(post.tags),
      href: post.slug ? postHref(post) : '',
      summary: textValue(post.summary)
    }
  ]
}

export function matchesSearch(post, keyword) {
  const query = textValue(keyword).toLowerCase()
  return (
    Boolean(query) &&
    [
      post.title,
      post.summary,
      ...names(post.category),
      ...names(post.tags)
    ].some(value => textValue(value).toLowerCase().includes(query))
  )
}
