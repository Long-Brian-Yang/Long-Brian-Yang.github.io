import { education, awards, isSectionVisible } from "../siteConfig";
import { Landmark, Trophy } from "lucide-react";
import "../css/AcademicBackground.css";

export default function AcademicBackground({ section }) {
  const showEducation = !section || section === "education";
  const showAwards = !section || section === "awards";
  return <>
    {showEducation && isSectionVisible(education) && <section className="academic-section" id="education" aria-labelledby="education-heading">
      <h2 className="card-title" id="education-heading">Education</h2>
      <ul className="academic-list education-path">
        {education.items.map((item, index) => <li className="edu-card" key={`${item.institution}-${index}`}>
          <span className="edu-logo" aria-hidden="true">{item.logo ? <img src={item.logo} alt="" /> : <Landmark />}</span>
          <div className="edu-body">
            <div className="edu-header">
              <div className="edu-main">
                <h3 className="edu-title">{item.institution}</h3>
                {(item.degree || item.field) && <div className="edu-degree">{[item.degree, item.field].filter(Boolean).join(", ")}</div>}
              </div>
              <div className="edu-when">
                {item.period && <div>{item.period}</div>}
                {item.location && <div className="edu-location">{item.location}</div>}
              </div>
            </div>
            {item.description && <p className="edu-description">{item.description}</p>}
          </div>
        </li>)}
      </ul>
    </section>}
    {showAwards && isSectionVisible(awards) && <section className="academic-section" id="awards" aria-labelledby="awards-heading">
      <h2 className="card-title" id="awards-heading">Selected Awards</h2>
        <ul className="academic-list awards-list">
        {awards.items.map((item, index) => <li className="academic-item" key={`${item.title}-${index}`}>
          <span className="honor-emblem" aria-hidden="true"><Trophy /></span>
          <div className="academic-details">
            <div className="academic-item-heading"><h3>{item.title}</h3></div>
            {item.organization && <p className="academic-subtitle">{item.organization}</p>}
            {item.description && <p className="academic-description">{item.description}</p>}
          </div>
          {item.year && <span className="award-year">{item.year}</span>}
        </li>)}
        </ul>
    </section>}
  </>;
}
