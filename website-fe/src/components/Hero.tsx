import daniel from '../assets/daniel.jpg'
import Star from './Star'

/** Loose pixels drifting off the edge of the hero art (desktop only). */
const pixels = [
  { left: '44%', top: '13%', width: 52, height: 26, color: 'bg-white' },
  { left: '39%', top: '19%', width: 26, height: 14, color: 'bg-wing' },
  { left: '45%', top: '63%', width: 34, height: 34, color: 'bg-wing' },
  { left: '41%', top: '78%', width: 60, height: 28, color: 'bg-white' },
  { left: '36%', top: '88%', width: 24, height: 24, color: 'bg-stage' },
]

export default function Hero() {
  return (
    <section id="top" className="grid-lines relative overflow-hidden bg-hair">
      <div className="wrap relative z-10 flex items-center md:min-h-[min(46rem,calc(100svh-3rem))]">
        <div className="pt-10 md:w-[46%] md:py-10">
          <p lang="ja" aria-hidden="true" className="flex items-center gap-3 font-display text-2xl text-rose">
            <Star className="size-7" />
            ダニエル
          </p>
          <h1 className="mt-4 text-5xl md:text-[2.6rem] lg:text-6xl xl:text-7xl">Hi, I'm Daniel</h1>
          <p className="mt-5 max-w-md text-xl font-bold">
            Competitive programmer, coach and web developer, studying Computer Science and Design at
            SUTD.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="btn btn-star">See my projects</a>
            <a href="#about" className="btn">About me</a>
          </div>
        </div>
      </div>
      {pixels.map(({ color, ...box }, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`float absolute hidden lg:block ${color}`}
          style={{ ...box, animationDelay: `${i * -1.3}s` }}
        />
      ))}
      <img
        src={daniel}
        width={700}
        height={700}
        alt="Daniel in a checked shirt, giving a thumbs up"
        className="dissolve mt-6 w-full object-cover md:absolute md:inset-y-0 md:right-0 md:mt-0 md:h-full md:w-[54%] md:object-[8%_50%]"
      />
    </section>
  )
}
