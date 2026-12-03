import React, { useEffect, useRef } from "react";
import "../css/Experience.css";
import { experiences } from "../siteConfig";

export default function Experience() {
  const timelineRef = useRef(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    const items = Array.from(timeline.querySelectorAll(".timeline-item"));
    let frame = null;

    const updateProgress = () => {
      frame = null;
      const bounds = timeline.getBoundingClientRect();
      const readingPosition = window.innerHeight * 0.5;
      const trackHeight = Math.max(1, items.at(-1).getBoundingClientRect().bottom - bounds.top);
      // Keep the fill tip at the viewport midpoint while the track crosses it.
      const progress = Math.min(1, Math.max(0, (readingPosition - bounds.top) / trackHeight));
      const filledPosition = bounds.top + trackHeight * progress;
      timeline.style.setProperty("--timeline-track-height", `${trackHeight}px`);
      timeline.style.setProperty("--timeline-progress", progress);
      let currentIndex = -1;
      items.forEach((item, index) => {
        const year = item.querySelector(".timeline-year").getBoundingClientRect();
        const passed = year.top + year.height / 2 <= filledPosition;
        item.classList.toggle("is-passed", passed);
        if (passed) currentIndex = index;
      });
      items.forEach((item, index) => item.classList.toggle("is-current", index === currentIndex && bounds.bottom > 0));
    };
    if (!items.length) return;
    const scheduleUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateProgress);
    };
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(timeline);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      resizeObserver.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
      timeline.style.removeProperty("--timeline-progress");
      timeline.style.removeProperty("--timeline-track-height");
      items.forEach((item) => {
        item.classList.remove("is-passed", "is-current");
      });
    };
  }, []);


  return (
    <section className="experience" id="experience">
      <div className="card-title">Experience</div>
      <div className="timeline-container" ref={timelineRef}>
        {experiences.map((experience) => {
          const single = experience.roles.length === 1;
          const [first] = experience.roles;
          return (
          <article className={`timeline-item${experience.ongoing ? " is-ongoing" : ""}`} key={experience.organization}>
            <div className="timeline-year">{experience.badge}</div>
            <div className="timeline-content">
              <div className="org-logo-container">
                <img className="org-logo" src={experience.logo} alt={`${experience.organization} logo`} />
              </div>
              <div className="exp-container">
                <div className="timeline-header">
                  <div className="exp-organization">
                    {single ? <>
                      <div className="exp-title">{first.role}</div>
                      <div className="exp-company">{experience.organization}{first.employmentType ? ` · ${first.employmentType}` : ""}</div>
                    </> : <div className="exp-organization-name">{experience.organization}</div>}
                  </div>
                  <div className="exp-period">
                    <div>{single ? first.periodLabel : experience.tenureLabel}</div>
                    {single && <div className="exp-location">{first.location}</div>}
                  </div>
                </div>
                {single ? first.details.length > 0 && (
                  <ul className="exp-details">
                    {first.details.map((detail) => (
                      <li key={detail.label}>
                        <span><span className="exp-project-name">{detail.label}</span> {detail.text}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ol className="exp-roles">
                    {experience.roles.map((role) => (
                      <li className="exp-role-item" key={`${role.role}-${role.period}`}>
                        <div className="exp-role-header">
                          <span className="exp-title exp-title-sub">{role.role}</span>
                          <span className="exp-role-period">{[role.employmentType, role.periodLabel, role.location].filter(Boolean).join(" · ")}</span>
                        </div>
                        {role.details.length > 0 && (
                          <ul className="exp-details">
                            {role.details.map((detail) => (
                              <li key={detail.label}>
                                <span><span className="exp-project-name">{detail.label}</span> {detail.text}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </div>
          </article>
          );
        })}
      </div>
    </section>
  );
}
