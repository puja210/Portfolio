import { softSkills, technicalSkills } from '../data/portfolio.js'

function Skills() {
  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-title">
      <div className="section-wrap skills-wrap">
        <div className="section-label section-label--light"><span>03</span> MY TOOLKIT</div>
        <div className="skills-heading">
          <h2 id="skills-title">Skills I&apos;m<br /><em>growing with.</em></h2>
          <p>A work in progress, by design. Here are some of the tools and strengths I bring to the table.</p>
        </div>
        <div className="skill-groups">
          <div className="skill-group">
            <div className="skill-group-title"><span>01 / TECHNICAL</span><span>{String(technicalSkills.length).padStart(2, '0')} SKILLS</span></div>
            <ul className="skill-list">
              {technicalSkills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
          <div className="skill-group soft-skill-group">
            <div className="skill-group-title"><span>02 / HOW I WORK</span><span>{String(softSkills.length).padStart(2, '0')} STRENGTHS</span></div>
            <ul className="skill-list">
              {softSkills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        </div>
        <div className="skills-stamp" aria-hidden="true">ALWAYS<br />LEARNING <span>✳</span></div>
      </div>
    </section>
  )
}

export default Skills
