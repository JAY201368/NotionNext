import { useEffect, useRef, useState } from 'react'
import { compressImage } from '@/lib/db/notion/mapImage'
import { siteConfig } from '@/lib/config'
import { useFieldbook } from '../lib/context'
import FieldDialog from './FieldDialog'
import FieldLink from './FieldLink'
import Icon from './Icons'

const LENS_DIAMETER = 184
const MAGNIFICATION = 2.2

function hasFineHover() {
  return Boolean(
    typeof window !== 'undefined' &&
    window.matchMedia?.('(hover: hover) and (pointer: fine)').matches
  )
}

const isFinePointer = type => type === 'mouse' || type === 'pen'

function lensAt({ clientX, clientY }, image, viewport) {
  if (!image?.naturalWidth || !image.naturalHeight) return null
  const frame = viewport.getBoundingClientRect()
  const box = image.getBoundingClientRect()
  const scale = Math.min(
    box.width / image.naturalWidth,
    box.height / image.naturalHeight
  )
  const width = image.naturalWidth * scale
  const height = image.naturalHeight * scale
  const x = clientX - box.left - (box.width - width) / 2
  const y = clientY - box.top - (box.height - height) / 2
  if (!scale || x < 0 || x > width || y < 0 || y > height) return null

  const diameter = Math.min(LENS_DIAMETER, frame.width, frame.height)
  const cursorX = clientX - frame.left
  const cursorY = clientY - frame.top
  const left = Math.max(
    0,
    Math.min(cursorX - diameter / 2, frame.width - diameter)
  )
  const top = Math.max(
    0,
    Math.min(cursorY - diameter / 2, frame.height - diameter)
  )
  return {
    left,
    top,
    width: diameter,
    height: diameter,
    backgroundSize: `${width * MAGNIFICATION}px ${height * MAGNIFICATION}px`,
    backgroundPosition: `${cursorX - left - x * MAGNIFICATION}px ${cursorY - top - y * MAGNIFICATION}px`
  }
}

export default function LoupeLightbox({ items, startIndex, trigger }) {
  const { closeLightbox } = useFieldbook()
  const [index, setIndex] = useState(startIndex)
  const item = items[index] || {}
  const [failedSources, setFailedSources] = useState(() => new Set())
  const [loupeMode, setLoupeMode] = useState(null)
  const [lens, setLens] = useState(null)
  const imageRef = useRef(null)
  const viewportRef = useRef(null)
  const imagePointerType = useRef(null)
  const togglePointerType = useRef(null)
  const lastPointerRef = useRef(null)
  const touchStart = useRef(null)
  const zoomSrc = compressImage(
    item.src,
    siteConfig('IMAGE_ZOOM_IN_WIDTH', 1600),
    88
  )
  const src = [zoomSrc, item.src, item.thumbnail].find(
    url => url && !failedSources.has(url)
  )
  const loupeActive = loupeMode !== null
  const zoomed = loupeMode === 'pan'
  const canSwipe = items.length > 1 && !loupeActive

  useEffect(() => {
    if (!zoomed) return
    const viewport = viewportRef.current
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2
    viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2
  }, [zoomed])

  function resetLoupe() {
    setLoupeMode(null)
    setLens(null)
    touchStart.current = null
  }

  function move(step) {
    if (items.length < 2) return
    resetLoupe()
    setIndex(current => (current + step + items.length) % items.length)
  }

  function placeInitialLens(pointer = lastPointerRef.current) {
    const image = imageRef.current
    const viewport = viewportRef.current
    if (!image?.naturalWidth || !image.naturalHeight) return
    const box = image.getBoundingClientRect()
    // The painted image is centered within its object-fit: contain box.
    const center = {
      clientX: box.left + box.width / 2,
      clientY: box.top + box.height / 2
    }
    setLens(
      (pointer && lensAt(pointer, image, viewport)) ||
        lensAt(center, image, viewport)
    )
  }

  function toggleLoupe(pointerType, pointer) {
    if (!src) return
    if (loupeActive) {
      resetLoupe()
    } else {
      touchStart.current = null
      const useLens =
        isFinePointer(pointerType) ||
        (pointerType !== 'touch' && hasFineHover())
      setLoupeMode(useLens ? 'lens' : 'pan')
      if (useLens) placeInitialLens(pointer)
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      if (zoomed && event.shiftKey && event.target === viewportRef.current) {
        viewportRef.current.scrollLeft += event.key === 'ArrowLeft' ? -48 : 48
        return
      }
      move(event.key === 'ArrowLeft' ? -1 : 1)
    } else if (
      event.key.toLowerCase() === 'z' &&
      !event.repeat &&
      !event.isComposing &&
      !event.altKey &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.shiftKey &&
      !event.target.isContentEditable &&
      !event.target.closest('input, textarea, select, [role="textbox"]') &&
      src
    ) {
      event.preventDefault()
      toggleLoupe()
    }
  }

  function handleTouchStart(event) {
    touchStart.current =
      canSwipe && event.touches.length === 1 ? event.touches[0] : null
  }

  function handleTouchEnd(event) {
    const start = touchStart.current
    touchStart.current = null
    if (
      !canSwipe ||
      !start ||
      event.touches.length ||
      event.changedTouches.length !== 1
    )
      return
    const end = event.changedTouches[0]
    if (end.identifier !== start.identifier) return
    const dx = end.clientX - start.clientX
    const dy = end.clientY - start.clientY
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      move(dx < 0 ? 1 : -1)
    }
  }

  const metadata = [
    ['Frame', item.frame],
    ['日期', item.date],
    ['地点', item.location],
    ['相机', item.camera],
    ['胶片', item.film]
  ]
  return (
    <FieldDialog
      className='fb-loupe'
      labelledBy='fb-loupe-title'
      onClose={closeLightbox}
      trigger={trigger}
      onKeyDown={handleKeyDown}
    >
      <div className='fb-loupe-interior'>
        <div className='fb-loupe-body'>
          <button
            type='button'
            className='fb-button fb-loupe-close'
            onClick={closeLightbox}
            aria-label='关闭照片预览'
          >
            <Icon name='close' size={15} />
            <span>关闭</span>
          </button>
          <div className='fb-loupe-stage'>
            <div
              className='fb-loupe-photo'
              data-swipe={canSwipe || undefined}
              onTouchStart={handleTouchStart}
              onTouchMove={event => {
                if (event.touches.length > 1) touchStart.current = null
              }}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={() => {
                touchStart.current = null
              }}
            >
              {src ? (
                <div
                  ref={viewportRef}
                  className={
                    'fb-loupe-viewport' + (zoomed ? ' fb-loupe-zoomed' : '')
                  }
                  tabIndex={zoomed ? 0 : undefined}
                  role={zoomed ? 'region' : undefined}
                  aria-label={
                    zoomed
                      ? '照片细节，按 Shift 加左右方向键横向滚动'
                      : undefined
                  }
                  onPointerMove={event => {
                    if (!isFinePointer(event.pointerType)) return
                    const pointer = {
                      clientX: event.clientX,
                      clientY: event.clientY
                    }
                    lastPointerRef.current = pointer
                    if (loupeMode === 'lens')
                      setLens(
                        lensAt(pointer, imageRef.current, event.currentTarget)
                      )
                  }}
                  onPointerLeave={() => {
                    lastPointerRef.current = null
                    setLens(null)
                  }}
                >
                  <button
                    type='button'
                    className='fb-loupe-image'
                    tabIndex={-1}
                    aria-label={'检查照片 · ' + item.title}
                    aria-pressed={loupeActive}
                    onPointerDown={event => {
                      imagePointerType.current = event.pointerType
                    }}
                    onClick={event => {
                      const pointerType =
                        event.nativeEvent.pointerType ||
                        (event.detail
                          ? imagePointerType.current || 'mouse'
                          : undefined)
                      if (pointerType !== 'touch')
                        toggleLoupe(
                          pointerType,
                          event.detail ? event : undefined
                        )
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      key={src}
                      ref={imageRef}
                      src={src}
                      alt={item.title}
                      onLoad={() => {
                        if (loupeMode === 'lens') placeInitialLens()
                      }}
                      onError={() => {
                        resetLoupe()
                        setFailedSources(
                          previous => new Set([...previous, src])
                        )
                      }}
                    />
                  </button>
                  {lens && (
                    <span
                      className='fb-loupe-lens'
                      aria-hidden='true'
                      style={{
                        ...lens,
                        backgroundImage: `url(${JSON.stringify(src)})`
                      }}
                    />
                  )}
                </div>
              ) : (
                <span className='fb-no-cover'>
                  <Icon name='aperture' />
                  {item.src ? '照片暂时无法载入' : '这本相册尚无封面'}
                </span>
              )}
            </div>
            <div className='fb-loupe-bar'>
              {items.length > 0 && (
                <span className='fb-loupe-counter' aria-live='polite'>
                  FRAME {String(index + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
              )}
              <div className='fb-loupe-controls'>
                {items.length > 1 && (
                  <>
                    <button
                      type='button'
                      className='fb-icon-button'
                      aria-label='上一张照片'
                      onClick={() => move(-1)}
                    >
                      <Icon name='back' size={15} />
                    </button>
                    <button
                      type='button'
                      className='fb-icon-button'
                      aria-label='下一张照片'
                      onClick={() => move(1)}
                    >
                      <Icon name='arrow' size={15} />
                    </button>
                  </>
                )}
                <button
                  type='button'
                  className='fb-button fb-loupe-toggle'
                  aria-pressed={loupeActive}
                  aria-keyshortcuts='Z'
                  disabled={!src}
                  onPointerDown={event => {
                    togglePointerType.current = event.pointerType
                  }}
                  onClick={event => {
                    const pointerType =
                      event.nativeEvent.pointerType ||
                      (event.detail ? togglePointerType.current : undefined)
                    togglePointerType.current = null
                    toggleLoupe(pointerType)
                  }}
                >
                  <Icon name='search' size={14} />
                  {loupeActive ? '退出放大' : '放大镜'}
                  <kbd aria-hidden='true'>Z</kbd>
                </button>
              </div>
            </div>
          </div>
          <div className='fb-film-plate' aria-live='polite'>
            <h2 id='fb-loupe-title'>{item.title || '照片预览'}</h2>
            <dl className='fb-spec'>
              {metadata
                .filter(([, value]) => value)
                .map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd
                      className={
                        ['Frame', '日期'].includes(label)
                          ? 'fb-code'
                          : undefined
                      }
                    >
                      {value}
                    </dd>
                  </div>
                ))}
            </dl>
            {item.summary && <p>{item.summary}</p>}
            {item.href && (
              <FieldLink
                href={item.href}
                className='fb-action'
                onClick={closeLightbox}
              >
                阅读完整手记
                <Icon name='arrow' size={16} />
              </FieldLink>
            )}
          </div>
        </div>
      </div>
    </FieldDialog>
  )
}
