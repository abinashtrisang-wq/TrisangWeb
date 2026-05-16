// src/MAIN_COMPONENT/NAVBAR/Navbar.jsx

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  FiMenu,
  FiX,
  FiMoon,
  FiSun,
} from "react-icons/fi";

import { useTheme } from "next-themes";

import logo from "../../assets/Logo.png";

export default function Navbar() {
  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const { theme, setTheme } = useTheme();

  // Fix hydration issue
  useEffect(() => {
    setMounted(true);
  }, []);

  // Navbar animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    });

    return () => ctx.revert();
  }, []);

  // Mobile menu animation
  useEffect(() => {
    if (mobileMenuRef.current && menuOpen) {
      gsap.fromTo(
        mobileMenuRef.current,
        {
          opacity: 0,
          y: -20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power3.out",
        }
      );
    }
  }, [menuOpen]);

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
      className="
        sticky
        top-0
        z-50
        w-full
        border-b
        border-gray-200
        bg-white
        shadow-sm
        transition-all
        duration-300
        dark:border-white/10
        dark:bg-[#000000]
      "
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">

        {/* Logo */}
        <div className="flex items-center">
          <img
            src={logo}
            alt="Logo"
            className="h-9 object-contain sm:h-10"
          />
        </div>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 md:flex">

          {menuItems.map((item, i) => (
            <a
              key={i}
              href="#"
              className="
                group
                relative
                font-medium
                text-gray-800
                transition-all
                duration-300
                hover:text-[#037ABC]
                dark:text-white
              "
            >
              {item}

              {/* Underline */}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#037ABC] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}

        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">

          {/* Theme Toggle */}
          {mounted && (
            <button
              onClick={() =>
                setTheme(
                  theme === "dark"
                    ? "light"
                    : "dark"
                )
              }
              className="
                rounded-xl
                border
                border-[#037ABC]/20
                bg-[#037ABC]/10
                p-2
                text-[#037ABC]
                shadow-sm
                transition-all
                duration-300
                hover:scale-105
              "
            >
              {theme === "dark" ? (
                <FiSun size={22} />
              ) : (
                <FiMoon size={22} />
              )}
            </button>
          )}

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="
              rounded-xl
              border
              border-[#037ABC]/20
              bg-[#037ABC]/10
              p-2
              text-[#037ABC]
              shadow-sm
              md:hidden
            "
          >
            {menuOpen ? (
              <FiX size={26} />
            ) : (
              <FiMenu size={26} />
            )}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          ref={mobileMenuRef}
          className="px-4 pb-5 md:hidden"
        >
          <div
            className="
              flex
              flex-col
              gap-4
              rounded-2xl
              bg-gradient-to-br
              from-[#037ABC]
              to-[#025f99]
              p-5
              shadow-2xl
            "
          >

            {menuItems.map((item, i) => (
              <a
                key={i}
                href="#"
                onClick={() => setMenuOpen(false)}
                className="
                  rounded-xl
                  border
                  border-white/10
                  bg-white/10
                  py-3
                  text-center
                  font-medium
                  text-white
                  backdrop-blur
                  transition-all
                  duration-300
                  hover:bg-white
                  hover:text-[#037ABC]
                "
              >
                {item}
              </a>
            ))}

          </div>
        </div>
      )}
    </header>
  );
}