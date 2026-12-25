import { posts } from '../lib/posts'

const links = [
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Awards', href: '/#achievements' },
  ...(posts.length > 0 ? [{ label: 'Blog', href: '/#blog' }] : []),
  { label: 'Fun', href: '/#fun-facts' },
  { label: 'Contact', href: '/#contact' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-20 bg-white">
      <nav aria-label="Main" className="wrap flex items-center justify-between gap-4">
        <a href="/#top" className="hidden py-3 font-display text-xl sm:block">Daniel</a>
        <ul className="flex w-full justify-between gap-2 overflow-x-auto [scrollbar-width:none] sm:w-auto sm:gap-5 md:gap-7">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="flex min-h-12 items-center text-[13px] font-bold decoration-rose decoration-3 underline-offset-6 hover:underline sm:text-base"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
