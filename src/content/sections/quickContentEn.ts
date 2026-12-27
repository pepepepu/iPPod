import type { ProjectItem } from '../types';
import { aboutContent } from './aboutContent';
import { projectsContent } from './projectsContent';
import { quickContent, type QuickLocale } from './quickContent';

type TranslatedFields = Pick<
  ProjectItem,
  | 'contextLabel'
  | 'description'
  | 'highlights'
  | 'tags'
  | 'liveLabel'
  | 'caseStudyUrl'
>;

const translations: Record<string, TranslatedFields> = {
  bills: {
    contextLabel: 'Personal project · Household finance PWA',
    description:
      'Moves household bills out of the spreadsheet and splits them according to what each person earns. Installments, subscriptions and due dates live in one place, with email reminders.',
    tags: ['React', 'TypeScript', 'Styled Components', 'Motion', 'PWA'],
    liveLabel: 'Open app',
  },
  aura: {
    contextLabel: 'Personal project · Music, read as light',
    description:
      'Pick one song, two or three: the sound and the cover colors turn into living light, an archetype and a card to share. The same pick always gives the same aura, and there is no sign-up.',
    tags: ['React', 'TypeScript', 'Web Audio', 'Canvas 2D', 'GSAP'],
    liveLabel: 'Visit site',
    caseStudyUrl: 'https://aaauraaa.vercel.app/en/process',
  },
  gap: {
    contextLabel: 'Personal project · Experimental image editor',
    description:
      'An editor for people who want zine-style collages without wrestling with layers and templates. Cut a piece out of a photo and it lands in the middle of your sentence.',
    tags: ['React', 'TypeScript', 'UI/UX', 'Canvas API'],
    liveLabel: 'Visit site',
  },
  media: {
    contextLabel: 'Personal project · Cultural taste dashboard',
    description:
      'A dashboard concept for people who want to see their cultural tastes side by side. It starts from what you usually listen to and brings in film and visual references.',
    tags: ['Product Design', 'UX/UI', 'Figma', 'Branding'],
    liveLabel: 'View on Behance',
  },
  'landing-ppage': {
    contextLabel: 'Personal project · Landing page',
    description:
      'A landing page template for professionals such as doctors, lawyers and architects. The look is pared back, and GSAP animations follow the scroll.',
    tags: ['React', 'GSAP', 'TypeScript', 'UI/UX', 'Styled Components'],
    liveLabel: 'Visit site',
  },
  zine: {
    contextLabel: 'Personal project · Zine maker',
    description:
      'Turns up to 8 photos into a little magazine made from a single A4 sheet, no glue or staples. It puts the pages in the right order and gives you a print-ready PDF.',
    tags: ['React', 'Motion', 'TypeScript', 'UI/UX', 'PDF'],
    liveLabel: 'Visit site',
  },
  'cafe-com-case-13': {
    contextLabel: 'LAWD and UFS · Event website',
    description:
      'The website for the 13th Café com Case, an event at the Federal University of Sergipe.',
    highlights: {
      part:
        'Mobile version and responsive layout of the site, with LAWD, from a finished prototype.',
      result: 'Event website published and promoted.',
    },
    tags: ['React', 'Motion', 'LAWD'],
    liveLabel: 'Visit site',
  },
  'sgd-ebserh': {
    contextLabel: 'EBSERH, UFS and FAPESE · Web system',
    description:
      'A system for tracking requests, deliverables and billing on hospital and academic projects.',
    highlights: {
      part:
        'Frontend Lead and sole front-end developer: prototyping, interface design and development up to v3.0.',
      decision:
        'A clean look with glassmorphism, organized architecture and componentization.',
      result: 'In internal use, with development ongoing.',
    },
    tags: ['React', 'TypeScript', 'Billing', 'UI/UX'],
    liveLabel: 'Visit site',
  },
  'portal-do-servidor': {
    contextLabel: 'SEAD and ZDoc · Web platform',
    description:
      'The portal for public employees in the state of Sergipe, with payslips, requests, benefits and other services.',
    highlights: {
      part:
        'Full redesign and new interface (v2.0 and v3.0), with an admin mode, news and annual events.',
      decision:
        'A modular Bento Grid structure to organize the system and scale new features.',
      result:
        "Sign-ups and receipts for the 2025 and 2026 Corrida do Servidor (public employees' race) handled through the portal.",
    },
    tags: ['React', 'TypeScript', 'UI/UX', 'GovTech'],
    liveLabel: 'Visit portal',
  },
  'servidor-se-mobile': {
    contextLabel: 'SEAD and ZDoc · iOS and Android app',
    description:
      'The Portal do Servidor on your phone, with a digital employee ID, notices and shortcuts.',
    highlights: {
      part:
        'Initial concept and full visual identity of the app: colors, typefaces and transitions.',
      decision:
        'An interface built for quick lookups and easy access for older users.',
      result: 'App promoted to and adopted by public employees.',
    },
    tags: ['React Native', 'TypeScript', 'Mobile UI', 'iOS & Android'],
    liveLabel: 'See the app',
  },
  'agenda-facil': {
    contextLabel: 'SEAD and ZDoc · Appointments for citizens',
    description:
      'Appointment booking for in-person service at the CEAC centers in Sergipe.',
    highlights: {
      part:
        'Citizen web app built from scratch, separate from the admin panel, with a direct three-step flow.',
      decision:
        "Keep the visual identity of SEAD's applications for consistency and fluidity.",
      result: 'Rolled out in the CEAC booking system in Sergipe.',
    },
    tags: ['React', 'TypeScript', 'UI/UX', 'Public service'],
    liveLabel: 'Visit site',
  },
  'agenda-facil-admin': {
    contextLabel: 'SEAD and ZDoc · Admin panel',
    description:
      "The CEAC team's panel for managing slots, service desks, locations and service figures.",
    highlights: {
      part:
        'Concept, prototyping and new interface for the panel, plus rollout and training in Aracaju.',
      decision:
        'Extend the visual identity of the other applications to a system with multiple roles and rules.',
      result: 'Rolled out at the CEAC centers in Sergipe.',
    },
    tags: ['React', 'TypeScript', 'Dashboard', 'Front-End'],
    liveLabel: 'Visit site',
  },
};

const sectionTranslations: Record<
  string,
  Partial<QuickLocale['sections'][number]>
> = {
  destaques: {
    anchor: 'highlights',
    navLabel: 'Highlights',
    heading: 'Highlights',
    lede: 'Four tracks to start with: three personal projects and an app for the Sergipe state government.',
    focus: 'Product, interaction and mobile',
    credits: 'The ones to play first',
  },
  expediente: {
    anchor: 'day-job',
    navLabel: 'Day Job',
    heading: 'Day Job',
    lede: 'Systems for the Sergipe state government that I build as an analyst at SEAD, the state administration department, together with ZDoc.',
    focus: 'Digital public services',
    session: 'UNTIL 1 PM',
    credits: 'Public service systems for the state of Sergipe',
  },
  autorais: {
    anchor: 'personal',
    navLabel: 'Personal',
    heading: 'Personal',
    lede: 'My own projects, from first sketch to deploy. This is where I try out ideas in interaction, type and motion before taking them to work.',
    focus: 'Product, interaction and motion',
    session: 'SIDE A',
    credits: 'Personal tracks, from first sketch to deploy',
  },
  'campus-sessions': {
    lede: 'Work done at the Federal University of Sergipe, with LAWD and partners such as EBSERH and FAPESE.',
    focus: 'University outreach',
    session: 'LIVE',
    credits: 'Projects recorded live at the Federal University of Sergipe',
  },
};

export const quickContentEn: QuickLocale = {
  lang: 'en',
  ogLocale: 'en_US',
  path: '/en',
  meta: {
    title: 'Pedro Paulo — Design Engineer | iPPod (quick version)',
    description:
      'Design Engineer from Sergipe, Brazil. I design and build digital products with a character of their own, from art direction to deploy. Projects and contact on one page.',
    imageAlt:
      "iPPod: an iPod showing the menu of Pedro Paulo's portfolio, Design Engineer.",
  },
  alternate: {
    lang: 'pt-BR',
    path: '/rapido',
    shortLabel: 'PT',
    label: 'Ler esta página em português',
  },
  anchors: { booklet: 'booklet', about: 'about', tracks: 'tracks' },
  ui: {
    skipLink: 'Skip to the booklet',
    sectionsNav: 'Booklet sections',
    contactNav: 'Language and quick contact',
    backPrefix: 'Back to the',
    backTarget: '3D iPPod',
    about: 'About',
    email: 'Email',
    location: 'Based in',
    year: 'Year',
    edition: 'Edition',
    page: 'P.',
    authorNote: "Author's note",
    stack: 'Credits',
    directContact: 'Get in touch',
    tracks: 'Tracks',
    trackUnit: 'tracks',
    trackList: 'Track list',
    tracksAndContact: 'Tracks & Contact',
    projects: 'Projects',
    session: 'Session',
    focus: 'Focus',
    contact: 'Contact',
    newTab: '(opens in a new tab)',
    copyEmail: 'Copy email',
    emailCopied: 'Email copied',
    copyFailed: "Couldn't copy",
    appStore: 'View on the App Store',
    openProject: 'Open project',
    caseStudy: 'Case study',
    code: 'Code on GitHub',
    apiCode: 'API code',
    part: 'My part',
    decision: 'Decision',
    result: 'Result',
  },
  catalog: quickContent.catalog,
  edition: 'Quick edition // Lyric book',
  location: 'Sergipe, Brazil',
  availability: 'Available for freelance work and full-time roles',
  ippodHint:
    'This is the booklet. The full 3D device turns on with the P key, and its menus are in Portuguese.',
  legal: 'All rights reserved. Made in Sergipe, Brazil.',
  name: aboutContent.title,
  role: aboutContent.subtitle,
  about: [
    {
      id: 'bio-01',
      label: 'Who I am',
      meta: 'Pepe · Sergipe',
      content:
        'I design and build digital products with a character of their own, from art direction to deploy. I like interfaces that are fast, well finished and a little nostalgic.',
    },
    {
      id: 'bio-02',
      label: 'Where I work',
      meta: 'SEAD and ZDoc · Systems analyst',
      content:
        'I am a systems analyst at SEAD, where I build web and mobile platforms for the Sergipe state government.',
    },
    {
      id: 'bio-03',
      label: 'Where I study',
      meta: 'UFS · Computer Engineering',
      content:
        'I study Computer Engineering at UFS, the Federal University of Sergipe. I am also part of LAWD, its web development student group, where I research the web and natural language processing.',
    },
  ],
  skills: [
    {
      id: 'topic-uiux',
      label: 'UI/UX',
      tools: 'Figma · Design systems · Prototypes · Art direction',
    },
    ...quickContent.skills.filter((skill) => skill.id !== 'topic-uiux'),
  ],
  contactMessage:
    'Want to get a project off the ground, build an app or just talk design and code? Send me a message.',
  sections: quickContent.sections.map((section) => ({
    ...section,
    ...sectionTranslations[section.id],
  })),
  projects: projectsContent.map((project) => ({
    ...project,
    ...translations[project.id],
  })),
};
