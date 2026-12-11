import { useEffect, useState } from 'react'
import { compressImage } from '@/lib/db/notion/mapImage'
import { siteConfig } from '@/lib/config'
import { useFieldbook } from '../lib/context'
import Icon from './Icons'

export default function GlassinePhotoCard({ items, index, eager = false }) {
  const { openLightbox } = useFieldbook()
  const item = items[index]
  const targetWidth = eager
    ? siteConfig('IMAGE_ZOOM_IN_WIDTH', 1600)
    : siteConfig('IMAGE_COMPRESS_WIDTH', 1080)
  const compressed = item.thumbnail
    ? compressImage(item.thumbnail, targetWidth, 82)
    : ''
  const [failed, setFailed] = useState(() => new Set())
  useEffect(() => {
    setFailed(new Set())
  }, [item.id, item.thumbnail, item.src])
  const resolvedList = [
    ...new Set([compressed, item.thumbnail, item.src].filter(Boolean))
  ]
  const activeSrc = resolvedList.find(url => !failed.has(url)) || ''

  return (
    <button
      type='button'
      className='fb-sleeve'
      aria-label={'查看照片 · ' + item.title}
      aria-haspopup='dialog'
      onClick={event => openLightbox(items, index, event.currentTarget)}
    >
      <span className='fb-mount'>
        {activeSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={activeSrc}
            alt={item.title}
            loading={eager ? 'eager' : 'lazy'}
            decoding='async'
            onError={() => setFailed(prev => new Set([...prev, activeSrc]))}
          />
        ) : (
          <span className='fb-no-cover'>
            <Icon name='aperture' />
            尚无封面
          </span>
        )}
        {activeSrc && <span className='fb-photo-corners' aria-hidden='true' />}
      </span>
      <span className='fb-photo-caption'>
        <strong>{item.title}</strong>
      </span>
      <span className='fb-stamps'>
        {item.frame && <span className='fb-code'>{item.frame}</span>}
        {item.date && <time>{item.date}</time>}
        {(item.location || item.tags[0]) && (
          <span>{item.location || item.tags[0]}</span>
        )}
      </span>
    </button>
  )
}
