import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, X } from "lucide-react";

const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      onClose();
    }, 3200);

    return () => window.clearTimeout(timeout);
  }, [toast, onClose]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="fixed bottom-5 right-5 z-[70] w-[calc(100%-2.5rem)] max-w-sm"
        >
          <div className="flex items-start gap-3 rounded-[1.5rem] border border-primary/15 bg-[#fff5fa] p-4 shadow-[0_16px_36px_rgba(255,45,120,0.18)] backdrop-blur-xl">
            <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary shadow-[0_8px_18px_rgba(255,45,120,0.08)]">
              {toast.type === "success" ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            </span>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary/70">
                {toast.type === "success" ? "Message sent" : "Heads up"}
              </p>
              <p className="mt-1 text-sm leading-6 text-[#1A1A1A]">{toast.message}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-primary shadow-[0_8px_16px_rgba(255,45,120,0.08)]"
              aria-label="Close notification"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
