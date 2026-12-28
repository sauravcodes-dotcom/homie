/* One drawn icon set for the whole site: 24px grid, 1.8 stroke, square caps where the
   world is masonry. Replaces the unicode glyphs (check marks, stars, arrows) that used to
   stand in for icons. */

const PATHS = {
  check: 'M4.5 12.5l4.5 4.5 10.5-11',
  x: 'M6 6l12 12M18 6 6 18',
  arrow: 'M4 12h15M13 6l6 6-6 6',
  back: 'M20 12H5M11 6l-6 6 6 6',
  search: 'M10.5 17.5a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5',
  star: 'M12 3.2l2.6 5.5 6 .8-4.4 4.1 1.1 6L12 16.8l-5.3 2.8 1.1-6L3.4 9.5l6-.8z',
  walk: 'M13 4.5a1.5 1.5 0 1 0 0-.01M10 21l2-6 3 3v3M9 11l3-3 3 2 3 1M12 8l-1 5',
  bed: 'M3 18V7M3 13h18v5M21 18v-3a3 3 0 0 0-3-3h-7v3M6.5 11.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3',
  key: 'M14.5 9.5a4 4 0 1 1-1.2-2.8M13.3 6.7 20 13.4M17 10.4l2 2M15 12.4l1.5 1.5',
  door: 'M5 21V4.5L14 3v18M14 3h5v18M3 21h18M11 12.5v1',
  people: 'M9 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 11zM3 20a6 6 0 0 1 12 0M16.5 11a2.7 2.7 0 1 0 0-5.4M16.5 14a5 5 0 0 1 4.5 5',
  shield: 'M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z',
  flag: 'M5 21V4M5 4h12l-2.5 4L17 12H5',
  chat: 'M4 5h16v11H9l-5 4z',
  map: 'M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5zM9 4v13M15 6.5v13',
  pin: 'M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21zM12 12.3a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6',
  building: 'M4 21V6l8-3 8 3v15M4 21h16M9 21v-4h6v4M8 9h1M8 13h1M15 9h1M15 13h1',
  heart: 'M12 20s-7.5-4.6-9-9.5C2 7 4.3 4.5 7.3 4.5c2 0 3.5 1 4.7 2.7 1.2-1.7 2.7-2.7 4.7-2.7 3 0 5.3 2.5 4.3 6C20.5 15.4 12 20 12 20z',
  calendar: 'M4 6h16v15H4zM4 10h16M8 3.5V7M16 3.5V7',
  sun: 'M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z',
  dusk: 'M3 18h18M6 14.5a6 6 0 0 1 12 0M12 4v2.5M4.9 8.1l1.6 1.6M19.1 8.1l-1.6 1.6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  reset: 'M4.5 12a7.5 7.5 0 1 0 2.3-5.4M4.5 4v4.5H9',
  sparkle: 'M12 3.5l1.9 5.2 5.1 1.8-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.8z',
  alert: 'M12 3.5 2.5 20h19zM12 10v4.5M12 17.3v.2',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5.5M12 7.8v.2',
  send: 'M4 12 20 4l-4 16-4-6.5zM12 13.5 20 4',
  wave: 'M6.5 12.5 9 7.6a1.6 1.6 0 0 1 2.9 1.4L10.6 12M10.6 12l3.6-6.6a1.6 1.6 0 0 1 2.9 1.4L14 13M14 13l2-3.4a1.6 1.6 0 0 1 2.8 1.6l-3 5.8A6.5 6.5 0 0 1 4.5 15l1.9-2.4a1.6 1.6 0 0 1 2.5 2',
  football: 'M5 19c-1.2-4.9.5-10.2 4.3-12.7C13 3.8 17.4 4 19 5c1.2 4.9-.5 10.2-4.3 12.7C11 20.2 6.6 20 5 19zM9 15l6-6M10.5 10.5l3 3M8.5 12l3.5 3.5M12 8.5l3.5 3.5',
} as const

export type IconName = keyof typeof PATHS

export function Icon({
  name,
  className = 'size-4',
  strokeWidth = 1.8,
  title,
}: {
  name: IconName
  className?: string
  strokeWidth?: number
  title?: string
}) {
  const filled = name === 'star' || name === 'heart'
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
