import { projects } from '../data/content'
import Star from './Star'

const colors = ['bg-hair', 'bg-wing', 'bg-white', 'bg-star']

export default function Projects() {
  return (
    <section id="projects" className="bg-stage py-16 md:py-24">
      <div className="wrap">
        <h2 className="text-4xl text-white md:text-5xl">Projects</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className={`pixel relative flex flex-col justify-end overflow-hidden p-7 pt-24 sm:p-10 sm:pt-32 ${colors[i % colors.length]}`}
            >
              <Star
                className={`absolute -top-8 -right-8 size-44 ${
                  colors[i % colors.length] === 'bg-white' ? 'text-hair' : 'text-white/60'
                }`}
              />
              <h3 className="relative text-2xl sm:text-3xl">
                {project.href ? (
                  <a
                    href={project.href}
                    className="underline decoration-2 underline-offset-6 hover:decoration-4"
                  >
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p className="relative mt-3 max-w-prose">{project.description}</p>
              <p className="relative mt-4 font-black">{project.tags.join(', ')}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
