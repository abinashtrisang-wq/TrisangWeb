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
      { y: 0, opacity: 1, duration: 1 }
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
      className="py-20 px-6 bg-white relative font-inter"
    >
      {/* GRID BG */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-14 heading">
          <p className="text-[#037ABC] font-semibold tracking-wider mb-2">
            — WHY CHOOSE US
          </p>

          <h2 className="text-4xl md:text-5xl font-bold font-poppins">
            Reasons to{" "}
            <span className="bg-gradient-to-r from-[#037ABC] to-[#004360] bg-clip-text text-transparent">
              Partner With Us
            </span>
          </h2>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="card relative bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-xl transition duration-300"
            >
              {/* NUMBER */}
              <span className="absolute top-5 right-6 text-5xl font-bold text-gray-200">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* ICON */}
              <div
                className={`w-12 h-12 flex items-center justify-center rounded-lg text-white text-lg mb-4 bg-gradient-to-r ${item.gradient}`}
              >
                {item.icon}
              </div>

              {/* TITLE */}
              <h3 className="font-poppins font-semibold text-lg mb-2 text-black">
                {item.title}
              </h3>

              {/* DESC */}
              <p className="text-gray-600 text-sm leading-relaxed">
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