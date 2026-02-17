import { useEffect, useRef, useState } from "react";
import { companyInfo } from "../data/mockData";
import { Award, Users } from "lucide-react";

const AboutPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const pageRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const element = pageRef.current;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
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
    <div className="min-h-screen pt-32 pb-20">
      <div ref={pageRef} className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1
            className="text-5xl md:text-6xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "#2c2c2c" }}
          >
            About {companyInfo.name}
          </h1>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            {companyInfo.tagline}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Content */}
          <div
            className={`transition-all duration-1000 ${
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

          {/* Right Content */}
          <div
            className={`transition-all duration-1000 ${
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
              <div className="p-6 bg-[#f8f8f8] rounded-sm hover:bg-[#D4AF37] hover:text-white transition-all duration-300 group">
                <Award className="w-10 h-10 mb-3 text-[#D4AF37] group-hover:text-white" />
                <p className="text-3xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                  15+
                </p>
                <p className="text-sm">Years of Excellence</p>
              </div>
              <div className="p-6 bg-[#f8f8f8] rounded-sm hover:bg-[#D4AF37] hover:text-white transition-all duration-300 group">
                <Users className="w-10 h-10 mb-3 text-[#D4AF37] group-hover:text-white" />
                <p className="text-3xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                  200+
                </p>
                <p className="text-sm">Luxury Projects</p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Sections */}
        <div
          className={`mt-20 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-[#f8f8f8] rounded-sm hover:shadow-xl transition-all duration-300">
              <h3
                className="text-2xl font-bold mb-4"
                style={{ fontFamily: "'Playfair Display', serif", color: "#D4AF37" }}
              >
                Our Vision
              </h3>
              <p className="text-gray-700">
                To be the world's most sought-after luxury interior design firm, setting new
                standards in elegance and innovation.
              </p>
            </div>
            <div className="text-center p-8 bg-[#f8f8f8] rounded-sm hover:shadow-xl transition-all duration-300">
              <h3
                className="text-2xl font-bold mb-4"
                style={{ fontFamily: "'Playfair Display', serif", color: "#D4AF37" }}
              >
                Our Values
              </h3>
              <p className="text-gray-700">
                Excellence, integrity, and client satisfaction drive every decision we make, ensuring
                timeless results that exceed expectations.
              </p>
            </div>
            <div className="text-center p-8 bg-[#f8f8f8] rounded-sm hover:shadow-xl transition-all duration-300">
              <h3
                className="text-2xl font-bold mb-4"
                style={{ fontFamily: "'Playfair Display', serif", color: "#D4AF37" }}
              >
                Our Approach
              </h3>
              <p className="text-gray-700">
                We combine classical design principles with contemporary innovation, creating spaces
                that are both timeless and modern.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
