import Link from 'next/link'
import { useRouter } from 'next/router'

// Keep only explicit destination parameters and the two preview preferences.
export function previewHref(href, query = {}) {
  const url = new URL(href, 'https://fieldbook.invalid')
  for (const key of ['theme', 'mode']) {
    if (typeof query[key] === 'string' && !url.searchParams.has(key)) {
      url.searchParams.set(key, query[key])
    }
  }
  return url.pathname + url.search + url.hash
}

export default function FieldLink({ href, children, ...props }) {
  const router = useRouter()
  if (typeof href !== 'string' || !href.trim())
    return <span className={props.className}>{children}</span>
  if (/^(https?:)?\/\//i.test(href)) {
    return (
      <a {...props} href={href} target='_blank' rel='noopener noreferrer'>
        {children}
      </a>
    )
  }
  if (/^(mailto:|tel:|#)/i.test(href))
    return (
      <a {...props} href={href}>
        {children}
      </a>
    )
  if (!href.startsWith('/') || /[\\\u0000-\u001f]/.test(href))
    return <span className={props.className}>{children}</span>
  if (href === '/rss/feed.xml') {
    return (
      <a
        {...props}
        href={(router.basePath || '') + previewHref(href, router.query)}
      >
        {children}
      </a>
    )
  }
  return (
    <Link {...props} href={previewHref(href, router.query)}>
      {children}
    </Link>
  )
}
