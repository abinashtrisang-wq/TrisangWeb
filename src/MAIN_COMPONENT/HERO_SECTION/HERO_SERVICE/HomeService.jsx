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

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;

    gsap.fromTo(
      el.querySelector(".service-header"),
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 }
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
      style={{
        padding: "90px 6%",
        background: "#fff",
        position: "relative",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* GRID BACKGROUND */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          zIndex: 0,
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* HEADER */}
        <div
          className="service-header"
          style={{ textAlign: "center", marginBottom: "50px" }}
        >
          <p
            style={{
              color: "#037ABC",
              fontWeight: 600,
              letterSpacing: "1px",
              marginBottom: "10px",
            }}
          >
            — WHAT WE PROVIDE FOR YOU
          </p>

          <h2
            style={{
              fontSize: "42px",
              fontFamily: "'Poppins'",
              fontWeight: "700",
            }}
          >
            Comprehensive{" "}
            <span
              style={{
                background:
                  "linear-gradient(90deg, #037ABC, #6a5acd)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Digital Services
            </span>
          </h2>

          <p style={{ color: "#666", marginTop: "10px" }}>
            From concept to launch — we deliver end-to-end technology services
            tailored to your business needs.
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
              className="service-card"
              whileHover={{
                y: -10,
                boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
              }}
              style={{
                background: "#fff",
                borderRadius: "16px",
                padding: "25px",
                border: "1px solid #e6e6e6",
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
                transition: "0.3s",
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
                  boxShadow: "0 8px 15px rgba(0,0,0,0.1)",
                }}
              >
                {service.icon}
              </div>

              {/* TITLE */}
              <h3
                style={{
                  fontFamily: "'Poppins'",
                  fontWeight: "600",
                  marginBottom: "10px",
                }}
              >
                {service.title}
              </h3>

              {/* DESC */}
              <p style={{ color: "#555", fontSize: "14px", lineHeight: "1.7" }}>
                {service.desc}
              </p>

              {/* LINK */}
              <div
                style={{
                  marginTop: "15px",
                  color: "#037ABC",
                  fontWeight: "600",
                  fontSize: "14px",
                }}
              >
                Explore →
              </div>
            </motion.div>
          ))}
        </div>

        {/* BUTTON */}
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: "14px 32px",
              background: "linear-gradient(135deg, #037ABC, #004360)",
              border: "none",
              color: "#fff",
              borderRadius: "10px",
              fontWeight: "600",
              fontFamily: "'Poppins'",
              cursor: "pointer",
              boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
            }}
          >
            View All Services →
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default HomeService;