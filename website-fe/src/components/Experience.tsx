import { jobs } from '../data/content'
import Star from './Star'

export default function Experience() {
  return (
    <section id="experience" className="bg-white py-16 md:py-24">
      <div className="wrap">
        <h2 className="text-4xl md:text-5xl">Experience</h2>
        <ol className="mt-10">
          {jobs.map((job) => (
            <li
              key={job.company}
              className="relative ml-4 grid gap-4 border-l-4 border-hair pb-12 pl-8 last:pb-0 md:grid-cols-[1fr_1.5fr] md:gap-10 md:pl-12"
            >
              <Star className="absolute top-0 -left-[18px] size-8 text-star" />
              <div>
                <h3 className="text-2xl">{job.role}</h3>
                <p className="mt-2 font-black text-rose">{job.company}</p>
                <p>{job.dates}</p>
              </div>
              <ul className="list-[square] space-y-2 pl-5 marker:text-rose">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
