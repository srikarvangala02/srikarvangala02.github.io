import { links } from '../content'
import SearchBar from './SearchBar'
import { Search } from './icons'

const socials = [
  ['LinkedIn', links.linkedin],
  ['GitHub', links.github],
  ['Email', `mailto:${links.email}`],
]

export default function Landing() {
  return (
    <header id="about" className="page landing">
      <nav className="fade">
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="fade" style={{ animationDelay: '0.15s' }}>
        <SearchBar text="who is srikar" delay={450} />
      </div>

      <div className="socials fade" style={{ animationDelay: '1.3s' }}>
        {socials.map(([name, url]) => (
          <a key={name} href={url}>
            <Search size={15} />
            {name}
          </a>
        ))}
      </div>

      <div className="intro fade" style={{ animationDelay: '1.5s' }}>
        <img src="/photo.jpg" alt="Srikar Vangala" width="900" height="1064" />
        <div>
          <h1>Srikar Vangala</h1>
          <div className="bio">
            <p>
              Hi! I'm Srikar, a data science student at the University of Georgia. I'm currently interning on the AI
              Engineering team at Shake Shack, working on bringing AI into every step of how we build software.
            </p>
            <p>
              I've worked across energy, scientific research, and hospitality, learning a new side of data and AI each
              time. Lately I've been getting into running, and I'm very passionate about daily brain games (see:{' '}
              <a href={links.krillboard}>Krillboard</a>). I'm also a proud co-president of ICX, the Indian Cultural
              Exchange at UGA!
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
