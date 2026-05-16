import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, CheckCircle2, Clock3, HeartHandshake, MessageCircle } from "lucide-react";
import { serviceGroups } from "../constants/services";

const timeOptions = ["10:00 AM", "12:00 PM", "2:30 PM", "4:30 PM", "6:30 PM"];

const BookAppointmentPage = () => {
  const [step, setStep] = useState(1);
  const [selection, setSelection] = useState({ service: "hair", date: "", time: "", name: "", phone: "", note: "" });
  const [submitted, setSubmitted] = useState(false);

  const activeService = useMemo(
    () => serviceGroups.find((item) => item.id === selection.service) || serviceGroups[0],
    [selection.service],
  );

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!selection.name || !selection.phone || !selection.date || !selection.time) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="overflow-hidden px-4 pb-20 pt-32 sm:px-6 sm:pt-36 lg:px-10"
    >
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-10">
        <div className="pointer-events-none absolute left-0 top-10 h-48 w-48 rounded-full bg-champagne/20 blur-3xl" />
        <div className="pointer-events-none absolute right-0 bottom-10 h-56 w-56 rounded-full bg-blush/20 blur-3xl" />

        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.98fr)_minmax(360px,0.9fr)] lg:items-center">
            <div className="max-w-3xl">
              <span className="inline-flex rounded-full border border-dark/10 bg-ivory px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-dark shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
                Appointment Experience
              </span>
              <h1 className="mt-6 font-serif text-[3.3rem] font-bold leading-[0.95] tracking-[-0.05em] text-dark sm:text-[4.5rem] lg:text-[5.5rem]">
                Book your House of Beauty moment.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-[#4d4d4d] sm:text-lg">
                Choose a service, select a date and time, and let us reserve a calm, polished salon experience for you.
              </p>
            </div>

            <div className="rounded-[2rem] border border-dark/10 bg-white p-6 shadow-card">
              <div className="space-y-4">
                <div className="rounded-[1.6rem] bg-ivory p-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-dark/60">Selected service</p>
                  <p className="mt-2 text-lg font-semibold text-dark">{activeService.title}</p>
                </div>
                <div className="grid gap-4">
                  <div className="flex items-center gap-3 text-dark">
                    <CalendarDays size={18} />
                    <p className="text-sm">Priority appointment flow for refined clients.</p>
                  </div>
                  <div className="flex items-center gap-3 text-dark">
                    <Clock3 size={18} />
                    <p className="text-sm">All bookings are designed for a calm, longer salon experience.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[2.5rem] border border-dark/10 bg-ivory p-10 text-center shadow-card"
            >
              <CheckCircle2 size={36} className="mx-auto text-champagne" />
              <h2 className="mt-6 font-serif text-4xl font-bold tracking-[-0.04em] text-dark">
                Appointment request received.
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-base leading-8 text-[#4d4d4d]">
                Thank you for choosing House of Beauty. We will confirm your chosen date and time shortly,
                or you can continue via WhatsApp for faster personalised service.
              </p>
              <a
                href={`https://wa.me/91${(import.meta.env.VITE_PHONE_NUMBER || "9963774619").replace(/[^\d]/g, "")}?text=Hello%20House%20of%20Beauty!%20I%20have%20sent%20a%20booking%20request.%20My%20name%20is%20${encodeURIComponent(
                  selection.name,
                )}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-dark px-8 py-4 text-sm font-semibold text-ivory shadow-[0_16px_34px_rgba(0,0,0,0.18)]"
              >
                Confirm on WhatsApp
                <MessageCircle size={18} />
              </a>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="rounded-[2.2rem] border border-dark/10 bg-white p-8 shadow-card">
                <div className="grid gap-8 lg:grid-cols-[0.9fr_0.7fr]">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-dark/60">Step 1</p>
                    <h2 className="mt-4 font-serif text-3xl font-bold tracking-[-0.04em] text-dark">
                      Select your service category.
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-[#4d4d4d]">
                      Choose the House of Beauty service that best suits your appointment.
                    </p>
                  </div>

                  <div className="grid gap-3">
                    {serviceGroups.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => setSelection((current) => ({ ...current, service: service.id }))}
                        className={`rounded-[1.5rem] border px-5 py-4 text-left text-sm font-medium transition ${
                          selection.service === service.id
                            ? "border-dark bg-dark text-ivory"
                            : "border-dark/10 bg-ivory text-dark hover:bg-beige"
                        }`}
                      >
                        <span className="block font-semibold">{service.eyebrow}</span>
                        <span className="mt-1 block text-[#5a5a5a]">{service.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-[2.2rem] border border-dark/10 bg-ivory p-8 shadow-card">
                <div className="grid gap-8 lg:grid-cols-[0.9fr_0.7fr]">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-dark/60">Step 2</p>
                    <h2 className="mt-4 font-serif text-3xl font-bold tracking-[-0.04em] text-dark">
                      Pick a date and time.
                    </h2>
                  </div>
                  <div className="grid gap-4">
                    <label className="block text-sm font-medium text-dark">
                      Appointment date
                      <input
                        type="date"
                        value={selection.date}
                        onChange={(event) => setSelection((current) => ({ ...current, date: event.target.value }))}
                        className="mt-3 w-full rounded-[1.4rem] border border-dark/10 bg-white px-4 py-4 text-sm text-dark outline-none focus:border-champagne/40 focus:ring-2 focus:ring-champagne/15"
                      />
                    </label>
                    <label className="block text-sm font-medium text-dark">
                      Preferred time
                      <select
                        value={selection.time}
                        onChange={(event) => setSelection((current) => ({ ...current, time: event.target.value }))}
                        className="mt-3 w-full rounded-[1.4rem] border border-dark/10 bg-white px-4 py-4 text-sm text-dark outline-none focus:border-champagne/40 focus:ring-2 focus:ring-champagne/15"
                      >
                        <option value="">Choose a time</option>
                        {timeOptions.map((timeOption) => (
                          <option key={timeOption} value={timeOption}>
                            {timeOption}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>
              </div>

              <div className="rounded-[2.2rem] border border-dark/10 bg-white p-8 shadow-card">
                <div className="grid gap-8 lg:grid-cols-[0.95fr_0.85fr]">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-dark/60">Step 3</p>
                    <h2 className="mt-4 font-serif text-3xl font-bold tracking-[-0.04em] text-dark">
                      Tell us about yourself.
                    </h2>
                  </div>

                  <div className="grid gap-4">
                    <label className="block text-sm font-medium text-dark">
                      Name
                      <input
                        type="text"
                        value={selection.name}
                        onChange={(event) => setSelection((current) => ({ ...current, name: event.target.value }))}
                        placeholder="Your full name"
                        className="mt-3 w-full rounded-[1.4rem] border border-dark/10 bg-ivory px-4 py-4 text-sm text-dark outline-none focus:border-champagne/40 focus:ring-2 focus:ring-champagne/15"
                      />
                    </label>
                    <label className="block text-sm font-medium text-dark">
                      Phone number
                      <input
                        type="tel"
                        value={selection.phone}
                        onChange={(event) => setSelection((current) => ({ ...current, phone: event.target.value }))}
                        placeholder="+91 99999 00000"
                        className="mt-3 w-full rounded-[1.4rem] border border-dark/10 bg-ivory px-4 py-4 text-sm text-dark outline-none focus:border-champagne/40 focus:ring-2 focus:ring-champagne/15"
                      />
                    </label>
                    <label className="block text-sm font-medium text-dark">
                      Notes
                      <textarea
                        rows="4"
                        value={selection.note}
                        onChange={(event) => setSelection((current) => ({ ...current, note: event.target.value }))}
                        placeholder="Any preferences, event details, or questions"
                        className="mt-3 w-full rounded-[1.4rem] border border-dark/10 bg-ivory px-4 py-4 text-sm text-dark outline-none focus:border-champagne/40 focus:ring-2 focus:ring-champagne/15"
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center justify-center rounded-full border border-dark/10 bg-ivory px-7 py-4 text-sm font-semibold text-dark transition hover:bg-beige"
                  disabled={step === 1}
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-dark px-8 py-4 text-sm font-semibold text-ivory shadow-[0_16px_34px_rgba(0,0,0,0.18)]"
                >
                  Confirm Appointment Request
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </motion.main>
  );
};

export default BookAppointmentPage;
