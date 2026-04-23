import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import Orbit from "./Orbit.jsx";
import ParticleBackground from "./Background";
import { splitTextPreserveHTML } from "../../utils/splitText.js";

export default function HeroSection() {
  const titleRef = useRef(null);

  useEffect(() => {
    const chars = splitTextPreserveHTML(titleRef.current);

    gsap.fromTo(
      chars,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.025,
        duration: 0.8,
        ease: "power3.out",
      }
    );
  }, []);

  return (
    <section className="relative w-full h-screen bg-black overflow-hidden">

      {/* Background */}
      <ParticleBackground />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 h-full px-10">

        {/* LEFT SIDE */}
        <div className="flex flex-col justify-center">

          {/* 🔥 SAME TEXT (UNCHANGED) */}
          <h1
            ref={titleRef}
            className="text-white text-4xl md:text-6xl font-bold leading-tight max-w-xl"
          >
            We Build{" "}
            <span className="text-[#037ABC]">Digital</span> <br />
            Solutions That Drive{" "}
            <span className="bg-gradient-to-r from-[#037ABC] to-[#004360] bg-clip-text text-transparent">
              Business Growth
            </span>
          </h1>

          {/* SUBTEXT */}
          <motion.p
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-300 mt-6 max-w-md"
          >
            Cutting-edge web & mobile apps, marketing strategies, and scalable IT solutions.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex gap-4 mt-8"
          >

            {/* PRIMARY BUTTON (SHINE) */}
            <button
              className="relative overflow-hidden bg-[#037ABC] px-6 py-3 rounded-md text-white font-semibold group"
            >
              <span className="relative z-10">Explore Services</span>

              {/* shine */}
              <span className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[200%] transition duration-700 skew-x-[-20deg]" />
            </button>

            {/* SECONDARY BUTTON (GRADIENT FILL) */}
            <button className="relative px-6 py-3 rounded-md border border-[#037ABC] text-white font-semibold overflow-hidden group">

              <span className="relative z-10 group-hover:text-white group-hover:font-bold transition">
                Get Consultation
              </span>

              <span className="absolute inset-0 bg-gradient-to-r from-[#037ABC] to-[#004360] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>

            </button>

          </motion.div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative flex items-center justify-end pr-20">

          <div className="absolute w-[400px] h-[400px] rounded-full bg-[#037ABC]/10 blur-3xl right-10"></div>

          <div className="relative mt-10">
            <Orbit />
          </div>
        </div>
      </div>
    </section>
  );
}