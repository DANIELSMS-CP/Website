// Everything you are likely to edit lives in this file.
import aemeath from '../assets/characters/aemeath.jpg'
import japanese from '../assets/facts/japanese.svg'
import rust from '../assets/facts/rust.svg'
import artisaria from '../assets/facts/artisaria.webp'

export type Project = {
  title: string
  description: string
  tags: string[]
  href?: string
}

export type Contact = { label: string; href: string }

export type Job = {
  role: string
  company: string
  dates: string
  points: string[]
}

export type Achievement = { result: string; event: string; date?: string }

/** What Aemeath says in the About section, one click at a time. */
export const dialogue = [
  "Oh, a visitor! You're here about Daniel, aren't you?",
  'Daniel studies Computer Science and Design at SUTD in Singapore, and graduates in May 2027.',
  'On Codeforces, look for Valenz. That account reached Expert, with a max rating of 1642!',
  'Daniel coaches too. One student won silver at the Indonesian NOI.',
  'The projects are just below. Go and take a look!',
]

export const projects: Project[] = [
  {
    title: 'Winspec Shipping website',
    description:
      'A company website I built and launched during my internship at Allied Container, with services, compliance, news and contact pages.',
    tags: ['Linux', 'Apache', 'MySQL', 'PHP'],
    href: 'https://winspecshipping.com',
  },
  {
    title: 'Ascenda Booking System',
    description:
      'A six-person SUTD team project. I built the React frontend, including date-based filtering, and wrote automated tests.',
    tags: ['React', 'Express.js', 'MySQL'],
  },
  {
    title: 'Competitive programming on YouTube',
    description: 'My channel, where I explain solutions to contest problems.',
    tags: ['Teaching', 'Algorithms'],
    href: 'https://youtube.com/@danielsms',
  },
  {
    title: 'Competitive programming library',
    description: 'Reusable algorithm templates, plus my solutions from multiple online judges.',
    tags: ['Algorithms', 'Open source'],
    href: 'https://github.com/DANIELSMS-CP',
  },
]

export const jobs: Job[] = [
  {
    role: 'Web Developer Intern',
    company: 'Allied Container',
    dates: 'Jun 2026 – Sep 2026',
    points: [
      'Built and launched the Winspec Shipping company website on the LAMP stack.',
      'Fixed data table issues with TanStack Table and added CRUD features to the trucking management system used across the company.',
      'Worked with a designer to turn business requirements and feedback into working features.',
    ],
  },
  {
    role: 'Competitive Programming Coach',
    company: 'Kokocoder Group',
    dates: 'Sep 2024 – Present',
    points: [
      'Teach weekly C++ and competitive programming classes to groups of five, from Primary 6 to the final year of high school.',
      'Mentored one student who competed in the Singapore NOI and one who won silver at the Indonesian NOI.',
      'Coached a student through algorithmic interview preparation, leading to an offer from Optiver.',
    ],
  },
  {
    role: 'Independent Smart Contract Auditor',
    company: 'Code4rena, Sherlock, Cantina, Cyfrin CodeHawks',
    dates: 'Aug 2024 – Aug 2025',
    points: ['Audited smart contracts for security vulnerabilities in public audit contests.'],
  },
  {
    role: 'Member',
    company: 'SUTD IEEE',
    dates: 'Apr 2024 – Present',
    points: ['Prepared materials for and taught a C++ workshop to about 20 students.'],
  },
]

export const achievements: Achievement[] = [
  { result: '1642', event: 'Codeforces max rating (Expert)' },
  { result: '39th', event: 'ICPC Asia Jakarta Regional, 4 problems solved', date: 'Dec 2024' },
  { result: '5th', event: 'SUTD-IEEE programming contest' },
  { result: 'Runner-up', event: 'Informatics Logical Programming Competition', date: 'Feb 2023' },
  {
    result: 'Honorable Mention',
    event: 'Singtel Information Systems and Programming Award',
    date: 'Jun 2025',
  },
  {
    result: 'Finalist',
    event: 'Bina Nusantara Programming Contest for High School',
    date: '2022',
  },
  {
    result: 'Provincial stage',
    event: 'Indonesian Olympiad in Informatics (OSN Informatika)',
    date: '2021, 2022',
  },
]

export const skills = [
  { group: 'Languages', items: 'C++, Python, JavaScript, Go, PHP, Solidity, Move' },
  {
    group: 'Frameworks and tools',
    items: 'React, Express.js, Laravel, Tailwind CSS, TanStack Table, MySQL, Git, GitHub',
  },
  { group: 'Spoken', items: 'English and Indonesian, both fluent' },
]

export const contacts: Contact[] = [
  { label: 'Email', href: 'mailto:danielsmscf@gmail.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/danielsimanullang' },
  { label: 'GitHub', href: 'https://github.com/DANIELSMS-CP' },
  { label: 'YouTube', href: 'https://youtube.com/@danielsms' },
  { label: 'Codeforces', href: 'https://codeforces.com/profile/Valenz' },
]

// Hobbies and random stuff. To use your own picture, put a square image in
// src/assets/facts, import it at the top of this file and set it as `image`.
export const funFacts = [
  {
    title: 'I main Aemeath',
    text: "She's my main in Wuthering Waves, and the reason this whole site is pink.",
    image: aemeath,
  },
  {
    title: 'I play Cardfight!! Vanguard',
    text: "My current deck is Artisaria, from Lyrical Monasterio. She attacks with her Shadow Army and locks the other side's rear-guards. Sorry in advance.",
    image: artisaria,
  },
  {
    title: "I'm learning Japanese",
    text: 'It would be my third spoken language, after English and Indonesian. One day I hope to switch the subtitles off.',
    image: japanese,
  },
  {
    title: "I'm learning Rust",
    text: 'It would be programming language number eight. For now, the borrow checker and I are still getting to know each other.',
    image: rust,
  },
]
