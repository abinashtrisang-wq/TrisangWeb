// src/MAIN_COMPONENT/HERO_SECTION/GROW/BuildGrow.jsx

import React from "react";
import { motion } from "framer-motion";

import Grow from "../../../assets/our-services.svg";

const BuildGrow = () => {

  // 🔹 Variants for heading
  const headingVariants = {
    hidden: {
      y: 50,
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1,
      },
    },
  };

  // 🔹 Variants for image entry
  const imageVariants = {
    hidden: {
      y: 80,
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1,
        delay: 0.3,
      },
    },
  };

  // 🔹 Floating animation
  const floatingAnimation = {
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 3,
        ease: "easeInOut",
        repeat: Infinity,
      },
    },
  };

  return (
    <section
      className="
        relative
        overflow-hidden
        px-6
        py-20
        font-inter
        transition-all
        duration-300
        dark:bg-[#000000]
      "
      style={{
        background:
          "linear-gradient(180deg, rgba(3,122,188,0.15) 0%, #ffffff 70%)",
      }}
    >

      {/* DARK OVERLAY */}
      <div
        className="
          absolute
          inset-0
          hidden
          dark:block
          bg-[linear-gradient(180deg,rgba(3,122,188,0.08)_0%,#000000_70%)]
        "
      />

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-7xl
          text-center
        "
      >

        {/* HEADER */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12"
        >

          <h2
            className="
              mb-4
              text-3xl
              font-bold
              text-black
              transition-all
              duration-300
              md:text-5xl
              dark:text-white
            "
          >
            Everything You Need{" "}

            <span
              className="
                bg-gradient-to-r
                from-[#037ABC]
                to-[#004360]
                bg-clip-text
                text-transparent
              "
            >
              Build & Grow
            </span>
          </h2>

          <p
            className="
              mx-auto
              max-w-3xl
              text-gray-600
              transition-all
              duration-300
              dark:text-gray-300
            "
          >
            Web design, development, marketing,
            and training — delivered with modern UX,
            strong performance, and measurable
            business results.
          </p>

        </motion.div>

        {/* IMAGE CARD */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          whileHover={{
            scale: 1.01,
          }}
          className="
            mx-auto
            max-w-5xl
            rounded-2xl
            bg-white
            p-4
            shadow-xl
            transition-all
            duration-300
            md:p-6
            dark:border
            dark:border-white/10
            dark:bg-[#0f0f0f]
          "
        >

          <motion.img
            src="https://res.cloudinary.com/dwnaddgih/image/upload/v1778350096/our-services_ltbhld.svg"
            alt="Industry Illustration"
            className="
              h-auto
              w-full
              rounded-xl
              object-cover
            "
            variants={floatingAnimation}
            animate="animate"
          />

        </motion.div>

      </div>
    </section>
  );
};

export default BuildGrow;