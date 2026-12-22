import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Plus,
  PhoneCall,
  Microphone,
  FileAudio,
  Database,
} from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";
import { Imprint } from "./brand/Edition";
import { href, questions } from "./catalog";
import { CTA } from "./Chrome";
import { openAccess } from "./lib/site-store";

import {
  sampleBehaviors,
  sampleDays,
  sampleMeasure,
  formatSampleCount,
} from "./sample-workspace";
import type { SampleBehavior } from "./sample-workspace";

export function Hero() {
  return (
    <section className="opening" data-enter="">
      <div className="wrap hero-grid">
        <div className="intro">
          <h1>
            Coach your reps <em>to close more deals.</em>
          </h1>
          <p className="lede">
            Bylda listens to sales calls and analyzes how reps handle objections
            and next steps. It coaches each rep on what to say next and
            refines your scripts to convert more leads.
          </p>
          <form
            className="email-form"
            onSubmit={(e) => {
              e.preventDefault();
              openAccess(
                String(new FormData(e.currentTarget).get("email") || ""),
                "hero",
              );
            }}
          >
            <label htmlFor="work">Work email</label>
            <input
              name="email"
              type="email"
              id="work"
              placeholder="you@company.com"
              autoComplete="email"
            />
            <button className="btn btn-ink">
              Get Bylda for my team
            </button>
          </form>
        </div>
        <div
          className="imprint"
          data-visual=""
          role="group"
          aria-label="Interactive behavior chart"
        >
          {sampleBehaviors.map((behavior, index) => (
            <BehaviorExample
              key={behavior.id}
              behavior={behavior}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function BehaviorExample({
  behavior,
  index,
}: {
  behavior: SampleBehavior;
  index: number;
}) {
  const { id, label } = behavior;
  const { missed, completed, opportunities, calls } = sampleMeasure(behavior);
  const previous =
    sampleBehaviors[
      (index + sampleBehaviors.length - 1) % sampleBehaviors.length
    ];
  const next = sampleBehaviors[(index + 1) % sampleBehaviors.length];

  return (
    <>
      <span
        id={`example-${id}`}
        className="behavior-target"
        aria-hidden="true"
      />
      <section className="behavior-slide">
        <div className="imprint-summary">
          <h2>{label}</h2>
          <dl className="behavior-metrics">
            <div className="metric-missed">
              <dt>Missed chances</dt>
              <dd>{formatSampleCount(missed)}</dd>
            </div>
            <div>
              <dt>Completed</dt>
              <dd>{formatSampleCount(completed)}</dd>
            </div>
            <div className="metric-total">
              <dt>Sample calls</dt>
              <dd>{formatSampleCount(calls)}</dd>
            </div>
          </dl>
        </div>
        <Imprint missed={missed} total={opportunities} />
        <nav className="arrows" aria-label="Sample behaviors">
          <a href={`#example-${previous.id}`} aria-label="Previous behavior">
            <ArrowLeft />
          </a>
          <span className="behavior-position">
            {index + 1} / {sampleBehaviors.length}
          </span>
          <a href={`#example-${next.id}`} aria-label="Next behavior">
            <ArrowRight />
          </a>
        </nav>
      </section>
    </>
  );
}

const scriptExamples = [
  {
    label: "Price",
    buyer: "That’s more than we budgeted.",
    original: "We could offer a discount if you sign this month.",
    revised: "Is the bigger concern the upfront cost or what you’ll pay each month?",
  },
  {
    label: "Rollout",
    buyer: "We can’t afford downtime across all our locations.",
    original: "Our onboarding team will handle everything.",
    revised: "Which location would be hardest to switch over? Let’s plan a pilot there around your busiest hours.",
  },
  {
    label: "Approval",
    buyer: "I need to run this by our finance director.",
    original: "I’ll send you a deck to share.",
    revised: "What will your director want to see before signing off? We can walk through those numbers together on Thursday.",
  },
];

export function SalesScripts() {
  const [selected, setSelected] = useState(0);
  const example = scriptExamples[selected];

  return (
    <section className="sales-scripts paper" id="sales-scripts" aria-labelledby="sales-scripts-title">
      <div className="wrap sales-scripts-layout">
        <div>
          <h2 id="sales-scripts-title">Sharpen your sales scripts.</h2>
          <p className="lede">
            Bylda rewrites your scripts around your ideal customer profile
            and the objections buyers raise on calls. Try a different objection
            to see how the response changes.
          </p>
          <div className="script-options" role="group" aria-label="Choose a buyer objection">
            {scriptExamples.map(({ label }, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={index === selected}
                aria-controls="script-example"
                onClick={() => setSelected(index)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <figure className="script-example" id="script-example" aria-live="polite" aria-atomic="true">
          <figcaption>Sample call with an operations director</figcaption>
          <div key={example.label} className="script-lines">
            <p className="script-cue"><strong>Buyer</strong>“{example.buyer}”</p>
            <p className="script-cue"><strong>Original response</strong>“{example.original}”</p>
            <div className="script-response">
              <strong>Bylda’s revision</strong>
              <blockquote>“{example.revised}”</blockquote>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}

const coachingSteps = [
  {
    title: "Replay the moment",
    detail: "A buyer says the price is high. Your rep offers a discount before asking why.",
  },
  {
    title: "Coach the next response",
    detail: "Have the rep ask, “What are you comparing it with?” before discussing price.",
  },
  {
    title: "Check the next calls",
    detail: "See how often the rep asks a follow-up question when a buyer raises a concern.",
  },
];

export function Coaching() {
  const [clarification] = sampleBehaviors;
  const periods = [
    { label: "Previous 60 days", ...sampleMeasure(clarification, sampleDays, undefined, sampleDays) },
    { label: "Latest 60 days", ...sampleMeasure(clarification, sampleDays) },
  ];
  const rates = periods.map(({ completed, opportunities }) => completed / opportunities);
  const change = ((rates[1] - rates[0]) * 100).toFixed(1);

  return (
    <section className="coaching paper" id="coaching-example" aria-labelledby="coaching-title">
      <div className="wrap">
        <h2 id="coaching-title">See if coaching sticks.</h2>
        <div className="coaching-layout">
          <ol className="coaching-steps">
            {coachingSteps.map(({ title, detail }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
          <figure className="coaching-progress">
            <div className="progress-head">
              <h3>Clarifies before answering</h3>
              <span className="progress-change">+{change} percentage points</span>
            </div>
            {periods.map(({ label, completed, opportunities }, index) => (
              <div className="progress-period" key={label}>
                <div className="progress-period-label">
                  <span>{label}</span>
                  <strong>{(rates[index] * 100).toFixed(1)}%</strong>
                </div>
                <div className="progress-track" aria-hidden="true">
                  <span style={{ width: `${rates[index] * 100}%` }} />
                </div>
                <small>{formatSampleCount(completed)} of {formatSampleCount(opportunities)} chances</small>
              </div>
            ))}
            <figcaption>Sample team data. Each bar shows how often reps clarified a buyer’s concern before answering.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function Roles() {
  return (
    <section className="team-outcomes paper">
      <div className="wrap">
        <h2>Make the one-on-one count.</h2>
        <div className="team-outcome-grid">
          <article id="for-managers">
            <h3>For managers</h3>
            <p>Skip the search through hours of recordings. Bring the exact exchange your rep needs to hear.</p>
            <div className="role-evidence">
              <span>Example manager brief</span>
              <p>In 3 of 6 discovery calls, the rep started the demo before asking what the buyer wanted to achieve.</p>
            </div>
            <a className="more" href="/for-sales-managers/">Explore manager coaching <ArrowUpRight /></a>
          </article>
          <article id="for-reps">
            <h3>For reps</h3>
            <p>Take one question into your next call. See how buyers respond and track how often you use it.</p>
            <div className="role-evidence">
              <span>Example rep focus</span>
              <p>“What would this need to solve in the first month for you to call it a win?”</p>
            </div>
            <a className="more" href="/for-sales-reps/">Explore rep coaching <ArrowUpRight /></a>
          </article>
        </div>
      </div>
    </section>
  );
}

const sources = [
  { label: "Dialer recordings", icon: PhoneCall },
  { label: "Meeting recordings", icon: Microphone },
  { label: "CRM context", icon: Database },
  { label: "Audio uploads", icon: FileAudio },
];

export function Evidence() {
  return (
    <section className="evidence-band paper">
      <div className="wrap evidence-layout">
        <div>
          <h2>Use the calls you already record.</h2>
          <p className="lede">
            Connect your recording tools or upload audio. Bylda links coaching
            feedback to the original conversation so you can hear it in context.
          </p>
          <a href="/integrations/" className="more">See integrations <ArrowUpRight /></a>
        </div>
        <ul className="evidence-sources" aria-label="Sales call sources">
          {sources.map(({ label, icon: Icon }) => (
            <li key={label}><Icon size={24} aria-hidden="true" />{label}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const reading = [
  ["How to identify a deal at risk", "/blog/how-to-identify-a-deal-at-risk/"],
  ["How to automate sales follow-ups", "/blog/how-to-automate-follow-ups/"],
  ["The difference between CRM data and sales behavior", "/blog/crm-data-vs-sales-behavior/"],
] as const;

export function Reading() {
  return (
    <section className="home-reading paper">
      <div className="wrap">
        <h2>Sales coaching guides</h2>
        <div className="home-reading-list">
          {reading.map(([label, path]) => (
            <a href={path} key={path}><span>{label}</span><ArrowUpRight /></a>
          ))}
        </div>
        <a href={href("report")} className="more">How to measure coaching progress <ArrowUpRight /></a>
      </div>
    </section>
  );
}

export function FAQ({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="paper faq" id="faq">
      <div className="wrap">
        <div>
          <Heading>Common questions</Heading>
          <a className="more" href="/contact/">
            Contact us <ArrowUpRight />
          </a>
        </div>
        <div>
          {questions.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>
                {q}
                <Plus />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Closing() {
  return (
    <section className="close">
      <div className="wrap" data-moment="liquid-type">
        <h2 className="mo-lt__type">What’s costing your team deals?</h2>
        <p className="lede">
          Bring a week of calls. We’ll help you pinpoint what’s holding each rep back and what to coach first.
        </p>
        <CTA source="close" />
      </div>
    </section>
  );
}
