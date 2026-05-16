import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { galleryItems } from "../constants/gallery";

const previewItems = galleryItems.slice(0, 3);

const GalleryPreview = () => {
  return (
    <section className="relative overflow-hidden bg-ivory px-4 py-24 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-12 h-60 w-60 rounded-full bg-champagne/25 blur-3xl" />
        <div className="absolute bottom-12 left-0 h-48 w-48 rounded-full bg-blush/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <span className="mb-4 inline-flex rounded-full border border-dark/10 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-dark shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
              Gallery
            </span>
            <h2 className="font-serif text-[2.85rem] font-bold leading-[0.95] tracking-[-0.05em] text-dark sm:text-[4rem] lg:text-[5.1rem]">
              Real beauty work,
              <br />
              styled with intention.
            </h2>
          </div>

          <p className="max-w-md text-base leading-8 text-[#4d4d4d]">
            Discover the House of Beauty portfolio: editorial finishes, bridal details, and transformation moments.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1.12fr_0.88fr]">
          {previewItems.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-[2rem] border border-dark/10 bg-white p-4 shadow-card"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="h-[23rem] w-full rounded-[1.6rem] object-cover"
                style={{ objectPosition: item.objectPosition }}
              />
              <div className="px-2 pb-2 pt-5">
                <h3 className="font-serif text-2xl font-bold text-dark">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#4d4d4d]">{item.caption}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <Link
          to="/gallery"
          className="mt-10 inline-flex items-center gap-2 rounded-full border border-dark/15 bg-white px-6 py-4 text-sm font-semibold text-dark shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-transform duration-200 hover:-translate-y-0.5"
        >
          Open Full Gallery
          <ArrowRight size={16} className="text-champagne" />
        </Link>
      </div>
    </section>
  );
};

export default GalleryPreview;
