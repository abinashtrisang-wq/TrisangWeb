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
      { y: 0, opacity: 1, duration: 1 }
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
      className="py-20 px-6 bg-gradient-to-r from-[#004360] via-[#001f2e] to-black text-white font-inter"
    >
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-14 heading">
          <p className="text-[#037ABC] font-semibold tracking-wider mb-2">
            — WHAT'S TRENDING
          </p>

          <h2 className="text-4xl md:text-5xl font-bold font-poppins">
            Explore Our{" "}
            <span className="bg-gradient-to-r from-[#037ABC] to-[#004360] bg-clip-text text-transparent">
              Trending Services
            </span>
          </h2>

          <p className="text-gray-300 mt-3">
            Stay ahead of the competition with our most sought-after services.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="card flex items-center justify-between bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:border-[#037ABC]/50 transition duration-300"
            >
              {/* LEFT */}
              <div className="flex items-center gap-4">
                {/* ICON */}
                <div
                  className={`w-14 h-14 flex items-center justify-center rounded-lg text-white text-xl bg-gradient-to-r ${item.gradient}`}
                >
                  {item.icon}
                </div>

                {/* TEXT */}
                <div>
                  <p className="text-xs text-[#037ABC] font-semibold mb-1">
                    {item.tag}
                  </p>
                  <h3 className="font-semibold text-lg">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-300">
                    {item.desc}
                  </p>
                </div>
              </div>

              {/* ARROW */}
              <FaArrowRight className="text-gray-400 text-lg" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingServices;