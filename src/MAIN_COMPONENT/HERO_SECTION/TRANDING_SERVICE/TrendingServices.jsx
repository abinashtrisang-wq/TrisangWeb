// src/MAIN_COMPONENT/HERO_SECTION/TRANDING_SERVICE/TrendingServices.jsx

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

import {
  FaGlobe,
  FaShoppingCart,
  FaCloud,
  FaGraduationCap,
  FaArrowRight,
} from "react-icons/fa";

const services = [
  {
    tag: "HOT 🔥",
    title: "Website Design Company Bhubaneswar",
    desc: "#1 web design company in Bhubaneswar. Custom responsive websites for Odisha businesses.",
    icon: <FaGlobe />,
    gradient: "from-[#037ABC] to-[#004360]",
  },
  {
    tag: "POPULAR",
    title: "E-Commerce Development",
    desc: "High-converting online stores with seamless payment gateway integration.",
    icon: <FaShoppingCart />,
    gradient: "from-pink-500 to-purple-500",
  },
  {
    tag: "NEW",
    title: "Cloud Solutions",
    desc: "Scalable cloud infrastructure for enterprises and growing startups.",
    icon: <FaCloud />,
    gradient: "from-green-400 to-teal-500",
  },
  {
    tag: "ENROLLING",
    title: "IT Training Programs",
    desc: "Industry-ready training in web development, digital marketing & more.",
    icon: <FaGraduationCap />,
    gradient: "from-orange-400 to-red-500",
  },
];

const TrendingServices = () => {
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
        bg-gradient-to-r
        from-[#004360]
        via-[#001f2e]
        to-black
        px-6
        py-20
        font-inter
        text-white
        transition-all
        duration-300
        dark:from-[#000000]
        dark:via-[#020617]
        dark:to-[#000000]
      "
    >
      <div className="mx-auto max-w-7xl">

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
            — WHAT'S TRENDING
          </p>

          <h2
            className="
              text-4xl
              font-bold
              md:text-5xl
            "
          >
            Explore Our{" "}

            <span
              className="
                bg-gradient-to-r
                from-[#037ABC]
                to-[#00bcd4]
                bg-clip-text
                text-transparent
              "
            >
              Trending Services
            </span>
          </h2>

          <p
            className="
              mt-3
              text-gray-300
              dark:text-gray-400
            "
          >
            Stay ahead of the competition with our
            most sought-after services.
          </p>

        </div>

        {/* CARDS */}
        <div
          className="
            grid
            grid-cols-1
            gap-8
            md:grid-cols-2
          "
        >
          {services.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="
                card
                flex
                items-center
                justify-between
                rounded-xl
                border
                border-white/10
                bg-white/5
                p-6
                backdrop-blur-lg
                transition-all
                duration-300
                hover:border-[#037ABC]/50
                dark:bg-white/[0.03]
              "
            >
              {/* LEFT */}
              <div className="flex items-center gap-4">

                {/* ICON */}
                <div
                  className={`
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-lg
                    bg-gradient-to-r
                    text-xl
                    text-white
                    ${item.gradient}
                  `}
                >
                  {item.icon}
                </div>

                {/* TEXT */}
                <div>

                  <p
                    className="
                      mb-1
                      text-xs
                      font-semibold
                      text-[#037ABC]
                    "
                  >
                    {item.tag}
                  </p>

                  <h3
                    className="
                      text-lg
                      font-semibold
                      text-white
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      text-sm
                      text-gray-300
                      dark:text-gray-400
                    "
                  >
                    {item.desc}
                  </p>

                </div>
              </div>

              {/* ARROW */}
              <FaArrowRight
                className="
                  text-lg
                  text-gray-400
                  transition-all
                  duration-300
                  group-hover:text-[#037ABC]
                "
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrendingServices;