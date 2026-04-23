import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import logo from "../../assets/Logo.png"

export default function Navbar() {
  const navRef = useRef(null);
  const linksRef = useRef([]);
  const btnRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (navRef.current) {
        gsap.from(navRef.current, {
          y: -80,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        });
      }

      if (linksRef.current.length > 0) {
        gsap.from(linksRef.current, {
          y: -20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          delay: 0.3,
        });
      }

      if (btnRef.current) {
        gsap.from(btnRef.current, {
          scale: 0.8,
          opacity: 0,
          duration: 0.5,
          delay: 0.8,
        });
      }
    });

    return () => ctx.revert(); // 🔥 IMPORTANT cleanup
  }, []);

  const menuItems = [
    "Home",
    "About",
    "Service",
    "Blog",
    "Portfolio",
    "Contact",
  ];

  return (
    <header
      ref={navRef}
      className="w-full bg-white shadow-sm border-b sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center">
          <img
            src={logo}
            alt="Logo"
            className="h-10 object-contain"
          />
        </div>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {menuItems.map((item, i) => (
            <a
              key={i}
              href="#"
              ref={(el) => (linksRef.current[i] = el)}
              className="text-gray-800 font-medium relative group"
            >
              {item}

              {/* Hover underline animation */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* CTA Button */}

      </div>
    </header>
  );
}