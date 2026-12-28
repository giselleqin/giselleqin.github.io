import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MaterialExhibit, ReceiverExhibit } from "./Exhibit";
import { BloomField } from "./BloomField";
import { isMotionPreview } from "./motion-preference";
import "./research-desk.css";

const folderLabels = {
  lasermorph: "Programmable materials",
  "borrowed-growth": "Interactive installation",
  onda: "Affective interaction",
  "the-7th-pier": "Narrative game",
};

const folderTransition = {
  layout: { type: "spring", stiffness: 330, damping: 34, mass: .85 },
};

const growthViews = {
  overview: { label: "Whole installation", note: "Look closer at the screens or the living plants." },
  digital: { label: "Digital plants", note: "The screens show the digital plants responding to visitors’ gestures." },
  living: { label: "Living plants", note: "Below the screen, the case houses the living plants. A sensor measures soil moisture." },
};

function GrowthViewer({ cover }) {
  const [view, setView] = useState("overview");
  const viewControls = useRef({});

  function openMarker(id) {
    setView(id);
    viewControls.current[id]?.focus({ preventScroll: true });
  }

  return (
    <div className="desk-growth" data-view={view}>
      <div className="desk-growth-image">
        <img src={cover} alt="Borrowed Growth installation with digital plants on screens above a transparent case of living plants" />
        {view === "overview" && (
          <>
            <button className="desk-plant-marker desk-plant-marker--digital" type="button" aria-label="Look closer at the digital plants" onClick={() => openMarker("digital")}>+</button>
            <button className="desk-plant-marker desk-plant-marker--living" type="button" aria-label="Look closer at the living plants" onClick={() => openMarker("living")}>+</button>
          </>
        )}
      </div>
      <div className="desk-growth-controls">
        <div className="desk-growth-views" role="group" aria-label="Installation views">
          {Object.entries(growthViews).map(([id, option]) => (
            <button key={id} ref={(node) => { viewControls.current[id] = node; }} type="button" aria-pressed={view === id} onClick={() => setView(id)}>{option.label}</button>
          ))}
        </div>
        <p aria-live="polite">{growthViews[view].note}</p>
      </div>
    </div>
  );
}

export function ResearchDesk({ projects }) {
  const [active, setActive] = useState(null);
  const [dragging, setDragging] = useState(null);
  const draggedFolder = useRef(false);
  const lastFolder = useRef(null);
  const heading = useRef(null);
  const folders = useRef(null);
  const systemReducedMotion = useReducedMotion();
  const reducedMotion = systemReducedMotion && !isMotionPreview;

  function openFolder(project) {
    lastFolder.current = project.slug;
    setActive(project);
  }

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
            <motion.div
              className="desk-document-paper"
              layoutId={reducedMotion ? undefined : active.slug}
              transition={folderTransition}
            >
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
              ) : active.slug === "the-7th-pier" ? (
                <div className="desk-receiver"><ReceiverExhibit cover={active.cover} /></div>
              ) : active.slug === "borrowed-growth" ? (
                <GrowthViewer cover={active.cover} />
              ) : (
                <img className="desk-document-cover" src={active.cover} alt={`${active.title} project photograph`} />
              )}
              <a className="desk-case-link text-link" href={`#/project/${active.slug}`}>
                Read the full case <span aria-hidden="true">↗</span>
              </a>
            </motion.div>
          </article>
        </div>
      ) : (
        <div className="desk-closed">
          <h1 className="desk-wordmark" id="desk-heading">
            <img src="/assets/profile/xuemeng-qin-wordmark.webp" width="1768" height="890" alt="Xuemeng Qin" fetchPriority="high" />
          </h1>
          <p className="desk-intro">I’m a product design student at Tongji University, working across materials and interaction design.</p>
          <figure className="desk-photo">
            <img src="/assets/profile/demonstration.webp" width="1320" height="990" alt="Presenting my design at Shanghai International Design Week" />
            <figcaption>Shanghai International Design Week</figcaption>
          </figure>
          <BloomField placement="desk" />
          <div className="desk-projects">
            <p className="desk-folder-instruction">
              {reducedMotion ? "Open a project" : "Drag or select a folder"} <span aria-hidden="true">↘</span>
            </p>
            <div className="desk-folder-stack" ref={folders}>
              {projects.map((project, index) => (
                <motion.button
                  className={`desk-folder folder-${project.slug}`}
                  key={project.slug}
                  type="button"
                  data-folder={project.slug}
                  data-dragging={dragging === project.slug}
                  data-draggable={!reducedMotion}
                  layoutId={reducedMotion ? undefined : project.slug}
                  drag={reducedMotion ? false : "x"}
                  dragConstraints={{ left: -70, right: 70 }}
                  dragSnapToOrigin
                  dragMomentum={false}
                  transition={folderTransition}
                  style={{ "--folder-order": index }}
                  onPointerDown={() => { draggedFolder.current = false; }}
                  onDragStart={() => {
                    draggedFolder.current = true;
                    setDragging(project.slug);
                  }}
                  onDragEnd={(event, info) => {
                    setDragging(null);
                    if (event.type !== "pointercancel" && Math.abs(info.offset.x) >= 55) openFolder(project);
                  }}
                  onClick={(event) => {
                    if (!draggedFolder.current || event.detail === 0) openFolder(project);
                  }}
                >
                  <span className="desk-folder-title">{project.title} <span aria-hidden="true">↗</span></span>
                  <span className="desk-folder-subtitle">{folderLabels[project.slug]}</span>
                  <img className="desk-folder-image" src={project.thumbnail ?? project.cover} alt="" />
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
