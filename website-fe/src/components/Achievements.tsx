import { achievements, skills } from '../data/content'

export default function Achievements() {
  const top = achievements.slice(0, 3)
  const rest = achievements.slice(3)

  return (
    <section id="achievements" className="bg-blush py-16 md:py-24">
      <div className="wrap">
        <h2 className="text-4xl md:text-5xl">Awards and results</h2>
        <ul className="mt-10 grid gap-8 sm:grid-cols-3">
          {top.map((item) => (
            <li key={item.event}>
              <p className="font-display text-6xl leading-none text-rose lg:text-8xl">{item.result}</p>
              <p className="mt-3 font-bold">{item.event}</p>
              {item.date && <p>{item.date}</p>}
            </li>
          ))}
        </ul>
        <div className="mt-14 grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-14">
          <ul className="self-start border-t-2 border-hair">
            {rest.map((item) => (
              <li
                key={item.event}
                className="grid gap-x-6 border-b-2 border-hair py-4 sm:grid-cols-[11rem_1fr] sm:items-baseline"
              >
                <span className="font-display text-lg">{item.result}</span>
                <span>
                  {item.event}
                  {item.date && `, ${item.date}`}
                </span>
              </li>
            ))}
          </ul>
          <div className="pixel self-start bg-white p-8 sm:p-10">
            <h2 className="text-3xl">Skills</h2>
            <dl className="mt-5 space-y-4">
              {skills.map((skill) => (
                <div key={skill.group}>
                  <dt className="font-black text-rose">{skill.group}</dt>
                  <dd>{skill.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
