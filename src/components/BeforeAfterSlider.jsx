import { useState } from "react";
import { motion } from "framer-motion";

const BeforeAfterSlider = ({ beforeSrc, afterSrc, beforeAlt, afterAlt }) => {
  const [position, setPosition] = useState(50);

  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute left-0 top-12 h-44 w-44 rounded-full bg-champagne/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-16 h-56 w-56 rounded-full bg-blush/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dark/60">
            Before & After
          </p>
          <h2 className="mt-4 font-serif text-4xl font-bold tracking-[-0.04em] text-dark sm:text-5xl">
            The transformation, elevated.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[#4d4d4d] sm:text-lg">
            Experience the subtle refinement and editorial polish delivered by House of Beauty.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-dark/10 bg-[#f7f3ee] p-4 shadow-card sm:p-5"
        >
          <div className="relative overflow-hidden rounded-[1.8rem] bg-black/5">
            <img
              src={afterSrc}
              alt={afterAlt}
              className="h-[32rem] w-full object-cover"
            />
            <div
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${position}%` }}
            >
              <img
                src={beforeSrc}
                alt={beforeAlt}
                className="h-[32rem] w-full object-cover"
              />
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-[calc(var(--slider-position)-0.5rem)] flex items-center justify-center">
              <div className="h-24 w-1 rounded-full bg-white/90 shadow-[0_0_0_1px_rgba(0,0,0,0.12)]" />
              <div className="mt-2 h-12 w-12 rounded-full border border-white bg-dark text-white shadow-card" />
            </div>
          </div>

          <div className="mt-6 px-1">
            <input
              type="range"
              min="0"
              max="100"
              value={position}
              onChange={(event) => setPosition(Number(event.target.value))}
              className="w-full accent-champagne"
              style={{ "--slider-position": `${position}%` }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BeforeAfterSlider;
