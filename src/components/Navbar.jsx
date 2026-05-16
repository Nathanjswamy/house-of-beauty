import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, NavLink } from "react-router-dom";
import { Menu, MessageCircle, X } from "lucide-react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Bridal", to: "/bridal" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
  { label: "Book", to: "/book" },
];

const linkClassName = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
    isActive
      ? "bg-white text-champagne shadow-[0_8px_18px_rgba(0,0,0,0.12)]"
      : "text-[#0F0F0F] hover:bg-white/80 hover:text-champagne"
  }`;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const phoneNumber = import.meta.env.VITE_PHONE_NUMBER?.trim() || "9963774619";
  const phoneDigits = phoneNumber.replace(/[^\d]/g, "");
  const whatsappNumber = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=Hi%20Natasha!%20I%20would%20like%20to%20book%20an%20appointment%20at%20Nathan's%20House%20of%20Beauty.`;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-[2rem] border px-4 py-3 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "border-primary/15 bg-white/78 shadow-[0_8px_32px_rgba(255,45,120,0.12)] backdrop-blur-2xl"
            : "border-white/70 bg-white/60 shadow-[0_8px_32px_rgba(255,45,120,0.1)] backdrop-blur-xl"
        }`}
      >
        <Link to="/" className="min-w-0 flex-1">
          <span className="block text-[0.66rem] font-semibold uppercase tracking-[0.32em] text-primary/60">
            Beauty Salon
          </span>
          <span className="block truncate font-serif text-lg font-bold tracking-[-0.03em] text-primary sm:text-2xl">
            Nathan&apos;s House of Beauty
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-primary/10 bg-[#fff7fb] p-1 shadow-[0_8px_24px_rgba(255,45,120,0.08)] lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClassName}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(255,45,120,0.24)] transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
          >
            Book on WhatsApp
            <MessageCircle size={16} />
          </a>

          <button
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary/15 bg-white text-primary shadow-[0_8px_20px_rgba(255,45,120,0.12)] lg:hidden"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation overlay"
              className="fixed inset-0 z-40 bg-[#1A1A1A]/35 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="fixed right-0 top-0 z-50 flex h-screen w-[88vw] max-w-sm flex-col overflow-hidden rounded-l-[2rem] border-l border-primary/10 bg-[#fff8fc] px-6 pb-8 pt-6 shadow-[0_24px_60px_rgba(255,45,120,0.18)] lg:hidden"
            >
              <div className="absolute -right-10 top-20 h-40 w-40 rounded-full bg-primary/12 blur-2xl" />
              <div className="absolute bottom-10 left-0 h-32 w-32 rounded-full bg-[#FF85B3]/20 blur-2xl" />

              <div className="relative mb-10 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary/60">
                    Nathan&apos;s House of Beauty
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-bold leading-tight text-[#1A1A1A]">
                    Explore the salon.
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary shadow-[0_8px_20px_rgba(255,45,120,0.12)]"
                  onClick={() => setIsOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="relative flex flex-1 flex-col gap-3">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 * index }}
                  >
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-3xl border px-5 py-4 text-lg font-medium shadow-[0_8px_24px_rgba(255,45,120,0.08)] ${
                          isActive
                            ? "border-primary/20 bg-white text-primary"
                            : "border-primary/10 bg-white/80 text-[#1A1A1A]"
                        }`
                      }
                      onClick={() => setIsOpen(false)}
                    >
                      <span>{link.label}</span>
                      <span className="text-sm text-primary/60">Open</span>
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-4 text-base font-semibold text-white shadow-[0_16px_36px_rgba(255,45,120,0.28)]"
                onClick={() => setIsOpen(false)}
              >
                Book on WhatsApp
                <MessageCircle size={18} />
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
