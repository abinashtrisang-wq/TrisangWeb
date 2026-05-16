// src/MAIN_COMPONENT/HERO_SECTION/HERO_SERVICE/WHY_CHOOSE_US/WhyChooseUs.jsx

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

import {
  FaAward,
  FaBolt,
  FaShieldAlt,
  FaHeadset,
  FaRupeeSign,
  FaChartLine,
} from "react-icons/fa";

const data = [
  {
    icon: <FaAward />,
    title: "Proven Expertise",
    desc: "7+ years of delivering high-quality digital solutions across diverse industries with strong client satisfaction.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: <FaBolt />,
    title: "Fast Delivery",
    desc: "Agile methodology ensures on-time project delivery without compromising on quality or performance.",
    gradient: "from-pink-500 to-purple-500",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure & Reliable",
    desc: "Enterprise-grade security standards and 99.9% uptime guarantee for all platforms we build and manage.",
    gradient: "from-green-400 to-teal-500",
  },
  {
    icon: <FaHeadset />,
    title: "Dedicated Support",
    desc: "Round-the-clock support team ready to resolve any issues and keep your systems running smoothly.",
    gradient: "from-orange-400 to-red-500",
  },
  {
    icon: <FaRupeeSign />,
    title: "Affordable Pricing",
    desc: "Transparent, competitive pricing with flexible packages designed for startups and enterprises.",
    gradient: "from-green-500 to-emerald-600",
  },
  {
    icon: <FaChartLine />,
    title: "Result-Oriented",
    desc: "We measure success by your growth — every solution is optimized for measurable outcomes.",
    gradient: "from-indigo-500 to-purple-600",
  },
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;

    gsap.fromTo(
      el.querySelector(".heading"),
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
      }
    );

    gsap.fromTo(
      el.querySelectorAll(".card"),
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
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
        px-6
        py-20
        font-inter
        transition-all
        duration-300
        dark:bg-[#000000]
      "
    >
      {/* GRID BG */}
      <div
        className="
          absolute
          inset-0
          bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)]
          bg-[size:40px_40px]
          dark:opacity-[0.03]
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="heading mb-14 text-center">

          <p
            className="
              mb-2
              font-semibold
              tracking-wider
              text-[#037ABC]
            "
          >
            — WHY CHOOSE US
          </p>

          <h2
            className="
              text-4xl
              font-bold
              text-black
              transition-all
              duration-300
              md:text-5xl
              dark:text-white
            "
          >
            Reasons to{" "}

            <span
              className="
                bg-gradient-to-r
                from-[#037ABC]
                to-[#004360]
                bg-clip-text
                text-transparent
              "
            >
              Partner With Us
            </span>
          </h2>

        </div>

        {/* CARDS */}
        <div
          className="
            grid
            grid-cols-1
            gap-8
            md:grid-cols-2
            lg:grid-cols-3
          "
        >
          {data.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="
                card
                relative
                rounded-xl
                border
                border-gray-200
                bg-white
                p-6
                shadow-sm
                transition-all
                duration-300
                hover:shadow-xl
                dark:border-white/10
                dark:bg-[#0f0f0f]
              "
            >
              {/* NUMBER */}
              <span
                className="
                  absolute
                  right-6
                  top-5
                  text-5xl
                  font-bold
                  text-gray-200
                  dark:text-white/10
                "
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* ICON */}
              <div
                className={`
                  mb-4
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-lg
                  bg-gradient-to-r
                  text-lg
                  text-white
                  ${item.gradient}
                `}
              >
                {item.icon}
              </div>

              {/* TITLE */}
              <h3
                className="
                  mb-2
                  text-lg
                  font-semibold
                  text-black
                  transition-all
                  duration-300
                  dark:text-white
                "
              >
                {item.title}
              </h3>

              {/* DESC */}
              <p
                className="
                  text-sm
                  leading-relaxed
                  text-gray-600
                  transition-all
                  duration-300
                  dark:text-gray-300
                "
              >
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;