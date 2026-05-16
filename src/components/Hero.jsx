import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden px-4 pb-18 pt-32 sm:px-6 sm:pb-24 sm:pt-36 lg:px-10">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-12 top-24 h-44 w-44 rounded-full bg-champagne/40 blur-3xl sm:h-56 sm:w-56" />
        <div className="absolute right-0 top-10 h-56 w-56 rounded-full bg-blush/30 blur-3xl sm:h-72 sm:w-72" />
        <div className="absolute bottom-10 left-1/3 h-32 w-32 rounded-full bg-dark/10 blur-2xl sm:h-44 sm:w-44" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(320px,0.98fr)] lg:items-center">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-dark/10 bg-ivory px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-dark shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
          >
            <Sparkles size={14} />
            Premium women’s beauty sanctuary
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-serif text-[3.2rem] font-bold leading-[0.9] tracking-[-0.05em] text-dark sm:text-[4.5rem] lg:text-[6rem]"
          >
            Luxury beauty
            <br />
            with quiet confidence,
            <br />
            crafted for women.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: "easeOut" }}
            className="mt-6 max-w-2xl text-base leading-8 text-[#4d4d4d] sm:text-lg"
          >
            Discover House of Beauty: an elegant salon experience for women who want premium
            bridal, styling, skincare, nails, and transformation appointments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: "easeOut" }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-dark px-7 py-4 text-base font-semibold text-ivory shadow-[0_16px_36px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              Explore Services
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-dark/10 bg-ivory px-7 py-4 text-base font-semibold text-dark shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-colors hover:bg-beige"
            >
              Contact the Salon
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36, ease: "easeOut" }}
            className="mt-8 inline-flex items-start gap-3 rounded-[1.6rem] border border-dark/10 bg-white/90 px-5 py-4 shadow-[0_8px_24px_rgba(0,0,0,0.08)] backdrop-blur-xl"
          >
            <MapPin size={18} className="mt-1 shrink-0 text-champagne" />
            <p className="max-w-md text-sm leading-7 text-dark">
              4, Aditya Nagar Rd - Kapra Rd, Ashok Enclave, Siva Puri Colony, Kapra,
              Secunderabad, Telangana 500103
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 22 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[35rem]"
        >
          <div className="overflow-hidden rounded-[2.2rem] border border-dark/10 bg-white p-4 shadow-card sm:rounded-[2.7rem] sm:p-5">
            <div className="relative overflow-hidden rounded-[1.8rem] bg-[#f7f2e9] p-4 sm:p-5">
              <img
                src="/images/brand/salon-sign.jpeg"
                alt="House of Beauty salon sign."
                className="h-[26rem] w-full rounded-[1.55rem] object-cover sm:h-[31rem]"
              />

              <div className="absolute bottom-8 left-8 max-w-[15rem] rounded-[1.4rem] border border-dark/10 bg-white/95 px-4 py-4 shadow-[0_8px_24px_rgba(0,0,0,0.08)] backdrop-blur-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-dark/60">
                  Founder
                </p>
                <p className="mt-2 font-serif text-2xl font-bold text-dark">
                  Natasha William
                </p>
                <p className="mt-2 text-sm leading-6 text-[#4d4d4d]">
                  Built from a home studio into a premium salon that women trust for bridal beauty.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
