import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { earlierProjects, featuredProjects } from "./projects";
import { ResearchDesk } from "./ResearchDesk";
import { PrintField } from "./PrintField";
import { BloomField } from "./BloomField";
import { ProfilePhotos, ProfilePortrait } from "./ProfilePhotos";
import { ProjectExhibit, projectExhibits } from "./Exhibit";
import { CurriculumVitae } from "./CurriculumVitae";
import { ProjectPublications, Publications } from "./Publications.jsx";
import { isMotionPreview, prefersReducedMotion } from "./motion-preference";
import "./styles.css";

document.documentElement.toggleAttribute("data-motion-preview", isMotionPreview);

const projects = [...featuredProjects, ...earlierProjects];
const emailAddress = "giselleqinxm@tongji.edu.cn";
const email = `mailto:${emailAddress}`;
const fullName = "Xuemeng Qin";
const institution = "Tongji University College of Design and Innovation";
const projectLink = (project) => `#/project/${project.slug}`;
const aboutSections = {
  "about/publications": { title: "Publications", heading: "publications-title" },
  "about/cv": { title: "CV", heading: "resume-title" },
};
const indexLabel = (index) => String(index + 1).padStart(2, "0");

function useHashRoute() {
  const readRoute = () => window.location.hash.replace(/^#\/?/, "") || "home";
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    function onChange() {
      setRoute(readRoute());
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}

function Header({ route }) {
  const workActive = route === "work" || route.startsWith("project/");

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="wordmark" href="#/" aria-current={route === "home" ? "page" : undefined}>{fullName}</a>
        <nav aria-label="Primary navigation">
          <a href="#/work" aria-current={workActive ? (route === "work" ? "page" : "location") : undefined}>Work</a>
          <a href="#/about/publications" aria-current={route === "about/publications" ? "location" : undefined}>Publications</a>
          <a href="#/about" aria-current={route === "about" ? "page" : undefined}>About</a>
          <a href="#/about/cv" aria-current={route === "about/cv" ? "location" : undefined}>CV</a>
        </nav>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="route-print-pass" key={route} aria-hidden="true"><i /><i /><i /></div>
    </header>
  );
}

function Reveal({ children, className = "", trackEntry = false }) {
  const element = useRef(null);

  useEffect(() => {
    const node = element.current;
    if (prefersReducedMotion() || !("IntersectionObserver" in window) ||
      (!trackEntry && node.getBoundingClientRect().top < window.innerHeight)) return;

    node.dataset.reveal = "waiting";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.dataset.reveal = "shown";
      observer.disconnect();
    }, { threshold: 0.13 });

    observer.observe(node);
    return () => observer.disconnect();
  }, [trackEntry]);

  return <div ref={element} className={`reveal ${className}`}>{children}</div>;
}

function ProjectIndex() {
  const [active, setActive] = useState(0);
  const preview = featuredProjects[active];

  return (
    <section className="project-index shell work-index" id="work" aria-labelledby="work-title">
      <div className="index-heading">
        <BloomField placement="work" dark />
        <h1 id="work-title">Selected projects</h1>
      </div>
      <div className="index-layout">
        <ul className="project-list">
          {featuredProjects.map((project, index) => (
            <li key={project.slug}>
              <a className="project-row" href={projectLink(project)} data-preview={index === active} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)}>
                <img className="row-image" src={project.cover} alt="" loading="lazy" />
                <span className="row-index mono">{indexLabel(index)}</span>
                <span className="row-title">{project.title}<small>{project.eyebrow}</small></span>
                <span className="row-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="preview" aria-hidden="true">
          <div className="preview-window">
            {featuredProjects.map((project, index) => (
              <img src={project.cover} key={project.slug} alt="" data-preview={index === active} loading={index === 0 ? "eager" : "lazy"} />
            ))}
            <span className="preview-ink-pass" key={preview.slug} />
          </div>
          <div className="preview-caption" key={preview.slug}>
            <p>{preview.summary}</p>
            <span className="meta-label">{preview.year}</span>
          </div>
        </div>
      </div>
      <details className="earlier-work">
        <summary>Earlier projects</summary>
        <ul>
          {earlierProjects.map((project) => (
            <li key={project.slug}><a className="text-link" href={projectLink(project)}>{project.title}</a></li>
          ))}
        </ul>
      </details>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer shell">
      <div className="footer-identity">
        <strong>{fullName}</strong>
        <span>{institution}</span>
      </div>
      <BloomField placement="footer" dark />
      <nav aria-label="Academic links">
        <a href={email}>Email</a>
        <a href="#/about/cv">CV</a>
        <a href="https://github.com/giselleqin" target="_blank" rel="noreferrer">GitHub</a>
      </nav>
    </footer>
  );
}

function Profile() {
  return (
    <section className="profile shell" aria-labelledby="profile-title">
      <Reveal className="profile-inner">
        <BloomField placement="profile" />
        <div className="profile-copy">
          <p className="meta-label section-label">Research interests</p>
          <h2 id="profile-title">Material and embodied interaction</h2>
          <p>I study Product Design at Tongji University. My projects ask how materials, touch, and physical environments shape the way people interact with technology.</p>
          <a className="text-link" href="#/about">About my research <span aria-hidden="true">↗</span></a>
        </div>
        <ProfilePortrait loading="lazy" />
      </Reveal>
      <ProfileGallery />
    </section>
  );
}

function ProfileGallery() {
  return (
    <section className="profile-gallery" aria-labelledby="profile-gallery-title">
      <h2 id="profile-gallery-title">Work in the field</h2>
      <Reveal trackEntry>
        <ProfilePhotos />
      </Reveal>
    </section>
  );
}

function HomePage() {
  return (
    <main className="route-enter" id="main-content" tabIndex={-1}>
      <ResearchDesk projects={featuredProjects} />
      <Profile />
    </main>
  );
}

function AboutPage() {
  return (
    <main className="shell about-page route-enter" id="main-content" tabIndex={-1}>
      <header className="about-lead">
        <div>
          <h1>{fullName}</h1>
          <p>I study Product Design at {institution}. My work spans human–computer interaction, programmable materials, and the design of tangible and affective experiences.</p>
          <a className="text-link" href={email}>{emailAddress}</a>
          <PrintField variant="edge" tone="light" className="about-print" />
        </div>
        <ProfilePortrait />
      </header>
      <section className="academic-details" aria-label="Research interests and education">
        <div>
          <h2>Research interests</h2>
          <ul>
            <li>Programmable materials and personal fabrication</li>
            <li>Tangible and embodied interaction</li>
            <li>Affective interaction in healthcare</li>
          </ul>
        </div>
        <div>
          <h2>Education</h2>
          <p>Product Design</p>
          <p>{institution}</p>
        </div>
      </section>
      <Publications />
      <ProfileGallery />
      <CurriculumVitae />
    </main>
  );
}

function ProjectFilm({ project }) {
  return (
    <section className="project-film shell" aria-labelledby="film-title">
      <div className="film-heading">
        <h2 id="film-title">Project film</h2>
        <a href={`https://youtu.be/${project.video}`} target="_blank" rel="noreferrer" className="text-link">Open on YouTube <span aria-hidden="true">↗</span></a>
      </div>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${project.video}?rel=0`}
        title={`${project.title} project film`}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </section>
  );
}

function ProjectBoards({ project }) {
  return (
    <section className="project-boards" aria-label="Project documentation">
      {project.images.map((image) => (
        <a key={image.src} href={image.src} target="_blank" rel="noreferrer" aria-label={`Open full size: ${image.alt}`}>
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes={image.srcSet ? "100vw" : undefined}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
          />
        </a>
      ))}
    </section>
  );
}

function ProjectPage({ project }) {
  const collection = featuredProjects.includes(project) ? featuredProjects : earlierProjects;
  const next = collection[(collection.indexOf(project) + 1) % collection.length];
  const exhibitTitle = projectExhibits[project.slug];

  return (
    <main className="project-page route-enter" id="main-content" tabIndex={-1}>
      {exhibitTitle && <ProjectExhibit project={project} title={exhibitTitle} />}
      <section className="case-header shell">
        <div className="case-masthead">
          <a className="text-link back-link" href="#/work"><span aria-hidden="true">←</span> All projects</a>
          <PrintField variant="edge" tone="light" />
        </div>
        <p className="meta-label section-label">{project.eyebrow}</p>
        <h1>{project.title}</h1>
        <div className="case-deck">
          <p>{project.summary}</p>
          {project.year && <span className="meta-label">{project.year}</span>}
        </div>
      </section>
      {!exhibitTitle && <div className="case-cover" data-slug={project.slug}><img src={project.cover} alt="" fetchPriority="high" /></div>}
      <section className="case-overview shell" aria-labelledby="overview-title">
        <Reveal className="overview-layout">
          <div>
            <h2 id="overview-title">Overview</h2>
            <p>{project.overview}</p>
            <div className="case-role"><span className="meta-label">My contribution</span><p>{project.role}</p></div>
            <ProjectPublications slug={project.slug} />
            {project.external && <a className="text-link" href={project.external.href} target="_blank" rel="noreferrer">{project.external.label} <span aria-hidden="true">↗</span></a>}
          </div>
          <div className="case-notes">
            <h3>Research context</h3><p>{project.challenge}</p>
            <h3>Approach</h3><p>{project.insight}</p>
          </div>
        </Reveal>
      </section>
      {project.video && <ProjectFilm project={project} />}
      <ProjectBoards project={project} />
      <div className="shell case-end">
        <a className="next-project" href={projectLink(next)}>
          <span className="meta-label">Next project</span>
          <strong>{next.title}</strong>
          <span className="next-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </main>
  );
}

function App() {
  const route = useHashRoute();
  const previousRoute = useRef(route);
  const project = projects.find((item) => route === `project/${item.slug}`);
  const about = route === "about" || route in aboutSections;
  const page = project || route === "work" || about ? route : "home";
  const pageTitle = project?.title ?? (page === "work" ? "Selected projects" : about && aboutSections[route] ? aboutSections[route].title : about ? "About" : "");

  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | ${fullName}` : `${fullName} | Academic Portfolio`;
  }, [pageTitle]);

  useEffect(() => {
    if (aboutSections[route]) {
      const heading = document.getElementById(aboutSections[route].heading);
      heading?.scrollIntoView({ block: "start" });
      heading?.focus({ preventScroll: true });
    } else if (previousRoute.current !== route) {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
    previousRoute.current = route;
  }, [route]);

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        document.getElementById("main-content")?.focus();
      }}>Skip to content</a>
      <Header route={page} />
      {project ? <ProjectPage key={route} project={project} /> :
        about ? <AboutPage /> :
        route === "work" ? <main className="route-enter" id="main-content" tabIndex={-1}><ProjectIndex /></main> :
        <HomePage />}
      <Footer />
    </>
  );
}

const root = createRoot(document.getElementById("root"));
if (import.meta.hot) import.meta.hot.dispose(() => root.unmount());
root.render(
  <React.StrictMode><App /></React.StrictMode>,
);
