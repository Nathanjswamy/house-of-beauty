import { useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    quote:
      "From the moment I stepped in, it felt like a private beauty atelier. Every detail was elevated and the result was beyond expectations.",
    name: "Priya R.",
    role: "Bride-to-be",
  },
  {
    quote:
      "The experience was elegant, calm, and truly restorative. The team made me feel confident and polished for an important event.",
    name: "Anjali K.",
    role: "Executive",
  },
  {
    quote:
      "This is my go-to sanctuary for luxury beauty. The salon feels intimate, modern, and the results are always refined.",
    name: "Rekha S.",
    role: "Creative Director",
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = reviews[activeIndex];

  return (
    <section className="relative overflow-hidden bg-ivory px-4 py-24 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute left-0 top-10 h-48 w-48 rounded-full bg-champagne/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-10 h-60 w-60 rounded-full bg-blush/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dark/60">
            Client Stories
          </p>
          <h2 className="mt-4 font-serif text-4xl font-bold tracking-[-0.04em] text-dark sm:text-5xl">
            Luxury transformations that feel personal.
          </h2>
          <p className="mt-6 text-base leading-8 text-[#4d4d4d] sm:text-lg">
            The House of Beauty experience is crafted for women who expect impeccable service,
            exquisite results, and a calm, elegant atmosphere.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 rounded-[2.2rem] border border-dark/10 bg-white p-8 shadow-card sm:p-10"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-champagne/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-dark/70">
                <Star size={16} className="text-champagne" />
                Curated service
              </div>
              <p className="mt-6 text-2xl leading-tight text-dark sm:text-3xl">“{active.quote}”</p>
            </div>
            <div className="space-y-2 text-right sm:text-left">
              <p className="text-xl font-semibold text-dark">{active.name}</p>
              <p className="text-sm uppercase tracking-[0.24em] text-[#6b6b6b]">{active.role}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {reviews.map((review, index) => (
              <button
                key={review.name}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`rounded-full px-5 py-3 text-sm font-medium transition-colors duration-200 ${
                  index === activeIndex
                    ? "bg-dark text-ivory"
                    : "bg-[#f4f1ec] text-[#5a5a5a] hover:bg-beige"
                }`}
              >
                {review.name}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
