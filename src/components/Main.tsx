import React from "react";
import ArticleIcon from '@mui/icons-material/Article';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import '../assets/styles/Main.scss';
import RichText from '../fx/RichText';

const RESUME = process.env.PUBLIC_URL + '/Resume.pdf';

// Top bar with profile links and the theme toggle.
function Main({ mode, onModeChange }: { mode: string; onModeChange: () => void }) {
  return (
      <header className="topbar">
        <span className="topbar-name">Rishikesh Regatte<span className="topbar-year"> © 2026</span></span>
        <nav className="topbar-links" aria-label="Profiles">
          <a href="https://github.com/rishikesh-20" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><GitHubIcon /></a>
          <a href="https://www.linkedin.com/in/rishikeshregatter/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><LinkedInIcon /></a>
          <a href={RESUME} target="_blank" rel="noreferrer" aria-label="Resume" title="Resume"><ArticleIcon /></a>
          <button type="button" onClick={onModeChange} aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
            {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </button>
        </nav>
      </header>
  );
}

// Short intro above the boxes.
export function Intro() {
  return (
      <section className="intro" id="top">
        <p className="intro-role">Data Engineer <span>&amp; AI Engineer</span></p>
        <p className="intro-blurb">Graduate Student at the University of North Carolina at Charlotte.</p>
        <p className="bio">
          <RichText text="Passionate about building modern data systems that move clean, reliable data from source to insight. Focused on data engineering, cloud infrastructure, and applied machine learning, with experience designing scalable pipelines and optimizing workflows for real world use cases. Actively leverage modern AI tools to prototype faster, improve productivity, and strengthen analytics driven solutions." />
        </p>
      </section>
  );
}

export default Main;
