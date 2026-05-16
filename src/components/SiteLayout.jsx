import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollProgress from "./ScrollProgress";
import FloatingWhatsAppButton from "./FloatingWhatsAppButton";

const SiteLayout = () => {
  return (
    <div className="min-h-screen bg-ivory text-dark">
      <ScrollProgress />
      <Navbar />
      <Outlet />
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
};

export default SiteLayout;
