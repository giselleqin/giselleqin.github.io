import React, { useRef, useState } from "react";
import "./exhibit.css";

export const projectExhibits = {
  lasermorph: "Activate LaserMorph City",
  "the-7th-pier": "Tune the harbor receiver",
};

export function MaterialExhibit() {
  const video = useRef(null);
  const [duration, setDuration] = useState(0);
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const [playbackBlocked, setPlaybackBlocked] = useState(false);

  function play() {
    const media = video.current;
    if (media.ended) media.currentTime = 0;
    media.play().catch((failure) => {
      if (failure.name === "NotAllowedError") setPlaybackBlocked(true);
      else if (failure.name !== "AbortError") setError(true);
    });
  }

  function pause() {
    video.current.pause();
  }

  const phase = position < .65 ? "Dry sample" : position < 4.8 ? "Water activation" : "Expanded structure";

  return (
    <div className="material-scene">
      <video
        ref={video}
        className="material-footage"
        src="/assets/exhibits/lasermorph-city.mp4"
        poster="/assets/exhibits/lasermorph-city.jpg"
        preload="metadata" muted playsInline
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse" && !playbackBlocked && !error) play();
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") pause();
        }}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => setPosition(event.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => setError(true)}
      />
      <div className="exhibit-controls material-controls">
        <div className="scene-readout">
          <span>{phase}</span>
          <time>{position.toFixed(1)} s</time>
        </div>
        <label className="exhibit-slider">
          <span>Footage timeline</span>
          <input type="range" min="0" max={duration || 1} step="0.01" value={position}
            disabled={!duration || error} onChange={(event) => {
              pause();
              setPosition(event.currentTarget.valueAsNumber);
              video.current.currentTime = event.currentTarget.valueAsNumber;
            }} />
        </label>
        <button
          type="button"
          className="material-playback"
          data-blocked={playbackBlocked}
          disabled={error}
          onClick={() => video.current.paused ? play() : pause()}
        >
          {playing ? "Pause" : "Play"}
        </button>
        {error && <p role="status">The footage could not load. <a href="/assets/exhibits/lasermorph-city.mp4">Open the clip</a></p>}
        <p className="exhibit-note material-hover-note" hidden={playbackBlocked}>Hover over the footage to play. Move away to pause.</p>
      </div>
    </div>
  );
}

const MIN = 1400;
const MAX = 1480;
const TARGET = 1427;
const START = 1453;
const TICK_PIXELS = 8;

function ReceiverExhibit({ cover }) {
  const [frequency, setFrequency] = useState(START);
  const [locked, setLocked] = useState(false);
  const drag = useRef(null);
  const distance = Math.abs(frequency - TARGET);
  const strength = Math.max(0, 1 - distance / 29);
  const ready = distance === 0;
  const direction = frequency > TARGET ? "Tune lower" : "Tune higher";

  function tune(value) {
    setFrequency(Math.min(MAX, Math.max(MIN, value)));
    setLocked(false);
  }

  function moveDial(event) {
    if (drag.current?.pointer !== event.pointerId) return;
    const ticks = Math.round((event.clientX - drag.current.x) / TICK_PIXELS);
    tune(drag.current.frequency + ticks);
  }

  return (
    <div className="receiver-experience" data-locked={locked}>
      <div className={`receiver-stage ${locked ? "receiver-locked" : ""}`}
        style={{ "--signal": strength, "--dial": `${(frequency - MIN) / (MAX - MIN) * 270 - 135}deg` }}>
        <img className="receiver-harbor" src={cover} alt="" />
        <div className="receiver-interference" aria-hidden="true" />
        <div className="receiver-sweep" aria-hidden="true" />
        <div className="receiver-console">
          <div className="receiver-panel">
            <img src="/assets/exhibits/receiver-frequency-panel.png" alt="" width="400" height="310" />
            <span className="receiver-label">FREQUENCY</span>
            <output className="receiver-readout">{(frequency / 10).toFixed(1)} <small>MHz</small></output>
            <span className="receiver-indicator" aria-hidden="true" />
          </div>
          <div className="receiver-dial" aria-hidden="true"
            onPointerDown={(event) => {
              if (event.button !== 0) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              drag.current = { pointer: event.pointerId, x: event.clientX, frequency };
            }}
            onPointerMove={moveDial}
            onLostPointerCapture={() => { drag.current = null; }}>
            <span />
          </div>
        </div>
      </div>
      <div className="exhibit-controls receiver-controls">
        <div className="scene-readout"><span>{locked ? "Signal locked" : "Signal strength"}</span><meter min="0" max="1" value={strength} aria-label="Signal strength" /></div>
        <label className="exhibit-slider">
          <span>Tune frequency</span>
          <input type="range" min={MIN} max={MAX} step="1" value={frequency}
            aria-valuetext={`${(frequency / 10).toFixed(1)} megahertz`}
            onChange={(event) => tune(event.currentTarget.valueAsNumber)} />
        </label>
        <button className="exhibit-action" type="button" disabled={!ready || locked} onClick={() => setLocked(true)}>Lock signal</button>
        <p className="exhibit-note" role="status">
          {locked ? "The seventh pier is in view." : ready ? "Signal found. Lock it to reveal the harbor." : `Drag the dial. ${direction}.`}
        </p>
      </div>
      {locked && <details className="receiver-log">
        <summary>Open investigation log</summary>
        <img src="/assets/exhibits/receiver-investigation-log.jpg" alt="The original in-game investigation log showing the captured anomaly" width="878" height="428" />
      </details>}
    </div>
  );
}

export function ProjectExhibit({ project, title }) {
  return (
    <section className={`project-exhibit exhibit-${project.slug}`} aria-labelledby="exhibit-title">
      <div className="exhibit-heading">
        <p id="exhibit-title">{title}</p>
      </div>
      {project.slug === "lasermorph" ? <MaterialExhibit /> : <ReceiverExhibit cover={project.cover} />}
    </section>
  );
}
