import { dateLabel, names, postHref, textValue } from '../lib/classify'
import FieldLink from './FieldLink'

export default function EssayCard({ post }) {
  return (
    <article className='fb-essay'>
      <div className='fb-meta'>
        {dateLabel(post) && <time>{dateLabel(post)}</time>}
        {names(post.tags).map(tag => (
          <span className='fb-pill' key={tag}>
            {tag}
          </span>
        ))}
      </div>
      <h3>
        <FieldLink className='fb-stretched' href={postHref(post)}>
          {textValue(post.title) || '未命名文章'}
        </FieldLink>
      </h3>
      {textValue(post.summary) && <p className='fb-clamp'>{post.summary}</p>}
    </article>
  )
}
