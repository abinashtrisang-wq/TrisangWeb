// src/MAIN_COMPONENT/HERO_SECTION/HEROA_ABOUT_SECTION/HeroAbout.jsx

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { FaCheckCircle } from "react-icons/fa";

const HomeAbout = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;

    // ENTRY ANIMATION
    gsap.fromTo(
      el.querySelector(".about-image"),
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
    );

    gsap.fromTo(
      el.querySelector(".about-content"),
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2, delay: 0.3 }
    );

    // FLOATING IMAGE
    gsap.to(el.querySelector(".about-image img"), {
      y: -15,
      duration: 3,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative
        overflow-hidden
        bg-white
        px-[6%]
        py-[90px]
        font-sans
        transition-all
        duration-300
        dark:bg-[#000000]
      "
    >
      {/* GRID BACKGROUND */}
      <div
        className="
          absolute
          inset-0
          z-0
          dark:opacity-[0.03]
        "
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div
        className="
          relative
          z-10
          flex
          flex-wrap
          items-center
          gap-[60px]
        "
      >
        {/* LEFT IMAGE */}
        <div
          className="about-image relative flex-1"
        >
          <img
            src="https://res.cloudinary.com/dwnaddgih/image/upload/v1778351169/ChatGPT_Image_May_9_2026_11_55_11_PM_obtigl.png"
            alt="office"
            className="
              w-full
              rounded-[20px]
              shadow-[0_20px_40px_rgba(0,0,0,0.12)]
            "
          />

          {/* FLOATING BADGE */}
          <div
            className="
              absolute
              -bottom-[25px]
              -right-[20px]
              rounded-[14px]
              bg-gradient-to-br
              from-[#037ABC]
              to-[#004360]
              p-[18px]
              text-center
              text-white
              shadow-[0_15px_25px_rgba(0,0,0,0.2)]
            "
          >
            <h2 className="m-0 text-[30px] font-bold">
              7+
            </h2>

            <p className="m-0 text-[13px]">
              Years of Excellence
            </p>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div
          className="about-content flex-1"
        >
          {/* SMALL TITLE */}
          <p
            className="
              mb-3
              font-semibold
              tracking-[1px]
              text-[#037ABC]
            "
          >
            — WHO WE ARE
          </p>

          {/* HEADING */}
          <h2
            className="
              mb-5
              text-[42px]
              font-bold
              leading-[1.3]
              text-black
              transition-all
              duration-300
              dark:text-white
            "
          >
            Empowering Businesses <br />

            <span
              className="
                bg-gradient-to-r
                from-[#037ABC]
                to-[#6a5acd]
                bg-clip-text
                text-transparent
              "
            >
              Smart Technology
            </span>
          </h2>

          {/* TEXT */}
          <p
            className="
              leading-[1.8]
              text-[#555]
              transition-all
              duration-300
              dark:text-gray-300
            "
          >
            Trisang Software Developers Pvt Ltd is a full-service
            technology company based in Bhubaneswar, Odisha.
            We specialize in building robust digital products —
            from responsive websites and mobile apps to
            SEO-driven marketing campaigns and professional IT training.
          </p>

          <p
            className="
              mt-[10px]
              leading-[1.8]
              text-[#555]
              transition-all
              duration-300
              dark:text-gray-300
            "
          >
            Our team of passionate developers, designers,
            and strategists work together to deliver solutions
            that are not just visually stunning but also
            performance-optimized and business-driven.
          </p>

          {/* FEATURES */}
          <div
            className="
              mt-5
              grid
              grid-cols-1
              gap-x-[30px]
              gap-y-[10px]
              sm:grid-cols-2
            "
          >
            {[
              "Client-First Approach",
              "Agile Development Process",
              "24/7 Support & Maintenance",
              "Transparent Communication",
            ].map((item, i) => (
              <div
                key={i}
                className="
                  flex
                  items-center
                  gap-[10px]
                "
              >
                <FaCheckCircle
                  className="text-[#037ABC]"
                />

                <span
                  className="
                    text-[14px]
                    text-black
                    transition-all
                    duration-300
                    dark:text-gray-200
                  "
                >
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* BUTTON */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="
              mt-[30px]
              rounded-[10px]
              border-none
              bg-gradient-to-br
              from-[#037ABC]
              to-[#004360]
              px-[30px]
              py-[14px]
              font-semibold
              text-white
              shadow-[0_10px_20px_rgba(0,0,0,0.15)]
              transition-all
              duration-300
              cursor-pointer
            "
          >
            Learn More →
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default HomeAbout;