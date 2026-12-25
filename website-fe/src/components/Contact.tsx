import laughing from '../assets/characters/aemeath2.jpeg'
import { contacts } from '../data/content'

export default function Contact() {
  return (
    <footer id="contact" className="bg-stage py-16 text-white md:py-24">
      <div className="wrap grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="text-4xl md:text-5xl">Thanks for stopping by</h2>
          <p className="mt-5 max-w-md text-lg font-bold">
            Want to talk about code, contests or this season’s anime? Say hi.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            {contacts.map((contact) => (
              <a key={contact.label} href={contact.href} className="btn">
                {contact.label}
              </a>
            ))}
            <a href="#top" className="btn btn-star">Back to top</a>
          </div>
          <p className="mt-10 text-[15px]">
            Aemeath is a character from Wuthering Waves by Kuro Games. This is an unofficial fan-themed site.
          </p>
        </div>
        <img
          src={laughing}
          width={736}
          height={736}
          loading="lazy"
          alt="Chibi Aemeath laughing with her eyes closed"
          className="pixel w-full"
        />
      </div>
    </footer>
  )
}
