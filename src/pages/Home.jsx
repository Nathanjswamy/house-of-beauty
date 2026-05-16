import { motion } from "framer-motion";
import Hero from "../components/Hero";
import About from "../components/About";
import Booking from "../components/Booking";
import Services from "../components/Services";
import Testimonials from "../components/Testimonials";
import GalleryPreview from "../components/GalleryPreview";
import Contact from "../components/Contact";

const Home = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="overflow-hidden pt-4"
    >
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <GalleryPreview />
      <Booking />
      <Contact title="Talk to House of Beauty." />
    </motion.main>
  );
};

export default Home;
