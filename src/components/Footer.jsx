import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Instagram, MapPin, MessageCircle, Phone } from "lucide-react";

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

const Footer = () => {
  const phoneNumber = import.meta.env.VITE_PHONE_NUMBER?.trim() || "9963774619";
  const phoneDigits = phoneNumber.replace(/[^\d]/g, "");
  const whatsappNumber = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;
  const displayPhoneNumber =
    phoneDigits.length === 10
      ? `+91 ${phoneDigits.slice(0, 5)} ${phoneDigits.slice(5)}`
      : phoneNumber;
  const instagramHandle = "nathans_houseofbeauty";
  const address =
    "4, Aditya Nagar Rd - Kapra Rd, Ashok Enclave, Siva Puri Colony, Kapra, Secunderabad, Telangana 500103";
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <footer className="relative overflow-hidden bg-ivory px-4 pb-10 pt-0 sm:px-6 lg:px-10">
      <div className="mx-auto h-1.5 max-w-7xl rounded-full bg-[linear-gradient(90deg,#E8DCCB_0%,#D4B483_45%,#F8F5F0_100%)]" />

      <div className="relative mx-auto mt-8 max-w-7xl overflow-hidden rounded-[2rem] border border-dark/10 bg-white px-6 py-8 shadow-[0_8px_32px_rgba(0,0,0,0.08)] sm:px-8 sm:py-10">
        <div className="pointer-events-none absolute -right-12 top-0 h-48 w-48 rounded-full bg-[#FFD6E7]/70 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-40 w-40 rounded-full bg-[#FF85B3]/20 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_minmax(0,0.9fr)]">
          <div className="max-w-lg">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-dark/60">
              House of Beauty
            </p>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-[-0.04em] text-dark sm:text-4xl">
              Beauty, hair, skin, nails, and a personal touch.
            </h2>
            <p className="mt-4 text-base leading-8 text-[#555555]">
              A luxurious salon destination created for women seeking premium beauty, bridal, and self-care experiences.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary/70">
              Explore
            </p>
            <div className="mt-4 flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm font-medium text-[#1A1A1A] transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary/70">
              Contact
            </p>

            <div className="rounded-[1.5rem] bg-[#fff8fc] p-4">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-primary" />
                <div>
                  <p className="text-sm leading-7 text-[#1A1A1A]">{address}</p>
                  <a
                    href={mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm font-semibold text-champagne hover:underline"
                  >
                    Open in Maps
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <motion.a
                href={`tel:${phoneDigits}`}
                whileHover={{ y: -2 }}
                className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white px-4 py-3 text-sm font-semibold text-[#1A1A1A] shadow-[0_8px_18px_rgba(255,45,120,0.08)]"
              >
                <Phone size={16} className="text-primary" />
                {displayPhoneNumber}
              </motion.a>

              <motion.a
                href={`https://instagram.com/${instagramHandle}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white px-4 py-3 text-sm font-semibold text-[#1A1A1A] shadow-[0_8px_18px_rgba(255,45,120,0.08)]"
              >
                <Instagram size={16} className="text-primary" />
                @{instagramHandle}
              </motion.a>

              <motion.a
                href={`https://wa.me/${whatsappNumber}?text=Hello%20House%20of%20Beauty!%20I%20would%20like%20to%20book%20an%20appointment.`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                className="inline-flex items-center gap-2 rounded-full bg-dark px-4 py-3 text-sm font-semibold text-ivory shadow-[0_12px_28px_rgba(0,0,0,0.18)]"
              >
                <MessageCircle size={16} />
                WhatsApp
              </motion.a>
            </div>
          </div>
        </div>

        <div className="relative mt-10 flex flex-col gap-3 border-t border-primary/10 pt-6 text-sm text-[#6B6B6B] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2025 Nathan&apos;s House of Beauty. All rights reserved.</p>
          <p>Beauty is our business. You are our priority.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
