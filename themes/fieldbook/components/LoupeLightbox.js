import { useState } from 'react'
import { compressImage } from '@/lib/db/notion/mapImage'
import { siteConfig } from '@/lib/config'
import { useFieldbook } from '../lib/context'
import FieldDialog from './FieldDialog'
import FieldLink from './FieldLink'
import Icon from './Icons'

export default function LoupeLightbox({ items, startIndex, trigger }) {
  const { closeLightbox } = useFieldbook()
  const [index, setIndex] = useState(startIndex)
  const item = items[index]
  const [failedSources, setFailedSources] = useState(() => new Set())
  const zoomSrc = compressImage(
    item.src,
    siteConfig('IMAGE_ZOOM_IN_WIDTH', 1600),
    88
  )
  const src = [zoomSrc, item.src, item.thumbnail].find(
    url => url && !failedSources.has(url)
  )
  const move = step =>
    setIndex(current => (current + step + items.length) % items.length)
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
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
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
            {src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={src}
                alt={item.title}
                onError={() =>
                  setFailedSources(previous => new Set([...previous, src]))
                }
              />
            ) : (
              <span className='fb-no-cover'>
                <Icon name='aperture' />
                {item.src ? '照片暂时无法载入' : '这本相册尚无封面'}
              </span>
            )}
          </div>
          <div className='fb-film-plate' aria-live='polite'>
            <h2 id='fb-loupe-title'>{item.title}</h2>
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
