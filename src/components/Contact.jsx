import { useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Instagram, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import Toast from "./Toast";
import { supabase } from "../lib/supabase";

const emptyForm = {
  name: "",
  phone: "",
  message: "",
};

const validateForm = ({ name, phone, message }) => {
  const nextErrors = {};
  const cleanPhone = phone.replace(/[^\d+]/g, "");

  if (!name.trim()) {
    nextErrors.name = "Please enter your name.";
  }

  if (!phone.trim()) {
    nextErrors.phone = "Please enter a phone number.";
  } else if (!/^\+?\d{10,15}$/.test(cleanPhone)) {
    nextErrors.phone = "Please enter a valid phone number with 10 to 15 digits.";
  }

  if (!message.trim()) {
    nextErrors.message = "Please enter your message.";
  } else if (message.trim().length < 10) {
    nextErrors.message = "Please add a little more detail to your message.";
  }

  return nextErrors;
};

const Contact = ({ title = "Visit, call, or message the salon." }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-120px" });

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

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

  const whatsappHref = useMemo(() => {
    return `https://wa.me/${whatsappNumber}?text=Hi%20Natasha!%20I%20would%20like%20to%20know%20more%20about%20Nathan's%20House%20of%20Beauty.`;
  }, [whatsappNumber]);
  
  const mapHref = useMemo(() => {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  }, [address]);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validateForm(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setToast({
        type: "error",
        message: "Please correct the highlighted fields and try again.",
      });
      return;
    }

    if (!supabase) {
      setToast({
        type: "error",
        message: "The contact form needs Supabase connected. Please use WhatsApp for now.",
      });
      return;
    }

    setIsSubmitting(true);

    const { error } = await supabase.from("contact_submissions").insert([
      {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        message: formData.message.trim(),
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      setToast({
        type: "error",
        message: "We could not send your message right now. Please try again or use WhatsApp.",
      });
      return;
    }

    setFormData(emptyForm);
    setErrors({});
    setToast({
      type: "success",
      message: "Message sent successfully.",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white px-4 py-24 sm:px-6 lg:px-10"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-24 h-56 w-56 rounded-full bg-[#FFD6E7]/70 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#FF85B3]/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 max-w-3xl"
        >
          <span className="inline-flex rounded-full border border-primary/10 bg-[#fff7fb] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary shadow-[0_8px_20px_rgba(255,45,120,0.08)]">
            Contact
          </span>
          <h2 className="mt-6 font-serif text-[3rem] font-bold leading-[0.95] tracking-[-0.05em] text-[#1A1A1A] sm:text-[4.2rem] lg:text-[5rem]">
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#6B6B6B] sm:text-lg">
            Clients can enquire here, message on WhatsApp, or call the salon directly.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[2rem] border border-primary/10 bg-[#fff8fc] p-6 shadow-[0_8px_32px_rgba(255,45,120,0.12)] sm:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-3 block text-xs font-semibold uppercase tracking-[0.24em] text-primary/70"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange("name")}
                  placeholder="Your name"
                  className={`w-full rounded-[1.4rem] border bg-white px-5 py-4 text-base text-[#1A1A1A] outline-none transition focus:border-primary/30 focus:ring-4 focus:ring-primary/10 ${
                    errors.name ? "border-primary/40" : "border-primary/10"
                  }`}
                />
                {errors.name && <p className="mt-2 text-sm text-primary">{errors.name}</p>}
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-3 block text-xs font-semibold uppercase tracking-[0.24em] text-primary/70"
                >
                  Phone
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange("phone")}
                  placeholder="+91 99637 74619"
                  className={`w-full rounded-[1.4rem] border bg-white px-5 py-4 text-base text-[#1A1A1A] outline-none transition focus:border-primary/30 focus:ring-4 focus:ring-primary/10 ${
                    errors.phone ? "border-primary/40" : "border-primary/10"
                  }`}
                />
                {errors.phone && <p className="mt-2 text-sm text-primary">{errors.phone}</p>}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-3 block text-xs font-semibold uppercase tracking-[0.24em] text-primary/70"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange("message")}
                  placeholder="Tell us what service or appointment you are looking for."
                  className={`w-full resize-none rounded-[1.4rem] border bg-white px-5 py-4 text-base text-[#1A1A1A] outline-none transition focus:border-primary/30 focus:ring-4 focus:ring-primary/10 ${
                    errors.message ? "border-primary/40" : "border-primary/10"
                  }`}
                />
                {errors.message && <p className="mt-2 text-sm text-primary">{errors.message}</p>}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <motion.button
                  type="submit"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white shadow-[0_16px_34px_rgba(255,45,120,0.24)] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <Send size={18} />
                </motion.button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/15 bg-white px-7 py-4 text-sm font-semibold text-[#1A1A1A] shadow-[0_8px_24px_rgba(255,45,120,0.08)]"
                >
                  Message on WhatsApp
                  <MessageCircle size={18} className="text-primary" />
                </a>
              </div>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <div className="rounded-[2rem] border border-primary/10 bg-white p-6 shadow-[0_8px_32px_rgba(255,45,120,0.12)] sm:p-7">
              <div className="space-y-5">
                <div className="flex items-start gap-4 rounded-[1.6rem] bg-[#fff8fc] p-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary shadow-[0_8px_18px_rgba(255,45,120,0.08)]">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary/70">
                      Address
                    </p>
                    <p className="mt-2 text-base leading-7 text-[#1A1A1A]">{address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-[1.6rem] bg-[#fff8fc] p-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary shadow-[0_8px_18px_rgba(255,45,120,0.08)]">
                    <Phone size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary/70">
                      Phone
                    </p>
                    <a
                      href={`tel:${phoneDigits}`}
                      className="mt-2 block text-base leading-7 text-[#1A1A1A] hover:text-primary"
                    >
                      {displayPhoneNumber}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-[1.6rem] bg-[#fff8fc] p-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary shadow-[0_8px_18px_rgba(255,45,120,0.08)]">
                    <Instagram size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary/70">
                      Instagram
                    </p>
                    <a
                      href={`https://instagram.com/${instagramHandle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block text-base leading-7 text-[#1A1A1A] hover:text-primary"
                    >
                      @{instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-primary/10 bg-white p-4 shadow-[0_8px_32px_rgba(255,45,120,0.12)]">
              <iframe
                title="House of Beauty location"
                src="https://www.google.com/maps?q=House+of+Beauty+Hyderabad&output=embed"
                className="h-[20rem] w-full rounded-[1.6rem] border border-dark/10"
                loading="lazy"
              />
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-primary/10 bg-white p-4 shadow-[0_8px_32px_rgba(255,45,120,0.12)]">
              <img
                src="/images/brand/salon-sign.jpeg"
                alt="Nathan's House of Beauty sign."
                className="h-[20rem] w-full rounded-[1.6rem] object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
      {/* Quick explore & concise contact summary for clarity */}
      <div className="mx-auto mt-12 max-w-5xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-6 sm:grid-cols-3">
          <a
            href="/services"
            className="block rounded-[1.4rem] border border-dark/10 bg-ivory p-6 text-center hover:shadow-card"
          >
            <h3 className="font-serif text-lg font-bold text-dark">Explore Services</h3>
            <p className="mt-2 text-sm text-[#4d4d4d]">See our curated service categories and packages.</p>
          </a>

          <a
            href="/gallery"
            className="block rounded-[1.4rem] border border-dark/10 bg-ivory p-6 text-center hover:shadow-card"
          >
            <h3 className="font-serif text-lg font-bold text-dark">View Portfolio</h3>
            <p className="mt-2 text-sm text-[#4d4d4d]">Browse real client results and before/after work.</p>
          </a>

          <a
            href="/book"
            className="block rounded-[1.4rem] border border-dark/10 bg-dark p-6 text-center text-ivory hover:opacity-95"
          >
            <h3 className="font-serif text-lg font-bold">Book Appointment</h3>
            <p className="mt-2 text-sm">Secure your slot or request a bridal consultation.</p>
          </a>
        </div>

        <div className="mt-8 rounded-[1.4rem] border border-dark/10 bg-white p-6 shadow-card">
          <h3 className="font-serif text-2xl font-bold text-dark">Contact & Visit</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase text-dark/60">Address</p>
              <p className="mt-2 text-sm text-[#4d4d4d]">{address}</p>
              <a
                href={mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-semibold text-champagne hover:underline"
              >
                Open in Maps
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-dark/60">Phone</p>
              <a href={`tel:${phoneDigits}`} className="mt-2 block text-sm text-dark hover:text-champagne">{displayPhoneNumber}</a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-dark/60">Hours</p>
              <p className="mt-2 text-sm text-[#4d4d4d]">Mon–Sat: 10:00–19:00 • Sun: By appointment</p>
            </div>
          </div>
        </div>
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </section>
  );
};

export default Contact;
