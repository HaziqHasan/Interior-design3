import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonials } from "../data/mockData";

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const element = sectionRef.current;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const nextTestimonial = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  const prevTestimonial = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" ref={sectionRef} className="py-20 bg-gradient-to-br from-[#f8f8f8] to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ fontFamily: "'Playfair Display', serif", color: "#2c2c2c" }}
          >
            Client Testimonials
          </h2>
          <div className={`w-24 h-1 bg-[#D4AF37] mx-auto mb-6 transition-all duration-700 delay-100 ${
              isVisible ? "scale-x-100" : "scale-x-0"
            }`}></div>
          <p className={`text-gray-600 max-w-2xl mx-auto transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}>
            Hear from our distinguished clients about their experience working with us.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Main Card */}
          <div className={`bg-white rounded-sm shadow-2xl p-8 md:p-12 relative overflow-hidden transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}>
            {/* Decorative Quote Mark */}
            <div className="absolute top-4 left-4 text-[#D4AF37] opacity-20 text-8xl font-serif leading-none">
              "
            </div>

            {/* Content */}
            <div className="relative z-10">
              {/* Stars - Animate in */}
              <div
                className={`flex justify-center mb-6 transition-all duration-500 ${
                  isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                }`}
                style={{ transitionDelay: "200ms" }}
              >
                {[...Array(current.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-6 h-6 fill-[#D4AF37] text-[#D4AF37]"
                    style={{
                      animation: isAnimating ? "none" : `starPop 0.5s ease-out ${i * 0.1}s`
                    }}
                  />
                ))}
              </div>

              {/* Testimonial Text - Animate in */}
              <p
                className={`text-gray-700 text-lg md:text-xl text-center leading-relaxed mb-8 transition-all duration-500 ${
                  isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                }`}
                style={{ transitionDelay: "100ms" }}
              >
                "{current.text}"
              </p>

              {/* Client Info - Animate in */}
              <div
                className={`text-center transition-all duration-500 ${
                  isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                }`}
                style={{ transitionDelay: "0ms" }}
              >
                <div className="flex justify-center mb-4">
                  <img
                    src={current.image}
                    alt={current.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-[#D4AF37] shadow-lg"
                  />
                </div>
                <h4
                  className="text-xl font-bold mb-1"
                  style={{ fontFamily: "'Playfair Display', serif", color: "#2c2c2c" }}
                >
                  {current.name}
                </h4>
                <p className="text-[#D4AF37] font-semibold text-sm">{current.role}</p>
                <p className="text-gray-500 text-sm">{current.location}</p>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 w-12 h-12 rounded-full bg-[#D4AF37] shadow-xl flex items-center justify-center hover:bg-[#b8941f] transition-all duration-300 transform hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 w-12 h-12 rounded-full bg-[#D4AF37] shadow-xl flex items-center justify-center hover:bg-[#b8941f] transition-all duration-300 transform hover:scale-110"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isAnimating) {
                    setIsAnimating(true);
                    setCurrentIndex(index);
                    setTimeout(() => setIsAnimating(false), 600);
                  }
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-[#D4AF37] w-8" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Star Animation CSS */}
      <style>{`
        @keyframes starPop {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.2);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;
