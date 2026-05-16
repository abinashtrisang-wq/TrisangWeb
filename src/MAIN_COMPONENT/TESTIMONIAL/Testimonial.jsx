// src/components/Testimonial.jsx

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  FaStar,
  FaQuoteRight,
} from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: "Internaction Office",
    role: "Administration",
    company: "Utkal University",
    initials: "IU",
    review:
      "We are pleased to connect with Trisang Software Developers Pvt Ltd regarding our digital development requirements. We appreciate their innovative approach, technical expertise, and professional services in website development, software solutions, and digital transformation. We look forward to working together for the successful execution of our upcoming projects and building a strong professional association with their team.",
  },

  {
    id: 2,
    name: "Team LIV4LYF",
    role: "Management Team",
    company: "LIV4LYF",
    initials: "LV",
    review:
      "Working with Trisang Software Developers Pvt Ltd has been an exceptional experience for LIV4LYF. Their creative approach, technical expertise, and commitment to innovation helped us strengthen our digital presence with modern and scalable solutions. The team delivered quality work with professionalism, timely support, and a deep understanding of business requirements. We truly appreciate their dedication and look forward to continuing this successful collaboration.",
  },

  {
    id: 3,
    name: "Management Team",
    role: "Administration",
    company: "PIMST College",
    initials: "PC",
    review:
      "PIMST College sincerely appreciates Trisang Software Developers Pvt Ltd for their outstanding digital solutions and professional support. Their innovative ideas, technical excellence, and commitment to quality helped us enhance our online presence efficiently. The team was highly responsive, creative, and dedicated throughout the entire process. We are delighted to collaborate with such a reliable technology partner and look forward to future projects together.",
  },
];

const Testimonial = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards =
      gsap.utils.toArray(".testimonial-card");

    gsap.fromTo(
      cards,
      {
        opacity: 0,
        y: 60,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative
        overflow-hidden
        bg-[#f7f9fc]
        py-20
        transition-all
        duration-300
        dark:bg-[#000000]
      "
    >

      {/* Background Blur */}
      <div
        className="
          absolute
          left-0
          top-0
          h-72
          w-72
          rounded-full
          bg-[#037ABC]/10
          blur-3xl
        "
      />

      <div
        className="
          absolute
          bottom-0
          right-0
          h-72
          w-72
          rounded-full
          bg-[#004360]/10
          blur-3xl
        "
      />

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-7xl
          px-6
          lg:px-10
        "
      >

        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: -25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <div
            className="
              mb-4
              flex
              items-center
              justify-center
              gap-3
            "
          >
            <span
              className="
                h-[3px]
                w-10
                rounded-full
                bg-[#037ABC]
              "
            />

            <p
              className="
                text-sm
                font-semibold
                uppercase
                tracking-[4px]
                text-[#037ABC]
              "
            >
              Testimonials
            </p>
          </div>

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
            What Our{" "}

            <span
              className="
                bg-gradient-to-r
                from-[#037ABC]
                to-purple-600
                bg-clip-text
                text-transparent
              "
            >
              Clients Say
            </span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div
          className="
            grid
            gap-6
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {testimonials.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{
                y: -8,
              }}
              transition={{
                duration: 0.3,
              }}
              className="
                testimonial-card
                relative
                flex
                h-[420px]
                flex-col
                rounded-[24px]
                border
                border-[#dfe7ef]
                bg-white
                p-6
                shadow-[0_8px_30px_rgba(0,0,0,0.05)]
                transition-all
                duration-500
                hover:shadow-[0_15px_40px_rgba(3,122,188,0.12)]
                dark:border-white/10
                dark:bg-[#0f0f0f]
              "
            >

              {/* Quote */}
              <FaQuoteRight
                className="
                  absolute
                  right-6
                  top-6
                  text-[30px]
                  text-[#dbe5ee]
                  dark:text-white/10
                "
              />

              {/* Stars */}
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map(
                  (_, index) => (
                    <FaStar
                      key={index}
                      className="
                        text-[15px]
                        text-yellow-400
                      "
                    />
                  )
                )}
              </div>

              {/* Scrollable Review */}
              <div
                className="
                  mb-6
                  flex-1
                  overflow-y-auto
                  pr-2
                  scrollbar-thin
                  scrollbar-track-transparent
                  scrollbar-thumb-[#037ABC]/30
                "
              >
                <p
                  className="
                    text-[15px]
                    italic
                    leading-7
                    text-[#4b5563]
                    transition-all
                    duration-300
                    dark:text-gray-300
                  "
                >
                  "{item.review}"
                </p>
              </div>

              {/* Bottom User Info */}
              <div
                className="
                  mt-auto
                  flex
                  min-h-[70px]
                  items-center
                  gap-4
                  border-t
                  border-[#eef2f6]
                  pt-4
                  dark:border-white/10
                "
              >

                {/* Avatar */}
                <div
                  className="
                    flex
                    h-12
                    w-12
                    min-w-[48px]
                    items-center
                    justify-center
                    rounded-full
                    bg-gradient-to-br
                    from-[#037ABC]
                    to-[#004360]
                    text-sm
                    font-semibold
                    text-white
                    shadow-md
                  "
                >
                  {item.initials}
                </div>

                {/* User Details */}
                <div className="overflow-hidden">

                  <h4
                    className="
                      truncate
                      text-[16px]
                      font-bold
                      text-black
                      transition-all
                      duration-300
                      dark:text-white
                    "
                  >
                    {item.name}
                  </h4>

                  <p
                    className="
                      truncate
                      text-[13px]
                      text-[#7b8aa0]
                      transition-all
                      duration-300
                      dark:text-gray-400
                    "
                  >
                    {item.role}, {item.company}
                  </p>

                </div>
              </div>

              {/* Hover Border */}
              <div
                className="
                  absolute
                  inset-0
                  rounded-[24px]
                  border
                  border-transparent
                  transition-all
                  duration-500
                  hover:border-[#037ABC]/30
                "
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;