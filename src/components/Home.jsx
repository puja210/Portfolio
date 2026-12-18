import ArrowIcon from './ArrowIcon.jsx'
import portrait from '../assets/puja-adhikary.webp'

function Home() {
  return (
    <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> COMPUTER SCIENCE ENGINEERING STUDENT</p>
        <h1 id="hero-title">Curious mind.<br /><span>Building what&apos;s next.</span></h1>
        <div className="hero-bottom">
          <p className="hero-intro">
            I&apos;m <strong>Puja Adhikary</strong>, a third-year CS engineering student who loves
            learning how thoughtful technology can make a difference.
          </p>
          <a className="round-link" href="#about" aria-label="Scroll to learn about Puja">
            <ArrowIcon />
          </a>
        </div>
      </div>

      <div className="hero-art">
        <img className="hero-portrait" src={portrait} alt="Portrait of Puja Adhikary" />
        <span className="art-note">LEARN · BUILD · REPEAT</span>
      </div>

      <div className="hero-meta">
        <span>PUNE UNIVERSITY · 3RD YEAR</span>
        <span className="meta-divider" />
        <span>OPEN TO LEARNING &amp; OPPORTUNITIES</span>
        <a href="#about" className="scroll-hint">SCROLL TO EXPLORE <span>↓</span></a>
      </div>
    </section>
  )
}

export default Home
