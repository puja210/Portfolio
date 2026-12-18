import ArrowIcon from './ArrowIcon.jsx'

function About() {
  return (
    <section className="intro-section section-wrap" id="about" aria-labelledby="about-title">
      <div className="section-label"><span>01</span> A LITTLE ABOUT ME</div>
      <div className="intro-content">
        <h2 id="about-title">Turning curiosity<br />into <em>capability.</em></h2>
        <div className="intro-text">
          <p>
            I&apos;m currently pursuing Computer Science Engineering at Pune University. I enjoy
            exploring software development—from core programming concepts to building for the web.
          </p>
          <p>
            I bring a proactive, self-motivated approach to learning, and I&apos;m always looking
            for the next problem that will help me grow as an engineer.
          </p>
          <a className="text-link" href="#education">A little more about my journey <ArrowIcon /></a>
        </div>
      </div>
      <div className="principle-strip">
        <span>THINK DEEPLY</span><span className="principle-symbol">✳</span>
        <span>STAY CURIOUS</span><span className="principle-symbol">✳</span>
        <span>MAKE IT MATTER</span>
      </div>
    </section>
  )
}

export default About
