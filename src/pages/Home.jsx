import { useEffect } from "react";
import HeroSlider from "../components/HeroSlider";
import FeaturedProjects from "../components/FeaturedProjects";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import AboutSection from "../components/AboutSection";
import TestimonialsSection from "../components/TestimonialsSection";
import ContactSection from "../components/ContactSection";

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      <HeroSlider />
      <BeforeAfterSlider />
      <FeaturedProjects />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
};

export default Home;
