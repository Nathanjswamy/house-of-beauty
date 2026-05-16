import { MessageSquare } from "lucide-react";

const FloatingWhatsAppButton = () => {
  const phoneNumber = import.meta.env.VITE_PHONE_NUMBER?.trim() || "9963774619";
  const phoneDigits = phoneNumber.replace(/[^\d]/g, "");
  const whatsappNumber = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=Hello%20House%20of%20Beauty!%20I%20would%20like%20to%20book%20a%20luxury%20salon%20experience.`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-3 rounded-full bg-dark px-5 py-4 text-sm font-semibold text-ivory shadow-[0_22px_60px_rgba(0,0,0,0.22)] transition-transform duration-200 hover:-translate-y-1"
    >
      <MessageSquare size={18} className="text-champagne" />
      WhatsApp
    </a>
  );
};

export default FloatingWhatsAppButton;
