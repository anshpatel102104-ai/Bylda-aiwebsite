import { useEffect } from "react";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Navigation, Footer, CTA } from "./Chrome";
import { Hero, SalesScripts, Coaching, Roles, FAQ, Closing, Evidence, Reading } from "./Tour";
import { ShowreelSection } from "./components/Showreel/Showreel";
import { catalog, href, areas, featured, legacy, type Area } from "./catalog";
import { RequestAccess, Toast } from "./components/site/RequestAccess";
import { openAccess } from "./lib/site-store";
import "./styles/studio-marketing.css";
function Directory() {
  return (
    <section className="paper directory">
      <div className="wrap">
        <h1>Improve how your team sells.</h1>
        {featured.map((k) => (
          <a key={k} href={href(k)}>
            <h2>{catalog[k][1]}</h2>
            <span>{catalog[k][2]}</span>
            <ArrowUpRight />
          </a>
        ))}
      </div>
    </section>
  );
}
function Product({ area }: { area: Area }) {
  const [, label, title, lead, ...steps] = catalog[area];
  return (
    <>
      <section className="detail paper" data-enter="">
        <div className="wrap">
          <nav className="feature-path" aria-label="Breadcrumb">
            <a href="/product/">Product</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{label}</span>
          </nav>
          <div className="detail-lead">
            <h1>{title}</h1>
            <div>
              <p className="lede">{lead}</p>
              <CTA />
            </div>
          </div>
          <div className="instructions">
            {steps.map((step) => (
              <p key={step}>{step}</p>
            ))}
          </div>
          <a href="/#coaching-example" className="more">
            See the coaching example <ArrowRight />
          </a>
        </div>
      </section>
    </>
  );
}
export const routes = [
  "/",
  "/product",
  "/how-it-works",
  "/faq",
  "/waitlist",
  ...areas.map((k) => href(k).slice(0, -1)),
  ...Object.keys(legacy),
];
export function App({
  path = "/",
  article = "",
}: {
  path?: string;
  article?: string;
}) {
  const area = areas.find((k) => href(k) === path + "/") || legacy[path];
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "/moments/moments.js";
    script.type = "module";
    document.head.append(script);
    if (path === "/waitlist") openAccess("", "waitlist");
    return () => script.remove();
  }, [path]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        {path === "/" ? (
          <>
            <Hero />
            <ShowreelSection />
            <SalesScripts />
            <Coaching />
            <Roles />
            <Evidence />
            <Reading />
            <FAQ />
          </>
        ) : area ? (
          <Product area={area} />
        ) : path === "/faq" ? (
          <FAQ standalone />
        ) : path === "/product" ? (
          <Directory />
        ) : path === "/how-it-works" ? (
          <>
            <div className="wrap guide">
              <h1>How Bylda works</h1>
            </div>
            <ShowreelSection />
            <SalesScripts />
            <Coaching />
            <Roles />
          </>
        ) : path === "/waitlist" ? (
          <div className="wrap guide">
            <h1>Request access</h1>
            <p className="lede">Tell us about your sales team.</p>
            <CTA />
          </div>
        ) : article ? (
          <article
            id="article"
            className="story"
            dangerouslySetInnerHTML={{ __html: article }}
          />
        ) : (
          <div className="wrap guide">
            <h1>Page not found</h1>
            <a href="/">Return home</a>
          </div>
        )}
        {!["/privacy", "/terms", "/sitemap"].includes(path) && <Closing />}
      </main>
      <Footer />
      <RequestAccess />
      <Toast />
    </>
  );
}
