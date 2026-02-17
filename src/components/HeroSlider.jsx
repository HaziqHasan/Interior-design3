import { useState, useEffect,useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "../data/mockData";
import { useNavigate } from "react-router-dom";

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const navigate = useNavigate();

const nextSlideCallback = useCallback(() => {
  if (!isAnimating) {
    setIsAnimating(true);
    setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    setTimeout(() => setIsAnimating(false), 500);
  }
}, [isAnimating]);


useEffect(() => {
  const timer = setInterval(nextSlideCallback, 5000);
  return () => clearInterval(timer);
}, [nextSlideCallback]);


  const nextSlide = () => nextSlideCallback();

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const handleExploreClick = () => {
    navigate("/featured-projects");
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background Image with Parallax */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000"
            style={{
              backgroundImage: `url(${slide.image})`,
              transform: index === currentSlide ? "scale(1)" : "scale(1.1)"
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40"></div>
          </div>

          {/* Content */}
          <div className="relative z-20 h-full flex items-center">
            <div className="container mx-auto px-4">
              <div
                className={`max-w-2xl transition-all duration-1000 ${
                  index === currentSlide
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-10"
                }`}
                style={{ transitionDelay: index === currentSlide ? "300ms" : "0ms" }}
              >
                <p className="text-[#D4AF37] text-sm md:text-base uppercase tracking-widest mb-4 font-light">
                  {slide.quote}
                </p>
                <h1
                  className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {slide.heading}
                </h1>
                <button
                  onClick={handleExploreClick}
                  className="px-8 py-4 bg-[#D4AF37] text-white font-semibold rounded-sm hover:bg-[#b8941f] transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-lg"
                >
                  Explore More
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-[#D4AF37] transition-all duration-300 group"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-[#D4AF37] transition-all duration-300 group"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex space-x-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isAnimating) {
                setIsAnimating(true);
                setCurrentSlide(index);
                setTimeout(() => setIsAnimating(false), 500);
              }
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-[#D4AF37] w-8" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
