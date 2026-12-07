import NotionPage from '@/components/NotionPage'
import SEO from '@/components/SEO'
import { siteConfig } from '@/lib/config'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/router'
import {
  Children,
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useMemo,
  useState
} from 'react'
import CONFIG from './config'
import {
  dateLabel,
  names,
  partitionSitePosts,
  postHref,
  postKind,
  sectionLinks,
  sitePosts,
  textValue
} from './lib/classify'
import { ThemeFieldbookContext, useFieldbook } from './lib/context'
import { Style } from './style'
import ArticleView from './components/ArticleView'
import BinderShell from './components/BinderShell'
import FieldLink, { previewHref } from './components/FieldLink'
import Icon from './components/Icons'
import LoupeLightbox from './components/LoupeLightbox'
import SearchOverlay, {
  SearchForm,
  SearchResults,
  Shortcuts
} from './components/SearchOverlay'
import {
  BlogSectionView,
  CardGrid,
  Pagination,
  PhotosSectionView,
  PortfolioSectionView,
  SectionHeading
} from './components/SectionViews'

const SignIn = dynamic(() => import('@clerk/nextjs').then(mod => mod.SignIn))
const SignUp = dynamic(() => import('@clerk/nextjs').then(mod => mod.SignUp))
const DashboardHeader = dynamic(
  () => import('@/components/ui/dashboard/DashboardHeader')
)
const DashboardBody = dynamic(
  () => import('@/components/ui/dashboard/DashboardBody')
)

export {
  CONFIG as THEME_CONFIG,
  ThemeFieldbookContext,
  ArticleView as LayoutSlug
}

// The shared /search page calls .join() before dispatching its theme layout.
// Adapt only that page's input, without changing cached ISR props or the SEO sibling.
function searchChildren(children, posts) {
  if (
    Array.isArray(posts) &&
    posts.every(
      post =>
        post &&
        (!post.category || Array.isArray(post.category)) &&
        (!post.tags || Array.isArray(post.tags))
    )
  )
    return children
  const normalized = (Array.isArray(posts) ? posts : [])
    .filter(Boolean)
    .map(post => ({
      ...post,
      category: names(post.category),
      tags: names(post.tags)
    }))
  return Children.map(children, child =>
    isValidElement(child) && child.type !== SEO && child.props.posts === posts
      ? cloneElement(child, { posts: normalized })
      : child
  )
}

export function LayoutBase(props) {
  const router = useRouter()
  const [overlay, setOverlay] = useState(null)
  const close = useCallback(() => setOverlay(null), [])
  const openSearch = useCallback(
    trigger => setOverlay({ type: 'search', trigger }),
    []
  )
  const {
    allNavPages,
    posts,
    latestPosts,
    NOTION_CONFIG,
    categoryOptions,
    customMenu
  } = props
  const library = useMemo(
    () => sitePosts({ allNavPages, posts, latestPosts }),
    [allNavPages, posts, latestPosts]
  )
  const links = useMemo(
    () => sectionLinks(categoryOptions, NOTION_CONFIG, customMenu),
    [categoryOptions, NOTION_CONFIG, customMenu]
  )
  useEffect(() => {
    function shortcut(event) {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        overlay ||
        document.querySelector('dialog[open], #notion-code-side-panel')
      )
        return
      const editing =
        event.target?.isContentEditable ||
        event.target?.closest?.('input, textarea, select, [role="textbox"]')
      const commandK =
        (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k'
      if (
        commandK ||
        (event.key === '/' &&
          !editing &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey)
      ) {
        event.preventDefault()
        openSearch(document.activeElement)
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [overlay, openSearch])
  useEffect(() => {
    router.events.on('routeChangeStart', close)
    return () => router.events.off('routeChangeStart', close)
  }, [router.events, close])
  const lightboxState = overlay?.type === 'photo' ? overlay : null
  const context = {
    library,
    links,
    lightboxState,
    trigger: overlay?.trigger,
    openLightbox(items, startIndex = 0, trigger) {
      if (items?.length)
        setOverlay({
          type: 'photo',
          items,
          startIndex: Math.max(0, Math.min(startIndex, items.length - 1)),
          trigger
        })
    },
    closeLightbox: close,
    searchOpen: overlay?.type === 'search',
    openSearch,
    closeSearch: close,
    tocDrawerOpen: overlay?.type === 'toc',
    openToc: trigger => setOverlay({ type: 'toc', trigger }),
    closeToc: close
  }
  return (
    <ThemeFieldbookContext.Provider value={context}>
      <div id='theme-fieldbook'>
        <Style />
        <BinderShell {...props}>
          {props.slotTop}
          {router.pathname === '/search'
            ? searchChildren(props.children, posts)
            : props.children}
        </BinderShell>
        {lightboxState && <LoupeLightbox {...lightboxState} />}
        {context.searchOpen && (
          <SearchOverlay
            posts={library}
            notionConfig={NOTION_CONFIG}
            trigger={overlay.trigger}
          />
        )}
      </div>
    </ThemeFieldbookContext.Provider>
  )
}

function pageSize(config) {
  return Math.max(1, Number(siteConfig('POSTS_PER_PAGE', 12, config)) || 12)
}

export function LayoutIndex(props) {
  const { links, library } = useFieldbook()
  const { query } = useRouter()
  const { portfolioPosts, photoPosts, blogPosts } = partitionSitePosts(
    library,
    props.NOTION_CONFIG
  )
  if (query.tab === 'portfolio')
    return <PortfolioSectionView posts={portfolioPosts} />
  if (query.tab === 'photos') return <PhotosSectionView posts={photoPosts} />
  if (query.tab === 'blog')
    return (
      <BlogSectionView
        posts={blogPosts}
        completeList
        pageSize={pageSize(props.NOTION_CONFIG)}
      />
    )
  const byNewest = list =>
    list
      .slice()
      .sort(
        (a, b) =>
          (new Date(b.publishDate || b.publishDay).getTime() || 0) -
          (new Date(a.publishDate || a.publishDay).getTime() || 0)
      )
  const latest = byNewest(blogPosts)
  const latestPhotos = byNewest(photoPosts)
  return (
    <>
      {props.notice?.blockMap && (
        <aside className='fb-notice' aria-label='公告'>
          <NotionPage post={props.notice} />
        </aside>
      )}
      <div className='fb-overview'>
        <section className='fb-overview-portfolio'>
          <SectionHeading
            title='Portfolio'
            translation='作品集'
            action='全部项目'
            href={links.Portfolio}
          />
          <CardGrid kind='portfolio' posts={portfolioPosts.slice(0, 3)} />
        </section>
        <section className='fb-overview-blog'>
          <SectionHeading
            title='Blog'
            translation='最新文章'
            action='全部文章与归档'
            href={links.Archive}
          />
          <CardGrid kind='blog' posts={latest.slice(0, 6)} />
        </section>
        <section className='fb-overview-photos'>
          <SectionHeading
            title='Photos'
            translation='照片集'
            action='全部照片'
            href={links.Photos}
          />
          <CardGrid kind='photo' posts={latestPhotos.slice(0, 2)} overview />
        </section>
      </div>
    </>
  )
}

export function LayoutPostList(props) {
  const { library } = useFieldbook()
  const { category, tag, page = 1, postCount, NOTION_CONFIG } = props
  const kind = postKind({ category }, NOTION_CONFIG)
  const size = pageSize(NOTION_CONFIG)
  const full = Array.isArray(props.allNavPages) && props.allNavPages.length > 0
  const entries = full ? library : sitePosts({ posts: props.posts })
  const scoped = entries.filter(
    post =>
      (!category || names(post.category).includes(category)) &&
      (!tag || names(post.tags).includes(tag))
  )
  const base = category
    ? '/category/' + encodeURIComponent(category)
    : tag
      ? '/tag/' + encodeURIComponent(tag)
      : ''
  const group = partitionSitePosts(scoped, NOTION_CONFIG)
  const View = {
    portfolio: PortfolioSectionView,
    photo: PhotosSectionView,
    blog: BlogSectionView
  }[kind]
  const paged =
    siteConfig('POST_LIST_STYLE', 'page', NOTION_CONFIG) === 'page' ||
    Number(page) > 1 ||
    !base
  return (
    <View
      key={base + '/' + page}
      posts={tag ? scoped : group[kind + 'Posts']}
      label={kind === 'blog' && tag ? '#' + tag : undefined}
      page={Number(page)}
      base={base}
      completeList={full}
      pageSize={paged ? size : undefined}
      totalPages={paged ? Math.ceil(postCount / size) : 1}
    />
  )
}

export function LayoutArchive({ archivePosts }) {
  const years = new Map()
  for (const month of Object.keys(archivePosts || {})
    .sort()
    .reverse()) {
    if (!Array.isArray(archivePosts[month])) continue
    const year = month.split('-')[0]
    if (!years.has(year)) years.set(year, [])
    years.get(year).push({ month, posts: archivePosts[month].filter(Boolean) })
  }
  return (
    <section>
      <SectionHeading primary title='Archive' translation='归档' />
      {!years.size && <p className='fb-hint'>暂未收录归档记录。</p>}
      {Array.from(years, ([year, months], index) => (
        <details className='fb-year' key={year} open={index === 0}>
          <summary>
            <span>{year}</span>
            <small>
              {months.reduce((n, m) => n + m.posts.length, 0)} 条记录
            </small>
            <Icon name='plus' size={17} />
          </summary>
          {months.map(({ month, posts }) => (
            <div key={month} id={month}>
              {posts.map(post => (
                <FieldLink
                  href={postHref(post)}
                  key={postHref(post) || post.id}
                  className='fb-archive-row'
                >
                  <time>{dateLabel(post) || month}</time>
                  <strong>{textValue(post.title)}</strong>
                  <small>{names(post.tags).map(tag => '#' + tag).join(' ')}</small>
                </FieldLink>
              ))}
            </div>
          ))}
        </details>
      ))}
    </section>
  )
}

function OptionList({ options, type }) {
  const entries = Array.isArray(options)
    ? options.filter(item => textValue(item?.name))
    : []
  if (!entries.length)
    return <p className='fb-hint'>暂无{type === 'tag' ? '标签' : '分类'}。</p>
  return (
    <ul className='fb-option-list'>
      {entries.map(({ name, count }) => (
        <li key={name}>
          <FieldLink href={'/' + type + '/' + encodeURIComponent(name)}>
            <span>{name}</span>
            <small>{count ?? 0}</small>
            <Icon name='arrow' size={14} />
          </FieldLink>
        </li>
      ))}
    </ul>
  )
}

export function LayoutTagIndex({ tagOptions }) {
  return (
    <section>
      <SectionHeading primary title='Tags' translation='标签索引' />
      <OptionList options={tagOptions} type='tag' />
    </section>
  )
}

export function LayoutCategoryIndex({ categoryOptions }) {
  return (
    <section>
      <SectionHeading primary title='Categories' translation='分类索引' />
      <OptionList options={categoryOptions} type='category' />
    </section>
  )
}

function SearchPage({
  keyword,
  posts,
  postCount,
  page,
  categoryOptions,
  tagOptions,
  NOTION_CONFIG
}) {
  const [value, setValue] = useState(keyword)
  const paged = Boolean(postCount > posts.length)
  return (
    <section className='fb-search-page'>
      <SectionHeading primary title='Search' translation='搜索活页' />
      <SearchForm value={value} onChange={setValue} />
      {keyword ? (
        <>
          <SearchResults
            posts={posts}
            count={postCount ?? posts.length}
            query={keyword}
            notionConfig={NOTION_CONFIG}
          />
          {paged && (
            <Pagination
              page={page}
              totalPages={Math.ceil(postCount / pageSize(NOTION_CONFIG))}
              base={'/search/' + encodeURIComponent(keyword)}
            />
          )}
        </>
      ) : (
        <>
          <p className='fb-hint'>输入关键词，或从分类和标签中查找记录。</p>
          <Shortcuts />
          <div className='fb-search-index'>
            <section>
              <h2>分类</h2>
              <OptionList options={categoryOptions} type='category' />
            </section>
            <section>
              <h2>标签</h2>
              <OptionList options={tagOptions} type='tag' />
            </section>
          </div>
        </>
      )}
    </section>
  )
}

export function LayoutSearch(props) {
  const keyword = textValue(props.keyword)
  return (
    <SearchPage
      {...props}
      posts={Array.isArray(props.posts) ? props.posts.filter(Boolean) : []}
      key={keyword}
      keyword={keyword}
    />
  )
}

export function Layout404({ post, NOTION_CONFIG }) {
  const router = useRouter()
  const delay = siteConfig('POST_WAITING_TIME_FOR_404', 3, NOTION_CONFIG) * 1000
  useEffect(() => {
    if (post || router.asPath.split(/[?#]/)[0] === '/404') return
    const timer = setTimeout(() => {
      if (!document.querySelector('#article-wrapper #notion-article'))
        router.push(previewHref('/404', router.query))
    }, delay)
    return () => clearTimeout(timer)
  }, [post, delay, router])
  return (
    <section className='fb-missing'>
      <h1>未找到对应活页记录 (404)</h1>
      <p>可以从以下分册继续浏览。</p>
      <Shortcuts includeHome />
    </section>
  )
}

function AccountPage({ post, children }) {
  return (
    <div className='fb-account'>
      {children}
      {post?.blockMap && (
        <div className='fb-reading' id='article-wrapper'>
          <NotionPage post={post} />
        </div>
      )}
    </div>
  )
}

export const LayoutSignIn = ({ post }) => (
  <AccountPage post={post}>
    {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && <SignIn />}
  </AccountPage>
)
export const LayoutSignUp = ({ post }) => (
  <AccountPage post={post}>
    {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && <SignUp />}
  </AccountPage>
)
export const LayoutDashboard = ({ post }) => (
  <AccountPage post={post}>
    <DashboardHeader />
    <DashboardBody />
  </AccountPage>
)
