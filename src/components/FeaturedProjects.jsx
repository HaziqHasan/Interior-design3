import { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { featuredProjects } from "../data/mockData";
import { useScrollParallax } from "../hooks/useScrollAnimation";

const FeaturedProjects = () => {
  const [visibleCards, setVisibleCards] = useState([]);
  const cardRefsMap = useRef({});
  const sectionRef = useRef(null);
  const navigate = useNavigate();
  const scrollOffset = useScrollParallax();

  useEffect(() => {
    const element = sectionRef.current;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            featuredProjects.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => [...new Set([...prev, index])]);
              }, index * 80);
            });
            observer.unobserve(entry.target);
          }
        });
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

  const handleProjectClick = (projectId) => {
    navigate(`/project/${projectId}`);
  };

  const setCardRef = useCallback((index, el) => {
    if (el) {
      cardRefsMap.current[index] = el;
    }
  }, []);

  const calculateParallax = useCallback((index) => {
    const cardRef = cardRefsMap.current[index];
    if (!cardRef) return 0;

    const rect = cardRef.getBoundingClientRect();
    const elementCenter = rect.top + rect.height / 2;
    const windowCenter = window.innerHeight / 2;
    const distance = elementCenter - windowCenter;
    
    // Subtle Y-axis parallax: max 8px movement
    return (distance / window.innerHeight) * 8;
  }, []);

  return (
    <section id="featured-projects" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "#2c2c2c" }}
          >
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our portfolio of luxury interior transformations that blend timeless elegance
            with contemporary sophistication.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => setCardRef(index, el)}
              onClick={() => handleProjectClick(project.id)}
              className={`group relative overflow-hidden rounded-sm cursor-pointer transition-all duration-700 ${
                visibleCards.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ 
                height: "400px",
                transitionDelay: `${index * 80}ms`
              }}
            >
              {/* Image with parallax */}
              <div className="w-full h-full overflow-hidden parallax-y" style={{ transform: `translateY(${calculateParallax(index)}px)` }}>
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3
                  className="text-2xl font-bold mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {project.name}
                </h3>
                <p className="text-sm text-[#D4AF37] uppercase tracking-wider transition-all duration-500 transform translate-y-0 group-hover:-translate-y-2 opacity-0 group-hover:opacity-100">
                  {project.quote}
                </p>
              </div>

              {/* Hover Border */}
              <div className="absolute inset-0 border-2 border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
