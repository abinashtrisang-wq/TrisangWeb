// src/MAIN_COMPONENT/HERO_SECTION/INDUSTRIES/Industries.jsx

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

import {
  FaHospital,
  FaGraduationCap,
  FaShoppingCart,
  FaUniversity,
  FaHotel,
  FaIndustry,
  FaTruck,
  FaHome,
} from "react-icons/fa";

const industries = [
  { icon: <FaHospital />, name: "Healthcare" },
  { icon: <FaGraduationCap />, name: "Education" },
  { icon: <FaShoppingCart />, name: "E-Commerce" },
  { icon: <FaUniversity />, name: "Finance" },
  { icon: <FaHotel />, name: "Hospitality" },
  { icon: <FaIndustry />, name: "Manufacturing" },
  { icon: <FaTruck />, name: "Logistics" },
  { icon: <FaHome />, name: "Real Estate" },
];

const Industries = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;

    gsap.fromTo(
      el.querySelector(".heading"),
      {
        y: 50,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
      }
    );

    gsap.fromTo(
      el.querySelectorAll(".industry-card"),
      {
        y: 60,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.3,
        ease: "power3.out",
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative
        overflow-hidden
        bg-white
        py-20
        font-inter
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
          bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)]
          bg-[size:40px_40px]
          dark:opacity-[0.03]
        "
      />

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-7xl
          px-6
          text-center
        "
      >

        {/* HEADER */}
        <div className="heading mb-12">

          <p
            className="
              mb-2
              font-semibold
              tracking-wider
              text-[#037ABC]
            "
          >
            — INDUSTRIES
          </p>

          <h2
            className="
              mb-3
              text-4xl
              font-bold
              text-black
              transition-all
              duration-300
              md:text-5xl
              dark:text-white
            "
          >
            We Serve{" "}

            <span
              className="
                bg-gradient-to-r
                from-[#037ABC]
                to-[#004360]
                bg-clip-text
                text-transparent
              "
            >
              All Industries
            </span>
          </h2>

          <p
            className="
              text-gray-600
              transition-all
              duration-300
              dark:text-gray-300
            "
          >
            Our solutions power businesses across
            every major sector.
          </p>

        </div>

        {/* CARDS */}
        <div
          className="
            grid
            grid-cols-2
            gap-5
            sm:grid-cols-3
            md:grid-cols-4
            lg:grid-cols-8
          "
        >
          {industries.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -8,
                scale: 1.05,
              }}
              className="
                industry-card
                flex
                cursor-pointer
                flex-col
                items-center
                justify-center
                rounded-xl
                border
                border-gray-200
                bg-white
                p-5
                shadow-sm
                transition-all
                duration-300
                hover:shadow-xl
                dark:border-white/10
                dark:bg-[#0f0f0f]
              "
            >

              {/* ICON */}
              <div
                className="
                  mb-3
                  text-3xl
                  text-[#037ABC]
                "
              >
                {item.icon}
              </div>

              {/* TEXT */}
              <p
                className="
                  text-sm
                  font-medium
                  text-gray-700
                  transition-all
                  duration-300
                  dark:text-gray-200
                "
              >
                {item.name}
              </p>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Industries;