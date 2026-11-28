"use client";
import { useState, useEffect } from "react";
import m from "./motion.module.css";

const IMG = {
  hero: "/images/hero.jpg",
  m4: "/images/m4.jpeg",
  m5: "/images/m5.jpeg",
  i4: "/images/i4.jpeg",
  x5: "/images/x5.jpeg",
  g: ["g1", "g2", "g3", "g4", "g5", "g6"].map((n) => `/images/${n}.jpeg`),
};

const LINKS = [
  ["Home", "#home"],
  ["Our Story", "#story"],
  ["Models", "#models"],
  ["Innovation", "#innovation"],
  ["Gallery", "#gallery"],
];

const MODELS = [
  { name: "BMW M4", img: IMG.m4, tag: "Coupé · 3.0L twin-turbo", text: "A track-bred coupé with razor-sharp steering and an unmistakable kidney grille." },
  { name: "BMW M5", img: IMG.m5, tag: "Saloon · V8 hybrid", text: "Executive comfort meets motorsport performance in a four-door that does both." },
  { name: "BMW i4", img: IMG.i4, tag: "Gran Coupé · Electric", text: "Silent, instant torque and a sculpted silhouette. Electric driving pleasure." },
  { name: "BMW X5", img: IMG.x5, tag: "SAV · Plug-in hybrid", text: "The original Sports Activity Vehicle: commanding, versatile and refined." },
];

const INNOV = [
  { t: "Electric mobility", d: "Fifth-generation eDrive delivers instant response and efficient range.", icon: "bolt" },
  { t: "Engineering", d: "Near 50:50 weight distribution and precise chassis tuning in every model.", icon: "gear" },
  { t: "Connected tech", d: "Curved display, over-the-air updates and intelligent driver assistance.", icon: "wave" },
  { t: "Future mobility", d: "Circular materials and carbon-neutral production by design.", icon: "leaf" },
];

function Roundel({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="BMW roundel">
      <circle cx="50" cy="50" r="48" fill="#fff" stroke="#111" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="33" fill="#fff" />
      <path d="M50 17a33 33 0 0 1 33 33H50z" fill="#1c69d4" />
      <path d="M50 83a33 33 0 0 1-33-33h33z" fill="#1c69d4" />
      <circle cx="50" cy="50" r="33" fill="none" stroke="#111" strokeWidth="1.5" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M2 12 12 2M4 2h8v8" />
    </svg>
  );
}

function Btn({ href, children }) {
  return (
    <a className="btn" href={href}>
      {children} <Arrow />
    </a>
  );
}

function Photo({ src, alt, className = "" }) {
  const [ok, setOk] = useState(true);
  return (
    <div className={`photo ${className}`}>
      {ok ? (
        <img src={src} alt={alt} loading="lazy" onError={() => setOk(false)} />
      ) : (
        <svg viewBox="0 0 400 200" className="fallback" role="img" aria-label={alt}>
          <rect width="400" height="200" fill="#1a1a1a" />
          <path d="M40 140c10-30 40-45 90-50l50-25c30-8 70-8 100 5l50 40c20 5 30 15 30 30H40z" fill="none" stroke="#1c69d4" strokeWidth="2" />
          <circle cx="120" cy="150" r="18" fill="none" stroke="#fff" strokeWidth="2" />
          <circle cx="300" cy="150" r="18" fill="none" stroke="#fff" strokeWidth="2" />
        </svg>
      )}
    </div>
  );
}

function Icon({ name }) {
  const p = {
    bolt: <path d="M26 6 12 28h10l-4 16 16-24H24z" />,
    gear: <><circle cx="24" cy="24" r="7" /><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4" /></>,
    wave: <path d="M4 26c5-14 10-14 15 0s10 14 15 0 8-10 10-6" />,
    leaf: <path d="M10 38C8 20 20 8 40 8c0 20-12 32-28 30M10 38l16-16" />,
  };
  return (
    <svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="#1c69d4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {p[name]}
    </svg>
  );
}

function Speedlines() {
  return (
    <svg className="speedlines" viewBox="0 0 600 120" aria-hidden="true">
      {[10, 30, 50, 70, 90].map((y, i) => (
        <line key={y} x1={i * 40} y1={y} x2={600 - i * 20} y2={y} stroke="#1c69d4" strokeWidth={i % 2 ? 1 : 3} strokeLinecap="round" />
      ))}
    </svg>
  );
}

export default function Page() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className="nav">
        <a href="#home" aria-label="BMW home"><Roundel /></a>
        <nav className="nav-links" aria-label="Main">
          {LINKS.map(([l, h]) => <a key={h} href={h}>{l}</a>)}
          <a href="/project-information">Group Details</a>
        </nav>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </header>

      {open && (
        <div className="drawer" onClick={() => setOpen(false)}>
          {LINKS.map(([l, h]) => <a key={h} href={h}>{l}</a>)}
          <a href="/project-information">Group Details</a>
        </div>
      )}

      <main>
        <section id="home" className="hero">
          <p className="eyebrow">Driven by your cheers</p>
          <h1>The art of driving.</h1>
          <p className="lead">Precision engineering and bold innovation shape every BMW, from the first sketch to the open road.</p>
          <Btn href="#models">Explore models</Btn>
          <Photo src={IMG.hero} alt="Black BMW M4 driving through an autumn forest" className="hero-img" />
          <Speedlines />
        </section>

        <section id="story" className="story">
          <h2>Our Story</h2>
          <div className="story-body">
            <p className="eyebrow">Since 1916</p>
            <p className="big">The fascination of BMW lies not only in its products and technology, but in a history written by inventors, pioneers and designers.</p>
            <div className="cols">
              <p>Founded in Munich as an aircraft engine maker, BMW&apos;s blue and white roundel still recalls a spinning propeller against the sky. That heritage of precision carries into every vehicle.</p>
              <p>Today the group builds premium automobiles and motorcycles worldwide, guided by one idea: engineering should deliver pure driving pleasure.</p>
            </div>
            <Btn href="#innovation">Our approach</Btn>
          </div>
        </section>

        <section id="models" className="models">
          <p className="eyebrow">Explore the models</p>
          <h2>Four ways to feel the road.</h2>
          <div className="model-grid">
            {MODELS.map((m, i) => (
              <article key={m.name} className="model">
                <Photo src={m.img} alt={m.name} />
                <span className="num">0{i + 1}</span>
                <h3>{m.name}</h3>
                <p className="tag">{m.tag}</p>
                <p>{m.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="innovation" className="innov">
          <p className="eyebrow">Innovation</p>
          <h2>Engineering the next era.</h2>
          <div className="innov-grid">
            {INNOV.map((x) => (
              <div key={x.t} className="innov-item">
                <Icon name={x.icon} />
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </div>
            ))}
          </div>
          <svg className="diagram" viewBox="0 0 600 140" role="img" aria-label="Electric drivetrain diagram">
            <rect x="20" y="30" width="560" height="80" rx="40" fill="none" stroke="#fff" strokeWidth="2" />
            <rect x="140" y="50" width="200" height="40" fill="#1c69d4" />
            <circle cx="90" cy="70" r="26" fill="none" stroke="#fff" strokeWidth="2" />
            <circle cx="510" cy="70" r="26" fill="none" stroke="#fff" strokeWidth="2" />
            <path d="M350 70h100" stroke="#fff" strokeDasharray="6 6" strokeWidth="2" />
            <text x="240" y="76" textAnchor="middle" fill="#fff" fontSize="14">BATTERY</text>
          </svg>
        </section>

        <section id="motion" className={m.motion} aria-labelledby="motion-title">
          <div className={m.inner}>
            <p className={`${m.eyebrow} ${m.rise}`}>Motion graphics</p>
            <h2 id="motion-title" className={`${m.title} ${m.rise}`}>Designed to move.</h2>
            <p className={`${m.text} ${m.rise}`}>An original 2D motion graphics piece in which BMW-inspired vector shapes, lines and colour come to life.</p>
            <div className={`${m.frame} ${m.rise}`}>
              <video className={m.video} controls playsInline preload="metadata" aria-label="BMW 2D motion graphics video">
                <source src="/bmw-motion-graphics.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </section>

        <section id="gallery" className="gallery">
          <h2>Gallery</h2>
          <div className="gal-grid">
            {IMG.g.map((s, i) => <Photo key={s} src={s} alt={`BMW gallery photo ${i + 1}`} className={`g${i + 1}`} />)}
          </div>
        </section>
      </main>

      <footer className="footer">
        <Roundel size={40} />
        <nav aria-label="Footer">
          {LINKS.map(([l, h]) => <a key={h} href={h}>{l}</a>)}
          <a href="/project-information">Group Details</a>
        </nav>
        <p>© 2026 BMW 2D Graphics. A university design project, not affiliated with BMW AG. Photography via Unsplash and Pexels.</p>
      </footer>
    </>
  );
}
