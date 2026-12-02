import { createFileRoute } from '@tanstack/react-router'
import Artwork from '../components/Artwork'
import { profile } from '../content'
import reverseBridgeImage from '../../Roblox Games/RB.webp?url'
import eternalTowersImage from '../../Roblox Games/EToH.webp?url'
import beeSwarmImage from '../../Roblox Games/BSS.webp?url'

export const Route = createFileRoute('/about')({
  component: About,
  head: () => ({ meta: [{ title: 'About Me | Alex Sun' }] }),
})

function About() {
  return <main id="main" className="wrap about-page">
    <h1 className="sr-only">About Alexander Sun</h1>
    <section className="bio-section" aria-label="Introduction">
      <Artwork />
      <div className="intro-bubbles">
        <div className="speech-panel">
          <p>My name is <strong>Alexander Sun</strong>.</p>
        </div>
        <div className="speech-panel">
          <p>I am based in the <strong>Los Angeles area</strong>!</p>
        </div>
        <div className="speech-panel">
          <p>I am currently a <span className="blank-detail">{profile.role || '[role]'}</span> at <a className="blank-detail" href="https://www.mbusd.org/o/mchs" target="_blank" rel="noopener noreferrer">{profile.university || '[university]'}</a>.</p>
          <p className="class-year">(Class of <strong>2027</strong>)</p>
        </div>
      </div>
    </section>
    <section className="bio-section reverse" aria-label="Interests">
      <Artwork variant="alternate" />
      <div className="speech-panel">
        <p>I am interested in <strong>Roblox</strong>, <strong>computers</strong>, <strong>data science</strong>, <strong>AI</strong>, and <strong>mathematics</strong>!</p>
        <p>I plan on majoring in <strong>Data Science</strong> (<strong>DS</strong>).</p>
        <p>I hope I can get a job in the tech industry!</p>
      </div>
    </section>
    <section className="roblox-section" aria-label="Roblox games">
      <div className="speech-panel roblox-statement">
        <p>I mainly play <strong>OBBY GAMES</strong> on <strong>ROBLOX</strong>, as I love <strong>PRACTICING</strong> my <strong>SKILLS</strong> and they also are an amazing source for me to <strong>COLLECT MY STATS</strong>. I HAVE BEEN PLAYING <strong>ROBLOX</strong> SINCE <strong>2017</strong>!</p>
      </div>
    </section>
    <section className="favorite-games" aria-labelledby="favorite-games-title">
      <h2 id="favorite-games-title">My Favorite Roblox Games</h2>
      <div className="favorite-game-grid">
        <figure className="favorite-game">
          <a href="https://www.roblox.com/games/6880144721/Reverse-Bridge" target="_blank" rel="noopener noreferrer">
            <img src={reverseBridgeImage} alt="Reverse Bridge on Roblox" />
          </a>
          <figcaption><strong>Reverse Bridge</strong><span>By FutileEndeavors</span></figcaption>
        </figure>
        <figure className="favorite-game">
          <a href="https://www.roblox.com/games/8562822414/Eternal-Towers-of-Hell" target="_blank" rel="noopener noreferrer">
            <img src={eternalTowersImage} alt="Eternal Towers of Hell on Roblox" />
          </a>
          <figcaption><strong>Eternal Towers of Hell</strong><span>By ObrenTube</span></figcaption>
        </figure>
        <figure className="favorite-game">
          <a href="https://www.roblox.com/games/1537690962/Bee-Swarm-Simulator" target="_blank" rel="noopener noreferrer">
            <img src={beeSwarmImage} alt="Bee Swarm Simulator on Roblox" />
          </a>
          <figcaption><strong>Bee Swarm Simulator</strong><span>By Onett</span></figcaption>
        </figure>
      </div>
    </section>
  </main>
}
