import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CaretDown,
  List,
  X,
} from "@phosphor-icons/react/dist/ssr";
import { Signature } from "./brand/Edition";
import {
  catalog,
  footLinks,
  href,
  featured,
  resources,
  solutions,
} from "./catalog";
import { openAccess } from "./lib/site-store";
import { setPauseAnimations, usePauseAnimations, useReducedMotion } from "./lib/prefs";
export function CTA({ source = "site" }: { source?: string }) {
  return (
    <button className="btn btn-ink" onClick={() => openAccess("", source)}>
      {source === "nav"
        ? "Get access"
        : source === "hero"
          ? "See what’s costing my team deals"
          : source === "close"
            ? "Request my team’s call review"
            : "Get Bylda for my team"}
    </button>
  );
}
function Brand() {
  return (
    <a className="brand" href="/" aria-label="Bylda home">
      <Signature />
    </a>
  );
}
export function Navigation() {
  const [menu, setMenu] = useState(""),
    [drawer, setDrawer] = useState(false);
  const header = useRef<HTMLElement>(null);
  const close = () => {
    setMenu("");
    setDrawer(false);
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        header.current
          ?.querySelector<HTMLElement>("button[aria-expanded=true]")
          ?.focus();
        close();
      }
    };
    const away = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
    };
  }, []);
  const groups = ["Product", "Solutions", "Resources"];
  return (
    <header className="mast" ref={header}>
      <div className="wrap bar">
        <Brand />
        <nav
          aria-label="Main"
          id="main-menu"
          className={"main-links " + (drawer ? "show" : "")}
        >
          {groups.map((name, i) => (
            <div key={name} className="menu-group">
              <button
                aria-expanded={menu === name}
                onClick={() => setMenu(menu === name ? "" : name)}
              >
                {name}
                <CaretDown size={13} weight="bold" />
              </button>
              {menu === name && (
                <div onClick={close} className={"flyout " + (!i ? "wide" : "")}>
                  {i === 0 ? (
                    <>
                      <div className="menu-grid">
                        {featured.map((k) => (
                          <a key={k} href={href(k)}>
                            <span>
                              <strong>{catalog[k][1]}</strong>
                              <small>{catalog[k][2]}</small>
                            </span>
                          </a>
                        ))}
                      </div>
                      <a className="more" href="/product/">
                        Explore team outcomes <ArrowUpRight />
                      </a>
                    </>
                  ) : (
                    (i === 1 ? solutions : resources).map(([l, u]) => (
                      <a href={u} key={u}>
                        {l}
                        <ArrowUpRight />
                      </a>
                    ))
                  )}
                </div>
              )}
            </div>
          ))}
          <a href="/#showreel" onClick={close}>
            How it works
          </a>
          <a className="mobile-sign" href="https://app.usebylda.com/">
            Sign in
          </a>
        </nav>
        <div className="bar-right" onClick={() => setMenu("")}>
          <a href="https://app.usebylda.com/">Sign in</a>
          <div onClick={close}>
            <CTA source="nav" />
          </div>
          <button
            className="burger"
            aria-expanded={drawer}
            aria-controls="main-menu"
            aria-label={drawer ? "Close menu" : "Open menu"}
            onClick={() => setDrawer(!drawer)}
          >
            {drawer ? <X /> : <List />}
          </button>
        </div>
      </div>
    </header>
  );
}
export function Footer() {
  const paused = usePauseAnimations();
  const reduced = useReducedMotion();
  useEffect(() => {
    document.documentElement.toggleAttribute("data-paused", paused);
  }, [paused]);
  return (
    <footer>
      <div className="wrap footer-links">
        <div>
          <Brand />
          <p>Sales call analysis and coaching</p>
          <a href="mailto:hello@usebylda.com">hello@usebylda.com</a>
        </div>
        {footLinks.map(([name, links]) => (
          <nav aria-label={name} key={name}>
            <strong>{name}</strong>
            {links.map(([l, url]) => (
              <a key={url} href={url}>
                {l}
              </a>
            ))}
          </nav>
        ))}
      </div>
      <div className="wrap copyright">
        <span>© {new Date().getFullYear()} Bylda</span>
        <div className="footer-controls">
          {!reduced && (
            <button type="button" onClick={() => setPauseAnimations(!paused)}>
              {paused ? "Resume animations" : "Pause animations"}
            </button>
          )}
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
