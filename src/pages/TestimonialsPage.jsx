import { useEffect } from "react";
import TestimonialsSection from "../components/TestimonialsSection";

const TestimonialsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1
            className="text-5xl md:text-6xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "#2c2c2c" }}
          >
            What Our Clients Say
          </h1>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Read testimonials from our distinguished clientele who have experienced the Aurelia
            Interiors difference.
          </p>
        </div>
      </div>
      <TestimonialsSection />
    </div>
  );
};

export default TestimonialsPage;
