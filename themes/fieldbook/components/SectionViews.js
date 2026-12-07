import { useState } from 'react'
import { siteConfig } from '@/lib/config'
import { extractPhotoItemsFromPost, names, postHref } from '../lib/classify'
import BlueprintProjectCard, { Schematic } from './BlueprintProjectCard'
import EssayCard from './EssayCard'
import FieldLink from './FieldLink'
import GlassinePhotoCard from './GlassinePhotoCard'
import Icon from './Icons'

export function SectionHeading({
  title,
  translation,
  action,
  href,
  primary = false
}) {
  const Heading = primary ? 'h1' : 'h2'
  return (
    <div className='fb-heading'>
      <Heading>
        {title}
        {translation && (
          <span className='fb-translation'> · {translation}</span>
        )}
      </Heading>
      {href && (
        <FieldLink className='fb-action' href={href}>
          {action}
          <Icon name='arrow' size={15} />
        </FieldLink>
      )}
    </div>
  )
}

export function EmptySlot({ kind }) {
  const github = siteConfig('CONTACT_GITHUB', '')
  const info = {
    portfolio: [
      '精选工程项目整理中',
      '近期开发的开源工具、Web 应用与技术架构说明正在陆续装订入册。'
    ],
    photo: [
      '摄影印样整编中',
      '新的胶片显影与日常街景影像整理完毕后，将收进本页硫酸纸相袋。'
    ],
    blog: [
      '手记正在整理',
      '新的软件工程思考与技术长文发布后，会按时间装订于此。'
    ]
  }[kind]
  return (
    <div className={'fb-empty fb-empty-' + kind}>
      {kind === 'portfolio' && <Schematic />}
      {kind === 'photo' && (
        <div className='fb-empty-sleeve' aria-hidden='true'>
          <Icon name='aperture' size={28} />
        </div>
      )}
      <h3>{info[0]}</h3>
      <p>{info[1]}</p>
      {kind === 'portfolio' && github && (
        <FieldLink className='fb-action' href={github}>
          前往 GitHub 查看公开代码
          <Icon name='external' size={14} />
        </FieldLink>
      )}
    </div>
  )
}

export function CardGrid({ kind, posts, overview = false }) {
  if (!posts.length) return <EmptySlot kind={kind} />
  if (kind === 'photo') {
    const items = posts.flatMap(extractPhotoItemsFromPost)
    const missingPockets =
      overview && items.length > 0 && items.length < 2 ? 2 - items.length : 0
    return (
      <div className='fb-photo-grid'>
        {items.map((item, index) => (
          <GlassinePhotoCard
            key={item.id || index}
            items={items}
            index={index}
            eager={index < 2}
          />
        ))}
        {Array.from({ length: missingPockets }, (_, idx) => (
          <div
            key={'pocket-' + idx}
            className='fb-sleeve fb-pocket-empty'
            aria-hidden='true'
          >
            <span className='fb-mount fb-mount-empty'>
              <span className='fb-no-cover'>
                <Icon name='aperture' size={22} />
                待归档相册
              </span>
            </span>
            <span className='fb-photo-caption'>预留相袋</span>
            <span className='fb-stamps'>
              <span>Contact Sheet</span>
            </span>
          </div>
        ))}
      </div>
    )
  }
  const Card = kind === 'portfolio' ? BlueprintProjectCard : EssayCard
  return (
    <div className={kind === 'portfolio' ? 'fb-project-grid' : 'fb-essay-grid'}>
      {posts.map(post => (
        <Card key={postHref(post) || post.id || post.title} post={post} />
      ))}
    </div>
  )
}

export function Pagination({
  page = 1,
  totalPages,
  base = '',
  first = base || '/?tab=blog'
}) {
  if (!(totalPages > 1)) return null
  const current = Number(page)
  const url = n => (n === 1 ? first : base + '/page/' + n)
  return (
    <nav className='fb-pagination' aria-label='分页'>
      {current > 1 && (
        <FieldLink href={url(current - 1)} rel='prev'>
          <Icon name='back' size={15} />
          上一页
        </FieldLink>
      )}
      <span>
        第 {current} 页 / 共 {totalPages} 页
      </span>
      {current < totalPages && (
        <FieldLink href={url(current + 1)} rel='next'>
          下一页
          <Icon name='arrow' size={15} />
        </FieldLink>
      )}
    </nav>
  )
}

function Filter({ label, choices, value, onChange }) {
  if (!choices.length) return null
  return (
    <label className='fb-filter'>
      {label}
      <select value={value} onChange={event => onChange(event.target.value)}>
        <option value=''>全部</option>
        {choices.map(name => (
          <option key={name}>{name}</option>
        ))}
      </select>
    </label>
  )
}

function SectionView({
  kind,
  posts = [],
  page = 1,
  totalPages,
  base,
  label,
  pageSize,
  completeList = false
}) {
  const [tag, setTag] = useState('')
  const isBlog = kind === 'blog'
  const titles = {
    portfolio: ['Portfolio', '作品集'],
    photo: ['Photos', '摄影相册'],
    blog: ['Blog', '技术手记']
  }
  const tags = names(posts.flatMap(post => names(post.tags)))
  const filtered = tag
    ? posts.filter(post => names(post.tags).includes(tag))
    : posts
  // A local filter searches the complete section, independent of its current page.
  const slicing = completeList && pageSize > 0 && !tag
  const pages = slicing ? Math.ceil(posts.length / pageSize) : totalPages
  const current = Math.max(1, Math.min(Number(page) || 1, pages || 1))
  const visible = slicing
    ? filtered.slice((current - 1) * pageSize, current * pageSize)
    : filtered
  return (
    <section className={'fb-section fb-section-' + kind}>
      <SectionHeading
        title={label || titles[kind][0]}
        translation={!label && titles[kind][1]}
        primary
        action='归档'
        href={isBlog ? '/archive' : undefined}
      />
      {tags.length > 0 && (
        <div className='fb-filters'>
          <Filter label='标签' choices={tags} value={tag} onChange={setTag} />
        </div>
      )}
      {posts.length > 0 && !visible.length ? (
        <p className='fb-hint'>此页没有符合条件的记录。</p>
      ) : (
        <CardGrid kind={kind} posts={visible} />
      )}
      {!tag && <Pagination page={current} totalPages={pages} base={base} />}
    </section>
  )
}

export const PortfolioSectionView = props => (
  <SectionView {...props} kind='portfolio' />
)
export const PhotosSectionView = props => (
  <SectionView {...props} kind='photo' />
)
export const BlogSectionView = props => <SectionView {...props} kind='blog' />
