import BLOG from '@/blog.config'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { useRouter } from 'next/router'
import {
  isHomeMenuEntry,
  isProfileMenuEntry,
  postHref,
  postKind,
  textValue
} from '../lib/classify'
import { useFieldbook } from '../lib/context'
import FieldLink from './FieldLink'
import Icon from './Icons'

function activeDivider(router, post, category, notionConfig, links) {
  const profileHref = links?.Profile || '/article/profile'
  if (
    router.asPath.split(/[?#]/)[0] === profileHref.split(/[?#]/)[0] ||
    isProfileMenuEntry(post, profileHref)
  )
    return 'Profile'
  const route = router.pathname
  if (route === '/')
    return (
      { portfolio: 'Portfolio', photos: 'Photos', blog: 'Blog' }[
        router.query.tab
      ] || 'Overview'
    )
  if (route === '/archive') return 'Archive'
  if (post || category || /^\/(tag\/\[|page\/\[)/.test(route)) {
    return { portfolio: 'Portfolio', photo: 'Photos', blog: 'Blog' }[
      postKind(post || { category }, notionConfig)
    ]
  }
}

function Menu({ entries, profileHref }) {
  const isVisible = menu =>
    menu &&
    menu.show !== false &&
    !isHomeMenuEntry(menu) &&
    !isProfileMenuEntry(menu, profileHref)
  const menuHref = menu => {
    const href = postHref(menu)
    return href === '/#' ? '' : href
  }
  const menus = (Array.isArray(entries) ? entries : [])
    .filter(isVisible)
    .map(menu => ({
      menu,
      href: menuHref(menu),
      subMenus: (Array.isArray(menu.subMenus) ? menu.subMenus : []).filter(
        sub => isVisible(sub) && menuHref(sub)
      )
    }))
    .filter(({ href, subMenus }) => href || subMenus.length)
  if (!menus.length) return null
  return (
    <details className='fb-menu'>
      <summary className='fb-icon-button' aria-label='更多导航'>
        <Icon name='list' />
      </summary>
      <nav aria-label='自定义导航'>
        {menus.map(({ menu, href, subMenus }) => (
          <div key={menu.id || menu.name || menu.title}>
            {href ? (
              <FieldLink href={href}>{menu.name || menu.title}</FieldLink>
            ) : (
              <strong>{menu.name || menu.title}</strong>
            )}
            {subMenus.map(sub => (
              <FieldLink key={sub.id || postHref(sub)} href={postHref(sub)}>
                {sub.name || sub.title}
              </FieldLink>
            ))}
          </div>
        ))}
      </nav>
    </details>
  )
}

function BinderSpine({ count = 3 }) {
  return (
    <div className='fb-spine' aria-hidden='true'>
      {Array.from({ length: count }, (_, idx) => (
        <svg
          key={idx}
          className='fb-ring-svg'
          viewBox='0 0 44 20'
          fill='none'
        >
          <circle
            cx='31'
            cy='10'
            r='5.5'
            className='fb-ring-hole'
          />
          <path
            d='M5 10.5C5 6.8 11 4.5 21 4.5C27.5 4.5 31 6.5 31 9.5C31 12.2 27.5 14 21 14C12 14 6.5 12.5 5 10.5Z'
            className='fb-ring-metal'
          />
          <path
            d='M8 8.2C11.5 6.5 20.5 6 26.8 7.1'
            className='fb-ring-glint'
          />
        </svg>
      ))}
    </div>
  )
}
export default function BinderShell({
  children,
  siteInfo,
  customMenu,
  post,
  category,
  NOTION_CONFIG
}) {
  const { toggleDarkMode, isDarkMode } = useGlobal()
  const { links, library, openSearch } = useFieldbook()
  const router = useRouter()
  const active = activeDivider(router, post, category, NOTION_CONFIG, links)
  const github = siteConfig('CONTACT_GITHUB', '', NOTION_CONFIG)
  const since = siteConfig('SINCE', BLOG.SINCE, NOTION_CONFIG)
  const year = new Date().getFullYear()
  const Bio = active === 'Overview' ? 'h1' : 'p'
  const tagline = textValue(siteInfo?.description) || textValue(BLOG.BIO)
  const ringCount = post ? 5 : 3
  return (
    <div className='fb-binding'>
      <a className='fb-skip' href='#fb-main'>
        跳至正文
      </a>
      <nav className='fb-tabs' aria-label='活页索引'>
        {Object.entries(links).map(([name, href]) => (
          <FieldLink
            key={name}
            href={href}
            aria-current={active === name ? 'page' : undefined}
          >
            {name}
          </FieldLink>
        ))}
      </nav>
      <div className='fb-sheet'>
        <BinderSpine count={ringCount} />
        <div className='fb-inner'>
          <header className='fb-masthead'>
            <div className='fb-head-row'>
              <div className='fb-brand'>
                <FieldLink href='/' className='fb-mark' aria-label='JAY 首页'>
                  JAY
                </FieldLink>
                {tagline && <Bio className='fb-tagline'>{tagline}</Bio>}
              </div>
              <div className='fb-tools'>
                <span className='fb-colophon' aria-label='手账条目索引'>
                  LOG · {String(library.length).padStart(2, '0')}
                </span>
                <button
                  className='fb-search-trigger'
                  onClick={event => openSearch(event.currentTarget)}
                  aria-label='搜索活页'
                  aria-haspopup='dialog'
                >
                  <Icon name='search' />
                  <span>搜索</span>
                  <kbd>/</kbd>
                </button>
                <button
                  className='fb-icon-button'
                  onClick={toggleDarkMode}
                  aria-label={isDarkMode ? '切换至浅色模式' : '切换至深色模式'}
                  aria-pressed={isDarkMode}
                >
                  <Icon name={isDarkMode ? 'sun' : 'moon'} />
                </button>
                {github && (
                  <FieldLink
                    href={github}
                    className='fb-icon-button'
                    aria-label='GitHub'
                  >
                    <Icon name='github' />
                  </FieldLink>
                )}
                {siteConfig('CUSTOM_MENU', true, NOTION_CONFIG) && (
                  <Menu
                    key={router.asPath}
                    entries={customMenu}
                    profileHref={links.Profile}
                  />
                )}
              </div>
            </div>
          </header>
          <main id='fb-main' tabIndex={-1}>
            {children}
          </main>
          <footer className='fb-footer'>
            <span>
              © {since && Number(since) < year ? since + '–' : ''}
              {year} JAY
            </span>
            <span>
              Powered by{' '}
              <FieldLink href='https://github.com/notionnext-org/NotionNext'>
                NotionNext
              </FieldLink>
            </span>
            <div>
              <FieldLink href='/rss/feed.xml'>RSS</FieldLink>
              {github && <FieldLink href={github}>GitHub</FieldLink>}
            </div>
          </footer>
        </div>
      </div>
    </div>
  )
}
