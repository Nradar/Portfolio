export const personalInfo = {
  name: 'Matt (Tiancheng) Zhao',
  nameLines: ['Matt (Tiancheng)', 'Zhao'],
  shortName: 'Matt',
  intro:
    'Product engineer building thoughtful, AI-native software. I combine engineering, product thinking, and systems design to turn ambitious ideas into clear, useful experiences.',
  email: 'yumizhtch@gmail.com',
  github: 'https://github.com/Nradar',
  linkedin: 'https://www.linkedin.com/in/tc-zhao',
}

export type Project = {
  id: number
  title: string
  badge?: string
  description: string
  design?: string
  highlights?: string[]
  tags: string[]
  link?: string | null
  github?: string | null
  image?: string
  imageAlt?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Cornova Live',
    badge: 'Live Product',
    featured: true,
    link: 'https://fifa.tczhao.ca',
    image: '/projects/cornova-live.png',
    imageAlt: 'Cornova Live landing page — FIFA 2026 streaming platform',
    description:
      'A self-hosted IPTV platform I built to watch FIFA World Cup 2026 with friends and family. It aggregates multi-region M3U streams, proxies and transcodes them for browser playback, and adds live schedules, match events, chat, and danmaku — deployed on Docker at home.',
    highlights: [
      'Multi-source IPTV with smart proxy, FFmpeg transcoding, and CN geo-proxy',
      'Live schedule, match events, chat, danmaku, and cross-device playback',
      'Auth, admin console, and Docker deployment on a home lab stack',
    ],
    tags: [
      'Node.js',
      'Express',
      'IPTV',
      'FFmpeg',
      'WebSockets',
      'Docker',
      'Full-Stack',
    ],
  },
  {
    id: 2,
    title: 'AI Memory Gateway',
    badge: 'Concept',
    description:
      'Exploring AI memory and context management—treating memory as a first-class interface between developers and intelligent agents.',
    tags: ['React', 'TypeScript', 'Node.js', 'LLM', 'System Design'],
  },
  {
    id: 3,
    title: 'Ledger',
    badge: 'Live Product',
    link: 'https://ledger.tczhao.ca',
    description:
      'A sole proprietor workspace for independent creatives to manage assigned jobs, invoices, payments, expenses, mileage, equipment, and year-end business records.',
    tags: [
      'Full-Stack',
      'Invoicing',
      'Google Calendar',
      'Gmail',
      'PDF',
      'PWA',
    ],
  },
]

export const interests = {
  blurb:
    'Curiosity beyond code—filmmaking, board games, music, photography, and entrepreneurship. The best ideas often show up where disciplines meet.',
  items: [
    'Filmmaking',
    'Board games',
    'Music',
    'Photography',
    'Entrepreneurship',
  ],
}

export const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Interests', href: '#interests' },
]
