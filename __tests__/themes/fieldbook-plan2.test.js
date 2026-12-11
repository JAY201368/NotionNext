import { EventEmitter } from 'node:events'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import BinderShell from '@/themes/fieldbook/components/BinderShell'
import LoupeLightbox from '@/themes/fieldbook/components/LoupeLightbox'
import SearchOverlay, {
  SearchForm,
  SearchResults
} from '@/themes/fieldbook/components/SearchOverlay'
import { ThemeFieldbookContext } from '@/themes/fieldbook/lib/context'

let mockRouter
let mockGlobal
jest.mock('next/router', () => ({ useRouter: () => mockRouter }))
jest.mock('@/lib/global', () => ({
  ...jest.requireActual('@/lib/global'),
  useGlobal: () => mockGlobal
}))

const links = {
  Overview: '/',
  Portfolio: '/category/Portfolio',
  Blog: '/?tab=blog',
  Photos: '/category/Photos'
}
const library = [
  { slug: 'article/notes', title: 'Field notes', publishDay: '2024-02-05' },
  {
    slug: 'article/contact',
    title: 'Field photos',
    category: 'Photos',
    publishDay: '2023-11-04',
    lastEditedDate: '2025-02-21T18:00:00Z'
  },
  {
    slug: 'article/map',
    title: 'Field map',
    category: 'Portfolio',
    publishDate: '2025-01-09'
  },
  {
    slug: 'article/radio',
    title: 'Field radio',
    ext: { kind: 'portfolio' },
    publishDay: '2029-02-30'
  },
  {
    slug: 'article/profile',
    title: 'Field profile',
    type: 'Page',
    status: 'Published'
  }
]
const photos = [
  { src: '/field.jpg', title: 'Field' },
  { src: '/river.jpg', title: 'River', thumbnail: '/river-small.jpg' }
]

function renderFieldbook(ui, context = {}) {
  return render(
    <ThemeFieldbookContext.Provider value={{ library, links, ...context }}>
      {ui}
    </ThemeFieldbookContext.Provider>
  )
}

const dialogPrototype = HTMLDialogElement.prototype
const dialogMethods = Object.getOwnPropertyDescriptors(dialogPrototype)
const startViewTransition = Object.getOwnPropertyDescriptor(
  document,
  'startViewTransition'
)
const animate = Object.getOwnPropertyDescriptor(
  document.documentElement,
  'animate'
)

function restoreProperty(target, name, descriptor) {
  if (descriptor) Object.defineProperty(target, name, descriptor)
  else delete target[name]
}

beforeAll(() => {
  // jsdom exposes the dialog element but does not implement its modal methods.
  dialogPrototype.showModal = function () {
    this.setAttribute('open', '')
  }
  dialogPrototype.close = function () {
    this.removeAttribute('open')
  }
})

afterAll(() => {
  restoreProperty(dialogPrototype, 'showModal', dialogMethods.showModal)
  restoreProperty(dialogPrototype, 'close', dialogMethods.close)
})

beforeEach(() => {
  mockRouter = {
    asPath: '/',
    pathname: '/',
    query: {},
    push: jest.fn(),
    events: new EventEmitter()
  }
  mockGlobal = {
    isDarkMode: false,
    toggleDarkMode: jest.fn(() =>
      document.documentElement.classList.toggle('dark')
    )
  }
})

afterEach(() => {
  restoreProperty(document, 'startViewTransition', startViewTransition)
  restoreProperty(document.documentElement, 'animate', animate)
  document.documentElement.classList.remove('dark')
})

describe('Fieldbook optical loupe', () => {
  function renderLoupe(items = photos) {
    return renderFieldbook(<LoupeLightbox items={items} startIndex={0} />, {
      closeLightbox: jest.fn()
    })
  }

  function expectFrame(index) {
    expect(screen.getByText(`FRAME 0${index} / 02`)).toHaveAttribute(
      'aria-live',
      'polite'
    )
    expect(
      screen.getByRole('heading', { name: photos[index - 1].title })
    ).toBeVisible()
  }

  function photoGeometry(container) {
    const image = screen.getByRole('img')
    const viewport = container.querySelector('.fb-loupe-viewport')
    const rect = { left: 100, top: 60, width: 400, height: 300 }
    jest.spyOn(viewport, 'getBoundingClientRect').mockReturnValue(rect)
    jest.spyOn(image, 'getBoundingClientRect').mockReturnValue(rect)
    const naturalWidth = jest
      .spyOn(image, 'naturalWidth', 'get')
      .mockReturnValue(200)
    jest.spyOn(image, 'naturalHeight', 'get').mockReturnValue(100)
    return { viewport, image, naturalWidth }
  }

  function pointerEvent(
    target,
    type,
    { pointerType = 'mouse', pointerId = 1, isPrimary = true, ...options } = {}
  ) {
    fireEvent(
      target,
      Object.assign(new MouseEvent(type, { bubbles: true, ...options }), {
        pointerType,
        pointerId,
        isPrimary
      })
    )
  }

  test('pages in both directions with buttons and arrow keys, including wrapping', () => {
    renderLoupe()
    const dialog = screen.getByRole('dialog')
    expectFrame(1)
    fireEvent.click(screen.getByRole('button', { name: '上一张照片' }))
    expectFrame(2)
    fireEvent.click(screen.getByRole('button', { name: '下一张照片' }))
    expectFrame(1)
    fireEvent.keyDown(dialog, { key: 'ArrowRight' })
    expectFrame(2)
    fireEvent.keyDown(dialog, { key: 'ArrowLeft' })
    expectFrame(1)
  })

  test('Shift plus all four arrows nudges the lens 32px, clamps at the photo edge and leaves paging intact', () => {
    const { container } = renderLoupe()
    const { viewport } = photoGeometry(container)
    const dialog = screen.getByRole('dialog')
    const toggle = screen.getByRole('button', { name: '放大镜' })
    const lens = () => container.querySelector('.fb-loupe-lens')
    fireEvent.keyDown(dialog, { key: 'z', ctrlKey: true })
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
    fireEvent.keyDown(dialog, { key: 'Z' })
    expect(lens()).toHaveStyle({ left: '108px', top: '58px' })
    function nudge(key) {
      fireEvent.keyDown(dialog, { key, shiftKey: true })
    }
    nudge('ArrowRight')
    expect(lens()).toHaveStyle({ left: '140px', top: '58px' })
    nudge('ArrowDown')
    expect(lens()).toHaveStyle({ left: '140px', top: '90px' })
    nudge('ArrowLeft')
    nudge('ArrowUp')
    expect(lens()).toHaveStyle({ left: '108px', top: '58px' })
    for (let i = 0; i < 5; i++) nudge('ArrowUp')
    // The top of the painted image is 50px below the viewport edge.
    expect(lens()).toHaveStyle({ top: '0px' })
    expect(lens().style.backgroundPosition.split(' ')[1]).toBe('50px')
    expectFrame(1)

    fireEvent.keyDown(dialog, { key: 'ArrowRight' })
    expectFrame(2)
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
    expect(viewport).not.toHaveClass('fb-loupe-active')
    expect(lens()).not.toBeInTheDocument()
  })

  test.each(['mouse', ''])(
    'tracks a touch pointer and ignores a trailing Safari click with pointerType %p',
    pointerType => {
      const { container } = renderLoupe()
      const { viewport, image } = photoGeometry(container)
      const photo = screen.getByRole('button', { name: '检查照片 · Field' })
      const toggle = screen.getByRole('button', { name: '放大镜' })
      const lens = () => container.querySelector('.fb-loupe-lens')
      viewport.setPointerCapture = jest.fn()
      pointerEvent(toggle, 'click', { pointerType, detail: 1 })
      expect(lens()).toHaveStyle({ left: '108px', top: '58px' })
      expect(viewport).toHaveClass('fb-loupe-active')
      expect(image).toHaveAttribute('draggable', 'false')

      pointerEvent(photo, 'pointerdown', {
        pointerType: 'touch',
        clientX: 270,
        clientY: 210
      })
      expect(viewport.setPointerCapture).toHaveBeenCalledWith(1)
      expect(lens()).toHaveStyle({ left: '78px', top: '58px' })
      pointerEvent(viewport, 'pointermove', {
        pointerType: 'touch',
        clientX: 540,
        clientY: 80
      })
      expect(lens()).toHaveStyle({ left: '216px', top: '0px' })
      const parked = lens().style.backgroundPosition
      pointerEvent(viewport, 'pointerup', { pointerType: 'touch' })
      pointerEvent(viewport, 'pointerout', { pointerType: 'touch' })
      pointerEvent(photo, 'click', { pointerType, detail: 1 })
      expect(lens().style.backgroundPosition).toBe(parked)
      expect(toggle).toHaveAttribute('aria-pressed', 'true')
      expectFrame(1)
    }
  )

  test('touch-only events clamp to the painted edge and keep the lens parked after release and click', () => {
    const { container } = renderLoupe()
    const { viewport } = photoGeometry(container)
    const photo = screen.getByRole('button', { name: '检查照片 · Field' })
    const toggle = screen.getByRole('button', { name: '放大镜' })
    const lens = () => container.querySelector('.fb-loupe-lens')
    fireEvent.click(toggle)
    const start = { identifier: 1, clientX: 300, clientY: 210 }
    fireEvent.touchStart(photo, { touches: [start] })
    const end = { ...start, clientX: 100, clientY: 80 }
    fireEvent.touchMove(photo, { touches: [end] })
    expect(lens()).toHaveStyle({
      left: '0px',
      top: '0px',
      'background-position': '0px 50px'
    })
    fireEvent.touchEnd(photo, { changedTouches: [end], touches: [] })
    pointerEvent(viewport, 'pointerout', { pointerType: 'touch' })
    pointerEvent(photo, 'click', { pointerType: 'mouse', detail: 1 })
    expect(lens()).toHaveStyle({ left: '0px', top: '0px' })
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
    expectFrame(1)

    fireEvent.touchStart(photo, { touches: [start] })
    fireEvent.touchEnd(photo, { changedTouches: [start], touches: [] })
    fireEvent.click(photo, { detail: 1 })
    expect(lens()).toHaveStyle({ left: '108px', top: '58px' })
    fireEvent.click(toggle)
    expect(lens()).not.toBeInTheDocument()
    expect(viewport).not.toHaveClass('fb-loupe-active')
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
  })

  test('desktop toolbar starts the lens at center and pointer movement never enlarges the base image', () => {
    const { container } = renderLoupe()
    const { viewport } = photoGeometry(container)
    const toggle = screen.getByRole('button', { name: '放大镜' })
    const lens = () => container.querySelector('.fb-loupe-lens')
    function expectBaseSize() {
      expect(viewport).not.toHaveClass('fb-loupe-zoomed')
      expect(toggle).toHaveAttribute('aria-pressed', 'true')
    }

    fireEvent.click(toggle)
    expectBaseSize()
    expect(lens()).toHaveStyle({ left: '108px', top: '58px' })
    pointerEvent(viewport, 'pointermove', { clientX: 330, clientY: 235 })
    expectBaseSize()
    expect(lens()).toHaveStyle({ left: '138px', top: '83px' })
    pointerEvent(viewport, 'pointermove', { clientX: 330, clientY: 100 })
    expectBaseSize()
    expect(lens()).not.toBeInTheDocument()
    pointerEvent(viewport, 'pointermove', { clientX: 330, clientY: 235 })
    expect(lens()).toBeInTheDocument()
    pointerEvent(viewport, 'pointerout')
    expectBaseSize()
    expect(lens()).not.toBeInTheDocument()
  })

  test('desktop Z uses the last fine-pointer position and stays at base size', () => {
    const { container } = renderLoupe()
    const { viewport } = photoGeometry(container)
    const toggle = screen.getByRole('button', { name: '放大镜' })
    pointerEvent(viewport, 'pointermove', { clientX: 330, clientY: 235 })
    expect(container.querySelector('.fb-loupe-lens')).not.toBeInTheDocument()
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Z' })
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
    expect(viewport).not.toHaveClass('fb-loupe-zoomed')
    expect(container.querySelector('.fb-loupe-lens')).toHaveStyle({
      left: '138px',
      top: '83px'
    })
  })

  test('shows the optical lens once an image finishes loading', () => {
    const { container } = renderLoupe()
    const { viewport, image, naturalWidth } = photoGeometry(container)
    naturalWidth.mockReturnValue(0)
    const toggle = screen.getByRole('button', { name: '放大镜' })
    pointerEvent(toggle, 'click', { pointerType: 'pen', detail: 1 })
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
    expect(viewport).not.toHaveClass('fb-loupe-zoomed')
    expect(container.querySelector('.fb-loupe-lens')).not.toBeInTheDocument()
    naturalWidth.mockReturnValue(200)
    fireEvent.load(image)
    expect(container.querySelector('.fb-loupe-lens')).toHaveStyle({
      left: '108px',
      top: '58px'
    })
    expect(viewport).not.toHaveClass('fb-loupe-zoomed')
  })

  test('renders the engraved film loupe barrel and recessed glass inside the lens', () => {
    const { container } = renderLoupe()
    photoGeometry(container)
    fireEvent.click(screen.getByRole('button', { name: '放大镜' }))

    const lens = container.querySelector('.fb-loupe-lens')
    const barrel = lens.querySelector('svg.fb-loupe-barrel')
    const engraving = barrel.querySelector('textPath')
    const arc = document.getElementById(engraving.getAttribute('href').slice(1))

    expect(barrel).toHaveAttribute('viewBox', '0 0 184 184')
    expect(barrel).toHaveAttribute('aria-hidden', 'true')
    expect(barrel).toHaveAttribute('focusable', 'false')
    expect(engraving).toHaveTextContent('FIELDBOOK · 2.2×')
    expect(barrel.querySelector('defs')).toContainElement(arc)
    expect(lens.querySelector('.fb-loupe-glass')).toHaveAttribute(
      'aria-hidden',
      'true'
    )
  })

  test('changes frames on horizontal single-touch swipes and ignores other gestures', () => {
    const { container } = renderLoupe()
    const stage = container.querySelector('.fb-loupe-photo')
    const start = { identifier: 1, clientX: 120, clientY: 40 }
    function swipe(dx, dy) {
      fireEvent.touchStart(stage, { touches: [start] })
      fireEvent.touchEnd(stage, {
        changedTouches: [{ ...start, clientX: 120 + dx, clientY: 40 + dy }],
        touches: []
      })
    }
    swipe(-47, 0)
    swipe(-60, 60)
    expectFrame(1)
    fireEvent.touchStart(stage, { touches: [start] })
    fireEvent.touchStart(stage, {
      touches: [start, { ...start, identifier: 2 }]
    })
    fireEvent.touchEnd(stage, {
      changedTouches: [{ ...start, clientX: 10 }],
      touches: []
    })
    expectFrame(1)
    swipe(-48, 12)
    expectFrame(2)
    const toggle = screen.getByRole('button', { name: '放大镜' })
    fireEvent.click(toggle)
    swipe(60, 0)
    expectFrame(2)
    fireEvent.click(toggle)
    swipe(60, 0)
    expectFrame(1)
  })

  test('mouse clicks on the photo toggle the lens at the clicked point', () => {
    const { container } = renderLoupe()
    photoGeometry(container)
    const photo = screen.getByRole('button', { name: '检查照片 · Field' })
    pointerEvent(photo, 'click', { detail: 1, clientX: 330, clientY: 235 })
    expect(container.querySelector('.fb-loupe-lens')).toHaveStyle({
      left: '138px',
      top: '83px'
    })
    pointerEvent(photo, 'click', { detail: 1, clientX: 330, clientY: 235 })
    expect(photo).toHaveAttribute('aria-pressed', 'false')
    expect(container.querySelector('.fb-loupe-lens')).not.toBeInTheDocument()
  })

  test('samples the painted image at 2.2×, clamps the lens and resets on source failure', () => {
    const { container } = renderLoupe([photos[1]])
    const { image } = photoGeometry(container)
    fireEvent.click(screen.getByRole('button', { name: '检查照片 · River' }), {
      detail: 1,
      clientX: 130,
      clientY: 145
    })
    const lens = container.querySelector('.fb-loupe-lens')
    expect(lens).toHaveAttribute('aria-hidden', 'true')
    expect(lens).toHaveStyle({
      left: '0px',
      top: '0px',
      width: '184px',
      height: '184px',
      'background-position': '-36px 8px'
    })
    const [width, height] = lens.style.backgroundSize.split(' ').map(parseFloat)
    expect(width).toBeCloseTo(880)
    expect(height).toBeCloseTo(440)

    const toggle = screen.getByRole('button', { name: '退出放大' })
    fireEvent.error(image)
    const thumbnail = screen.getByRole('img', { name: 'River' })
    expect(thumbnail).toHaveAttribute('src', '/river-small.jpg')
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
    expect(container.querySelector('.fb-loupe-lens')).not.toBeInTheDocument()
    fireEvent.error(thumbnail)
    expect(toggle).toBeDisabled()
    expect(screen.getByText('照片暂时无法载入')).toBeVisible()
  })

  test('preserves native dialog dismissal, scroll lock and focus restoration', () => {
    function Viewer() {
      const [trigger, setTrigger] = useState(null)
      return (
        <ThemeFieldbookContext.Provider
          value={{ closeLightbox: () => setTrigger(null) }}
        >
          <button onClick={event => setTrigger(event.currentTarget)}>
            查看相册
          </button>
          {trigger && (
            <LoupeLightbox items={photos} startIndex={0} trigger={trigger} />
          )}
        </ThemeFieldbookContext.Provider>
      )
    }
    render(<Viewer />)
    const trigger = screen.getByRole('button', { name: '查看相册' })
    fireEvent.click(trigger)
    const dialog = screen.getByRole('dialog')
    screen.getByRole('button', { name: '关闭照片预览' }).focus()
    expect(document.body.style.overflow).toBe('hidden')
    fireEvent(dialog, new Event('cancel', { cancelable: true }))
    expect(dialog).not.toBeInTheDocument()
    expect(document.body.style.overflow).toBe('')
    expect(trigger).toHaveFocus()
  })
})

describe('Fieldbook keyboard search', () => {
  function openSearch() {
    const closeSearch = jest.fn()
    const result = renderFieldbook(<SearchOverlay posts={library} />, {
      closeSearch
    })
    const input = screen.getByRole('combobox', { name: '搜索关键词' })
    expect(input).toHaveFocus()
    fireEvent.change(input, { target: { value: 'Field' } })
    return { ...result, input, closeSearch }
  }

  test('walks and wraps grouped results in display order while focus stays on the input', () => {
    const { input } = openSearch()
    const list = screen.getByRole('listbox', { name: '搜索结果' })
    const options = within(list).getAllByRole('option')
    expect(input).toHaveAttribute('aria-controls', list.id)
    expect(options.map(option => option.textContent)).toEqual([
      'Field map',
      'Field radio',
      'Field photos',
      'Field notes'
    ])
    function select(key, index) {
      fireEvent.keyDown(input, { key })
      expect(input).toHaveAttribute('aria-activedescendant', options[index].id)
      expect(input).toHaveFocus()
      expect(within(list).getByRole('option', { selected: true })).toBe(
        options[index]
      )
      expect(options[index]).toHaveClass('fb-result-active')
    }
    expect(input).not.toHaveAttribute('aria-activedescendant')
    select('ArrowUp', 3)
    select('ArrowDown', 0)
    select('ArrowDown', 1)
    select('ArrowDown', 2)
    select('ArrowUp', 1)
    select('ArrowUp', 0)
    select('ArrowUp', 3)
  })

  test('opens the highlighted result with preview parameters on Enter', async () => {
    mockRouter.query = { theme: 'fieldbook', mode: 'dark' }
    const { input, closeSearch } = openSearch()
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    await userEvent.keyboard('{Enter}')
    expect(closeSearch).toHaveBeenCalledTimes(1)
    expect(mockRouter.push).toHaveBeenCalledTimes(1)
    expect(mockRouter.push).toHaveBeenCalledWith(
      '/article/map?theme=fieldbook&mode=dark'
    )
  })

  test('resets selection on typing and submits the query with no active result', async () => {
    const { input, closeSearch } = openSearch()
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    fireEvent.change(input, { target: { value: 'Field notes' } })
    expect(input).not.toHaveAttribute('aria-activedescendant')
    expect(screen.getByRole('option')).toHaveAttribute('aria-selected', 'false')
    await userEvent.keyboard('{Enter}')
    expect(closeSearch).toHaveBeenCalledTimes(1)
    expect(mockRouter.push).toHaveBeenCalledWith('/search?s=Field%20notes')
  })

  test('scrolls only the search panel to reveal a selected result', () => {
    const { container, input } = openSearch()
    const panel = container.querySelector('.fb-search-panel')
    const result = screen.getByRole('option', { name: 'Field notes' })
    const scrollWindow = jest
      .spyOn(window, 'scrollTo')
      .mockImplementation(() => {})
    Object.defineProperty(panel, 'clientHeight', { value: 200 })
    jest
      .spyOn(panel, 'getBoundingClientRect')
      .mockReturnValue({ top: 20, bottom: 220 })
    jest
      .spyOn(result, 'getBoundingClientRect')
      .mockReturnValue({ top: 260, bottom: 290 })
    fireEvent.keyDown(input, { key: 'ArrowUp' })
    expect(panel.scrollTop).toBe(70)
    expect(scrollWindow).not.toHaveBeenCalled()
  })

  test('closes a populated search on Escape before the browser clears the field', () => {
    const { input, closeSearch } = openSearch()
    expect(fireEvent.keyDown(input, { key: 'Escape' })).toBe(false)
    expect(closeSearch).toHaveBeenCalledTimes(1)
    expect(mockRouter.push).not.toHaveBeenCalled()
  })

  test('preserves the standalone search form and results as ordinary input and links', async () => {
    render(
      <>
        <SearchForm value='Field' onChange={jest.fn()} />
        <SearchResults posts={library} query='Field' count={8} />
      </>
    )
    expect(screen.getByRole('status')).toHaveTextContent('找到 8 条记录')
    expect(screen.getByRole('link', { name: 'Field map' })).toHaveAttribute(
      'href',
      '/article/map'
    )
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    screen.getByRole('searchbox').focus()
    await userEvent.keyboard('{Enter}')
    expect(mockRouter.push).toHaveBeenCalledWith('/search?s=Field')
  })
})

describe('Fieldbook binder', () => {
  function renderBinder(context = {}) {
    return renderFieldbook(
      <BinderShell>
        <p>Field notes</p>
      </BinderShell>,
      context
    )
  }

  test('opens the index with actual pillar counts, routes, update date and RSS', () => {
    const openSearch = jest.fn()
    renderBinder({ openSearch })
    const trigger = screen.getByRole('button', {
      name: '手账索引 · 共 5 条记录'
    })
    expect(trigger).toHaveTextContent('LOG · 05')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(trigger)
    const card = screen.getByRole('region', { name: '活页本索引概览' })
    const index = within(card)
    expect(trigger).toHaveAttribute('aria-controls', card.id)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(index.getByText('5 条')).toBeVisible()
    expect(
      index.getByRole('link', { name: 'Portfolio · 作品集 2' })
    ).toHaveAttribute('href', links.Portfolio)
    expect(
      index.getByRole('link', { name: 'Blog · 技术手记 1' })
    ).toHaveAttribute('href', links.Blog)
    expect(
      index.getByRole('link', { name: 'Photos · 照片集 1' })
    ).toHaveAttribute('href', links.Photos)
    expect(index.getByText('2025-02-21')).toHaveAttribute(
      'datetime',
      '2025-02-21'
    )
    expect(index.getByRole('link', { name: 'RSS 订阅' })).toHaveAttribute(
      'href',
      '/rss/feed.xml'
    )
    fireEvent.click(index.getByRole('button', { name: /快速检索/ }))
    expect(card).not.toBeInTheDocument()
    expect(openSearch).toHaveBeenCalledWith(
      screen.getByRole('button', { name: '搜索活页' })
    )
  })

  test('dismisses the card on Escape, outside pointer down and route navigation', () => {
    renderBinder()
    const trigger = screen.getByRole('button', { name: /手账索引/ })
    const windowKeyDown = jest.fn()
    window.addEventListener('keydown', windowKeyDown, { once: true })
    try {
      fireEvent.click(trigger)
      const card = screen.getByRole('region', { name: '活页本索引概览' })
      const row = within(card).getByRole('link', { name: /作品集/ })
      row.focus()
      fireEvent.pointerDown(row)
      expect(card).toBeVisible()
      fireEvent.keyDown(row, { key: 'Escape' })
      expect(trigger).toHaveFocus()
      expect(trigger).toHaveAttribute('aria-expanded', 'false')
      expect(card).not.toBeInTheDocument()
      expect(windowKeyDown).not.toHaveBeenCalled()

      fireEvent.click(trigger)
      fireEvent.pointerDown(screen.getByRole('main'))
      expect(trigger).toHaveAttribute('aria-expanded', 'false')

      fireEvent.click(trigger)
      act(() => {
        mockRouter.events.emit('routeChangeStart', '/archive')
      })
      expect(trigger).toHaveAttribute('aria-expanded', 'false')
    } finally {
      window.removeEventListener('keydown', windowKeyDown)
    }
  })

  test('omits the update row when all dates are invalid', () => {
    renderBinder({ library: [library[3]] })
    fireEvent.click(screen.getByRole('button', { name: /手账索引/ }))
    expect(screen.queryByText('最近更新')).not.toBeInTheDocument()
  })

  test('normalizes unpadded Notion day labels for the latest update', () => {
    renderBinder({
      library: [{ ...library[0], lastEditedDay: '2025-3-2' }, library[1]]
    })
    fireEvent.click(screen.getByRole('button', { name: /手账索引/ }))
    expect(screen.getByText('2025-03-02')).toHaveAttribute('datetime', '2025-03-02')
  })

  test('toggles the theme when view transitions are unavailable', () => {
    delete document.startViewTransition
    renderBinder()
    fireEvent.click(screen.getByRole('button', { name: '切换至深色模式' }))
    expect(mockGlobal.toggleDarkMode).toHaveBeenCalledTimes(1)
    expect(document.documentElement).toHaveClass('dark')
  })

  test('reveals the new theme from the theme button center when supported', async () => {
    const animate = jest.fn()
    document.documentElement.animate = animate
    const start = jest.fn(update => {
      expect(document.documentElement).not.toHaveClass('dark')
      update()
      return { ready: Promise.resolve() }
    })
    document.startViewTransition = start
    renderBinder()
    const toggle = screen.getByRole('button', { name: '切换至深色模式' })
    jest
      .spyOn(toggle, 'getBoundingClientRect')
      .mockReturnValue({ left: 100, top: 84, width: 40, height: 32 })
    await act(() => {
      fireEvent.click(toggle)
      return Promise.resolve()
    })
    const radius = Math.hypot(window.innerWidth - 120, window.innerHeight - 100)
    expect(start).toHaveBeenCalledTimes(1)
    expect(mockGlobal.toggleDarkMode).toHaveBeenCalledTimes(1)
    expect(document.documentElement).toHaveClass('dark')
    expect(animate).toHaveBeenCalledWith(
      {
        clipPath: [
          'circle(0px at 120px 100px)',
          `circle(${radius}px at 120px 100px)`
        ]
      },
      {
        duration: 320,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        pseudoElement: '::view-transition-new(root)'
      }
    )
  })

  test('skips view transitions with reduced motion and tolerates an aborted reveal', async () => {
    const reducedMotion = jest
      .spyOn(window, 'matchMedia')
      .mockReturnValue({ matches: true })
    const start = jest.fn(update => {
      update()
      return { ready: Promise.reject(new Error('Transition skipped')) }
    })
    document.startViewTransition = start
    renderBinder()
    const toggle = screen.getByRole('button', { name: '切换至深色模式' })
    fireEvent.click(toggle)
    expect(start).not.toHaveBeenCalled()
    expect(document.documentElement).toHaveClass('dark')
    reducedMotion.mockReturnValue({ matches: false })
    await act(() => {
      fireEvent.click(toggle)
      return Promise.resolve()
    })
    expect(start).toHaveBeenCalledTimes(1)
    expect(mockGlobal.toggleDarkMode).toHaveBeenCalledTimes(2)
    expect(document.documentElement).not.toHaveClass('dark')
  })

  test('applies the sheet entrance only when the route changes beyond a hash', () => {
    const view = <BinderShell>Field notes</BinderShell>
    const { rerender } = renderFieldbook(view)
    const sheet = () => screen.getByRole('main').firstElementChild
    const initialSheet = sheet()
    expect(initialSheet).not.toHaveClass('fb-page-enter')
    function navigate(asPath) {
      mockRouter.asPath = asPath
      rerender(
        <ThemeFieldbookContext.Provider value={{ library, links }}>
          <BinderShell>Field notes</BinderShell>
        </ThemeFieldbookContext.Provider>
      )
    }
    navigate('/#fb-main')
    expect(sheet()).toBe(initialSheet)
    expect(sheet()).not.toHaveClass('fb-page-enter')
    navigate('/?tab=blog')
    expect(sheet()).not.toBe(initialSheet)
    expect(sheet()).toHaveClass('fb-page-enter')
    const blogSheet = sheet()
    navigate('/?tab=blog')
    expect(sheet()).toBe(blogSheet)
    expect(sheet()).toHaveClass('fb-page-enter')
  })
})
