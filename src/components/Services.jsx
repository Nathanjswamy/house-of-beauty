import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ServiceCard from "./ServiceCard";
import { serviceGroups } from "../constants/services";

const Services = () => {
  return (
    <section className="relative overflow-hidden bg-[#fff8fc] px-4 py-24 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-24 h-44 w-44 rounded-full bg-[#FFD6E7]/70 blur-3xl" />
        <div className="absolute bottom-10 right-0 h-64 w-64 rounded-full bg-[#FF85B3]/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <span className="mb-4 inline-flex rounded-full border border-primary/10 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary shadow-[0_8px_24px_rgba(255,45,120,0.08)]">
              Services
            </span>
            <h2 className="font-serif text-[2.85rem] font-bold leading-[0.95] tracking-[-0.05em] text-[#1A1A1A] sm:text-[4rem] lg:text-[5.1rem]">
              Hair, bridal, skin,
              <br />
              nails, and more.
            </h2>
          </div>

          <div className="max-w-md rounded-[1.75rem] border border-primary/10 bg-white/80 p-5 shadow-[0_8px_32px_rgba(255,45,120,0.12)] backdrop-blur-xl">
            <p className="text-sm leading-7 text-[#6B6B6B]">
              Explore the service categories offered at Nathan&apos;s House of Beauty and get
              in touch directly for exact details and appointments.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 xl:grid-cols-3">
          {serviceGroups.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        <Link
          to="/services"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white shadow-[0_16px_34px_rgba(255,45,120,0.24)] transition-transform duration-200 hover:-translate-y-0.5"
        >
          View All Services
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
};

export default Services;
