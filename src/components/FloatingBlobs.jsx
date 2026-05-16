import { motion } from "framer-motion";

const FloatingBlobs = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="blob w-[600px] h-[600px] bg-lavender/10 -top-48 -left-48"
      />
      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, 60, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="blob w-[500px] h-[500px] bg-rose/10 top-1/2 -right-32"
      />
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "linear",
        }}
        className="blob w-[400px] h-[400px] bg-beige bottom-0 left-1/4 opacity-40"
      />
    </div>
  );
};

export default FloatingBlobs;
