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
            Build better <em>sales habits.</em>
          </h1>
          <p className="lede">
            Bylda writes sales scripts from your ideal customer profile and
            recorded calls, then helps your team put them into practice.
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
              Request access <ArrowUpRight weight="bold" />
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

export function SalesScripts() {
  return (
    <section className="sales-scripts paper" id="sales-scripts" aria-labelledby="sales-scripts-title">
      <div className="wrap sales-scripts-layout">
        <div>
          <h2 id="sales-scripts-title">Turn more calls into next steps.</h2>
          <p className="lede">
            We analyze your calls for the objections, questions, and buying
            signals that come up with your ideal customers. Then we write
            discovery questions, objection responses, and next-step prompts
            your reps can use on their next call.
          </p>
          <p className="script-follow-up">
            Coach the new talk track, then see how often reps secure a clear
            next step on later calls.
          </p>
        </div>
        <figure className="script-example">
          <figcaption>Example script for a multi-location operations team</figcaption>
          <p className="script-cue">
            <strong>Buyer concern</strong>
            “How disruptive would this be to roll out across our offices?”
          </p>
          <div className="script-response">
            <strong>What the rep can say</strong>
            <blockquote>
              “Which office would be hardest to roll out first? Let’s pick one
              location for a pilot and agree on what it needs to prove.”
            </blockquote>
          </div>
        </figure>
      </div>
    </section>
  );
}

const coachingSteps = [
  {
    title: "Find a pattern worth coaching",
    detail: "If a rep keeps answering objections before clarifying them, start with a real exchange from a recent call.",
  },
  {
    title: "Give the rep one thing to try",
    detail: "Practice one question from the script, such as “Which part concerns you most?” before explaining the plan.",
  },
  {
    title: "Check the next calls",
    detail: "See how often the rep clarifies before answering. Keep practicing if it slips, or move to the next skill once it sticks.",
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
        <h2 id="coaching-title">Coach one thing. See if it sticks.</h2>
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
            <figcaption>Fictional team example. Each bar shows the share of chances reps used.</figcaption>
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
        <h2>Bring a clear next move to every one-on-one.</h2>
        <div className="team-outcome-grid">
          <article id="for-managers">
            <h3>Know what to coach this week.</h3>
            <p>Spend less time hunting through recordings. Walk into each one-on-one with a moment you can replay and a skill you can both look for on the next calls.</p>
            <div className="role-evidence">
              <span>Example manager brief</span>
              <p>In three of six discovery calls, the rep started the demo before asking what the buyer needed to achieve.</p>
            </div>
            <a className="more" href="/for-sales-managers/">For sales managers <ArrowUpRight /></a>
          </article>
          <article id="for-reps">
            <h3>Know what to say on the next call.</h3>
            <p>Leave your one-on-one with a question to try. Check your own calls to see how often you used it.</p>
            <div className="role-evidence">
              <span>Example rep focus</span>
              <p>“What would this need to solve in the first month for you to call it a win?”</p>
            </div>
            <a className="more" href="/for-sales-reps/">For sales reps <ArrowUpRight /></a>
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
          <h2>Start with the calls you already record.</h2>
          <p className="lede">
            Bring in calls from your team’s existing workflow. Review the buyer’s
            actual words and the sample behind a pattern before you decide what
            to coach.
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
        <h2>Read more about sales coaching.</h2>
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
          <Heading>Questions about Bylda</Heading>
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
        <h2 className="mo-lt__type">See what your team could improve next.</h2>
        <p className="lede">
          Bring a week of calls. We’ll help you find the first behavior worth coaching.
        </p>
        <CTA source="close" />
      </div>
    </section>
  );
}
