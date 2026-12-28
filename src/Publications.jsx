import React from "react";
import { publications } from "./publications.js";
import "./publications.css";

const me = "Xuemeng Qin";
const doiLink = (doi) => `https://doi.org/${doi}`;

export function Publications() {
  return (
    <section className="publications" aria-labelledby="publications-title">
      <h2 id="publications-title" tabIndex={-1}>Publications</h2>
      <ol className="publication-list">
        {publications.map((item) => (
          <li className="publication" key={item.id}>
            <img
              className="publication-image"
              src={`/assets/publications/${item.image}.webp`}
              srcSet={`/assets/publications/${item.image}-small.webp 640w, /assets/publications/${item.image}.webp 1280w`}
              sizes="(max-width: 680px) 90vw, 36vw"
              width="1280"
              height="720"
              alt={item.alt}
              loading="lazy"
            />
            <div className="publication-body">
              <div className="publication-venue">
                <strong>{item.venue}</strong>
                <span>{item.type}</span>
              </div>
              <h3>{item.title}</h3>
              <p className="publication-authors">
                {item.authors.map((author, index) => (
                  <React.Fragment key={author}>
                    {index > 0 && ", "}
                    {author === me ? <b>{author}</b> : author}
                    {index < item.equalContribution && "*"}
                  </React.Fragment>
                ))}
              </p>
              <p className="publication-proceedings">{item.proceedings}</p>
              <div className="publication-meta">
                <span className="publication-status" data-published={item.doi ? "" : undefined}>{item.status}</span>
                {item.doi && <a className="text-link" href={doiLink(item.doi)} target="_blank" rel="noreferrer" aria-label={`Read the ${item.venue} ${item.type.toLowerCase()} in the ACM Digital Library`}>ACM Digital Library <span aria-hidden="true">↗</span></a>}
                <a className="text-link" href={`#/project/${item.project}`}>Project <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <p className="publication-note">* Equal contribution</p>
    </section>
  );
}

export function ProjectPublications({ slug }) {
  const related = publications.filter((item) => item.project === slug);
  if (!related.length) return null;

  return (
    <div className="case-role">
      <span className="meta-label">Publications</span>
      <ul className="case-publications">
        {related.map((item) => (
          <li key={item.id}>
            {item.doi
              ? <a href={doiLink(item.doi)} target="_blank" rel="noreferrer">{item.venue} {item.type.toLowerCase()} <span aria-hidden="true">↗</span></a>
              : <span>{item.venue} {item.type.toLowerCase()}</span>}
            <span className="case-publication-status">{item.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
