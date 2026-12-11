import { useEffect, useMemo, useRef, useState } from 'react'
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

export function SearchForm({
  value,
  onChange,
  onSubmit,
  focus = false,
  inputProps
}) {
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
        {...inputProps}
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

function groupSearchResults(posts, notionConfig) {
  const { portfolioPosts, photoPosts, blogPosts } = partitionSitePosts(
    posts,
    notionConfig
  )
  return [
    { label: 'Projects', entries: portfolioPosts },
    { label: 'Photos', entries: photoPosts },
    { label: 'Essays', entries: blogPosts }
  ]
}

const resultsId = 'fb-search-options'
const optionId = index => 'fb-search-opt-' + index

export function SearchResults({
  posts,
  query,
  notionConfig,
  onClick,
  count = posts.length,
  groups = groupSearchResults(posts, notionConfig),
  activeId,
  keyboard = false
}) {
  let offset = 0
  const listbox = keyboard && count > 0
  return (
    <div className='fb-results'>
      <p role='status'>
        {count
          ? '找到 ' + count + ' 条记录'
          : '没有匹配的记录，试试其他关键词。'}
      </p>
      <div
        id={listbox ? resultsId : undefined}
        role={listbox ? 'listbox' : undefined}
        aria-label={listbox ? '搜索结果' : undefined}
      >
        {groups.map(({ label, entries }) => {
          if (!entries.length) return null
          const start = offset
          offset += entries.length
          const headingId = listbox ? resultsId + '-' + label : undefined
          return (
            <section
              key={label}
              role={listbox ? 'group' : undefined}
              aria-labelledby={headingId}
            >
              <h3 id={headingId}>{label}</h3>
              {entries.map((post, index) => {
                const id = listbox ? optionId(start + index) : undefined
                const active = Boolean(id && id === activeId)
                return (
                  <FieldLink
                    key={postHref(post) || post.id}
                    href={postHref(post)}
                    id={id}
                    role={listbox ? 'option' : undefined}
                    aria-selected={listbox ? active : undefined}
                    className={
                      active ? 'fb-result fb-result-active' : 'fb-result'
                    }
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
                        value={names(post.tags)
                          .map(tag => '#' + tag)
                          .join(' · ')}
                        query={query}
                      />
                    </small>
                  </FieldLink>
                )
              })}
            </section>
          )
        })}
      </div>
    </div>
  )
}

export default function SearchOverlay({ posts, notionConfig, trigger }) {
  const { closeSearch } = useFieldbook()
  const router = useRouter()
  const panelRef = useRef(null)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(-1)
  const groups = useMemo(() => {
    const matches = query.trim()
      ? posts.filter(post => postHref(post) && matchesSearch(post, query))
      : []
    return groupSearchResults(matches, notionConfig)
  }, [posts, notionConfig, query])
  const flatResults = groups.flatMap(({ entries }) => entries)
  const activePost = flatResults[activeIndex]
  const activeId = activePost ? optionId(activeIndex) : undefined

  useEffect(() => {
    if (!activeId) return
    const panel = panelRef.current
    const option = panel.querySelector('#' + activeId)
    if (!option) return
    const panelTop = panel.getBoundingClientRect().top + panel.clientTop
    const panelBottom = panelTop + panel.clientHeight
    const { top, bottom } = option.getBoundingClientRect()
    if (top < panelTop) panel.scrollTop += top - panelTop
    else if (bottom > panelBottom) panel.scrollTop += bottom - panelBottom
  }, [activeId])

  function handleKeyDown(event) {
    const count = flatResults.length
    if (
      !count ||
      event.isComposing ||
      event.nativeEvent.isComposing ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex(current => {
        if (event.key === 'ArrowDown') return (current + 1) % count
        return current < 0 ? count - 1 : (current - 1 + count) % count
      })
    } else if (event.key === 'Enter' && activePost) {
      event.preventDefault()
      closeSearch()
      router.push(previewHref(postHref(activePost), router.query))
    }
  }

  return (
    <FieldDialog
      className='fb-search-dialog'
      labelledBy='fb-search-title'
      onClose={closeSearch}
      trigger={trigger}
      onKeyDown={event => {
        if (event.key === 'Escape' && !event.nativeEvent.isComposing) {
          // Search inputs otherwise consume Escape to clear their current value.
          event.preventDefault()
          closeSearch()
        }
      }}
    >
      <div className='fb-search-panel' ref={panelRef}>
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
          onChange={value => {
            setQuery(value)
            setActiveIndex(-1)
          }}
          focus
          onSubmit={closeSearch}
          inputProps={{
            role: 'combobox',
            'aria-autocomplete': 'list',
            'aria-expanded': flatResults.length > 0,
            'aria-controls': flatResults.length ? resultsId : undefined,
            'aria-activedescendant': activeId,
            'aria-describedby': 'fb-search-keys',
            onKeyDown: handleKeyDown
          }}
        />
        {query.trim() ? (
          <SearchResults
            posts={flatResults}
            groups={groups}
            query={query}
            onClick={closeSearch}
            activeId={activeId}
            keyboard
          />
        ) : (
          <>
            <p className='fb-hint'>输入关键词查找记录，或直接翻到一个分册。</p>
            <Shortcuts onClick={closeSearch} />
          </>
        )}
        <div id='fb-search-keys' className='fb-search-keys'>
          <span>
            <kbd>↑↓</kbd> 选择
          </span>
          <span aria-hidden='true'>·</span>
          <span>
            <kbd>↵</kbd> 打开
          </span>
          <span aria-hidden='true'>·</span>
          <span>
            <kbd>Esc</kbd> 关闭
          </span>
        </div>
      </div>
    </FieldDialog>
  )
}
