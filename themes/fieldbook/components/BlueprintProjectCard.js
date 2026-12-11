import { useState } from 'react'
import { compressImage } from '@/lib/db/notion/mapImage'
import { siteConfig } from '@/lib/config'
import { getPostExt, names, postHref, textValue } from '../lib/classify'
import FieldLink from './FieldLink'
import Icon from './Icons'

export function Schematic() {
  return (
    <svg
      className='fb-drawing'
      viewBox='0 0 160 108'
      aria-hidden='true'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.1'
      strokeLinejoin='round'
    >
      <g opacity='.45' strokeDasharray='3 4'>
        <path d='M12 64h136M79 5v92' />
      </g>
      <path d='m36 38 44-21 44 21-44 22zM36 38v8l44 22 44-22v-8M80 60v8m-44-15 44 22 44-22M36 60l44 22 44-22' />
      <path
        opacity='.55'
        d='M29 81v14m101-14v14M28 91h102m-101 3 6-6m89 6 6-6M18 32v34m-4-31 8-4m-8 36 8-4'
      />
    </svg>
  )
}

export function ProjectLinks({ ext }) {
  const customLinks = Array.isArray(ext.links)
    ? ext.links.map(item => [
        textValue(item?.label || item?.name),
        item?.url || item?.href
      ])
    : []
  const entries = [
    ['Repository', ext.github],
    ['Homepage', ext.homepage],
    ['Live Demo', ext.demo],
    ['小红书', ext.xhs || ext.xiaohongshu],
    ...customLinks
  ].filter(([label, url]) => label && /^https?:\/\//i.test(textValue(url)))
  if (!entries.length) return null
  return (
    <div className='fb-project-links'>
      {entries.map(([label, href]) => (
        <FieldLink
          key={`${label}-${href}`}
          href={href}
          onClick={event => event.stopPropagation()}
        >
          {label}
          <Icon name='external' size={13} />
        </FieldLink>
      ))}
    </div>
  )
}

export default function BlueprintProjectCard({ post }) {
  const ext = getPostExt(post)
  const rawImage = textValue(
    ext.diagram || post.pageCoverThumbnail || post.pageCover
  )
  const compressed = rawImage
    ? compressImage(rawImage, siteConfig('IMAGE_COMPRESS_WIDTH', 800), 82)
    : ''
  const [failed, setFailed] = useState(() => new Set())
  const activeImage =
    [compressed, rawImage].filter(Boolean).find(url => !failed.has(url)) || ''
  const tech = names(ext.tech || post.tags).join(' · ')
  return (
    <article className='fb-project'>
      <div className='fb-project-art'>
        {activeImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={activeImage}
            alt={textValue(post.title)}
            loading='lazy'
            decoding='async'
            onError={() =>
              setFailed(prev => new Set([...prev, activeImage]))
            }
          />
        ) : (
          <Schematic />
        )}
        <span className='fb-reg-marks' aria-hidden='true' />
      </div>
      <div className='fb-project-copy'>
        <div className='fb-card-title'>
          <h3>
            <FieldLink href={postHref(post)} className='fb-stretched'>
              {textValue(post.title) || '未命名项目'}
            </FieldLink>
          </h3>
          {textValue(ext.status) && (
            <span className='fb-seal'>{textValue(ext.status)}</span>
          )}
        </div>
        {textValue(post.summary) && <p className='fb-clamp'>{post.summary}</p>}
        <dl className='fb-spec'>
          <dt>Tech</dt>
          <dd>{tech || '未填写'}</dd>
          <dt>Scope</dt>
          <dd>{textValue(ext.scope) || '未填写'}</dd>
        </dl>
        <ProjectLinks ext={ext} />
      </div>
    </article>
  )
}
