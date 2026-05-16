import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, HeartHandshake, Sparkles } from "lucide-react";

const highlights = [
  "Humble beginnings",
  "20+ years of craft",
  "Premiere beauty sanctuary",
];

const About = () => {
  return (
    <section className="relative overflow-hidden bg-ivory px-4 py-24 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-10 top-16 h-64 w-64 rounded-full bg-champagne/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-blush/15 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(320px,0.88fr)_minmax(0,1.12fr)] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-[32rem]"
        >
          <div className="overflow-hidden rounded-[2.2rem] border border-dark/10 bg-white p-4 shadow-card sm:rounded-[2.7rem] sm:p-5">
            <div className="relative overflow-hidden rounded-[1.8rem] bg-[#f7f1e8] p-5 sm:p-6">
              <div className="mb-4 inline-flex rounded-full border border-white/70 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-dark">
                Meet Natasha
              </div>
              <img
                src="/images/brand/natasha-founder.jpeg"
                alt="Natasha William, founder of House of Beauty."
                className="h-[31rem] w-full rounded-[1.6rem] object-cover"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-dark/10 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-dark shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
            <Sparkles size={14} />
            Founder Story
          </span>

          <h2 className="mt-6 font-serif text-[3rem] font-bold leading-[0.95] tracking-[-0.05em] text-dark sm:text-[4.2rem] lg:text-[5rem]">
            The woman behind
            <br />
            House of Beauty.
          </h2>

          <div className="mt-8 space-y-5 text-base leading-8 text-[#4d4d4d] sm:text-lg">
            <p>
              Natasha William began her beauty journey with a single chair in a home studio.
              Today, her salon reflects more than 20 years of refined skill, trust, and elegant hospitality.
            </p>
            <p>
              House of Beauty grew through consistency, care, and the quiet luxury of creating
              results that feel both timeless and contemporary.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {highlights.map((item) => (
              <div
                key={item}
                className="rounded-full border border-dark/10 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-dark shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
              >
                {item}
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[1.7rem] border border-dark/10 bg-white p-5 shadow-card">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-beige text-dark shadow-[0_8px_18px_rgba(0,0,0,0.08)]">
                <HeartHandshake size={18} />
              </span>
              <p className="text-sm leading-7 text-[#4d4d4d]">
                House of Beauty is known for precision, warmth, and a premium salon experience that feels calm and meaningful.
              </p>
            </div>
          </div>

          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-dark px-6 py-4 text-sm font-semibold text-ivory shadow-[0_16px_34px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            Read Full Story
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
