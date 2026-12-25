import { useRef, useState } from 'react'
import { funFacts } from '../data/content'

export default function FunFacts() {
  const track = useRef<HTMLUListElement>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  function updateEdges() {
    const el = track.current
    if (!el) return
    setAtStart(el.scrollLeft < 8)
    setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8)
  }

  function move(direction: 1 | -1) {
    const el = track.current
    const [first, second] = el?.children ?? []
    if (!el || !first || !second) return
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left
    el.scrollBy({ left: direction * step })
  }

  const arrows = [
    { label: 'Previous fact', direction: -1, disabled: atStart, path: 'M15 4 7 12l8 8' },
    { label: 'Next fact', direction: 1, disabled: atEnd, path: 'm9 4 8 8-8 8' },
  ] as const

  return (
    <section id="fun-facts" className="bg-wing py-16 md:py-24">
      <div className="wrap">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-4xl md:text-5xl">Fun facts</h2>
          <div className="flex shrink-0 gap-3">
            {arrows.map((arrow) => (
              <button
                key={arrow.label}
                type="button"
                aria-label={arrow.label}
                aria-disabled={arrow.disabled}
                onClick={() => !arrow.disabled && move(arrow.direction)}
                className="btn btn-star px-2.5! aria-disabled:cursor-default aria-disabled:opacity-40"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-6 fill-none stroke-current stroke-3"
                >
                  <path d={arrow.path} />
                </svg>
              </button>
            ))}
          </div>
        </div>

        <ul
          ref={track}
          onScroll={updateEdges}
          tabIndex={0}
          aria-label="Fun facts, scroll sideways for more"
          className="mt-10 flex snap-x snap-mandatory [scrollbar-width:none] gap-5 overflow-x-auto motion-safe:scroll-smooth"
        >
          {funFacts.map((fact) => (
            <li
              key={fact.title}
              className="pixel w-[85%] max-w-[19rem] shrink-0 snap-start bg-white lg:flex lg:w-[calc(50%-0.625rem)] lg:max-w-none lg:items-center"
            >
              <img
                src={fact.image}
                width={304}
                height={304}
                alt=""
                className="aspect-square w-full object-cover lg:w-64 lg:shrink-0"
              />
              <div className="px-7 pt-6 pb-9 lg:py-6">
                <h3 className="text-xl lg:text-2xl">{fact.title}</h3>
                <p className="mt-2">{fact.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
