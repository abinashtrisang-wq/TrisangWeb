import React from "react";
import { motion, useAnimation } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaNodeJs,
  FaPhp,
  FaPython,
  FaWordpress,
  FaAndroid,
  FaApple,
  FaGitAlt,
  FaAws,
  FaBootstrap,
  FaLaravel,
  FaShopify,
  FaAngular,
  FaVuejs,
  FaFigma,
  FaDocker,
} from "react-icons/fa";

import { FcGoogle } from "react-icons/fc";


// ================= DATA =================

const topStack = [
  { icon: <FaHtml5 />, name: "HTML" },
  { icon: <FaCss3Alt />, name: "CSS" },
  { icon: <FaJs />, name: "JavaScript" },
  { icon: <FaNodeJs />, name: "Node.js" },
  { icon: <FaPhp />, name: "PHP" },
  { icon: <FaPython />, name: "Python" },
  { icon: <FaWordpress />, name: "WordPress" },
  { icon: <FaAndroid />, name: "Android" },
  { icon: <FaApple />, name: "iOS" },
  { icon: <FaGitAlt />, name: "Git" },
];

const bottomStack = [
  { icon: <FaAws />, name: "AWS" },
  { icon: <FaBootstrap />, name: "Bootstrap" },
  { icon: <FaLaravel />, name: "Laravel" },
  { icon: <FcGoogle />, name: "Google" },
  { icon: <FaShopify />, name: "Shopify" },
  { icon: <FaAngular />, name: "Angular" },
  { icon: <FaVuejs />, name: "Vue.js" },
  { icon: <FaFigma />, name: "Figma" },
  { icon: <FaDocker />, name: "Docker" },
];


// ================= ROW COMPONENT =================

const StackRow = ({ items, direction = "left" }) => {
  const controls = useAnimation();

  const start = () => {
    controls.start({
      x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
      transition: {
        ease: "linear",
        duration: 20,
        repeat: Infinity,
      },
    });
  };

  const stop = () => controls.stop();

  React.useEffect(() => {
    start();
  }, []);

  return (
    <div
      className="overflow-hidden w-full py-4"
      onMouseEnter={stop}
      onMouseLeave={start}
    >
      <motion.div animate={controls} className="flex gap-6 w-max">
        {[...items, ...items].map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center min-w-[120px] bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
          >
            <div className="text-3xl mb-2 text-[#037ABC]">
              {item.icon}
            </div>
            <p className="text-sm font-medium text-gray-700">
              {item.name}
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  );
};


// ================= MAIN =================

const OurStack = () => {
  return (
    <section className="py-20 bg-white font-inter relative">

      {/* GRID BACKGROUND */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto text-center px-6">

        {/* HEADER */}
        <p className="text-[#037ABC] font-semibold tracking-wider mb-2">
          — OUR STACK
        </p>

        <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4">
          Built With{" "}
          <span className="bg-gradient-to-r from-[#037ABC] to-[#004360] bg-clip-text text-transparent">
            Trusted Technologies
          </span>
        </h2>

        <p className="text-gray-600 mb-12">
          We use industry-leading tools and frameworks to build robust,
          future-proof solutions.
        </p>

        {/* TOP */}
        <StackRow items={topStack} direction="left" />

        {/* BOTTOM */}
        <StackRow items={bottomStack} direction="right" />

      </div>
    </section>
  );
};

export default OurStack;