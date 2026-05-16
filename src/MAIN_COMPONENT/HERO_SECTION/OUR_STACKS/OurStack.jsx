// src/MAIN_COMPONENT/HERO_SECTION/OUR_STACKS/OurStack.jsx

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

const StackRow = ({
  items,
  direction = "left",
}) => {
  const controls = useAnimation();

  const start = () => {
    controls.start({
      x:
        direction === "left"
          ? ["0%", "-50%"]
          : ["-50%", "0%"],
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
      className="
        w-full
        overflow-hidden
        py-4
      "
      onMouseEnter={stop}
      onMouseLeave={start}
    >
      <motion.div
        animate={controls}
        className="
          flex
          w-max
          gap-6
        "
      >
        {[...items, ...items].map(
          (item, index) => (
            <div
              key={index}
              className="
                flex
                min-w-[120px]
                flex-col
                items-center
                justify-center
                rounded-xl
                border
                border-gray-200
                bg-white
                p-4
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-xl
                dark:border-white/10
                dark:bg-[#0f0f0f]
              "
            >
              {/* ICON */}
              <div
                className="
                  mb-2
                  text-3xl
                  text-[#037ABC]
                "
              >
                {item.icon}
              </div>

              {/* NAME */}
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
            </div>
          )
        )}
      </motion.div>
    </div>
  );
};

// ================= MAIN =================

const OurStack = () => {
  return (
    <section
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
        <p
          className="
            mb-2
            font-semibold
            tracking-wider
            text-[#037ABC]
          "
        >
          — OUR STACK
        </p>

        <h2
          className="
            mb-4
            text-4xl
            font-bold
            text-black
            transition-all
            duration-300
            md:text-5xl
            dark:text-white
          "
        >
          Built With{" "}

          <span
            className="
              bg-gradient-to-r
              from-[#037ABC]
              to-[#004360]
              bg-clip-text
              text-transparent
            "
          >
            Trusted Technologies
          </span>
        </h2>

        <p
          className="
            mb-12
            text-gray-600
            transition-all
            duration-300
            dark:text-gray-300
          "
        >
          We use industry-leading tools and
          frameworks to build robust,
          future-proof solutions.
        </p>

        {/* TOP ROW */}
        <StackRow
          items={topStack}
          direction="left"
        />

        {/* BOTTOM ROW */}
        <StackRow
          items={bottomStack}
          direction="right"
        />

      </div>
    </section>
  );
};

export default OurStack;