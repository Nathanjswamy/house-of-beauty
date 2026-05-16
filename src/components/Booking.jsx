import { motion } from "framer-motion";
import { MessageCircle, Phone, MapPin } from "lucide-react";

const Booking = () => {
  const phoneNumber = import.meta.env.VITE_PHONE_NUMBER?.trim() || "9963774619";
  const phoneDigits = phoneNumber.replace(/[^\d]/g, "");
  const whatsappNumber = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;
  const displayPhoneNumber =
    phoneDigits.length === 10
      ? `+91 ${phoneDigits.slice(0, 5)} ${phoneDigits.slice(5)}`
      : phoneNumber;

  return (
    <section className="relative overflow-hidden bg-ivory px-4 py-24 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-20 h-56 w-56 rounded-full bg-champagne/25 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blush/20 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[2rem] border border-dark/10 bg-white p-6 shadow-card sm:p-8"
        >
          <span className="inline-flex rounded-full border border-dark/10 bg-ivory px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-dark shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
            Visit or Book
          </span>

          <h2 className="mt-6 font-serif text-[3rem] font-bold leading-[0.95] tracking-[-0.05em] text-dark sm:text-[4.2rem]">
            Reserve your refined salon moment.
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 text-[#4d4d4d] sm:text-lg">
            Every appointment is curated for a premium, calm, and polished beauty experience.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`https://wa.me/${whatsappNumber}?text=Hello%20House%20of%20Beauty!%20I%20would%20like%20to%20book%20an%20appointment.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-dark px-6 py-4 text-sm font-semibold text-ivory shadow-[0_12px_28px_rgba(0,0,0,0.18)]"
            >
              Book on WhatsApp
              <MessageCircle size={16} />
            </a>

            <a
              href={`tel:${phoneDigits}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-dark/10 bg-white px-6 py-4 text-sm font-semibold text-dark shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
            >
              Call the Salon
              <Phone size={16} className="text-champagne" />
            </a>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-[1.6rem] bg-ivory p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
            <MapPin size={18} className="mt-1 shrink-0 text-champagne" />
            <p className="text-sm leading-7 text-dark">
              4, Aditya Nagar Rd - Kapra Rd, Ashok Enclave, Siva Puri Colony, Kapra,
              Secunderabad, Telangana 500103
              <span className="mt-2 block text-[#555555]">{displayPhoneNumber}</span>
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[2rem] border border-dark/10 bg-white p-4 shadow-card sm:p-5"
        >
          <img
            src="/images/brand/salon-interior.jpeg"
            alt="Inside House of Beauty."
            className="h-[26rem] w-full rounded-[1.6rem] object-cover sm:h-[34rem]"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Booking;
