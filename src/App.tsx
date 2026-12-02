import React, {useState, useEffect, useLayoutEffect} from "react";
import { Main, Boxes } from "./components";
import Marquee from "./components/Marquee";
import './index.scss';
import './fx/fx.scss';
import { MotionConfig } from 'framer-motion';

function App() {
    // Follow the system theme until the visitor picks one; remember their pick.
    const [mode, setMode] = useState<string>(() => {
        try {
            const saved = localStorage.getItem('theme');
            if (saved) return saved;
        } catch {}
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });

    const handleModeChange = () => {
        const next = mode === 'dark' ? 'light' : 'dark';
        setMode(next);
        try { localStorage.setItem('theme', next); } catch {}
    }

    useEffect(() => {
        // A stale hash (e.g. #expertise left in the URL) makes the browser jump on
        // load and fight this scroll. Strip it, then start at the top.
        if (window.location.hash) {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
        window.scrollTo({top: 0, left: 0, behavior: 'auto'});
      }, []);

    // Layout effect so the theme class lands before the first paint (no light flash).
    useLayoutEffect(() => {
        const cls = mode === 'dark' ? 'dark-mode' : 'light-mode';
        document.body.classList.remove('dark-mode', 'light-mode');
        document.body.classList.add(cls);
        return () => document.body.classList.remove(cls);
      }, [mode]);

    // Framer animations follow the visitor's reduced-motion setting.
    return (
    <MotionConfig reducedMotion="user">
    <div className="main-container">
        <Main mode={mode} onModeChange={handleModeChange}/>
        <div className="page-layout">
            <main className="page-content">
                <Boxes/>
            </main>
        </div>
        <h1 className="name-band">
            <span className="fx-sr">Rishikesh Regatte</span>
            <Marquee className="name-marquee" items={["Rishikesh Regatte"]} />
        </h1>
    </div>
    </MotionConfig>
    );
}

export default App;