/**
 * Project catalogue — single source of truth for the "Work" section.
 *
 * To add a project: append an object below. Fields:
 *  id        unique slug (used for the case-study dialog)
 *  title     display name
 *  year      number
 *  kind      short label shown on the card
 *  cats      filter categories: 'saas' | 'web' | 'mobile' | 'ai' | 'brand' | 'learning'
 *  featured  true → big card with screenshot; false → archive table row
 *  image     path to a screenshot (featured only)
 *  url       live link (optional)
 *  summary   one-sentence pitch
 *  details   longer paragraph for the case-study dialog
 *  features  bullet points for the dialog
 *  stack     technologies
 *  role      what you did
 */
window.PROJECTS = [
  {
    id: 'edufirst',
    title: 'EduFirst Connect',
    year: 2026,
    kind: 'SaaS · School management',
    cats: ['saas', 'ai', 'mobile'],
    featured: true,
    flagship: true,
    image: 'assets/img/projects/edufirst.webp',
    url: 'https://edufirst.pro',
    summary: 'The all-in-one school management platform built for Africa — grades, attendance, report cards, Mobile Money payments.',
    details: 'EduFirst Connect brings administration, teachers, parents and students into one space. Report cards follow each country\'s format, fees are paid by Mobile Money, and the app keeps working when the connection drops. A companion Android app puts the school in every parent\'s pocket.',
    features: [
      'AI-generated PDF report cards (Claude API + WeasyPrint)',
      'Attendance, timetables and grade management',
      'Mobile Money payments & finance dashboard',
      'Role-based spaces: admin, teacher, parent, student',
      'Offline-tolerant experience & native Android app',
      'Kindergarten → University (LMD) coverage'
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Django REST', 'PostgreSQL', 'Claude API', 'Kotlin'],
    role: 'Founder · Product & full-stack architecture'
  },
  {
    id: 'eventstores',
    title: 'EventStores',
    year: 2026,
    kind: 'Marketplace · Events',
    cats: ['saas', 'web'],
    featured: true,
    image: 'assets/img/projects/eventstores.webp',
    url: 'https://eventstores.app',
    summary: 'Your event in Kinshasa without running everywhere — venue, equipment, catering and music in one place.',
    details: 'Weddings, conferences, ceremonies: EventStores gathers every provider an event needs into a single marketplace, with verified dates before booking and a three-step flow from idea to celebration.',
    features: [
      'Multi-vendor catalogue: venues, equipment, catering, music',
      'Availability checked before reservation',
      'Guided 3-step booking journey',
      'Vendor storefronts & customer accounts'
    ],
    stack: ['React', 'TypeScript', 'Python', 'REST API'],
    role: 'Full-stack development & UI design'
  },
  {
    id: 'syneclesia',
    title: 'SYNÉCLÉSIA',
    year: 2026,
    kind: 'SaaS · Religious institutions',
    cats: ['saas', 'web'],
    featured: true,
    image: 'assets/img/projects/syneclesia.webp',
    url: 'https://syneclesia.vercel.app',
    summary: 'The digital infrastructure for growing churches — hierarchy, members, finances and activities of every parish.',
    details: 'Built for EMPRINT-ID GROUP, SYNÉCLÉSIA models the full hierarchy of a religious institution, from headquarters to the smallest assembly, with member records, finances, activities and digital member cards in one secure space.',
    features: [
      'Multi-level hierarchy: HQ → networks → parishes',
      'Member registry with digital ID cards & QR codes',
      'Finance tracking and dashboards',
      'Activities & attendance analytics'
    ],
    stack: ['React', 'TypeScript', 'Django REST', 'PostgreSQL'],
    role: 'Full-stack engineering · EMPRINT-ID GROUP'
  },
  {
    id: 'pellicula',
    title: 'Pellicula',
    year: 2026,
    kind: 'Platform · Photography',
    cats: ['saas', 'web'],
    featured: true,
    image: 'assets/img/projects/pellicula.webp',
    url: 'https://pellicula0.vercel.app',
    summary: 'Every image has a story — galleries for photographers and studios to organise, share and deliver their work.',
    details: 'Pellicula gives photographers and studios a refined home for their sessions: organise series, share private galleries with clients and deliver final images, wrapped in an editorial interface that lets the photography speak.',
    features: [
      'Client galleries with private sharing',
      'Session & series organisation',
      'Image delivery workflow for studios',
      'Guided onboarding & privacy-first consent'
    ],
    stack: ['Python', 'Web', 'UI/UX'],
    role: 'Product, design & development'
  },
  {
    id: 'sevigne',
    title: 'Lycée Madame de Sévigné',
    year: 2026,
    kind: 'School app · Private client',
    cats: ['saas', 'web'],
    featured: true,
    image: 'assets/img/projects/sevigne.webp',
    url: 'https://sevigne.vercel.app',
    summary: 'Your school, within reach — classes, receipts and messages for the Sévigné and Joviemly schools.',
    details: 'A white-label school space powered by the EduFirst engine for the Sévigné group: students and parents access timetables, finances and messages from a dedicated, branded application.',
    features: [
      'Institution picker for multiple schools',
      'Timetables, finances and messaging',
      'Branded white-label experience',
      'Light & dark interface'
    ],
    stack: ['React', 'TypeScript', 'Python', 'PostgreSQL'],
    role: 'Full-stack development'
  },
  {
    id: 'elcosmetique',
    title: 'EL~COSMÉTIQUE',
    year: 2026,
    kind: 'Brand website · Kinshasa',
    cats: ['web', 'brand'],
    featured: true,
    image: 'assets/img/projects/elcosmetique.webp',
    url: 'https://el-cosmetique.vercel.app',
    summary: 'Nature, Prestige, Health — an elegant showcase for a nutrition and cosmetics brand in the DRC.',
    details: 'A premium brand site for EL~COSMÉTIQUE presenting Belisah Plus and the rest of the range, with editorial typography, product storytelling and a direct contact path to the team in Kinshasa.',
    features: [
      'Editorial product storytelling',
      'Responsive, mobile-first layout',
      'Direct WhatsApp contact flow'
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    role: 'Design & front-end'
  },
  {
    id: 'edufirst-landing',
    title: 'EduFirst — Ecosystem',
    year: 2026,
    kind: 'Landing page · Launch',
    cats: ['web', 'brand'],
    featured: true,
    image: 'assets/img/projects/edufirst_landing.webp',
    url: 'https://loading-murex.vercel.app',
    summary: 'The first launch page of EduFirst — the digital revolution of school management.',
    details: 'The landing that introduced the EduFirst ecosystem: one platform connecting administration, teachers, parents and students, with live dashboard previews and a clear subscription path.',
    features: ['Animated dashboard previews', 'Conversion-focused layout', 'Brand foundation for EduFirst'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    role: 'Design & front-end'
  },

  // ---------- ARCHIVE ----------
  {
    id: 'siga', title: 'SIGA RDC', year: 2026, kind: 'Public administration system', cats: ['saas'],
    summary: 'Integrated administrative management system — career tracking for DRC civil servants (pilot on fictional data).',
    stack: ['Python', 'Django']
  },
  {
    id: 'edufirst-android', title: 'EduFirst Connect — Android', year: 2026, kind: 'Native mobile app', cats: ['mobile'],
    summary: 'Native Android companion app for the EduFirst platform.',
    stack: ['Kotlin', 'Android']
  },
  {
    id: 'kadea-pipeline', title: 'AI Pipeline — Capstone', year: 2026, kind: 'Kadea Academy · AI track', cats: ['ai', 'learning'],
    summary: 'Capstone pipeline project (weeks 14–15) of the Kadea Academy AI programme.',
    stack: ['Python', 'Data', 'AI']
  },
  {
    id: 'calculatrice', title: 'Calculatrice Web', year: 2026, kind: 'Kadea Academy · Web', cats: ['web', 'learning'],
    summary: 'From console to web: clean OOP engine, reusable base template, POST form with history and a JSON REST endpoint.',
    stack: ['Python', 'OOP', 'REST API'], url: 'https://github.com/guili007/calculatrice_web'
  },
  {
    id: 'emprint', title: 'EMPRINT-ID', year: 2026, kind: 'Group back-end', cats: ['saas'],
    summary: 'Core services for EMPRINT-ID GROUP, the company behind SYNÉCLÉSIA.',
    stack: ['Python'], url: 'https://github.com/guili007/emprint-id'
  },
  {
    id: 'guilit', title: 'Guilit', year: 2026, kind: 'Website', cats: ['web'],
    summary: 'Personal web project published at guilit.com.',
    stack: ['HTML', 'Python'], url: 'https://github.com/guili007/Guilit-frond'
  },
  {
    id: 'finance', title: 'Finance Application', year: 2025, kind: 'Realtime dashboard', cats: ['web'],
    summary: 'Multi-account dashboards with live data streams and animated, performance-tuned charts.',
    stack: ['React', 'TypeScript', 'Chart.js', 'WebSocket']
  },
  {
    id: 'ecommerce', title: 'Premium E-commerce', year: 2025, kind: 'Luxury storefront', cats: ['web', 'brand'],
    summary: 'Minimalist high-end shopping experience with micro-interactions and a conversion-tuned checkout.',
    stack: ['React', 'Framer Motion', 'Tailwind']
  },
  {
    id: 'hotelkx', title: 'Hotel KX', year: 2026, kind: 'Hospitality website', cats: ['web', 'brand'],
    summary: 'Hotel showcase website.',
    stack: ['HTML', 'CSS'], url: 'https://github.com/guili007/Hotelkx'
  },
  {
    id: 'instagram', title: 'Instagram Clone', year: 2026, kind: 'UI study', cats: ['web', 'learning'],
    summary: 'Front-end recreation exercise of a social feed interface.',
    stack: ['JavaScript', 'CSS'], url: 'https://github.com/guili007/Instagram_clone'
  }
];
