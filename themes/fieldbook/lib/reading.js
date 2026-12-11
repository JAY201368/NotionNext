import { useEffect, useState } from 'react'

export function useReadingPosition(articleRef, entries, blockMap) {
  const [position, setPosition] = useState({ activeId: '', progress: 0 })

  useEffect(() => {
    const article = articleRef.current
    if (!entries.length) return
    const headingsByDataId = new Map(
      Array.from(article.querySelectorAll('.notion-h[data-id]'), node => [
        node.dataset.id,
        node
      ])
    )
    const headings = entries.map(({ id }) => {
      const anchor = document.getElementById(id)
      return {
        id,
        node:
          (article.contains(anchor) &&
            (anchor.closest('.notion-h') || anchor)) ||
          headingsByDataId.get(id)
      }
    })

    let frame
    const measure = () => {
      frame = undefined
      const bounds = article.getBoundingClientRect()
      const viewport = window.innerHeight
      const atPageEnd =
        window.scrollY > 0 &&
        window.scrollY + viewport >= document.documentElement.scrollHeight - 1
      const reachedEnd =
        atPageEnd || (bounds.top <= 0 && bounds.bottom <= viewport)
      const progress = reachedEnd
        ? 100
        : Math.round(
            100 *
              Math.max(
                0,
                Math.min(1, -bounds.top / Math.max(1, bounds.height - viewport))
              )
          )
      let activeId = entries[0].id
      for (const { id, node } of headings) {
        if (!node) continue
        const heading = node.getBoundingClientRect()
        if (heading.height > 0 && (atPageEnd || heading.top <= 80))
          activeId = id
      }
      setPosition(previous =>
        previous.activeId === activeId && previous.progress === progress
          ? previous
          : { activeId, progress }
      )
    }
    const schedule = () => {
      if (frame === undefined) frame = window.requestAnimationFrame(measure)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const observer = new ResizeObserver(schedule)
    observer.observe(article)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      observer.disconnect()
      if (frame !== undefined) window.cancelAnimationFrame(frame)
    }
  }, [articleRef, entries, blockMap])

  const activeId = entries.some(entry => entry.id === position.activeId)
    ? position.activeId
    : entries[0]?.id
  return { activeId, progress: position.progress }
}

async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // A denied clipboard request can still succeed through the selection fallback.
  }
  if (!document.execCommand) return false

  const focused = document.activeElement
  const field = document.createElement('textarea')
  field.value = text
  field.readOnly = true
  Object.assign(field.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    opacity: '0'
  })
  document.body.appendChild(field)
  try {
    field.focus({ preventScroll: true })
    field.select()
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    field.remove()
    focused?.focus({ preventScroll: true })
  }
}

export function useHeadingPermalink(articleRef, blockMap) {
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    const article = articleRef.current
    let timer
    let request = 0

    for (const anchor of article.querySelectorAll('a.notion-hash-link')) {
      const title = anchor
        .closest('.notion-h')
        ?.querySelector('.notion-h-title')?.textContent
      anchor.setAttribute(
        'aria-label',
        title ? '复制链接 · ' + title : '复制标题链接'
      )
    }

    const handleClick = async event => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return
      const anchor = event.target.closest?.('a.notion-hash-link')
      const hash = anchor?.getAttribute('href')
      if (!hash?.startsWith('#') || hash.length === 1) return

      event.preventDefault()
      const current = ++request
      clearTimeout(timer)
      setNotice(null)
      const { origin, pathname } = window.location
      window.history.replaceState(window.history.state, '', hash)
      const copied = await copyText(origin + pathname + hash)
      if (current !== request || !article.contains(anchor)) return

      setNotice({
        blockMap,
        target: anchor.parentElement,
        message: copied ? '已复制链接' : '复制失败，请从地址栏复制'
      })
      timer = setTimeout(() => setNotice(null), 1600)
    }

    article.addEventListener('click', handleClick)
    return () => {
      article.removeEventListener('click', handleClick)
      clearTimeout(timer)
      request++
    }
  }, [articleRef, blockMap])

  return notice?.blockMap === blockMap ? notice : null
}
