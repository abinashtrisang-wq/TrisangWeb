// src/App.jsx

import { ThemeProvider } from "next-themes";

import About from "./MAIN_COMPONENT/ABOUT/About.jsx";
import BuildGrow from "./MAIN_COMPONENT/HERO_SECTION/GROW/BuildGrow.jsx";
import HomeService from "./MAIN_COMPONENT/HERO_SECTION/HERO_SERVICE/HomeService.jsx";
import WhyChooseUs from "./MAIN_COMPONENT/HERO_SECTION/HERO_SERVICE/WHY_CHOOSE_US/WhyChooseUs.jsx";
import HomeAbout from "./MAIN_COMPONENT/HERO_SECTION/HEROA_ABOUT_SECTION/HeroAbout.jsx";
import HeroSection from "./MAIN_COMPONENT/HERO_SECTION/HeroSection.jsx";
import Industries from "./MAIN_COMPONENT/HERO_SECTION/INDUSTRIES/Industries.jsx";
import OurStack from "./MAIN_COMPONENT/HERO_SECTION/OUR_STACKS/OurStack.jsx";
import TrendingServices from "./MAIN_COMPONENT/HERO_SECTION/TRANDING_SERVICE/TrendingServices.jsx";
import Info from "./MAIN_COMPONENT/INFOBAR/Info.jsx";
import Navbar from "./MAIN_COMPONENT/NAVBAR/Navbar.jsx";
import Testimonial from "./MAIN_COMPONENT/TESTIMONIAL/Testimonial.jsx";

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <div className="bg-white text-black transition-colors duration-300 dark:bg-[#000000] dark:text-white">
        
        <Info />

        <Navbar />

        <HeroSection />

        {/* <About /> */}

        <HomeAbout />

        <HomeService />

        <WhyChooseUs />

        <TrendingServices />

        <OurStack />

        <Testimonial />

        <Industries />

        <BuildGrow />

      </div>
    </ThemeProvider>
  );
}

export default App;