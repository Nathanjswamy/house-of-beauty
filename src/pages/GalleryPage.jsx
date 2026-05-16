import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { galleryItems } from "../constants/gallery";

const categories = [
  { label: "All", value: "all" },
  { label: "Bridal", value: "bridal" },
  { label: "Hair", value: "hair" },
  { label: "Makeup", value: "makeup" },
  { label: "Transformations", value: "transformations" },
];

const GalleryPage = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeItem, setActiveItem] = useState(null);

  const filtered = useMemo(
    () =>
      activeCategory === "all"
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeCategory),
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
            Gallery
          </span>
          <h1 className="mt-6 font-serif text-[3.1rem] font-bold leading-[0.94] tracking-[-0.05em] text-dark sm:text-[4.3rem] lg:text-[5.2rem]">
            Real beauty work
            <br />
            from House of Beauty.
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#4d4d4d] sm:text-lg">
            Select a category to view elevated bridal, hair, makeup, and transformation work by the salon.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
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

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group overflow-hidden rounded-[2rem] border border-dark/10 bg-white shadow-card"
              onClick={() => setActiveItem(item)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-[30rem] w-full object-cover transition duration-500 group-hover:scale-105"
                  style={{ objectPosition: item.objectPosition }}
                />
                <div className="absolute inset-x-0 bottom-0 rounded-b-[2rem] bg-black/25 px-5 py-4 text-white backdrop-blur-sm">
                  <p className="font-serif text-2xl font-bold">{item.title}</p>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm leading-7 text-[#555555]">{item.caption}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_80px_rgba(0,0,0,0.22)]"
            >
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="absolute right-5 top-5 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-dark shadow-[0_12px_28px_rgba(0,0,0,0.16)]"
              >
                <X size={20} />
              </button>
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="h-[40rem] w-full object-cover"
                style={{ objectPosition: activeItem.objectPosition }}
              />
              <div className="space-y-3 bg-ivory p-8 text-dark">
                <p className="text-xs uppercase tracking-[0.28em] text-dark/60">{activeItem.category}</p>
                <h2 className="font-serif text-3xl font-bold">{activeItem.title}</h2>
                <p className="text-sm leading-8 text-[#555555]">{activeItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.main>
  );
};

export default GalleryPage;
