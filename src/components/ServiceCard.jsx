import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const ServiceCard = ({ service, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full"
    >
      <div className="flex h-full flex-col rounded-[2rem] border border-primary/10 bg-white p-6 shadow-[0_8px_32px_rgba(255,45,120,0.12)] transition-transform duration-200 group-hover:-translate-y-1">
        <div className="mb-6 rounded-[1.7rem] bg-[linear-gradient(145deg,#FFD6E7_0%,#FFF0F6_58%,#FFFFFF_100%)] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary/70">
            {service.eyebrow}
          </p>
          <h3 className="mt-3 font-serif text-3xl font-bold leading-tight tracking-[-0.04em] text-[#1A1A1A]">
            {service.title}
          </h3>
        </div>

        <p className="text-sm leading-7 text-[#6B6B6B]">{service.description}</p>

        <div className="mt-6 flex flex-1 flex-col gap-3">
          {service.points.map((point) => (
            <div
              key={point}
              className="rounded-[1.2rem] border border-primary/10 bg-[#fff8fc] px-4 py-3 text-sm font-medium text-[#1A1A1A]"
            >
              {point}
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-primary/10 pt-5">
          <p className="text-sm text-[#6B6B6B]">Ask Natasha for details and availability.</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(255,45,120,0.2)]"
          >
            Enquire
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default ServiceCard;
