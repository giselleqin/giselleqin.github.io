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

  return (
    <div className="material-scene">
      <div
        className="material-screen"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse" && !playbackBlocked && !error) play();
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") pause();
        }}
      >
        <video
          ref={video}
          className="material-footage"
          src="/assets/exhibits/lasermorph-city.mp4"
          poster="/assets/exhibits/lasermorph-city.jpg"
          preload="metadata" muted playsInline
          onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
          onTimeUpdate={(event) => setPosition(event.currentTarget.currentTime)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onError={() => setError(true)}
        />
        <button
          type="button"
          className="material-surface-button"
          aria-label={playing ? "Pause LaserMorph footage" : "Play LaserMorph footage"}
          disabled={error}
          onClick={(event) => {
            const fromMouse = event.nativeEvent.pointerType === "mouse";
            if (fromMouse && event.detail !== 0 && !playbackBlocked) return;
            if (video.current.paused) play();
            else pause();
          }}
        />
      </div>
      <div className="material-controls">
        {error ? (
          <a href="/assets/exhibits/lasermorph-city.mp4">Open the clip</a>
        ) : (
          <input
            className="material-timeline"
            type="range"
            aria-label="LaserMorph footage position"
            min="0"
            max={duration || 1}
            step="0.01"
            value={position}
            disabled={!duration}
            style={{ "--footage-progress": `${duration ? position / duration * 100 : 0}%` }}
            onChange={(event) => {
              pause();
              setPosition(event.currentTarget.valueAsNumber);
              video.current.currentTime = event.currentTarget.valueAsNumber;
            }}
          />
        )}
      </div>
    </div>
  );
}

const MIN = 1400;
const MAX = 1480;
const TARGET = 1427;
const START = 1453;
const TICK_PIXELS = 8;

export function ReceiverExhibit({ cover }) {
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
