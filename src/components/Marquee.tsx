import React, { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { prefersReducedMotion } from "../fx/motion";
import "../assets/styles/Marquee.scss";

const SPEED = 0.0012; // share of the track (in %) moved per ms at rest

// Keeps the offset inside one copy's width (-50%..0) so the loop is seamless.
const wrap = (v: number) => ((v % 50) - 50) % 50;

// Endless strip of words that drifts sideways and speeds up while the page scrolls.
export default function Marquee({ items, direction = 1, className = "" }: { items: string[]; direction?: 1 | -1; className?: string }) {
  const offset = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const x = useTransform(offset, (v) => `${wrap(v)}%`);
  const still = useRef(prefersReducedMotion()).current;

  useAnimationFrame((_, delta) => {
    if (still) return;
    const boost = 1 + Math.min(Math.abs(velocity.get()) / 300, 5);
    offset.set(offset.get() - direction * SPEED * boost * delta);
  });

  return (
    <div className={`marquee ${className}`}>
      <motion.div className="marquee-track" style={{ x }}>
        {/* Two identical copies; the second is decorative. */}
        {[0, 1].map((copy) => (
          <div className="marquee-set" key={copy} aria-hidden={copy === 1}>
            {items.map((item) => <span key={item} className="marquee-item">{item}</span>)}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
