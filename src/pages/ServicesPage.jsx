import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { serviceGroups } from "../constants/services";

const categories = [
  { label: "All", value: "all" },
  { label: "Hair & Styling", value: "hair" },
  { label: "Colour & Care", value: "colour" },
  { label: "Bridal & Occasion", value: "bridal" },
  { label: "Skin & Nails", value: "skin" },
];

const ServicesPage = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const phoneNumber = import.meta.env.VITE_PHONE_NUMBER?.trim() || "9963774619";
  const phoneDigits = phoneNumber.replace(/[^\d]/g, "");
  const whatsappNumber = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;

  const filteredServices = useMemo(
    () =>
      activeCategory === "all"
        ? serviceGroups
        : serviceGroups.filter((service) => service.id === activeCategory),
    [activeCategory],
  );

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="overflow-hidden px-4 pb-20 pt-32 sm:px-6 sm:pt-36 lg:px-10"
    >
      <section className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <span className="inline-flex rounded-full border border-dark/10 bg-ivory px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-dark shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
            Services
          </span>
          <h1 className="mt-6 font-serif text-[3.1rem] font-bold leading-[0.94] tracking-[-0.05em] text-dark sm:text-[4.3rem] lg:text-[5.2rem]">
            Discover the luxe services
            <br />
            curated for every celebration.
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#4d4d4d] sm:text-lg">
            From bridal beauty to bespoke hair, colour and skin rituals — every service is designed for a premium salon experience.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category.value}
              type="button"
              onClick={() => setActiveCategory(category.value)}
              className={`rounded-full border px-5 py-3 text-sm font-semibold transition ${
                activeCategory === category.value
                  ? "border-dark bg-dark text-ivory"
                  : "border-dark/10 bg-ivory text-dark hover:bg-beige"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredServices.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group overflow-hidden rounded-[2rem] border border-dark/10 bg-white shadow-card"
            >
              <div className="rounded-b-none bg-ivory p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dark/60">
                  {service.eyebrow}
                </p>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-[-0.04em] text-dark">
                  {service.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#555555]">{service.description}</p>
              </div>
              <div className="space-y-3 border-t border-dark/10 bg-white p-6">
                {service.points.map((point) => (
                  <div key={point} className="rounded-[1.4rem] border border-dark/10 bg-beige px-4 py-3 text-sm font-medium text-dark">
                    {point}
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 rounded-[2rem] border border-dark/10 bg-beige p-8 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <h2 className="font-serif text-3xl font-bold text-dark">Ready to book your luxurious salon visit?</h2>
              <p className="mt-4 text-base leading-8 text-[#555555]">
                Message us for availability and personalised guidance, or secure your appointment directly through WhatsApp.
              </p>
            </div>
            <a
              href={`https://wa.me/${whatsappNumber}?text=Hello%20House%20of%20Beauty!%20I%20would%20like%20to%20book%20a%20service.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-dark px-7 py-4 text-sm font-semibold text-ivory shadow-[0_16px_34px_rgba(0,0,0,0.18)]"
            >
              Book via WhatsApp
              <MessageCircle size={16} />
            </a>
          </div>
        </div>
      </section>
    </motion.main>
  );
};

export default ServicesPage;
