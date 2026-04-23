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
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 }
    );

    gsap.fromTo(
      el.querySelectorAll(".industry-card"),
      { y: 60, opacity: 0 },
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
      className="py-20 bg-white font-inter relative"
    >
      {/* GRID BACKGROUND */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        
        {/* HEADER */}
        <div className="heading mb-12">
          <p className="text-[#037ABC] font-semibold tracking-wider mb-2">
            — INDUSTRIES
          </p>

          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-3">
            We Serve{" "}
            <span className="bg-gradient-to-r from-[#037ABC] to-[#004360] bg-clip-text text-transparent">
              All Industries
            </span>
          </h2>

          <p className="text-gray-600">
            Our solutions power businesses across every major sector.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-5">
          {industries.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -8,
                scale: 1.05,
              }}
              className="industry-card bg-white border border-gray-200 rounded-xl p-5 flex flex-col items-center justify-center shadow-sm hover:shadow-xl transition duration-300 cursor-pointer"
            >
              {/* ICON */}
              <div className="text-3xl mb-3 text-[#037ABC]">
                {item.icon}
              </div>

              {/* TEXT */}
              <p className="text-sm font-medium text-gray-700">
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