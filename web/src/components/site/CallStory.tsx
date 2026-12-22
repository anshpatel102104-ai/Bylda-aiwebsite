import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "@phosphor-icons/react/dist/ssr";
import { usePauseAnimations, useReducedMotion } from "../../lib/prefs";
import "./call-story.css";

const chapters = [
  {
    label: "Moment",
    title: "The price objection was about rollout.",
    detail: "The buyer mentioned price, then told the rep what was holding them back.",
  },
  {
    label: "Pattern",
    title: "The same move keeps happening.",
    detail: "When a buyer pushes back, the rep explains pricing before asking what is behind the concern.",
  },
  {
    label: "Script",
    title: "Give the rep a better question.",
    detail: "The buyer runs multiple sites. Bylda writes a response around the rollout concern that came up in their calls.",
  },
  {
    label: "Check",
    title: "See what the next calls produce.",
    detail: "Compare how often the rep agrees on a clear next step after practicing the script.",
  },
] as const;

const frameTime = 6_500;
const audioLevels = [8, 16, 13, 25, 15, 29, 35, 20, 12, 23, 29, 39, 31, 11, 22, 32, 17, 45, 53, 31, 38, 58, 43, 35, 16, 29, 18, 27, 15, 20, 32, 16, 23, 13, 19, 12, 27, 20];

function CallMoment() {
  return (
    <div className="film-evidence">
      <span className="film-time">18:42 · Pricing discussion</span>
      <div className="film-waveform" aria-hidden="true">
        {audioLevels.map((level, index) => (
          <i key={index} style={{ height: level }} />
        ))}
        <span className="film-playhead" />
      </div>
      <blockquote>“The price is one thing. Getting three warehouses live by July is the real issue.”</blockquote>
    </div>
  );
}

function CallPattern() {
  return (
    <div className="film-pattern">
      <p><strong>5 of 8</strong> pricing objections</p>
      <div className="film-pattern-markers" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => <i key={index} data-missed={index < 5} />)}
      </div>
      <p>The rep answered before clarifying the concern.</p>
    </div>
  );
}

function CallScript() {
  return (
    <div className="film-script">
      <span className="film-annotation">Buyer profile · Multi-site operations</span>
      <blockquote>“What would have to be true for the first warehouse to go live by July?”</blockquote>
      <p>Ask before discussing a discount.</p>
    </div>
  );
}

function CallCheck() {
  const groups = [["Before coaching", 8], ["Later calls", 11]] as const;
  return (
    <div className="film-check">
      <p>Clear next steps agreed</p>
      <dl>
        {groups.map(([label, count]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{count} <span>of 20 calls</span></dd>
            <span className="film-check-track" aria-hidden="true">
              <i style={{ width: `${count * 5}%` }} />
            </span>
          </div>
        ))}
      </dl>
      <p className="film-annotation">Fictional counts for two groups of calls.</p>
    </div>
  );
}

const visuals = [CallMoment, CallPattern, CallScript, CallCheck];

export function CallStory() {
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef({ index: 0, remaining: frameTime });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const sitePaused = usePauseAnimations();
  const reduced = useReducedMotion();
  const playbackEnabled = !sitePaused && !reduced;
  const playing = playbackEnabled && !paused && inView && pageVisible;
  const chapter = chapters[index];
  const Visual = visuals[index];

  useEffect(() => {
    if (!stage.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.35),
      { threshold: 0.35 },
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => setPageVisible(document.visibilityState === "visible");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    if (frame.current.index !== index) frame.current = { index, remaining: frameTime };
    if (!playing) return;

    const current = frame.current;
    const started = performance.now();
    const timeout = window.setTimeout(
      () => setIndex((value) => (value + 1) % chapters.length),
      current.remaining,
    );
    return () => {
      window.clearTimeout(timeout);
      current.remaining = Math.max(0, current.remaining - (performance.now() - started));
    };
  }, [index, playing]);

  function selectChapter(next: number) {
    setPaused(true);
    setIndex(next);
  }

  return (
    <section className="call-film paper" id="showreel" aria-labelledby="call-film-title">
      <div className="wrap">
        <div className="film-heading">
          <h2 id="call-film-title">See where a sales call turns.</h2>
          <p className="lede">Follow one pricing objection from the buyer’s words to a coaching plan.</p>
        </div>
        <div className="film-stage" ref={stage} data-playing={playing}>
          <div className="film-frame" key={index} id="film-chapter">
            <div className="film-narrative" aria-live={playing ? "off" : "polite"}>
              <p className="film-annotation">Fictional sales call</p>
              <h3>{chapter.title}</h3>
              <p>{chapter.detail}</p>
            </div>
            <Visual />
          </div>
          <div className="film-controls">
            <button
              className="film-play"
              type="button"
              aria-label={paused ? "Play call story" : "Pause call story"}
              onClick={() => setPaused((value) => !value)}
              disabled={!playbackEnabled}
            >
              {paused ? <Play size={18} weight="fill" /> : <Pause size={18} weight="fill" />}
            </button>
            <div className="film-chapters" role="group" aria-label="Call story chapters">
              {chapters.map(({ label }, step) => (
                <button
                  type="button"
                  key={label}
                  aria-pressed={index === step}
                  aria-controls="film-chapter"
                  onClick={() => selectChapter(step)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
