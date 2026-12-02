import { createFileRoute } from '@tanstack/react-router'
import { profile } from '../content'
import PixelIcon from '../components/PixelIcon'
import { incrementHomepageVisits } from '../server/visits'
import homeHeroImage from '../../Homepage/Avatar/Name-pixelated.png?url'
export const Route = createFileRoute('/')({
  loader: () => incrementHomepageVisits(),
  component: Home,
  head: () => ({ meta: [{ title: 'Alex Sun | Home' }, { name: 'description', content: 'Alexander Sun: Roblox, computers, data science, AI, and mathematics.' }] }),
})

function Home() {
  return <main id="main">
    <section className="home-hero wrap" aria-labelledby="home-title">
      <img className="home-hero-image" src={homeHeroImage} alt="Alex Sun beside his Roblox avatar" />
      <h1 id="home-title" className="sr-only">Alex Sun</h1>
      <a className="scroll-cue" href="#socials" aria-label="Scroll to social links">↓</a>
    </section>
    <section id="socials" className="social-section wrap" aria-label="Find me online">
      {profile.socials.map(social => <div className="social-row" key={social.name}>
        <PixelIcon name={social.icon} />
        {social.url ? <a href={social.url} target="_blank" rel="noreferrer">My {social.name}<span aria-hidden="true"> ↗</span></a> : <span className="social-pending">My {social.name}<small>LINK COMING SOON</small></span>}
      </div>)}
    </section>
  </main>
}
