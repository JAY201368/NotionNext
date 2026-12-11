import ArticleLock from '@/components/ArticleLock'
import NotionPage from '@/components/NotionPage'
import LazyImage from '@/components/LazyImage'
import CONFIG from '../config'
import { siteConfig } from '@/lib/config'
import dynamic from 'next/dynamic'
import { useEffect, useMemo, useRef } from 'react'
import { createPortal } from 'react-dom'
import {
  dateLabel,
  extractPhotoItemsFromPost,
  getPostExt,
  isProfileMenuEntry,
  names,
  postHref,
  postKind,
  textValue
} from '../lib/classify'
import { useFieldbook } from '../lib/context'
import { useHeadingPermalink, useReadingPosition } from '../lib/reading'
import { ProjectLinks, Schematic } from './BlueprintProjectCard'
import FieldDialog from './FieldDialog'
import FieldLink from './FieldLink'
import GlassinePhotoCard from './GlassinePhotoCard'
import Icon from './Icons'

const ShareBar = dynamic(() => import('@/components/ShareBar'), { ssr: false })
const Comment = dynamic(() => import('@/components/Comment'), { ssr: false })

function Toc({ entries, activeId, onSelect }) {
  return (
    <nav className='fb-toc-links' aria-label='文章目录'>
      {entries.map(entry => (
        <a
          key={entry.id}
          href={'#' + entry.id}
          aria-current={activeId === entry.id ? 'location' : undefined}
          onClick={onSelect}
          style={{
            paddingInlineStart:
              9 + Math.min(4, Math.max(0, Number(entry.indentLevel) || 0)) * 12
          }}
        >
          {textValue(entry.text)}
        </a>
      ))}
    </nav>
  )
}

function ArticleNavigation({ prev, next }) {
  const prevHref = postHref(prev)
  const nextHref = postHref(next)
  if (!prevHref && !nextHref) return null

  return (
    <nav className='fb-article-nav' aria-label='前后篇章'>
      {prevHref && (
        <FieldLink href={prevHref} rel='prev'>
          <span className='fb-nav-label'>
            <Icon name='back' size={14} /> 上一篇
          </span>
          <strong>{textValue(prev.title) || '未命名记录'}</strong>
        </FieldLink>
      )}
      {nextHref && (
        <FieldLink href={nextHref} rel='next'>
          <span className='fb-nav-label'>
            下一篇 <Icon name='arrow' size={14} />
          </span>
          <strong>{textValue(next.title) || '未命名记录'}</strong>
        </FieldLink>
      )}
    </nav>
  )
}

export default function ArticleView({
  post,
  lock,
  validPassword,
  unlockError,
  postUnlockUnavailable,
  prev,
  next,
  recommendPosts,
  NOTION_CONFIG
}) {
  if (lock || postUnlockUnavailable)
    return (
      <div className='fb-lock'>
        <ArticleLock
          post={post}
          validPassword={validPassword}
          unlockError={unlockError}
          unavailable={postUnlockUnavailable}
        />
      </div>
    )
  if (!post)
    return (
      <div className='fb-pending' role='status'>
        正在查找这页记录…
      </div>
    )
  return (
    <ArticleContent
      key={post.id || postHref(post)}
      post={post}
      prev={prev}
      next={next}
      recommendPosts={recommendPosts}
      NOTION_CONFIG={NOTION_CONFIG}
    />
  )
}

function ArticleContent({ post, prev, next, recommendPosts, NOTION_CONFIG }) {
  const { links, tocDrawerOpen, openToc, closeToc, trigger } = useFieldbook()
  const articleRef = useRef(null)
  const tocRef = useRef(null)
  const toc = useMemo(() => {
    if (!Array.isArray(post.toc)) return []
    return post.toc
      .filter(item => typeof item?.id === 'string' && item.text)
      .map(item => ({ ...item, id: item.id.replace(/-/g, '') }))
      .filter(item => item.id)
  }, [post.toc])
  const { activeId, progress } = useReadingPosition(
    articleRef,
    toc,
    post.blockMap
  )
  const notice = useHeadingPermalink(articleRef, post.blockMap)

  useEffect(() => {
    const sidebar = tocRef.current
    if (
      !sidebar ||
      sidebar.clientHeight === 0 ||
      sidebar.scrollHeight <= sidebar.clientHeight
    )
      return
    const active = sidebar.querySelector('[aria-current="location"]')
    if (!active) return
    const viewportTop = sidebar.getBoundingClientRect().top + sidebar.clientTop
    const viewportBottom = viewportTop + sidebar.clientHeight
    const link = active.getBoundingClientRect()
    if (link.top < viewportTop) sidebar.scrollTop += link.top - viewportTop
    else if (link.bottom > viewportBottom)
      sidebar.scrollTop += link.bottom - viewportBottom
  }, [activeId, toc])

  const kind = postKind(post, NOTION_CONFIG)
  const isProfile =
    post.slug === 'article/profile' || isProfileMenuEntry(post, links?.Profile)
  const section = { portfolio: 'Portfolio', photo: 'Photos', blog: 'Blog' }[
    kind
  ]
  const ext = getPostExt(post)
  const items = extractPhotoItemsFromPost(post)
  const related = Array.isArray(recommendPosts)
    ? recommendPosts.filter(
        item => item && postHref(item) && postHref(item) !== postHref(post)
      )
    : []
  const photo = items[0]
  const titleIcon =
    siteConfig(
      'FIELDBOOK_POST_TITLE_ICON',
      CONFIG.FIELDBOOK_POST_TITLE_ICON,
      NOTION_CONFIG
    ) &&
    /^(https?:\/\/|\/)/i.test(textValue(post.pageIcon)) &&
    post.pageIcon
  return (
    <article className='fb-article'>
      <nav aria-label='面包屑' className='fb-crumbs'>
        <FieldLink href='/'>首页</FieldLink>
        <span>/</span>
        {!isProfile && (
          <>
            <FieldLink href={links[section]}>{section}</FieldLink>
            <span>/</span>
          </>
        )}
        <span aria-current='page'>
          {isProfile ? 'Profile' : textValue(post.title)}
        </span>
      </nav>
      <header className='fb-article-head'>
        <h1>
          {titleIcon && (
            <LazyImage
              className='fb-title-icon'
              src={titleIcon}
              alt='文章图标'
            />
          )}
          {textValue(post.title) || '未命名记录'}
        </h1>
        <div className='fb-meta'>
          {dateLabel(post) && <time>{dateLabel(post)}</time>}
          {names(post.tags).map(name => (
            <FieldLink key={name} href={'/tag/' + encodeURIComponent(name)}>
              #{name}
            </FieldLink>
          ))}
          {post.wordCount != null && (
            <span>{textValue(post.wordCount)} 字</span>
          )}
          {post.readTime != null && (
            <span>约 {textValue(post.readTime)} 分钟</span>
          )}
        </div>
      </header>
      {kind === 'portfolio' && (
        <div className='fb-banner'>
          <Schematic />
          <div>
            <dl className='fb-spec'>
              <dt>Scope</dt>
              <dd>{textValue(ext.scope) || '未填写'}</dd>
              <dt>Tech</dt>
              <dd>{names(ext.tech || post.tags).join(' · ') || '未填写'}</dd>
            </dl>
            <ProjectLinks ext={ext} />
          </div>
        </div>
      )}
      {kind === 'photo' && (
        <figure className='fb-mounted-stage'>
          <GlassinePhotoCard items={items} index={0} eager />
          {(() => {
            const headerDate = dateLabel(post)
            const stripItems = [
              ['Frame', photo.frame],
              ['日期', photo.date && photo.date !== headerDate ? photo.date : ''],
              ['地点', photo.location],
              ['相机', photo.camera],
              ['胶片', photo.film]
            ].filter(([, value]) => value)
            if (!stripItems.length) return null
            return (
              <figcaption className='fb-photo-strip'>
                {stripItems.map(([name, value]) => (
                  <span key={name}>
                    {name} <b>{value}</b>
                  </span>
                ))}
              </figcaption>
            )
          })()}
        </figure>
      )}
      {toc.length > 0 && (
        <button
          className='fb-button fb-mobile-toc'
          aria-haspopup='dialog'
          onClick={event => openToc(event.currentTarget)}
        >
          <Icon name='list' />
          文章目录
        </button>
      )}
      <div className={'fb-reading-layout' + (toc.length ? ' fb-with-toc' : '')}>
        <div className='fb-reading' id='article-wrapper' ref={articleRef}>
          {post.blockMap && <NotionPage post={post} />}
          <span className='sr-only' role='status' aria-live='polite'>
            {notice?.message}
          </span>
          {notice &&
            createPortal(
              <span className='fb-anchor-stamp' aria-hidden='true'>
                {notice.message}
              </span>,
              notice.target
            )}
          <div className='fb-endnotes'>
            {siteConfig('POST_SHARE_BAR_ENABLE', false, NOTION_CONFIG) && (
              <ShareBar post={post} />
            )}
            {!isProfile && <ArticleNavigation prev={prev} next={next} />}
            {related.length > 0 && (
              <section className='fb-related'>
                <h2>相关记录</h2>
                {related.map(item => (
                  <FieldLink key={postHref(item)} href={postHref(item)}>
                    {textValue(item.title)}
                    <Icon name='arrow' size={15} />
                  </FieldLink>
                ))}
              </section>
            )}
            <Comment frontMatter={post} />
          </div>
        </div>
        {toc.length > 0 && (
          <aside className='fb-toc' ref={tocRef}>
            <div className='fb-toc-head'>
              <h2>文章目录</h2>
              <span className='fb-toc-progress'>
                <span className='sr-only'>阅读进度 </span>
                {progress}%
              </span>
            </div>
            <div className='fb-toc-track' aria-hidden='true'>
              <span style={{ transform: `scaleX(${progress / 100})` }} />
            </div>
            <Toc entries={toc} activeId={activeId} />
          </aside>
        )}
      </div>
      {tocDrawerOpen && toc.length > 0 && (
        <FieldDialog
          labelledBy='fb-drawer-title'
          className='fb-drawer'
          onClose={closeToc}
          trigger={trigger}
        >
          <div className='fb-drawer-panel'>
            <div className='fb-heading'>
              <h2 id='fb-drawer-title'>文章目录</h2>
              <button
                className='fb-icon-button'
                onClick={closeToc}
                aria-label='关闭目录'
              >
                <Icon name='close' />
              </button>
            </div>
            <Toc entries={toc} activeId={activeId} onSelect={closeToc} />
          </div>
        </FieldDialog>
      )}
    </article>
  )
}
