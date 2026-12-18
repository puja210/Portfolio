import { education } from '../data/portfolio.js'
import ArrowIcon from './ArrowIcon.jsx'

function Education() {
  return (
    <section className="education-section section-wrap" id="education" aria-labelledby="education-title">
      <div className="section-label"><span>02</span> THE FOUNDATION</div>
      <div className="section-heading-row">
        <h2 id="education-title">My education<span className="heading-period">.</span></h2>
        <p>Every chapter adds a new perspective.</p>
      </div>
      <div className="education-list">
        {education.map((item) => (
          <article className="education-card" key={item.number}>
            <span className="education-number">{item.number}</span>
            <div className="education-main">
              <p className="education-level">{item.level}</p>
              <h3>{item.course}</h3>
              <p className="education-institution">{item.institution}</p>
            </div>
            <span className="education-detail">{item.detail}</span>
            <span className="education-arrow" aria-hidden="true"><ArrowIcon diagonal /></span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Education
