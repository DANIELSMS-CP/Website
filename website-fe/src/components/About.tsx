import { useState } from 'react'
import singing from '../assets/characters/aemeath3.jpeg'
import { dialogue } from '../data/content'

export default function About() {
  const [line, setLine] = useState(0)
  const last = line === dialogue.length - 1

  return (
    <section id="about" className="bg-wing py-16 md:py-24">
      <div className="wrap grid items-center gap-10 md:grid-cols-[1fr_1.35fr] md:gap-14">
        <div>
          <h2 className="text-4xl md:text-5xl">About Daniel</h2>
          <p className="mt-5 max-w-md text-lg">
            I'm Daniel Simanullang, a Computer Science and Design student in Singapore. I compete in
            programming contests, coach students for theirs, and build for the web. I'm also into
            anime, as you may have noticed.
          </p>
          <p className="mt-4 max-w-md text-lg">Or let Aemeath introduce me.</p>
        </div>

        {/* Visual novel scene */}
        <div className="pixel bg-white">
          <img
            src={singing}
            width={736}
            height={736}
            loading="lazy"
            alt="Chibi Aemeath singing into a crystal microphone"
            className="aspect-square w-full object-cover object-[50%_75%] sm:aspect-[4/3]"
          />
          <div className="relative px-7 pt-9 pb-5 sm:px-9">
            <p className="absolute -top-5 left-7 bg-stage px-4 py-1 font-display text-lg text-white sm:left-9">
              Aemeath
            </p>
            <p aria-live="polite" className="min-h-[7rem] text-lg font-bold sm:min-h-[5.25rem]">
              {dialogue[line]}
            </p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-[15px]">
                {line + 1} of {dialogue.length}
              </span>
              <button
                type="button"
                onClick={() => setLine(last ? 0 : line + 1)}
                className="btn btn-star"
              >
                {last ? 'Start again' : 'Next'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
