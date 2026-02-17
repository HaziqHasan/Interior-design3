import { useEffect, useRef, useState } from "react";
import { companyInfo } from "../data/mockData";
import { Award, Users, Lightbulb } from "lucide-react";

const AboutSection = () => {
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

  return (
    <section id="about" ref={sectionRef} className={`py-20 bg-white transition-all duration-800 ${isVisible ? "section-animate-in" : ""}`}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
            style={{ fontFamily: "'Playfair Display', serif", color: "#2c2c2c" }}
          >
            About {companyInfo.name}
          </h2>
          <div className={`w-24 h-1 bg-[#D4AF37] mx-auto mb-6 transition-all duration-700 delay-100 ${
              isVisible ? "scale-x-100" : "scale-x-0"
            }`}></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Content - Slides in from left */}
          <div
            className={`transition-all duration-900 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"
            }`}
          >
            <img
              src={companyInfo.founder.image}
              alt={companyInfo.founder.name}
              className="w-full h-[500px] object-cover rounded-sm shadow-2xl"
            />
            <div className="mt-6 text-center">
              <h3
                className="text-2xl font-bold mb-1"
                style={{ fontFamily: "'Playfair Display', serif", color: "#2c2c2c" }}
              >
                {companyInfo.founder.name}
              </h3>
              <p className="text-[#D4AF37] font-semibold">{companyInfo.founder.title}</p>
              <p className="text-gray-600 mt-3">{companyInfo.founder.bio}</p>
            </div>
          </div>

          {/* Right Content - Slides in from right */}
          <div
            className={`transition-all duration-900 delay-100 group ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
            }`}
          >
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              {companyInfo.about.intro}
            </p>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              {companyInfo.about.mission}
            </p>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              {companyInfo.about.philosophy}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className={`p-6 bg-[#f8f8f8] rounded-sm hover:bg-[#D4AF37] hover:text-white transition-all duration-300 group ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
              }`}
              style={{ transitionDelay: isVisible ? "200ms" : "0ms" }}>
                <Award className="w-10 h-10 mb-3 text-[#D4AF37] group-hover:text-white" />
                <p className="text-3xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                  15+
                </p>
                <p className="text-sm">Years of Excellence</p>
              </div>
              <div className={`p-6 bg-[#f8f8f8] rounded-sm hover:bg-[#D4AF37] hover:text-white transition-all duration-300 group ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
              }`}
              style={{ transitionDelay: isVisible ? "300ms" : "0ms" }}>
                <Users className="w-10 h-10 mb-3 text-[#D4AF37] group-hover:text-white" />
                <p className="text-3xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                  200+
                </p>
                <p className="text-sm">Luxury Projects</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
