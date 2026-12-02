import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { groups, ICONS } from "./Expertise";
import Timeline, { history } from "./Timeline";
import Project, { projects } from "./Project";
import Blog from "./Blog";
import Contact from "./Contact";
import { Intro } from "./Main";
import RichText from "../fx/RichText";
import profile from "../assets/images/profile.jpeg";
import "../assets/styles/Boxes.scss";

// "January 2024 — December 2024" → "2024"; "August 2020 — August 2024" → "2020–2024".
const years = (date: string) => Array.from(new Set(date.match(/\d{4}/g))).join("–");

// Each box shows a summary of its section; clicking opens the full details.
const BOXES: { id: string; label: string; hint: string; View: React.ComponentType; info: React.ReactNode }[] = [
  {
    id: "projects", label: "Projects", hint: `${projects.length} builds`, View: Project,
    info: (
      <ul className="info-list">
        {projects.map((p) => (
          <li key={p.title}>
            <span className="info-title">{p.title}</span>
            <em className="info-wins"><RichText text={p.summary} /></em>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "work", label: "Work", hint: "Experience & education", View: Timeline,
    info: (
      <ul className="info-list">
        {history.map((h) => (
          <li key={h.title}>
            <span className="info-row">
              {h.kind === "experience" ? h.title : h.subtitle}
              <span>{years(h.date)}</span>
            </span>
            <em className="info-wins"><RichText text={h.wins} /></em>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "blog", label: "Blog", hint: "Read the posts", View: Blog, info: null,
  },
  {
    id: "contact", label: "Contact", hint: "Send a message", View: Contact, info: null,
  },
];

// One skill with its symbol, coloured by its brand.
const Skill = ({ item }: { item: string }) => {
  const [Icon, brand] = ICONS[item] ?? [];
  return (
    <li style={brand ? ({ "--brand": brand } as React.CSSProperties) : undefined}>
      {Icon && <Icon aria-hidden={true} />}
      {item}
    </li>
  );
};

// Skills aren't clickable. Desktop: one list scrolling upward. Phones: three rows
// (one per group) scrolling left to right. Two copies of each for a seamless loop.
function SkillsTile() {
  const count = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <section className="box box-skills" aria-label="Skills">
      <span className="box-head">
        <span className="box-label">Skills</span>
        <span className="box-hint">{count} tools</span>
      </span>
      <div className="skills-scroll">
        <div className="skills-track">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1}>
              {groups.map((g) => (
                <div className="skills-group" key={g.title}>
                  <h3>{g.title}</h3>
                  <ul>{g.items.map((item) => <Skill key={item} item={item} />)}</ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="skills-rows">
        {groups.map((g) => (
          <div className="skills-row" key={g.title} aria-label={g.title}>
            <div className="skills-row-track">
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1}>
                  {g.items.map((item) => <Skill key={item} item={item} />)}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Boxes() {
  const [open, setOpen] = useState<string | null>(null);
  const box = BOXES.find((b) => b.id === open);

  // Esc closes; the page behind stops scrolling while a panel is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Photo and intro in the middle; the boxes surround them, sized by priority. */}
      <div className="boxes">
        {/* Background image (an <img> here didn't paint in some browsers). */}
        <div className="box-photo" role="img" aria-label="Rishikesh Regatte"
          style={{ backgroundImage: `url(${profile})` }} />
        <Intro />
        <SkillsTile />
        {BOXES.map(({ id, label, hint, info }) => (
          <motion.button key={id} layoutId={`box-${id}`} type="button" className={`box box-${id}`}
            onClick={() => setOpen(id)} aria-haspopup="dialog">
            <span className="box-head">
              <span className="box-label">{label}</span>
              <span className="box-hint">{hint}</span>
              <span className="box-arrow" aria-hidden="true">↗</span>
            </span>
            {info && <span className="box-info">{info}</span>}
          </motion.button>
        ))}
      </div>

      {/* Portaled to <body> so the panel sits above everything, outside the page column's stacking context. */}
      {createPortal(<AnimatePresence>
        {box && (
          <>
            <motion.div key="backdrop" className="panel-backdrop" onClick={() => setOpen(null)}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div key="panel" layoutId={`box-${box.id}`} className={`panel panel-${box.id}`} role="dialog" aria-modal="true"
              aria-label={box.label}>
              <button type="button" className="panel-close" onClick={() => setOpen(null)} aria-label="Close" autoFocus>×</button>
              <div className="panel-body">
                <box.View />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>, document.body)}
    </>
  );
}

export default Boxes;
