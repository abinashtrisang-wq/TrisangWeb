import React from "react";
import { motion } from "framer-motion";
import Grow from "../../../assets/our-services.svg";

const BuildGrow = () => {
  // 🔹 Variants for heading
  const headingVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1 }
    }
  };

  // 🔹 Variants for image entry
  const imageVariants = {
    hidden: { y: 80, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1, delay: 0.3 }
    }
  };

  // 🔹 Floating animation (loop)
  const floatingAnimation = {
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 3,
        ease: "easeInOut",
        repeat: Infinity
      }
    }
  };

  return (
    <section
      className="py-20 px-6 relative font-inter overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, rgba(3,122,188,0.15) 0%, #ffffff 70%)",
      }}
    >
      <div className="max-w-7xl mx-auto text-center">

        {/* HEADER */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          animate="visible"
          className="mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-poppins mb-4">
            Everything You Need{" "}
            <span className="bg-gradient-to-r from-[#037ABC] to-[#004360] bg-clip-text text-transparent">
              Build & Grow
            </span>
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto">
            Web design, development, marketing, and training — delivered with
            modern UX, strong performance, and measurable business results.
          </p>
        </motion.div>

        {/* IMAGE CARD */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ scale: 1.01 }}
          className="bg-white rounded-2xl shadow-xl p-4 md:p-6 max-w-5xl mx-auto"
        >
          <motion.img
            src={Grow}
            alt="Industry Illustration"
            className="w-full h-auto rounded-xl object-cover"
            variants={floatingAnimation}
            animate="animate"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default BuildGrow;