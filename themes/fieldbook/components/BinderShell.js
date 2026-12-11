import BLOG from '@/blog.config'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import {
  dateLabel,
  isHomeMenuEntry,
  isProfileMenuEntry,
  partitionSitePosts,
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

function entryDay(day, timestamp) {
  const dayLabel = dateLabel({ publishDay: day })
  const parts = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(dayLabel)
  if (parts) {
    const [, year, month, dayOfMonth] = parts
    const normalized = [year, month.padStart(2, '0'), dayOfMonth.padStart(2, '0')]
      .join('-')
    if (dateLabel({ publishDate: normalized }) === normalized) return normalized
  }
  return dateLabel({ publishDate: timestamp })
}

function ColophonCard({ library, links, notionConfig, onClose, onSearch }) {
  const { portfolioPosts, blogPosts, photoPosts } = partitionSitePosts(
    library,
    notionConfig
  )
  let latest = ''
  for (const post of library) {
    const published = entryDay(post.publishDay, post.publishDate)
    const edited = entryDay(post.lastEditedDay, post.lastEditedDate)
    if (published > latest) latest = published
    if (edited > latest) latest = edited
  }

  return (
    <div
      id='fb-colophon-card'
      className='fb-colophon-card'
      role='region'
      aria-label='活页本索引概览'
    >
      <div className='fb-colophon-heading'>
        <strong>FIELDBOOK INDEX</strong>
        <span>{library.length} 条</span>
      </div>
      {[
        ['Portfolio', '作品集', portfolioPosts.length],
        ['Blog', '技术手记', blogPosts.length],
        ['Photos', '照片集', photoPosts.length]
      ].map(([name, label, count]) => (
        <FieldLink
          key={name}
          href={links[name]}
          className='fb-colophon-row'
          onClick={onClose}
        >
          <span>
            {name} · {label}
          </span>
          <span className='fb-code'>{count}</span>
        </FieldLink>
      ))}
      {latest && (
        <div className='fb-colophon-row fb-colophon-date'>
          <span>最近更新</span>
          <time dateTime={latest}>{latest}</time>
        </div>
      )}
      <div className='fb-colophon-footer'>
        <FieldLink href='/rss/feed.xml' onClick={onClose}>
          RSS 订阅
        </FieldLink>
        <button type='button' onClick={onSearch} aria-haspopup='dialog'>
          <kbd>/</kbd> 快速检索
        </button>
      </div>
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
  const [colophonOpen, setColophonOpen] = useState(false)
  const colophonRef = useRef(null)
  const colophonTriggerRef = useRef(null)
  const searchTriggerRef = useRef(null)
  const sheetKey = router.asPath.split('#')[0]
  const prevSheetKeyRef = useRef(sheetKey)
  const enteredSheetKeyRef = useRef(null)
  const didNavigate =
    prevSheetKeyRef.current !== sheetKey ||
    enteredSheetKeyRef.current === sheetKey

  useEffect(() => {
    if (prevSheetKeyRef.current !== sheetKey) {
      prevSheetKeyRef.current = sheetKey
      // Keep the entrance class across rerenders of the same mounted sheet.
      enteredSheetKeyRef.current = sheetKey
    }
  }, [sheetKey])

  useEffect(() => {
    if (!colophonOpen) return
    const close = () => setColophonOpen(false)
    function dismissOutside(event) {
      if (
        !colophonRef.current?.contains(event.target) &&
        !event.target.closest?.('dialog[open]')
      )
        close()
    }
    function dismissOnEscape(event) {
      if (
        event.key !== 'Escape' ||
        event.defaultPrevented ||
        event.target.closest?.('dialog[open]')
      )
        return
      event.preventDefault()
      event.stopPropagation()
      close()
      colophonTriggerRef.current?.focus({ preventScroll: true })
    }

    document.addEventListener('pointerdown', dismissOutside)
    document.addEventListener('keydown', dismissOnEscape)
    router.events.on('routeChangeStart', close)
    return () => {
      document.removeEventListener('pointerdown', dismissOutside)
      document.removeEventListener('keydown', dismissOnEscape)
      router.events.off('routeChangeStart', close)
    }
  }, [colophonOpen, router.events])

  async function handleThemeToggle(event) {
    if (
      typeof document === 'undefined' ||
      typeof document.startViewTransition !== 'function' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      toggleDarkMode()
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    const hasSize = rect.width && rect.height
    const x = hasSize ? rect.left + rect.width / 2 : window.innerWidth / 2
    const y = hasSize ? rect.top + rect.height / 2 : window.innerHeight / 2
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    )
    const transition = document.startViewTransition(() => {
      flushSync(() => toggleDarkMode())
    })
    try {
      await transition.ready
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`
          ]
        },
        {
          duration: 320,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)'
        }
      )
    } catch {
      // The theme update still applies if the transition is skipped.
    }
  }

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
                <div className='fb-colophon-wrap' ref={colophonRef}>
                  <button
                    ref={colophonTriggerRef}
                    type='button'
                    className='fb-colophon'
                    aria-expanded={colophonOpen}
                    aria-controls='fb-colophon-card'
                    aria-label={'手账索引 · 共 ' + library.length + ' 条记录'}
                    onClick={() => setColophonOpen(open => !open)}
                  >
                    LOG · {String(library.length).padStart(2, '0')}
                  </button>
                  {colophonOpen && (
                    <ColophonCard
                      library={library}
                      links={links}
                      notionConfig={NOTION_CONFIG}
                      onClose={() => setColophonOpen(false)}
                      onSearch={() => {
                        setColophonOpen(false)
                        openSearch(searchTriggerRef.current)
                      }}
                    />
                  )}
                </div>
                <button
                  ref={searchTriggerRef}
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
                  onClick={event => {
                    void handleThemeToggle(event)
                  }}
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
            <div
              key={sheetKey}
              className={didNavigate ? 'fb-page-enter' : undefined}
            >
              {children}
            </div>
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
