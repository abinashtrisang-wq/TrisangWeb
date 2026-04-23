import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { FaCheckCircle } from "react-icons/fa";
import HeroImg from "../../../assets/HeroImg.png";

const HomeAbout = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;

    // ENTRY ANIMATION
    gsap.fromTo(
      el.querySelector(".about-image"),
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
    );

    gsap.fromTo(
      el.querySelector(".about-content"),
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2, delay: 0.3 }
    );

    // FLOATING IMAGE
    gsap.to(el.querySelector(".about-image img"), {
      y: -15,
      duration: 3,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        padding: "90px 6%",
        background: "#ffffff",
        fontFamily: "'Inter', sans-serif",
        position: "relative",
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

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "60px",
          position: "relative",
          zIndex: 1,
          flexWrap: "wrap",
        }}
      >
        {/* LEFT IMAGE */}
        <div style={{ flex: 1, position: "relative" }} className="about-image">
          <img
            src={HeroImg}
            alt="office"
            style={{
              width: "100%",
              borderRadius: "20px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
            }}
          />

          {/* FLOATING BADGE */}
          <div
            style={{
              position: "absolute",
              bottom: "-25px",
              right: "-20px",
              background: "linear-gradient(135deg, #037ABC, #004360)",
              color: "#fff",
              padding: "18px",
              borderRadius: "14px",
              textAlign: "center",
              fontFamily: "'Poppins'",
              boxShadow: "0 15px 25px rgba(0,0,0,0.2)",
            }}
          >
            <h2 style={{ margin: 0 }}>7+</h2>
            <p style={{ margin: 0, fontSize: "13px" }}>Years of Excellence</p>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div style={{ flex: 1 }} className="about-content">
          <p
            style={{
              color: "#037ABC",
              fontWeight: 600,
              marginBottom: "12px",
              letterSpacing: "1px",
            }}
          >
            — WHO WE ARE
          </p>

          {/* HEADING */}
          <h2
            style={{
              fontSize: "42px",
              fontWeight: "700",
              lineHeight: "1.3",
              fontFamily: "'Poppins'",
              marginBottom: "20px",
            }}
          >
            Empowering Businesses <br />
            Through{" "}
            <span
              style={{
                background:
                  "linear-gradient(90deg, #037ABC, #6a5acd)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Smart Technology
            </span>
          </h2>

          {/* TEXT */}
          <p style={{ color: "#555", lineHeight: "1.8" }}>
            Trisang Software Developers Pvt Ltd is a full-service technology
            company based in Bhubaneswar, Odisha. We specialize in building robust
            digital products — from responsive websites and mobile apps to
            SEO-driven marketing campaigns and professional IT training.
          </p>

          <p style={{ color: "#555", lineHeight: "1.8", marginTop: "10px" }}>
            Our team of passionate developers, designers, and strategists work
            together to deliver solutions that are not just visually stunning but
            also performance-optimized and business-driven.
          </p>

          {/* FEATURES */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "10px 30px",
              marginTop: "20px",
            }}
          >
            {[
              "Client-First Approach",
              "Agile Development Process",
              "24/7 Support & Maintenance",
              "Transparent Communication",
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <FaCheckCircle color="#037ABC" />
                <span style={{ fontSize: "14px" }}>{item}</span>
              </div>
            ))}
          </div>

          {/* BUTTON */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            style={{
              marginTop: "30px",
              padding: "14px 30px",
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
            Learn More →
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default HomeAbout;