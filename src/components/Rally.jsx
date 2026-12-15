import { useEffect, useRef } from "react";

// ─────────────────────────────────────────────────────────────
//  A small table tennis rally, drawn in SVG.
//  The ball's position and its dotted trajectory are calculated
//  from the same curves, so the ball always sits on the line.
// ─────────────────────────────────────────────────────────────

const W = 540; // drawing width (viewBox units)
const SURFACE_Y = 215; // the table's centre line, where the ball bounces
const BALL_R = 6;
const SPEED = 420; // horizontal speed, units per second

// One shot from the left player: off the paddle, over the net,
// one bounce on the far half, then up to the other paddle.
const SHOT_LTR = [
  { from: [52, 175], ctrl: [213.5, 110], to: [375, SURFACE_Y - BALL_R] },
  { from: [375, SURFACE_Y - BALL_R], ctrl: [431.5, 150], to: [488, 175] },
];
// The return shot is the same shot, mirrored.
const flip = ([x, y]) => [W - x, y];
const SHOT_RTL = SHOT_LTR.map((s) => ({
  from: flip(s.from),
  ctrl: flip(s.ctrl),
  to: flip(s.to),
}));

const durationOf = (seg) => Math.abs(seg.to[0] - seg.from[0]) / SPEED;
const SHOT_TIME = SHOT_LTR.reduce((sum, seg) => sum + durationOf(seg), 0);
const CYCLE = SHOT_TIME * 2;

// Point on a quadratic Bézier curve at u (0 → 1)
function bezier(p0, c, p1, u) {
  const a = (1 - u) * (1 - u);
  const b = 2 * u * (1 - u);
  const d = u * u;
  return [a * p0[0] + b * c[0] + d * p1[0], a * p0[1] + b * c[1] + d * p1[1]];
}

const pathOf = (shot) =>
  `M${shot[0].from} Q${shot[0].ctrl} ${shot[0].to} Q${shot[1].ctrl} ${shot[1].to}`;

// Paddle swing: back-swing before contact, follow-through after.
function swing(dt) {
  const span = 0.2; // seconds either side of the hit
  return Math.abs(dt) < span ? Math.sin((Math.PI * dt) / span) : 0;
}

// Signed time to the nearest hit, for hits every CYCLE seconds starting at `offset`
function timeFromHit(t, offset) {
  const phase = (((t - offset) % CYCLE) + CYCLE) % CYCLE;
  return phase > CYCLE / 2 ? phase - CYCLE : phase;
}

export default function Rally({ paused, onToggle, onHit }) {
  const ball = useRef(null);
  const shadow = useRef(null);
  const trail = useRef(null);
  const left = useRef(null);
  const right = useRef(null);
  const pausedRef = useRef(paused);
  const onHitRef = useRef(onHit);
  pausedRef.current = paused;
  onHitRef.current = onHit;

  useEffect(() => {
    let lastShot = -1;

    function draw(t) {
      const shotIndex = Math.floor(t / SHOT_TIME);
      const shot = shotIndex % 2 === 0 ? SHOT_LTR : SHOT_RTL;
      let local = t - shotIndex * SHOT_TIME;

      if (shotIndex !== lastShot) {
        lastShot = shotIndex;
        trail.current.setAttribute("d", pathOf(shot));
        onHitRef.current?.(shotIndex + 1);
      }

      // Ball
      const seg = local < durationOf(shot[0]) ? shot[0] : shot[1];
      if (seg === shot[1]) local -= durationOf(shot[0]);
      const [x, y] = bezier(seg.from, seg.ctrl, seg.to, local / durationOf(seg));
      ball.current.setAttribute("cx", x.toFixed(2));
      ball.current.setAttribute("cy", y.toFixed(2));

      // Shadow on the table: smaller and fainter the higher the ball is
      const onTable = x > 80 && x < 460;
      const height = SURFACE_Y - BALL_R - y;
      shadow.current.setAttribute("cx", x.toFixed(2));
      shadow.current.setAttribute("rx", Math.max(2.5, 7 - height * 0.04).toFixed(2));
      shadow.current.style.opacity = onTable
        ? (0.4 * (1 - Math.min(height / 90, 1) * 0.75)).toFixed(3)
        : "0";

      // Paddles
      const l = 12 + 35 * swing(timeFromHit(t, 0));
      const r = -12 - 35 * swing(timeFromHit(t, SHOT_TIME));
      left.current.setAttribute("transform", `translate(36 176) rotate(${l.toFixed(2)} 0 28)`);
      right.current.setAttribute("transform", `translate(504 176) rotate(${r.toFixed(2)} 0 28)`);
    }

    // People who prefer less motion get a still frame.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(SHOT_TIME * 0.45);
      return;
    }

    let t = 0;
    let last = performance.now();
    let raf;
    function frame(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!pausedRef.current) t += dt;
      draw(t);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <button
      className="rally"
      onClick={onToggle}
      aria-pressed={paused}
      aria-label={paused ? "Play the table tennis animation" : "Pause the table tennis animation"}
    >
      <svg viewBox="0 0 540 300" role="presentation">
        <defs>
          <pattern id="mesh" width="4" height="4" patternUnits="userSpaceOnUse">
            <path d="M0 0H4M0 0V4" className="rally__mesh-line" />
          </pattern>
        </defs>

        {/* Floor shadow */}
        <ellipse cx="270" cy="292" rx="230" ry="6" className="rally__floor" />

        {/* Legs (back ones are fainter) */}
        <rect x="124" y="208" width="5" height="70" className="rally__leg rally__leg--back" />
        <rect x="446" y="208" width="5" height="70" className="rally__leg rally__leg--back" />
        <rect x="84" y="236" width="6" height="56" className="rally__leg" />
        <rect x="406" y="236" width="6" height="56" className="rally__leg" />

        {/* Table: side and front faces, then the top */}
        <polygon points="440,230 480,200 480,207 440,238" className="rally__face rally__face--side" />
        <rect x="60" y="230" width="380" height="8" className="rally__face" />
        <polygon points="60,230 440,230 480,200 100,200" className="rally__top" />
        {/* White boundary and centre line, like a real table */}
        <polygon points="63,228.5 437,228.5 475,201.5 103,201.5" className="rally__lines" />
        <line x1="81" y1="215" x2="457" y2="215" className="rally__lines" />

        {/* Ball shadow sits on the table top */}
        <ellipse ref={shadow} cx="0" cy={SURFACE_Y} rx="6" ry="1.8" className="rally__shadow" />

        {/* Trajectory */}
        <path ref={trail} d={pathOf(SHOT_LTR)} className="rally__trail" />

        {/* Net: mesh, white top tape, posts */}
        <polygon points="248,232 292,198 292,180 248,214" fill="url(#mesh)" className="rally__net" />
        <line x1="248" y1="214" x2="292" y2="180" className="rally__tape" />
        <rect x="246" y="212" width="3" height="22" className="rally__post" />
        <rect x="291" y="178" width="3" height="22" className="rally__post" />

        {/* Ball (drawn after the net only matters while it is above it) */}
        <circle ref={ball} cx="52" cy="175" r={BALL_R} className="rally__ball" />

        {/* Paddles — red rubber on the left, black on the right */}
        <g ref={left} transform="translate(36 176) rotate(12 0 28)">
          <rect x="-3.5" y="11" width="7" height="18" rx="2" className="rally__handle" />
          <ellipse cx="0" cy="0" rx="11" ry="14" className="rally__blade rally__blade--red" />
        </g>
        <g ref={right} transform="translate(504 176) rotate(-12 0 28)">
          <rect x="-3.5" y="11" width="7" height="18" rx="2" className="rally__handle" />
          <ellipse cx="0" cy="0" rx="11" ry="14" className="rally__blade rally__blade--black" />
        </g>
      </svg>
    </button>
  );
}
