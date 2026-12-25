import Contact from './components/Contact'
import Details from './components/Details'
import Landing from './components/Landing'
import Section from './components/Section'
import TopBar from './components/TopBar'
import { Arrow } from './components/icons'
import { jobs, learnflow, links } from './content'

export default function App() {
  return (
    <>
      <TopBar />
      <Landing />

      <main className="page">
        <Section id="experience" title="Experience">
          {jobs.map((job, i) => (
            <Details key={job.source} item={job} startOpen={i === 0} />
          ))}
        </Section>

        <Section id="projects" title="Projects">
          <Details item={learnflow} />
          <a className="row" href={links.krillboard}>
            <div>
              <span className="source">krillboard.github.io</span>
              <h3>Krillboard</h3>
              <p>A leaderboard for Krillion, a daily brain game my friends and I are way too competitive about.</p>
            </div>
            <span className="circle">
              <Arrow />
            </span>
          </a>
        </Section>

        <Contact />
      </main>
    </>
  )
}
