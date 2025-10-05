import React from "react";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import ClientMarquee from "./ClientMarquee";
import ServicesSection from "./ServicesSection";
import Testimonials from "./Testimonials";
import Footer from "./Footer";

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ClientMarquee />
      <ServicesSection />
      <Testimonials />
      <Footer />
    </>
  );
};

export default HomePage;
