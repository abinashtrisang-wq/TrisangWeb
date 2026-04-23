import { useEffect, useRef } from "react";
import {
  FaLaptopCode,
  FaMobileAlt,
  FaSearch,
  FaShoppingCart,
  FaGoogle,
  FaFacebookF,
} from "react-icons/fa";

export default function Orbit() {
  const orbitRef = useRef();
  const containerRef = useRef();

  useEffect(() => {
    let angle = 0;
    let lastTime = performance.now();

    let mouseX = 0;
    let mouseY = 0;

    // Mouse tracking (parallax)
    const handleMouseMove = (e) => {
      const rect = containerRef.current.getBoundingClientRect();
      mouseX = (e.clientX - rect.left - rect.width / 2) / rect.width;
      mouseY = (e.clientY - rect.top - rect.height / 2) / rect.height;
    };

    containerRef.current.addEventListener("mousemove", handleMouseMove);

    const animate = (time) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      const speed = 0.3;
      angle += delta * speed;

      const items = orbitRef.current.children;

      for (let i = 0; i < items.length; i++) {
        const theta = angle + (i * (Math.PI * 2)) / items.length;

        const radius = 190; // 🔥 more gap from center

        let x = Math.cos(theta) * radius;
        let y = Math.sin(theta) * radius;

        // 🔥 Parallax effect
        x += mouseX * 20;
        y += mouseY * 20;

        // 🔥 Depth illusion
        const scale = 0.7 + (Math.sin(theta) + 1) / 2 * 0.5; // 0.7 → 1.2
        const opacity = 0.5 + (Math.sin(theta) + 1) / 2 * 0.5;

        // 🔥 Glow pulse
        const glow = 10 + Math.sin(angle * 3 + i) * 10;

        items[i].style.transform = `
          translate(-50%, -50%)
          translate(${x}px, ${y}px)
          scale(${scale})
          rotate(${-theta}rad)
        `;

        items[i].style.opacity = opacity;
        items[i].style.boxShadow = `0 0 ${glow}px rgba(3,122,188,0.6)`;
        items[i].style.zIndex = Math.floor(scale * 100);
      }

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);

    return () => {
      containerRef.current?.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const services = [
    { name: "Web Development", icon: <FaLaptopCode /> },
    { name: "App Development", icon: <FaMobileAlt /> },
    { name: "SEO & Marketing", icon: <FaSearch /> },
    { name: "E-Commerce", icon: <FaShoppingCart /> },
    { name: "Google Ads", icon: <FaGoogle /> },
    { name: "Facebook Ads", icon: <FaFacebookF /> },
  ];

  return (
    <div
      ref={containerRef}
      className="relative w-[460px] h-[460px] flex items-center justify-center"
    >

      {/* OUTER RING */}
      <div className="absolute w-full h-full rounded-full border border-[#037ABC]/20"></div>

      {/* INNER RING */}
      <div className="absolute w-[340px] h-[340px] rounded-full border border-[#037ABC]/10"></div>

      {/* CENTER ICON */}
      <div className="absolute w-24 h-24 rounded-2xl bg-gradient-to-br from-[#037ABC] to-[#004360] flex items-center justify-center shadow-[0_0_50px_rgba(3,122,188,0.8)] animate-pulse">
        <FaLaptopCode size={52} className="text-white" />
      </div>

      {/* ORBIT ITEMS */}
      <div ref={orbitRef} className="absolute w-full h-full">
        {services.map((item, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 flex items-center gap-2.5
           bg-[#004360]/80 backdrop-blur-md text-white
           px-5 py-2.5 rounded-xl text-base font-semibold
           border border-[#037ABC]/20 whitespace-nowrap
           transition-transform duration-300 ease-out
           hover:scale-105 hover:-translate-y-1.5"
          >
            {/* ICON */}
            <span className="text-[#037ABC] text-xl">
              {item.icon}
            </span>

            {/* TEXT */}
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}