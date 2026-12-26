import React, { useEffect, useRef, useState } from "react";
import { MaterialExhibit } from "./Exhibit";
import "./research-desk.css";

const folderLabels = {
  lasermorph: "Programmable materials",
  "borrowed-growth": "Interactive installation",
  onda: "Tactile interaction",
  "the-7th-pier": "Narrative game",
};

export function ResearchDesk({ projects }) {
  const [active, setActive] = useState(null);
  const lastFolder = useRef(null);
  const heading = useRef(null);
  const folders = useRef(null);

  useEffect(() => {
    if (active) {
      heading.current?.focus();
    } else if (lastFolder.current) {
      folders.current?.querySelector(`[data-folder="${lastFolder.current}"]`)?.focus();
    }
  }, [active]);

  return (
    <section
      className="research-desk shell"
      aria-labelledby="desk-heading"
      onKeyDown={(event) => {
        if (event.key === "Escape" && active) setActive(null);
      }}
    >
      {active ? (
        <div className="desk-open">
          <button type="button" className="desk-back text-link" onClick={() => setActive(null)}>
            <span aria-hidden="true">←</span> Back to the desk
          </button>
          <article className={`desk-document folder-${active.slug}`}>
            <div className="desk-document-paper">
              <p className="desk-document-label">{folderLabels[active.slug]}</p>
              <h1 id="desk-heading" ref={heading} tabIndex={-1}>{active.title}</h1>
              <p className="desk-summary">{active.summary}</p>
              {active.slug === "lasermorph" ? (
                <div className="desk-material">
                  <MaterialExhibit />
                  <figure className="desk-shoot">
                    <img src="/assets/profile/documenting-small.webp" alt="Photographing the LaserMorph prototype" width="240" height="320" />
                    <figcaption>On set with LaserMorph</figcaption>
                  </figure>
                </div>
              ) : (
                <img className="desk-document-cover" src={active.cover} alt={`${active.title} project photograph`} />
              )}
              <a className="desk-case-link text-link" href={`#/project/${active.slug}`}>
                Read the full case <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
      ) : (
        <div className="desk-closed">
          <h1 className="desk-wordmark" id="desk-heading">
            <img src="/assets/profile/xuemeng-qin-wordmark.svg" width="1768" height="890" alt="Xuemeng Qin" fetchPriority="high" />
          </h1>
          <p className="desk-intro">I’m a product design student at Tongji University, working across materials and interaction design.</p>
          <figure className="desk-photo">
            <img src="/assets/profile/demonstration.webp" width="1320" height="990" alt="Presenting my design at Shanghai International Design Week" />
            <figcaption>Shanghai International Design Week</figcaption>
          </figure>
          <div className="desk-projects" ref={folders}>
            <p className="desk-folder-instruction">Open a project <span aria-hidden="true">↘</span></p>
            {projects.map((project) => (
              <button
                className={`desk-folder folder-${project.slug}`}
                key={project.slug}
                type="button"
                data-folder={project.slug}
                onClick={() => {
                  lastFolder.current = project.slug;
                  setActive(project);
                }}
              >
                <span className="desk-folder-title">{project.title} <span aria-hidden="true">↗</span></span>
                <span className="desk-folder-subtitle">{folderLabels[project.slug]}</span>
                <img className="desk-folder-image" src={project.thumbnail ?? project.cover} alt="" />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
