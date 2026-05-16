import { motion } from "framer-motion";
import { HeartHandshake, Home, Sparkles } from "lucide-react";

const AboutPage = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="overflow-hidden px-4 pb-20 pt-32 sm:px-6 sm:pt-36 lg:px-10"
    >
      <section className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[minmax(320px,0.82fr)_minmax(0,1.18fr)] lg:items-center">
          <div className="overflow-hidden rounded-[2.2rem] border border-primary/10 bg-white p-4 shadow-[0_8px_32px_rgba(255,45,120,0.12)] sm:rounded-[2.7rem] sm:p-5">
            <img
              src="/images/brand/natasha-founder.jpeg"
              alt="Natasha William, founder of Nathan's House of Beauty."
              className="h-[32rem] w-full rounded-[1.8rem] object-cover"
            />
          </div>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-[#fff7fb] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary shadow-[0_8px_20px_rgba(255,45,120,0.08)]">
              <Sparkles size={14} />
              About Natasha
            </span>

            <h1 className="mt-6 font-serif text-[3.1rem] font-bold leading-[0.94] tracking-[-0.05em] text-[#1A1A1A] sm:text-[4.3rem] lg:text-[5.2rem]">
              Natasha William&apos;s
              <br />
              journey in beauty.
            </h1>

            <div className="mt-8 space-y-5 text-base leading-8 text-[#6B6B6B] sm:text-lg">
              <p>
                Natasha William&apos;s journey in the beauty industry began when she was
                just a teenager with a dream of building something of her own. Passionate
                about beauty, creativity, and helping people feel confident, she always
                envisioned creating a space where clients could feel truly cared for and
                transformed.
              </p>
              <p>
                With determination and ambition, she moved to Hyderabad to pursue that dream.
                The journey was not easy. She started from a very small setup within her own
                home, working tirelessly to build trust, improve her skills, and grow her
                reputation one client at a time.
              </p>
              <p>
                Through years of relentless hard work, dedication, and commitment to
                excellence, Natasha slowly transformed her small home-based setup into
                Nathan&apos;s House of Beauty, a name now recognized and appreciated by many
                clients for its quality, professionalism, and personal touch.
              </p>
              <p>
                What makes her story inspiring is not just the success of the business, but
                the perseverance behind it. Every milestone was built through consistency,
                sacrifice, and an unwavering belief in her dream. Today, her work continues
                to be admired for its elegance, precision, and the confidence it brings to
                every client who walks through her doors.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-[2rem] border border-primary/10 bg-[#fff8fc] p-6 shadow-[0_8px_24px_rgba(255,45,120,0.08)]">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary shadow-[0_8px_18px_rgba(255,45,120,0.08)]">
              <Home size={18} />
            </span>
            <h2 className="mt-5 font-serif text-2xl font-bold text-[#1A1A1A]">Started small</h2>
            <p className="mt-3 text-sm leading-7 text-[#6B6B6B]">
              The salon&apos;s story began from a home setup, built gradually with patience and
              personal dedication.
            </p>
          </div>

          <div className="rounded-[2rem] border border-primary/10 bg-white p-6 shadow-[0_8px_24px_rgba(255,45,120,0.08)]">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fff2f8] text-primary shadow-[0_8px_18px_rgba(255,45,120,0.08)]">
              <HeartHandshake size={18} />
            </span>
            <h2 className="mt-5 font-serif text-2xl font-bold text-[#1A1A1A]">Earned trust</h2>
            <p className="mt-3 text-sm leading-7 text-[#6B6B6B]">
              The business grew one client at a time through care, skill, consistency, and
              word of mouth.
            </p>
          </div>

          <div className="rounded-[2rem] border border-primary/10 bg-[#fff8fc] p-6 shadow-[0_8px_24px_rgba(255,45,120,0.08)]">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary shadow-[0_8px_18px_rgba(255,45,120,0.08)]">
              <Sparkles size={18} />
            </span>
            <h2 className="mt-5 font-serif text-2xl font-bold text-[#1A1A1A]">Built with care</h2>
            <p className="mt-3 text-sm leading-7 text-[#6B6B6B]">
              Nathan&apos;s House of Beauty reflects elegance, professionalism, and a personal
              approach clients remember.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-[2rem] border border-primary/10 bg-white p-4 shadow-[0_8px_32px_rgba(255,45,120,0.12)]">
            <img
              src="/images/brand/salon-sign.jpeg"
              alt="Nathan's House of Beauty salon sign."
              className="h-[23rem] w-full rounded-[1.6rem] object-cover"
            />
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-primary/10 bg-white p-4 shadow-[0_8px_32px_rgba(255,45,120,0.12)]">
            <img
              src="/images/brand/salon-interior.jpeg"
              alt="Inside Nathan's House of Beauty."
              className="h-[23rem] w-full rounded-[1.6rem] object-cover"
            />
          </div>
        </div>
      </section>
    </motion.main>
  );
};

export default AboutPage;
