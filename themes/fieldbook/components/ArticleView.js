import ArticleLock from '@/components/ArticleLock'
import NotionPage from '@/components/NotionPage'
import LazyImage from '@/components/LazyImage'
import CONFIG from '../config'
import { siteConfig } from '@/lib/config'
import dynamic from 'next/dynamic'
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
import { ProjectLinks, Schematic } from './BlueprintProjectCard'
import FieldDialog from './FieldDialog'
import FieldLink from './FieldLink'
import GlassinePhotoCard from './GlassinePhotoCard'
import Icon from './Icons'

const ShareBar = dynamic(() => import('@/components/ShareBar'), { ssr: false })
const Comment = dynamic(() => import('@/components/Comment'), { ssr: false })

function Toc({ entries, onSelect }) {
  return (
    <nav className='fb-toc-links' aria-label='文章目录'>
      {entries.map(entry => {
        const id = entry.id.replace(/-/g, '')
        return (
          <a
            key={id}
            href={'#' + id}
            onClick={onSelect}
            style={{
              paddingInlineStart:
                Math.min(4, Number(entry.indentLevel) || 0) * 12
            }}
          >
            {textValue(entry.text)}
          </a>
        )
      })}
    </nav>
  )
}

export default function ArticleView({
  post,
  lock,
  validPassword,
  unlockError,
  postUnlockUnavailable,
  recommendPosts,
  NOTION_CONFIG
}) {
  const { links, tocDrawerOpen, openToc, closeToc, trigger } = useFieldbook()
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
  const kind = postKind(post, NOTION_CONFIG)
  const isProfile =
    post.slug === 'article/profile' || isProfileMenuEntry(post, links?.Profile)
  const section = { portfolio: 'Portfolio', photo: 'Photos', blog: 'Blog' }[
    kind
  ]
  const ext = getPostExt(post)
  const items = extractPhotoItemsFromPost(post)
  const toc = Array.isArray(post.toc)
    ? post.toc.filter(item => typeof item?.id === 'string' && item.text)
    : []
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
        <div className='fb-reading' id='article-wrapper'>
          {post.blockMap && <NotionPage post={post} />}
          <div className='fb-endnotes'>
            {siteConfig('POST_SHARE_BAR_ENABLE', false, NOTION_CONFIG) && (
              <ShareBar post={post} />
            )}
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
          <aside className='fb-toc'>
            <h2>文章目录</h2>
            <Toc entries={toc} />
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
            <Toc entries={toc} onSelect={closeToc} />
          </div>
        </FieldDialog>
      )}
    </article>
  )
}
