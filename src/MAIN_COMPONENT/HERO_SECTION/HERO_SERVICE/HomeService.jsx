// src/MAIN_COMPONENT/HERO_SECTION/HERO_SERVICE/HomeService.jsx

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

import {
  FaPaintBrush,
  FaCode,
  FaMobileAlt,
  FaBullhorn,
  FaSearch,
  FaShareAlt,
} from "react-icons/fa";

const services = [
  {
    title: "Website Design",
    desc: "Stunning, user-centric website designs that captivate visitors and drive conversions with pixel-perfect precision.",
    icon: <FaPaintBrush />,
    color: "#037ABC",
  },
  {
    title: "Website Development",
    desc: "Robust, scalable web applications built with modern frameworks ensuring top performance and security.",
    icon: <FaCode />,
    color: "#6a5acd",
  },
  {
    title: "Mobile App Development",
    desc: "Native and cross-platform mobile apps for iOS & Android that deliver seamless user experiences.",
    icon: <FaMobileAlt />,
    color: "#00bcd4",
  },
  {
    title: "Digital Marketing",
    desc: "Data-driven digital marketing campaigns that grow your brand visibility and generate qualified leads.",
    icon: <FaBullhorn />,
    color: "#e91e63",
  },
  {
    title: "Search Engine Optimization",
    desc: "Proven SEO strategies that boost your rankings on Google and bring organic traffic to your website.",
    icon: <FaSearch />,
    color: "#4caf50",
  },
  {
    title: "Social Media Optimization",
    desc: "Build a powerful social media presence that engages your audience and converts followers into customers.",
    icon: <FaShareAlt />,
    color: "#ff9800",
  },
];

const HomeService = () => {
  const sectionRef = useRef(null);
  const [columns, setColumns] = useState(3);

  // Responsive Grid
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setColumns(1);
      } else if (window.innerWidth < 1024) {
        setColumns(2);
      } else {
        setColumns(3);
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () =>
      window.removeEventListener(
        "resize",
        handleResize
      );
  }, []);

  // GSAP Animation
  useEffect(() => {
    const el = sectionRef.current;

    gsap.fromTo(
      el.querySelector(".service-header"),
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
      }
    );

    gsap.fromTo(
      el.querySelectorAll(".service-card"),
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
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

      <div className="relative z-10">

        {/* HEADER */}
        <div
          className="service-header mb-[50px] text-center"
        >
          <p
            className="
              mb-[10px]
              font-semibold
              tracking-[1px]
              text-[#037ABC]
            "
          >
            — WHAT WE PROVIDE FOR YOU
          </p>

          <h2
            className="
              text-[42px]
              font-bold
              text-black
              transition-all
              duration-300
              dark:text-white
            "
          >
            Comprehensive{" "}

            <span
              className="
                bg-gradient-to-r
                from-[#037ABC]
                to-[#6a5acd]
                bg-clip-text
                text-transparent
              "
            >
              Digital Services
            </span>
          </h2>

          <p
            className="
              mt-[10px]
              text-[#666]
              transition-all
              duration-300
              dark:text-gray-300
            "
          >
            From concept to launch — we deliver
            end-to-end technology services tailored
            to your business needs.
          </p>
        </div>

        {/* GRID */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
            gap: "30px",
          }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="
                service-card
                relative
                overflow-hidden
                rounded-[16px]
                border
                border-[#e6e6e6]
                bg-white
                p-[25px]
                transition-all
                duration-300
                cursor-pointer
                dark:border-white/10
                dark:bg-[#0f0f0f]
              "
              whileHover={{
                y: -10,
                boxShadow:
                  "0 20px 40px rgba(0,0,0,0.15)",
              }}
            >
              {/* LEFT COLOR STRIP */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: "5px",
                  background: service.color,
                }}
              />

              {/* ICON */}
              <div
                style={{
                  width: "55px",
                  height: "55px",
                  borderRadius: "50%",
                  background: service.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: "20px",
                  marginBottom: "15px",
                  boxShadow:
                    "0 8px 15px rgba(0,0,0,0.1)",
                }}
              >
                {service.icon}
              </div>

              {/* TITLE */}
              <h3
                className="
                  mb-[10px]
                  text-[22px]
                  font-semibold
                  text-black
                  transition-all
                  duration-300
                  dark:text-white
                "
              >
                {service.title}
              </h3>

              {/* DESC */}
              <p
                className="
                  text-[14px]
                  leading-[1.7]
                  text-[#555]
                  transition-all
                  duration-300
                  dark:text-gray-300
                "
              >
                {service.desc}
              </p>

              {/* LINK */}
              <div
                className="
                  mt-[15px]
                  text-[14px]
                  font-semibold
                  text-[#037ABC]
                "
              >
                Explore →
              </div>
            </motion.div>
          ))}
        </div>

        {/* BUTTON */}
        <div className="mt-[50px] text-center">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="
              rounded-[10px]
              border-none
              bg-gradient-to-br
              from-[#037ABC]
              to-[#004360]
              px-[32px]
              py-[14px]
              font-semibold
              text-white
              shadow-[0_10px_20px_rgba(0,0,0,0.15)]
              transition-all
              duration-300
              cursor-pointer
            "
          >
            View All Services →
          </motion.button>
        </div>

      </div>
    </section>
  );
};

export default HomeService;