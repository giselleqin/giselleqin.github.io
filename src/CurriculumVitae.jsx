import React from "react";
import { experience, honors, skills } from "./cv-data";
import { earlierProjects, featuredProjects } from "./projects";
import { PrintField } from "./PrintField";

const highlights = [
  {
    project: "lasermorph",
    title: "LaserMorph",
    caption: "Programmable materials · UIST 2026 poster paper",
    image: featuredProjects.find(({ slug }) => slug === "lasermorph").cover,
  },
  {
    project: "borrowed-growth",
    title: "Borrowed Growth",
    caption: "Interactive installation · Critical design",
    image: featuredProjects.find(({ slug }) => slug === "borrowed-growth").cover,
  },
  {
    project: "lumaskin",
    title: "LumaSkin",
    caption: "Linköping University · Interaction prototyping",
    image: earlierProjects.find(({ slug }) => slug === "lumaskin").cover,
  },
];

function jumpToSection(event, id) {
  event.preventDefault();
  const heading = document.getElementById(id);
  heading?.scrollIntoView({ block: "start" });
  heading?.focus({ preventScroll: true });
}

function ExperienceEntry({ entry, open }) {
  return (
    <details className="cv-entry" open={open}>
      <summary>
        <span className="cv-entry-heading">
          <strong>{entry.title}</strong>
          {entry.context && <span>{entry.context}</span>}
        </span>
        <span className="cv-date">{entry.date}</span>
      </summary>
      <div className="cv-entry-body">
        <ul>{entry.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        {entry.project && <a className="text-link" href={`#/project/${entry.project}`}>{entry.projectTitle} documentation <span aria-hidden="true">↗</span></a>}
      </div>
    </details>
  );
}

export function CurriculumVitae() {
  const sectionLinks = [...experience, { id: "honors", title: "Honors & awards" }, { id: "methods", title: "Methods & tools" }];

  return (
    <section className="cv" aria-labelledby="resume-title">
      <div className="cv-heading">
        <h2 id="resume-title" tabIndex={-1}>Curriculum vitae</h2>
        <PrintField variant="edge" tone="light" />
      </div>
      <div className="cv-gallery" aria-label="Selected project documentation">
        {highlights.map((item) => (
          <a href={`#/project/${item.project}`} key={item.project}>
            <img src={item.image} alt="" loading="lazy" />
            <strong>{item.title}</strong>
            <span>{item.caption}</span>
          </a>
        ))}
      </div>
      <div className="cv-layout">
        <nav aria-label="CV sections" className="cv-nav">
          {sectionLinks.map(({ id, title }) => (
            <a key={id} href={`#cv-${id}`} onClick={(event) => jumpToSection(event, `cv-${id}`)}>{title}</a>
          ))}
        </nav>
        <div>
          {experience.map(({ id, title, entries }) => (
            <section key={id} className="cv-section" aria-labelledby={`cv-${id}`}>
              <h3 id={`cv-${id}`} tabIndex={-1}>{title}</h3>
              {entries.map((entry) => <ExperienceEntry key={entry.title} entry={entry} open={id === "education"} />)}
            </section>
          ))}
          <section className="cv-section" aria-labelledby="cv-honors">
            <h3 id="cv-honors" tabIndex={-1}>Honors &amp; awards</h3>
            <ul className="cv-honors">{honors.map((honor) => <li key={honor}>{honor}</li>)}</ul>
          </section>
          <section className="cv-section" aria-labelledby="cv-methods">
            <h3 id="cv-methods" tabIndex={-1}>Methods &amp; tools</h3>
            <dl className="cv-methods">
              {skills.map(({ title, items }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </section>
  );
}
