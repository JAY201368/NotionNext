import { useState } from 'react'
import { useRouter } from 'next/router'
import {
  matchesSearch,
  names,
  partitionSitePosts,
  postHref,
  textValue
} from '../lib/classify'
import { useFieldbook } from '../lib/context'
import FieldDialog from './FieldDialog'
import FieldLink, { previewHref } from './FieldLink'
import Icon from './Icons'

export function Shortcuts({ includeHome = false, onClick }) {
  const { links } = useFieldbook()
  return (
    <nav className='fb-shortcuts' aria-label='分册导航'>
      {Object.entries(links)
        .filter(([name]) => includeHome || name !== 'Overview')
        .map(([name, href]) => (
          <FieldLink key={name} href={href} onClick={onClick}>
            {name}
            <Icon name='arrow' size={14} />
          </FieldLink>
        ))}
    </nav>
  )
}

export function SearchForm({ value, onChange, onSubmit, focus = false }) {
  const router = useRouter()
  function submit(event) {
    event.preventDefault()
    const s = value.trim()
    if (!s) return
    onSubmit?.()
    router.push(previewHref('/search?s=' + encodeURIComponent(s), router.query))
  }
  return (
    <form className='fb-search-form' role='search' onSubmit={submit}>
      <Icon name='search' size={22} />
      <input
        type='search'
        aria-label='搜索关键词'
        placeholder='输入标题、分类或标签'
        data-fb-initial-focus={focus || undefined}
        value={value}
        onChange={event => onChange(event.target.value)}
      />
      <button type='submit' className='fb-button' disabled={!value.trim()}>
        搜索
      </button>
    </form>
  )
}

function Highlight({ value, query }) {
  const source = textValue(value)
  const needle = query.trim().toLowerCase()
  if (!needle) return source
  const result = []
  const lower = source.toLowerCase()
  let start = 0
  let at = lower.indexOf(needle)
  while (at !== -1) {
    result.push(
      source.slice(start, at),
      <mark key={at}>{source.slice(at, at + needle.length)}</mark>
    )
    start = at + needle.length
    at = lower.indexOf(needle, start)
  }
  return (
    <>
      {result}
      {source.slice(start)}
    </>
  )
}

export function SearchResults({
  posts,
  query,
  notionConfig,
  onClick,
  count = posts.length
}) {
  const groups = partitionSitePosts(posts, notionConfig)
  return (
    <div className='fb-results'>
      <p role='status'>
        {count
          ? '找到 ' + count + ' 条记录'
          : '没有匹配的记录，试试其他关键词。'}
      </p>
      {[
        [groups.portfolioPosts, 'Projects'],
        [groups.photoPosts, 'Photos'],
        [groups.blogPosts, 'Essays']
      ].map(
        ([entries, label]) =>
          entries.length > 0 && (
            <section key={label}>
              <h3>{label}</h3>
              {entries.map(post => (
                <FieldLink
                  key={postHref(post) || post.id}
                  href={postHref(post)}
                  className='fb-result'
                  onClick={onClick}
                >
                  <strong>
                    <Highlight value={post.title} query={query} />
                  </strong>
                  {post.summary && (
                    <span className='fb-clamp'>
                      <Highlight value={post.summary} query={query} />
                    </span>
                  )}
                  <small>
                    <Highlight
                      value={names(post.tags).map(tag => '#' + tag).join(' · ')}
                      query={query}
                    />
                  </small>
                </FieldLink>
              ))}
            </section>
          )
      )}
    </div>
  )
}

export default function SearchOverlay({ posts, notionConfig, trigger }) {
  const { closeSearch } = useFieldbook()
  const [query, setQuery] = useState('')
  return (
    <FieldDialog
      className='fb-search-dialog'
      labelledBy='fb-search-title'
      onClose={closeSearch}
      trigger={trigger}
    >
      <div className='fb-search-panel'>
        <div className='fb-heading'>
          <h2 id='fb-search-title'>搜索活页</h2>
          <button
            className='fb-icon-button'
            onClick={closeSearch}
            aria-label='关闭搜索'
          >
            <Icon name='close' />
          </button>
        </div>
        <SearchForm
          value={query}
          onChange={setQuery}
          focus
          onSubmit={closeSearch}
        />
        {query.trim() ? (
          <SearchResults
            posts={posts.filter(post => matchesSearch(post, query))}
            query={query}
            notionConfig={notionConfig}
            onClick={closeSearch}
          />
        ) : (
          <>
            <p className='fb-hint'>输入关键词查找记录，或直接翻到一个分册。</p>
            <Shortcuts onClick={closeSearch} />
          </>
        )}
      </div>
    </FieldDialog>
  )
}
