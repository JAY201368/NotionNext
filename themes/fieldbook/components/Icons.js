const paths = {
  search: 'M20.5 20.5l-5-5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z',
  loupe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM9.2 11.4a3 3 0 0 1 2.2-2.2',
  sun: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  moon: 'M20.5 14A8.5 8.5 0 0 1 10 3a9 9 0 1 0 10.5 11Z',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  back: 'M20 12H5m6-6-6 6 6 6',
  external: 'M5 19 19 5M7 5h12v12',
  close: 'M6 6l12 12M6 18 18 6',
  list: 'M4 6h16M4 12h16M4 18h11',
  plus: 'M5 12h14M12 5v14',
  aperture:
    'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 3l5 9m3-5H10m10 9-5-9m-3 14-5-9m-3 5h10M4 8l5 9',
  blueprint: 'M3 5h18v14H3zM7 5v14M3 10h18m-8 0v9',
  github:
    'M8.5 20.5c-4 1-4-2-5-2.5m13.5 4v-4a3.7 3.7 0 0 0-1-2.7c3.1-.3 6-1.5 6-6.5a5 5 0 0 0-1.4-3.5 4.6 4.6 0 0 0-.1-3.5s-1.2-.4-4 1.4a14 14 0 0 0-7.5 0C6.2 1.4 5 1.8 5 1.8a4.6 4.6 0 0 0-.1 3.5A5 5 0 0 0 3.5 9c0 4.9 2.9 6.1 6 6.4a3.7 3.7 0 0 0-1 2.7V22'
}

export default function Icon({ name, size = 18, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
      focusable='false'
      {...props}
    >
      <path d={paths[name]} />
    </svg>
  )
}
