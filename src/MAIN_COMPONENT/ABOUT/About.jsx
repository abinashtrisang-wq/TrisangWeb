import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { FaBullseye, FaEye } from "react-icons/fa";
import HeroImg from "../../assets/HeroImg.png";

const About = () => {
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
            { x: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.3 }
        );

        // FLOATING ANIMATION (LOOP)
        gsap.to(el.querySelector(".about-image img"), {
            y: -15,
            rotate: 1.5,
            scale: 1.02,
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
                padding: "80px 5%",
                background: "#ffffff",
                fontFamily: "'Inter', sans-serif",
            }}
        >
            <div
                style={{
                    display: "flex",
                    gap: "50px",
                    alignItems: "center",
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
                            borderRadius: "16px",
                            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                        }}
                    />

                    <div
                        style={{
                            position: "absolute",
                            bottom: "-20px",
                            right: "-20px",
                            background: "linear-gradient(135deg, #037ABC, #004360)",
                            color: "#fff",
                            padding: "20px",
                            borderRadius: "12px",
                            textAlign: "center",
                            boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
                            fontFamily: "'Poppins', sans-serif",
                        }}
                    >
                        <h2 style={{ margin: 0 }}>7+</h2>
                        <p style={{ margin: 0, fontSize: "14px" }}>Years of Excellence</p>
                    </div>
                </div>

                {/* RIGHT CONTENT */}
                <div style={{ flex: 1 }} className="about-content">
                    <p
                        style={{
                            color: "#037ABC",
                            fontWeight: "600",
                            marginBottom: "10px",
                            letterSpacing: "1px",
                        }}
                    >
                        WHO WE ARE
                    </p>

                    <h2
                        style={{
                            fontSize: "38px",
                            fontWeight: "700",
                            color: "#000",
                            marginBottom: "20px",
                            fontFamily: "'Poppins', sans-serif",
                            lineHeight: "1.3",
                        }}
                    >
                        Your Trusted{" "}
                        <span style={{ color: "#037ABC" }}>Technology</span> Partner
                    </h2>

                    <p style={{ color: "#333", lineHeight: "1.8", fontSize: "15px" }}>
                        Trisang Software Developers Pvt Ltd is a Bhubaneswar-based full-service
                        technology company committed to delivering innovative, high-performance
                        digital solutions. Founded with a passion for technology and a vision
                        to empower businesses, we have grown into a team of skilled developers,
                        designers, marketers, and trainers.
                    </p>

                    <p
                        style={{
                            color: "#333",
                            lineHeight: "1.8",
                            marginTop: "10px",
                            fontSize: "15px",
                        }}
                    >
                        We believe in building long-term partnerships with our clients —
                        understanding their goals, challenges, and industry dynamics to craft
                        solutions that deliver measurable results. From startups to enterprises,
                        we serve businesses of all sizes across India and beyond.
                    </p>

                    {/* MISSION */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            marginTop: "25px",
                            padding: "15px",
                            borderRadius: "10px",
                            background: "#f5f9fc",
                            transition: "0.3s",
                        }}
                    >
                        <FaBullseye size={26} color="#037ABC" />
                        <div style={{ marginLeft: "15px" }}>
                            <h4
                                style={{
                                    margin: 0,
                                    fontFamily: "'Poppins'",
                                    fontWeight: "700",
                                    color: "#000",
                                }}
                            >
                                Our Mission
                            </h4>
                            <p style={{ margin: 0, fontSize: "14px" }}>
                                To empower businesses with cutting-edge technology that drives
                                real growth.
                            </p>
                        </div>
                    </div>

                    {/* VISION */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            marginTop: "15px",
                            padding: "15px",
                            borderRadius: "10px",
                            background: "#f5f9fc",
                            transition: "0.3s",
                        }}
                    >
                        <FaEye size={26} color="#004360" />
                        <div style={{ marginLeft: "15px" }}>
                            <h4
                                style={{
                                    margin: 0,
                                    fontFamily: "'Poppins'",
                                    fontWeight: "700",
                                    color: "#000",
                                }}
                            >
                                Our Vision
                            </h4>
                            <p style={{ margin: 0, fontSize: "14px" }}>
                                To be India’s most trusted technology partner for digital transformation.
                            </p>
                        </div>
                    </div>

                    {/* BUTTONS */}
                    <div style={{ marginTop: "30px", display: "flex", gap: "15px" }}>
                        <motion.button
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                padding: "12px 28px",
                                background: "linear-gradient(135deg, #037ABC, #004360)",
                                border: "none",
                                color: "#fff",
                                borderRadius: "8px",
                                cursor: "pointer",
                                fontWeight: "600",
                                fontFamily: "'Poppins'",
                            }}
                        >
                            Get In Touch →
                        </motion.button>

                        <motion.button
                            whileHover={{
                                scale: 1.08,
                                backgroundColor: "#037ABC",
                                color: "#fff",
                            }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                padding: "12px 28px",
                                background: "transparent",
                                border: "2px solid #037ABC",
                                color: "#037ABC",
                                borderRadius: "8px",
                                cursor: "pointer",
                                fontWeight: "600",
                                fontFamily: "'Poppins'",
                            }}
                        >
                            Our Services
                        </motion.button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;