import { motion } from "framer-motion";
import Contact from "../components/Contact";

const ContactPage = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="overflow-hidden pt-32 sm:pt-36"
    >
      <Contact title="Get in touch with Nathan's House of Beauty." />
    </motion.main>
  );
};

export default ContactPage;
