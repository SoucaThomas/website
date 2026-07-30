import type { Project } from '@/lib/github';

const projectsData: Project[] = [
  {
    id: 1,
    name: 'Krumb',
    description:
      'An AI-powered recipe app that turns cooking videos from YouTube, Instagram, and TikTok into structured, step-by-step recipes you can save, organize, and cook from.',
    longDescription:
      'Krumb solves a problem every home cook knows. You find an amazing recipe video on social media, but there is no easy way to actually follow it while you cook. Share any cooking video link and Krumb uses AI to pull out the full recipe: ingredients, steps, timing, all of it. Your recipes live in one place, organized and searchable. You can build shopping lists from several recipes at once, leave reviews, and see what other people are cooking. It is in beta now, getting ready for public launch.',
    role: 'Founder & Lead Developer',
    status: 'Beta Testing',
    highlights: [
      'AI-powered recipe extraction from video content',
      'Automated shopping list generation across multiple recipes',
      'Social features: reviews, explore feed, shared collections',
      '200+ early user sign-ups before launch',
    ],
    homepage: 'https://krumb.app',
    html_url: '',
    topics: ['Swift', 'NestJS', 'Prisma', 'AI', 'PostgreSQL'],
    featured: true,
  },
  {
    id: 11,
    name: 'Kleer',
    description:
      'A vertical SaaS that runs workplace health and safety (SSM) compliance for Romanian service firms, covering tenancy, document generation, e-signing, and deadline tracking in one place.',
    longDescription:
      'Kleer is compliance software for Romanian SSM firms, the outside prevention and protection services that manage workplace safety for portfolios of client companies. It handles the whole loop. Multi-tenant management of firms, client companies, and employees. Automated generation of the mandatory PDFs. Phone-first electronic signing backed by a cryptographic audit trail. And a deadline engine that schedules and chases renewals on its own. A risk-assessment engine with an AI copilot is next.',
    role: 'Co-Founder & CTO',
    status: 'In Development',
    highlights: [
      'Multi-tenant architecture (firm, client company, employee) with row-level security',
      'Automated PDF generation and phone-first e-signing with a cryptographic audit trail',
      'Self-updating deadline engine with automatic email reminders',
      'Content library of hazard blocks and job profiles for risk assessment',
    ],
    homepage: 'https://kleer.ro',
    html_url: '',
    topics: ['Next.js', 'Drizzle', 'PostgreSQL', 'SaaS', 'TypeScript'],
    featured: true,
  },
  {
    id: 2,
    name: 'Bidhive',
    description:
      'A two-sided marketplace connecting trusted handymen with customers. Customers post their home repair and maintenance needs as gigs, and verified handymen bid on the work.',
    longDescription:
      'Bidhive brings trust and transparency to the home services industry. Homeowners post a repair or maintenance need, anything from plumbing to electrical work, and qualified handymen submit competitive bids. The platform handles verification, reviews, and dispute resolution, so customers can trust the work will be done right and handymen get a steady pipeline of jobs. It is built at TSC, the company I co-founded to take on real-world marketplace problems.',
    role: 'Co-Founder & CTO',
    status: 'In Development',
    highlights: [
      'Gig-based bidding system with real-time notifications',
      'Handyman verification and trust scoring',
      'Built with TanStack Start for type-safe full-stack development',
      'Part of TSC, alongside Krumb, Kleer, and upcoming puzzle games',
    ],
    homepage: null,
    html_url: '',
    topics: ['TanStack Start', 'NestJS', 'TypeScript', 'PostgreSQL', 'Marketplace'],
    featured: true,
  },
  {
    id: 3,
    name: 'StudyPal',
    description:
      'A social study app with shared timers, leaderboards, and Spotify-style monthly recaps, turning solo studying into a competitive, engaging experience.',
    longDescription:
      'StudyPal reimagined studying as a social activity. You start a timer and study alongside friends in real time, then compete on daily and weekly leaderboards to stay motivated. At the end of each month you get a detailed recap of your study habits: total hours, most productive days, streaks, and how you stack up against friends, all inspired by Spotify Wrapped. The app was acquired before it ever reached the app store.',
    role: 'Founder & Developer',
    status: 'Acquired',
    highlights: [
      'Real-time shared study timers with presence indicators',
      'Gamified leaderboards driving daily engagement',
      'Monthly recap system inspired by Spotify Wrapped',
      'Acquired pre-launch, which validated strong market demand',
    ],
    homepage: null,
    html_url: '',
    topics: ['React Native', 'Social', 'Gamification', 'Real-time'],
    featured: true,
  },
  {
    id: 10,
    name: 'UAV Flight Controller',
    description:
      'A custom flight controller for a 1.2m MQ-9 Reaper RC plane. Bare-metal STM32 with FreeRTOS, custom drivers, a custom radio protocol, and a ground station app.',
    longDescription:
      'Building a flight controller from scratch for a 1.2m MQ-9 Reaper RC plane. No ArduPilot, no Betaflight. Just bare-metal STM32 with FreeRTOS, custom drivers, a custom radio protocol, and a ground station app. Still in development.',
    role: 'Solo Builder',
    status: 'In Development',
    highlights: [
      'Bare-metal STM32 drivers (SPI, I2C, UART, PWM), no HAL and no vendor libraries',
      'FreeRTOS-based firmware with sensor fusion (complementary filter, 100Hz)',
      'NRF24L01 radio link with a custom 32-byte packet protocol and CRC-16',
      '9-state flight state machine with a two-stage failsafe (38 unit tests)',
      'Ground station app (React + TypeScript) with a live map, PS5 controller input, and OpenAIP airspace overlay',
    ],
    html_url: 'https://github.com/SoucaThomas/uav-freertos',
    homepage: null,
    topics: ['C++', 'STM32', 'FreeRTOS', 'Embedded', 'React', 'TypeScript'],
    featured: true,
  },
  {
    id: 4,
    name: 'Wish',
    description:
      'An MVP built for a Samsung competition: an AI-powered app that generates personalized short stories for children with learning disabilities.',
    longDescription:
      'Wish was created for a Samsung innovation competition focused on using AI to improve the lives of people with disabilities. A team of friends came to me with the concept, and I built the working MVP they presented live to the judges. The app uses AI to generate engaging, personalized stories tailored to each child\'s learning needs and abilities, which makes reading more accessible and more fun. The project earned a strong placement in the competition.',
    role: 'Lead Developer (MVP)',
    status: 'Competition Project',
    highlights: [
      'AI-generated personalized stories for accessibility',
      'Built and delivered a working MVP under a tight deadline',
      'Presented live to Samsung competition judges',
      'Earned a strong placement among competing teams',
    ],
    html_url: 'https://github.com/SoucaThomas/wish',
    homepage: null,
    topics: ['AI', 'Next.js', 'PostgreSQL', 'Accessibility', 'MVP'],
    featured: true,
  },
  {
    id: 5,
    name: 'Spotify Poster Generator',
    description:
      'A web app that connects to the Spotify API to generate custom, print-ready album and playlist posters with cover art, track listings, and label info.',
    longDescription:
      'A fun side project born from wanting physical posters of my favorite albums. Connect your Spotify account, pick any album or playlist, and customize a poster layout with cover art, tracklist, label information, and colors. Export it at print-ready resolution. Simple, focused, and still live.',
    role: 'Creator',
    status: 'Live',
    highlights: [
      'Spotify API integration for album and playlist data',
      'Customizable poster layouts with print-ready export',
      'Clean, focused UI for quick poster generation',
    ],
    html_url: 'https://github.com/SoucaThomas/Spotify-Poster-generator',
    homepage: null,
    topics: ['React', 'Spotify API', 'Next.js', 'TypeScript'],
  },
  {
    id: 6,
    name: 'Sudoku Online',
    description:
      'A multiplayer Sudoku game with real-time collaboration, built as a deep dive into WebSocket architecture and state synchronization.',
    role: 'Developer',
    status: 'Learning Project',
    html_url: 'https://github.com/SoucaThomas/sudoku',
    homepage: null,
    topics: ['Node.js', 'Socket.io', 'Next.js', 'MongoDB', 'WebSockets'],
  },
  {
    id: 7,
    name: 'Car Marketplace',
    description:
      'A full-stack car marketplace with listings, search, favorites, and an admin panel, built as a diploma thesis project.',
    role: 'Developer',
    status: 'Thesis Project',
    html_url: 'https://github.com/SoucaThomas/car-marketplace',
    homepage: null,
    topics: ['Next.js', 'PostgreSQL', 'Full-Stack', 'Marketplace'],
  },
  {
    id: 8,
    name: 'AI Math Notes',
    description:
      'A notes app with AI-powered math equation evaluation, my first real go at building AI into an app.',
    role: 'Developer',
    status: 'Exploration Project',
    html_url: 'https://github.com/SoucaThomas/ai-mathnotes',
    homepage: null,
    topics: ['Next.js', 'AI', 'Math', 'Tailwind CSS'],
  },
  {
    id: 9,
    name: 'Portfolio',
    description:
      'This website. A Next.js portfolio for my work, built with Tailwind CSS and deployed on Vercel.',
    role: 'Developer',
    status: 'Live',
    html_url: 'https://github.com/SoucaThomas/website',
    homepage: null,
    topics: ['Next.js', 'Tailwind CSS', 'TypeScript'],
  },
];

export default projectsData;
