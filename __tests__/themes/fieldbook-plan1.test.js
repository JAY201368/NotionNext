import { act, fireEvent, render, screen, within } from '@testing-library/react'
import ArticleView from '@/themes/fieldbook/components/ArticleView'
import BlueprintProjectCard from '@/themes/fieldbook/components/BlueprintProjectCard'
import EssayCard from '@/themes/fieldbook/components/EssayCard'
import GlassinePhotoCard from '@/themes/fieldbook/components/GlassinePhotoCard'
import { BlogSectionView } from '@/themes/fieldbook/components/SectionViews'
import { ThemeFieldbookContext } from '@/themes/fieldbook/lib/context'

jest.mock('@/components/ArticleLock', () => () => null)
jest.mock(
  '@/components/NotionPage',
  () =>
    function TestNotionPage({ post }) {
      return (
        <section id='notion-article'>
          {post.toc?.map((entry, index) => {
            const id = entry.id.replace(/-/g, '')
            return (
              <h2 key={id} className='notion-h' data-id={id}>
                <span>
                  {index === 0 && <span id={id} />}
                  <a
                    className='notion-hash-link'
                    href={'#' + id}
                    title={entry.text}
                  >
                    ↗
                  </a>
                  <span className='notion-h-title'>{entry.text}</span>
                </span>
              </h2>
            )
          })}
        </section>
      )
    }
)
jest.mock(
  '@/themes/fieldbook/components/FieldDialog',
  () =>
    function TestDialog({ children }) {
      return <div role='dialog'>{children}</div>
    }
)

const post = {
  id: 'field-notes',
  slug: 'article/field-notes',
  title: 'Field notes'
}
const prev = { slug: 'article/previous', title: 'Earlier in the field' }
const next = { slug: 'article/next', title: 'Further in the field' }
const toc = [
  { id: 'first-section', text: 'Opening notes' },
  { id: 'second-section', text: 'In the field', indentLevel: 1 },
  { id: 'third-section', text: 'Closing notes' }
]
const readingPost = { ...post, toc, blockMap: {} }

function renderInFieldbook(ui, context = {}) {
  return render(
    <ThemeFieldbookContext.Provider
      value={{
        links: { Blog: '/?tab=blog', Profile: '/article/profile' },
        openLightbox: jest.fn(),
        ...context
      }}
    >
      {ui}
    </ThemeFieldbookContext.Provider>
  )
}

describe('Fieldbook tag index', () => {
  test('counts each tag once per post, toggles an active tag and resets to all', () => {
    renderInFieldbook(
      <BlogSectionView
        posts={[
          { ...post, tags: ['notes', { name: 'notes' }, 'maps'] },
          { ...prev, tags: ['maps'] },
          next
        ]}
        pageSize={2}
        completeList
      />
    )
    const filters = within(screen.getByRole('group', { name: '按标签筛选' }))
    const [all, maps, notes] = filters.getAllByRole('button')
    expect(all).toHaveAccessibleName('全部 3')
    expect(all).toHaveAttribute('aria-pressed', 'true')
    expect(maps).toHaveAccessibleName('maps 2')
    expect(notes).toHaveAccessibleName('notes 1')
    expect(screen.getByRole('navigation', { name: '分页' })).toBeVisible()

    fireEvent.click(notes)
    expect(notes).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.queryByRole('link', { name: prev.title })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('navigation', { name: '分页' })
    ).not.toBeInTheDocument()

    fireEvent.click(notes)
    expect(all).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('link', { name: prev.title })).toBeVisible()

    fireEvent.click(maps)
    expect(maps).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(all)
    expect(maps).toHaveAttribute('aria-pressed', 'false')
    expect(all).toHaveAttribute('aria-pressed', 'true')
  })

  test('expands and collapses tags while keeping the selected tag visible', () => {
    const tags = Array.from({ length: 12 }, (_, index) => 'Tag ' + (index + 1))
    renderInFieldbook(<BlogSectionView posts={[{ ...post, tags }]} />)
    const filters = within(screen.getByRole('group', { name: '按标签筛选' }))
    const more = filters.getByRole('button', { name: '更多标签 (+2)' })
    expect(more).toHaveAttribute('aria-expanded', 'false')
    expect(filters.getAllByRole('button', { pressed: false })).toHaveLength(10)
    expect(
      filters.queryByRole('button', { name: 'Tag 12 1' })
    ).not.toBeInTheDocument()

    fireEvent.click(more)
    const collapse = filters.getByRole('button', { name: '收起' })
    expect(collapse).toHaveAttribute('aria-expanded', 'true')
    const finalTag = filters.getByRole('button', { name: 'Tag 12 1' })
    fireEvent.click(finalTag)
    fireEvent.click(collapse)
    expect(finalTag).toHaveAttribute('aria-pressed', 'true')
    expect(
      filters.queryByRole('button', { name: 'Tag 10 1' })
    ).not.toBeInTheDocument()
    expect(more).toHaveAttribute('aria-expanded', 'false')

    finalTag.focus()
    fireEvent.click(finalTag)
    expect(finalTag).not.toBeInTheDocument()
    const all = filters.getByRole('button', { name: '全部 1' })
    expect(all).toHaveAttribute('aria-pressed', 'true')
    expect(all).toHaveFocus()
  })
})

describe('Fieldbook articles', () => {
  test.each([
    ['both neighbors', prev, next, post, ['prev', 'next']],
    ['a single next neighbor', { href: '#' }, next, post, ['next']],
    ['a single previous neighbor', prev, undefined, post, ['prev']],
    ['no neighbors', undefined, null, post, []],
    ['a profile', prev, next, { ...post, slug: 'article/profile' }, []]
  ])(
    'renders loose-leaf navigation for %s',
    (_case, before, after, current, expected) => {
      renderInFieldbook(
        <ArticleView post={current} prev={before} next={after} />
      )
      const nav = screen.queryByRole('navigation', { name: '前后篇章' })
      if (!expected.length) {
        expect(nav).not.toBeInTheDocument()
        return
      }
      const links = within(nav).getAllByRole('link')
      expect(links.map(link => link.rel)).toEqual(expected)
      if (expected.includes('prev')) {
        expect(
          within(nav).getByRole('link', { name: '上一篇 ' + prev.title })
        ).toHaveAttribute('href', '/' + prev.slug)
      }
      if (expected.includes('next')) {
        expect(
          within(nav).getByRole('link', { name: '下一篇 ' + next.title })
        ).toHaveAttribute('href', '/' + next.slug)
      }
    }
  )

  test('updates both TOCs and keeps the desktop bookmark visible within its own rail', () => {
    jest.useFakeTimers()
    try {
      const { container } = renderInFieldbook(
        <ArticleView post={readingPost} />,
        { tocDrawerOpen: true }
      )
      const [desktop, mobile] = screen.getAllByRole('navigation', {
        name: '文章目录'
      })
      const sidebar = screen.getByRole('complementary')
      const article = container.querySelector('#article-wrapper')
      const rect = (top, height) => ({ top, height, bottom: top + height })
      const height = window.innerHeight + 1000
      let top = 100
      jest
        .spyOn(article, 'getBoundingClientRect')
        .mockImplementation(() => rect(top, height))
      for (const [index, heading] of screen
        .getAllByRole('heading', { level: 2 })
        .filter(node => node.dataset.id)
        .entries()) {
        jest
          .spyOn(heading, 'getBoundingClientRect')
          .mockImplementation(() => rect(top + index * 550, 32))
      }
      Object.defineProperties(sidebar, {
        clientHeight: { value: 80 },
        scrollHeight: { value: 200 }
      })
      jest.spyOn(sidebar, 'getBoundingClientRect').mockReturnValue(rect(24, 80))
      const activeLink = within(desktop).getByRole('link', {
        name: 'In the field'
      })
      jest
        .spyOn(activeLink, 'getBoundingClientRect')
        .mockReturnValue(rect(120, 30))
      act(() => jest.advanceTimersByTime(20))
      expect(
        within(desktop).getByRole('link', { name: 'Opening notes' })
      ).toHaveAttribute('aria-current', 'location')
      expect(container.querySelector('.fb-toc-progress')).toHaveTextContent(
        '0%'
      )

      top = -500
      fireEvent.scroll(window)
      act(() => jest.advanceTimersByTime(20))
      expect(activeLink).toHaveAttribute('aria-current', 'location')
      expect(
        within(mobile).getByRole('link', { name: 'In the field' })
      ).toHaveAttribute('aria-current', 'location')
      expect(container.querySelector('.fb-toc-progress')).toHaveTextContent(
        '50%'
      )
      expect(container.querySelector('.fb-toc-track span')).toHaveStyle(
        'transform: scaleX(0.5)'
      )
      expect(sidebar.scrollTop).toBe(46)

      jest.replaceProperty(window, 'scrollY', 1200)
      const pageHeight = jest.spyOn(
        document.documentElement,
        'scrollHeight',
        'get'
      )
      pageHeight.mockReturnValue(1200 + window.innerHeight)
      fireEvent.scroll(window)
      act(() => jest.advanceTimersByTime(20))
      expect(
        within(desktop).getByRole('link', { name: 'Closing notes' })
      ).toHaveAttribute('aria-current', 'location')
      expect(container.querySelector('.fb-toc-progress')).toHaveTextContent(
        '100%'
      )
    } finally {
      jest.useRealTimers()
    }
  })

  test('copies the permalink, keeps history state and clears the inline confirmation', async () => {
    jest.useFakeTimers()
    const clipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard')
    const writeText = jest.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText }
    })
    window.history.replaceState(
      { key: 'router' },
      '',
      '/article/field-notes?theme=fieldbook'
    )
    try {
      const { container } = renderInFieldbook(
        <ArticleView post={readingPost} />
      )
      const anchor = screen.getByRole('link', {
        name: '复制链接 · Opening notes'
      })
      fireEvent.click(anchor)
      await screen.findByText('已复制链接', { selector: '.fb-anchor-stamp' })

      expect(writeText).toHaveBeenCalledWith(
        window.location.origin + '/article/field-notes#firstsection'
      )
      expect(window.location.search).toBe('?theme=fieldbook')
      expect(window.location.hash).toBe('#firstsection')
      expect(window.history.state).toEqual({ key: 'router' })
      expect(
        anchor.parentElement.querySelector('.fb-anchor-stamp')
      ).toHaveTextContent('已复制链接')
      expect(screen.getByRole('status')).toHaveTextContent('已复制链接')

      act(() => jest.advanceTimersByTime(1600))
      expect(
        container.querySelector('.fb-anchor-stamp')
      ).not.toBeInTheDocument()
      expect(screen.getByRole('status')).toBeEmptyDOMElement()
    } finally {
      if (clipboard) Object.defineProperty(navigator, 'clipboard', clipboard)
      else delete navigator.clipboard
      window.history.replaceState(null, '', '/')
      jest.useRealTimers()
    }
  })
})

test('the three card media render decorative details outside their accessible names', () => {
  const { container } = renderInFieldbook(
    <>
      <EssayCard post={post} />
      <GlassinePhotoCard
        items={[
          { id: 'photo', title: 'Contact sheet', src: '/photo.jpg', tags: [] }
        ]}
        index={0}
      />
      <BlueprintProjectCard post={prev} />
    </>
  )
  expect(
    container.querySelector('.fb-essay h3 .fb-essay-arrow')
  ).toHaveAttribute('aria-hidden', 'true')
  expect(
    container.querySelector('.fb-mount .fb-photo-corners')
  ).toHaveAttribute('aria-hidden', 'true')
  expect(
    container.querySelector('.fb-project-art .fb-reg-marks')
  ).toHaveAttribute('aria-hidden', 'true')
  expect(screen.getByRole('link', { name: post.title })).toBeVisible()
  expect(
    screen.getByRole('button', { name: '查看照片 · Contact sheet' })
  ).toBeVisible()
})
