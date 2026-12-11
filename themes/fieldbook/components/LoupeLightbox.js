import { useId, useRef, useState } from 'react'
import { compressImage } from '@/lib/db/notion/mapImage'
import { siteConfig } from '@/lib/config'
import { useFieldbook } from '../lib/context'
import FieldDialog from './FieldDialog'
import FieldLink from './FieldLink'
import Icon from './Icons'

const LENS_DIAMETER = 184
const MAGNIFICATION = 2.2
const LENS_STEPS = {
  ArrowLeft: [-32, 0],
  ArrowRight: [32, 0],
  ArrowUp: [0, -32],
  ArrowDown: [0, 32]
}

const isFinePointer = type => type === 'mouse' || type === 'pen'

function paintedImageRect(image) {
  if (!image?.naturalWidth || !image.naturalHeight) return null
  const box = image.getBoundingClientRect()
  const scale = Math.min(
    box.width / image.naturalWidth,
    box.height / image.naturalHeight
  )
  if (!scale) return null
  const width = image.naturalWidth * scale
  const height = image.naturalHeight * scale
  return {
    width,
    height,
    originX: box.left + (box.width - width) / 2,
    originY: box.top + (box.height - height) / 2
  }
}

function lensAt({ clientX, clientY }, image, viewport, { clamp = false } = {}) {
  const rect = paintedImageRect(image)
  if (!rect) return null
  const { width, height, originX, originY } = rect
  let x = clientX - originX
  let y = clientY - originY
  if (clamp) {
    x = Math.max(0, Math.min(x, width))
    y = Math.max(0, Math.min(y, height))
  } else if (x < 0 || x > width || y < 0 || y > height) {
    return null
  }

  const frame = viewport.getBoundingClientRect()
  const diameter = Math.min(LENS_DIAMETER, frame.width, frame.height)
  const cursorX = originX + x - frame.left
  const cursorY = originY + y - frame.top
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
    backgroundPosition: `${cursorX - left - x * MAGNIFICATION}px ${cursorY - top - y * MAGNIFICATION}px`,
    point: { x, y }
  }
}

function LoupeBarrel() {
  const id = useId()
  const metal = `fb-loupe-barrel-metal-${id}`
  const chamfer = `fb-loupe-barrel-chamfer-${id}`
  const arc = `fb-loupe-barrel-arc-${id}`

  return (
    <svg
      className='fb-loupe-barrel'
      viewBox='0 0 184 184'
      aria-hidden='true'
      focusable='false'
    >
      <defs>
        <linearGradient id={metal} x2='75%' y2='100%'>
          <stop stopColor='#555e59' />
          <stop offset='.3' stopColor='#3a413e' />
          <stop offset='.7' stopColor='#232826' />
          <stop offset='1' stopColor='#343b37' />
        </linearGradient>
        <linearGradient id={chamfer} x2='80%' y2='100%'>
          <stop stopColor='var(--fb-loupe-nickel)' />
          <stop offset='.38' stopColor='#838b82' />
          <stop offset='.72' stopColor='#232826' />
          <stop offset='1' stopColor='#656e67' />
        </linearGradient>
        <path id={arc} d='M20 92a72 72 0 0 0 144 0' />
      </defs>
      <g transform='translate(92 92)' fill='none'>
        <circle r='70' stroke={`url(#${metal})`} strokeWidth='12' />
        <circle
          r='74.2'
          stroke='#111714'
          strokeOpacity='.66'
          strokeWidth='2.2'
          strokeDasharray='1 1'
          pathLength='240'
        />
        <circle r='75.5' stroke={`url(#${chamfer})`} />
        <circle r='72.5' stroke='#101613' strokeOpacity='.6' strokeWidth='.65' />
        <circle r='71.7' stroke='#b8bfb7' strokeOpacity='.23' strokeWidth='.5' />
        <circle r='66.4' stroke={`url(#${chamfer})`} strokeWidth='.9' />
        <circle r='64.6' stroke='#101613' strokeWidth='1.2' />
      </g>
      <text fontSize='6.4' letterSpacing='.16em' textAnchor='middle'>
        <textPath href={`#${arc}`} startOffset='50%'>
          {`FIELDBOOK · ${MAGNIFICATION}×`}
        </textPath>
      </text>
    </svg>
  )
}

export default function LoupeLightbox({ items, startIndex, trigger }) {
  const { closeLightbox } = useFieldbook()
  const [index, setIndex] = useState(startIndex)
  const item = items[index] || {}
  const [failedSources, setFailedSources] = useState(() => new Set())
  const [loupeActive, setLoupeActive] = useState(false)
  const [lens, setLens] = useState(null)
  const imageRef = useRef(null)
  const viewportRef = useRef(null)
  const imagePointerType = useRef(null)
  const lastPointerRef = useRef(null)
  const lastTouchInteractionRef = useRef(-Infinity)
  const touchPointerIds = useRef(new Set())
  const touchStart = useRef(null)
  const zoomSrc = compressImage(
    item.src,
    siteConfig('IMAGE_ZOOM_IN_WIDTH', 1600),
    88
  )
  const src = [zoomSrc, item.src, item.thumbnail].find(
    url => url && !failedSources.has(url)
  )
  const canSwipe = items.length > 1 && !loupeActive
  const { point: lensPoint, ...lensStyle } = lens || {}

  function resetLoupe() {
    setLoupeActive(false)
    setLens(null)
    touchStart.current = null
    touchPointerIds.current.clear()
  }

  function move(step) {
    if (items.length < 2) return
    resetLoupe()
    setIndex(current => (current + step + items.length) % items.length)
  }

  function placeInitialLens(pointer = lastPointerRef.current) {
    const image = imageRef.current
    const viewport = viewportRef.current
    const rect = paintedImageRect(image)
    if (!rect) return
    const center = {
      clientX: rect.originX + rect.width / 2,
      clientY: rect.originY + rect.height / 2
    }
    setLens(
      (pointer && lensAt(pointer, image, viewport)) ||
        lensAt(center, image, viewport)
    )
  }

  function toggleLoupe(pointer) {
    if (!src) return
    if (loupeActive) {
      resetLoupe()
    } else {
      touchStart.current = null
      setLoupeActive(true)
      placeInitialLens(pointer)
    }
  }

  function moveTouchLens(point) {
    setLens(
      lensAt(point, imageRef.current, viewportRef.current, { clamp: true })
    )
  }

  function handleViewportTouch(event) {
    lastTouchInteractionRef.current = Date.now()
    if (loupeActive && event.touches.length === 1)
      moveTouchLens(event.touches[0])
  }

  function handlePointerDown(event) {
    if (event.pointerType !== 'touch') return
    lastTouchInteractionRef.current = Date.now()
    if (!loupeActive) return
    touchPointerIds.current.add(event.pointerId)
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId)
    } catch {
      // Touch events still track the gesture if pointer capture is unavailable.
    }
    if (event.isPrimary !== false && touchPointerIds.current.size === 1)
      moveTouchLens(event)
  }

  function handlePointerMove(event) {
    if (event.pointerType === 'touch') {
      if (
        loupeActive &&
        event.isPrimary !== false &&
        touchPointerIds.current.size <= 1
      ) {
        lastTouchInteractionRef.current = Date.now()
        moveTouchLens(event)
      }
      return
    }
    if (!isFinePointer(event.pointerType)) return
    const pointer = { clientX: event.clientX, clientY: event.clientY }
    lastPointerRef.current = pointer
    if (loupeActive)
      setLens(lensAt(pointer, imageRef.current, event.currentTarget))
  }

  function endTouchPointer(event) {
    if (event.pointerType !== 'touch') return
    lastTouchInteractionRef.current = Date.now()
    touchPointerIds.current.delete(event.pointerId)
  }

  function endViewportTouch(event) {
    lastTouchInteractionRef.current = Date.now()
    if (!event.touches.length) touchPointerIds.current.clear()
  }

  function handleKeyDown(event) {
    const step = LENS_STEPS[event.key]
    if (loupeActive && event.shiftKey && step) {
      event.preventDefault()
      const image = imageRef.current
      const rect = paintedImageRect(image)
      if (!rect) return
      const { x, y } = lensPoint || { x: rect.width / 2, y: rect.height / 2 }
      const pointer = {
        clientX: rect.originX + x + step[0],
        clientY: rect.originY + y + step[1]
      }
      setLens(lensAt(pointer, image, viewportRef.current, { clamp: true }))
    } else if (
      !event.shiftKey &&
      (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
    ) {
      event.preventDefault()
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
                    'fb-loupe-viewport' +
                    (loupeActive ? ' fb-loupe-active' : '')
                  }
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={endTouchPointer}
                  onPointerCancel={endTouchPointer}
                  onLostPointerCapture={endTouchPointer}
                  onPointerLeave={event => {
                    if (!isFinePointer(event.pointerType)) return
                    lastPointerRef.current = null
                    setLens(null)
                  }}
                  onTouchStart={handleViewportTouch}
                  onTouchMove={handleViewportTouch}
                  onTouchEnd={endViewportTouch}
                  onTouchCancel={endViewportTouch}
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
                      const pointerType = imagePointerType.current
                      imagePointerType.current = null
                      if (
                        event.nativeEvent.pointerType === 'touch' ||
                        pointerType === 'touch' ||
                        Date.now() - lastTouchInteractionRef.current < 500
                      )
                        return
                      toggleLoupe(event.detail ? event : undefined)
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      key={src}
                      ref={imageRef}
                      src={src}
                      alt={item.title}
                      draggable={false}
                      onLoad={() => {
                        if (loupeActive) placeInitialLens()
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
                      className='fb-loupe-mount'
                      style={{ width: lensStyle.width }}
                    >
                      <span
                        className='fb-loupe-lens'
                        aria-hidden='true'
                        style={{
                          ...lensStyle,
                          backgroundImage: `url(${JSON.stringify(src)})`
                        }}
                      >
                        <span className='fb-loupe-glass' aria-hidden='true' />
                        <LoupeBarrel />
                      </span>
                    </span>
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
                  aria-keyshortcuts={
                    loupeActive
                      ? 'Z Shift+ArrowLeft Shift+ArrowRight Shift+ArrowUp Shift+ArrowDown'
                      : 'Z'
                  }
                  disabled={!src}
                  onClick={() => toggleLoupe()}
                >
                  <Icon name='loupe' size={14} />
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
