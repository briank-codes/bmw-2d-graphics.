"use client";
import { useState, useEffect } from "react";
import s from "./project-info.module.css";

// Links point back to the homepage sections.
const LINKS = [
  ["Home", "/#home"],
  ["Our Story", "/#story"],
  ["Models", "/#models"],
  ["Innovation", "/#innovation"],
  ["Gallery", "/#gallery"],
];

const DETAILS = [
  ["University", "Laikipia University"],
  ["Course", "Bachelor of Arts (Communication and Media)"],
  ["Unit", "Digital Graphics and Communication"],
  ["Unit code", "COMM 412"],
  ["Lecturer", "Mr. Manoah Mukhwana"],
  ["Task", "Group Assignments"],
];

const MEMBERS = [
  ["Warren Kiplagat", "HD/COM/2565/23"],
  ["Sifa Wambugu", "HD/COM/2516/23"],
  ["Faith Sammuel", "HD/COM/2532/23"],
  ["Recheal Wafukho", "HD/COM/2054/22"],
  ["Lynn Omollo", "HD/COM/2653/23"],
  ["Ian Maranga", "HD/COM/3051/23"],
  ["Teddy Munguti", "HD/COM/2608/23"],
  ["Moses Leshan", "HD/COM/2675/23"],
  ["Joshua Sayagie", "HD/COM/2602/23"],
  ["Lucy Kihara", "HD/COM/1755/22"],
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

export default function ProjectInfo() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className="nav">
        <a href="/#home" aria-label="BMW home"><Roundel /></a>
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

      <div className={s.page}>
        <main className={s.main}>
          <p className={s.inst}>Laikipia University</p>
          <h1 className={s.title}>Project Information</h1>

          <hr className={s.rule} />
          <dl className={s.details}>
            {DETAILS.map(([k, v]) => (
              <div key={k} className={s.row}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <h2 className={s.h2}>Group 3 Members</h2>
          <table className={s.table}>
            <caption>Group 3 members and registration numbers</caption>
            <thead>
              <tr>
                <th scope="col" className={s.no}>No.</th>
                <th scope="col">Name</th>
                <th scope="col">Registration no.</th>
              </tr>
            </thead>
            <tbody>
              {MEMBERS.map(([name, reg], i) => (
                <tr key={reg}>
                  <td className={s.no}>{String(i + 1).padStart(2, "0")}</td>
                  <th scope="row">{name}</th>
                  <td className={s.reg}>{reg}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <a className={s.back} href="/">&larr; Back to the website</a>
        </main>
      </div>

      <footer className="footer">
        <Roundel size={40} />
        <nav aria-label="Footer">
          {LINKS.map(([l, h]) => <a key={h} href={h}>{l}</a>)}
          <a href="/project-information" aria-current="page">Group Details</a>
        </nav>
        <p>© 2026 BMW 2D Graphics. A university design project, not affiliated with BMW AG. Photography via Unsplash and Pexels.</p>
      </footer>
    </>
  );
}
