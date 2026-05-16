import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Sparkles, CalendarDays, Diamond, Heart } from "lucide-react";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import Testimonials from "../components/Testimonials";

const bridalPackages = [
  {
    title: "The House of Beauty Signature Bridal",
    details: ["Consultation-led bridal makeup", "Luxury hair styling", "Finishing touches and accessories"],
    price: "₹18,500+",
  },
  {
    title: "Royal Grace Package",
    details: ["Premium skin prep", "Traditional bridal hairstyling", "Soft glow bridal makeup"],
    price: "₹22,000+",
  },
  {
    title: "Editorial Luxe Package",
    details: ["Full bridal transformation", "Signature curls or braid styling", "Extended pre-wedding services"],
    price: "₹25,000+",
  },
];

const faqs = [
  {
    question: "Do you offer home bridal services?",
    answer: "Yes. Our bridal team can travel to your venue for premium bridal styling and makeup if the location is within reach and scheduled in advance.",
  },
  {
    question: "How do I prepare for my bridal appointment?",
    answer: "We recommend a consultation, skin planning, and a trial session to ensure the final look feels elegant, comfortable, and completely tailored to you.",
  },
  {
    question: "Can I request hairstyle options with jewellery and draping?",
    answer: "Absolutely. We curate every bridal look with hair accessories, jewellery support, and styling that complements the gown or saree.",
  },
];

const BridalPage = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="overflow-hidden px-4 pb-20 pt-32 sm:px-6 sm:pt-36 lg:px-10"
    >
      <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-10">
        <div className="pointer-events-none absolute left-0 top-10 h-48 w-48 rounded-full bg-champagne/20 blur-3xl" />
        <div className="pointer-events-none absolute right-0 bottom-10 h-64 w-64 rounded-full bg-blush/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(320px,0.88fr)] lg:items-center">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-dark/10 bg-ivory px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-dark shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
              Bridal Atelier
            </span>
            <h1 className="mt-6 font-serif text-[3.3rem] font-bold leading-[0.95] tracking-[-0.05em] text-dark sm:text-[4.5rem] lg:text-[5.5rem]">
              Where bridal beauty feels royal,
              <br /> editorial, and forever elegant.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#4d4d4d] sm:text-lg">
              House of Beauty crafts couture bridal looks with precision, soft luxury, and a calm experiential journey.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/book"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-dark px-7 py-4 text-base font-semibold text-ivory shadow-[0_16px_34px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                Book a Consultation
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-dark/10 bg-ivory px-7 py-4 text-base font-semibold text-dark shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-colors duration-200 hover:bg-beige"
              >
                Ask a Question
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2.2rem] border border-dark/10 bg-white p-4 shadow-card sm:p-5">
            <img
              src="/images/blog/bridal-closeup.jpeg"
              alt="Bridal makeup by House of Beauty"
              className="h-[32rem] w-full rounded-[1.8rem] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dark/60">
              Bridal Packages
            </p>
            <h2 className="mt-4 font-serif text-4xl font-bold tracking-[-0.04em] text-dark sm:text-5xl">
              Designed for the bride who wants a flawless, calm, and luxurious day.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {bridalPackages.map((pkg) => (
              <motion.article
                key={pkg.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.65 }}
                className="overflow-hidden rounded-[2rem] border border-dark/10 bg-ivory p-8 shadow-card"
              >
                <div className="inline-flex items-center gap-3 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-dark/70">
                  <Diamond size={18} className="text-champagne" />
                  {pkg.title}
                </div>
                <p className="mt-6 text-sm leading-7 text-[#4d4d4d]">{pkg.details.join(" • ")}</p>
                <p className="mt-8 text-3xl font-semibold text-dark">{pkg.price}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory px-4 py-24 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[minmax(320px,0.95fr)_minmax(0,0.9fr)] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-champagne/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-dark/70">
                <Sparkles size={16} className="text-champagne" />
                Makeup portfolio
              </div>
              <h2 className="mt-6 font-serif text-4xl font-bold tracking-[-0.04em] text-dark sm:text-5xl">
                Natural glow, couture finish.
              </h2>
              <p className="mt-6 text-base leading-8 text-[#4d4d4d] sm:text-lg">
                Every bridal look is created with face-mapping, custom colour palettes, and a softly polished editorial finish.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <img
                  src="/images/blog/bridal-braid.jpeg"
                  alt="Bridal hairstyle by House of Beauty"
                  className="h-[22rem] w-full rounded-[1.8rem] object-cover"
                />
                <img
                  src="/images/blog/evening-look.jpeg"
                  alt="Bridal makeup finished look"
                  className="h-[22rem] w-full rounded-[1.8rem] object-cover"
                />
              </div>
            </div>

            <div className="rounded-[2rem] border border-dark/10 bg-white p-6 shadow-card">
              <div className="grid gap-6">
                <div className="rounded-[1.7rem] bg-[#f8f5f0] p-6">
                  <div className="flex items-center gap-3 text-dark">
                    <CalendarDays size={22} />
                    <div>
                      <p className="text-sm uppercase tracking-[0.28em] text-dark/60">Trial appointment</p>
                      <p className="mt-2 text-lg font-semibold">Personalised bridal trial ahead of your wedding.</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-[1.7rem] bg-[#f8f5f0] p-6">
                  <div className="flex items-center gap-3 text-dark">
                    <Heart size={22} />
                    <div>
                      <p className="text-sm uppercase tracking-[0.28em] text-dark/60">Luxury salon care</p>
                      <p className="mt-2 text-lg font-semibold">A calm, boutique environment for your bridal journey.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BeforeAfterSlider
        beforeSrc="/images/blog/blue-drape-look.jpeg"
        afterSrc="/images/blog/bridal-closeup.jpeg"
        beforeAlt="Before bridal makeup"
        afterAlt="After bridal makeup"
      />

      <Testimonials />

      <section className="px-4 py-24 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dark/60">
              Frequently asked
            </p>
            <h2 className="mt-4 font-serif text-4xl font-bold tracking-[-0.04em] text-dark sm:text-5xl">
              Bridal questions, answered with clarity.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {faqs.map((faq) => (
              <motion.article
                key={faq.question}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.65 }}
                className="rounded-[2rem] border border-dark/10 bg-ivory p-6 shadow-card"
              >
                <p className="font-semibold text-dark">{faq.question}</p>
                <p className="mt-4 text-sm leading-7 text-[#4d4d4d]">{faq.answer}</p>
              </motion.article>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              to="/book"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-dark px-8 py-4 text-sm font-semibold text-ivory shadow-[0_16px_34px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              Start Your Bridal Booking
            </Link>
          </div>
        </div>
      </section>
    </motion.main>
  );
};

export default BridalPage;
