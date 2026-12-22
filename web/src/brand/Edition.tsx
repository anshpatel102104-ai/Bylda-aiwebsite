import { useId, useState, type CSSProperties } from "react";

// Custom lettering, drawn on a shared baseline with the sloped cut of the emblem.
export function Signature({ wordmarkOnly = false }: { wordmarkOnly?: boolean }) {
  return (
    <svg className="ed-sign" viewBox={wordmarkOnly ? "45 0 109 45" : "0 0 154 45"} role="img" aria-label="Bylda">
      <g fill="currentColor" fillRule="evenodd">
        <path d="M46 4h7v12q2.7-4 8-4c14 0 14 23 0 23q-5.3 0-8-4v3.5h-7Zm7 19.5a5.6 5.9 0 1 0 11.2 0 5.6 5.9 0 1 0-11.2 0" />
        <path d="M70 12.5h7.6l5.2 14.2L88 12.5h7.2L85.5 37c-2.2 5.4-6.8 6.2-13 5.4V37c4.8.4 6.4-.6 6.6-3Z" />
        <path d="M96 4h7v30.5h-7Z" />
        <path d="M122 4h7v30.5h-7V31q-2.6 4-7.4 4c-14 0-14-23 0-23q4.8 0 7.4 4Zm-11 19.5a5.6 5.9 0 1 0 11.2 0 5.6 5.9 0 1 0-11.2 0" />
        <path d="M131 19.3q.9-7.4 11-7.4c7.4 0 10.7 3.2 10.7 9.6v13h-6.8V32q-2.5 3.2-7.8 3.2c-9.6 0-10.5-12-.9-13.6l8.4-1.3q0-3.6-4-3.6-3.2 0-3.9 2.6Zm14.7 5-5.8 1c-4 .7-3.8 5 .4 5 3.3 0 5.4-2.3 5.4-6Z" />
      </g>
      {!wordmarkOnly && (
        <g className="ed-sign-mark" fill="var(--accent,#8d2436)" transform="translate(2 0) skewX(-12)">
          <path d="M5 19 12 13V37L5 31Z" />
          <path d="M14.5 11 21.5 5V37H14.5Z" />
          <path d="M24 5 31 10V32L24 37Z" />
          <path d="M33.5 13 40 19V24L33.5 30Z" />
        </g>
      )}
    </svg>
  );
}
export function Voice() {
  return (
    <span className="ed-voice" aria-hidden>
      {[8, 15, 21, 12, 17, 7].map((h, i) => (
        <i key={i} style={{ height: h, animationDelay: -0.13 * i + "s" }} />
      ))}
    </span>
  );
}

const palettes = [
  ["#4a0e1a", "#781b2d", "#a3374a", "#c45d72", "#8d2436", "#501220"],
  ["#101110", "#20211f", "#44443e", "#86847a", "#363632", "#090908"],
];
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const bump = (x: number, center: number, radius: number) =>
  Math.exp(-(((x - center) / radius) ** 2));

// An opportunity is one cross section for small samples. Larger samples use a proportional silhouette.
export function Imprint({
  missed,
  total,
  orb = false,
  busy = false,
}: {
  missed: number;
  total: number;
  orb?: boolean;
  busy?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const [over, hover] = useState(-1);
  const n = orb ? 39 : Math.max(1, Math.min(total, 72));
  const split = orb ? n : Math.round((n * missed) / Math.max(total, 1));
  return (
    <svg
      className={orb ? "ed-orb" : "ed-imprint"}
      data-busy={busy}
      viewBox={orb ? "0 0 380 340" : "0 0 620 336"}
      role="img"
      aria-label={
        orb
          ? "Bylda"
          : missed +
            " missed and " +
            (total - missed) +
            " completed out of " +
            total +
            " opportunities"
      }
      onPointerLeave={() => hover(-1)}
    >
      <defs>
        {palettes.map((colors, i) => (
          <linearGradient key={i} id={id + i} x1="0" y1="0" x2=".83" y2="1">
            {colors.map((c, k) => (
              <stop key={c} offset={[0, 0.19, 0.38, 0.52, 0.74, 1][k]} stopColor={c} />
            ))}
          </linearGradient>
        ))}
        <linearGradient id={id + "face"} x1="0" y1=".8" x2="1" y2=".22">
          <stop stopColor="#100709" stopOpacity=".53" />
          <stop offset=".5" stopColor="#260b13" stopOpacity=".08" />
          <stop offset=".84" stopColor="#ff98ac" stopOpacity="0" />
          <stop offset="1" stopColor="white" stopOpacity=".32" />
        </linearGradient>
        <radialGradient id={id + "shade"}>
          <stop stopColor={orb ? "#b64a60" : "#591d2c"} stopOpacity=".32" />
          <stop offset="1" stopColor={orb ? "#b64a60" : "#591d2c"} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse
        cx={orb ? 190 : 310}
        cy={orb ? 319 : 304}
        rx={orb ? 144 : 295}
        ry={orb ? 14 : 18}
        fill={`url(#${id}shade)`}
      />
      {range(n).map((i) => {
        const t = n === 1 ? 0.5 : i / (n - 1),
          ink = i >= split;
        const x = orb ? 63 + 254 * t : 49 + 522 * t;
        const y = orb
          ? 159 + 8 * Math.cos(6.28 * t)
          : 172 + 24 * Math.sin(2 * Math.PI * t + 0.8) - 23 * bump(t, 0.32, 0.17);
        const height = orb
          ? 135 * Math.sqrt(1 - ((t - 0.5) * 1.98) ** 2)
          : 27 + 107 * bump(t, 0.31, 0.162) + 88 * bump(t, 0.76, 0.139) + 11 * Math.sin(t * 20);
        const tilt = orb ? -20 + 42 * t : -18 + 39 * Math.cos(t * 5.9 + 0.25);
        const rx = orb ? height * 0.33 : Math.min(45, 10 + height * 0.2);
        return (
          <g
            key={i}
            transform={`translate(${x} ${y}) rotate(${tilt})`}
            onPointerEnter={() => !orb && hover(i)}
          >
            <g
              className="ed-slice"
              style={
                {
                  "--i": i,
                  "--n": n,
                  "--a": (orb ? 0 : over < 0 ? 0 : bump(i, over, 1.6) * -14) + "px",
                } as CSSProperties
              }
            >
              <ellipse rx={rx} ry={height} cx={-2.4} fill={ink ? "#0b0c0b" : "#591321"} />
              <ellipse
                rx={rx}
                ry={height}
                fill={`url(#${id}${ink ? 1 : 0})`}
                stroke={ink ? "#807e72" : "#bf6375"}
                strokeWidth=".85"
              />
              <ellipse rx={rx - 0.8} ry={height - 0.8} fill={`url(#${id}face)`} />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

// Fine contours pass behind the listening form, expanding while a question is composed.
export function Contours() {
  return (
    <svg className="ed-contours" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden>
      {range(26).map((i) => {
        const t = i / 25;
        const d =
          "M-10 " +
          (156 + t * 49) +
          " C180 " +
          (18 + t * 98) +
          " 285 " +
          (320 - t * 50) +
          " 450 " +
          (182 - t * 65) +
          " S610 " +
          (130 + t * 105) +
          " 720 160 S885 " +
          (28 + t * 279) +
          " 990 " +
          (146 + t * 44) +
          " S1220 " +
          (305 - t * 202) +
          " 1450 " +
          (80 + t * 115);
        return <path key={i} d={d} stroke="currentColor" fill="none" strokeWidth=".72" />;
      })}
    </svg>
  );
}
