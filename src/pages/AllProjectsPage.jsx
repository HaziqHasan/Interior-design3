import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { allProjects } from "../data/mockData";

const AllProjectsPage = () => {
  const [visibleCards, setVisibleCards] = useState([]);
  const pageRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const element = pageRef.current;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            allProjects.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => [...new Set([...prev, index])]);
              }, index * 50);
            });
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

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div ref={pageRef} className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1
            className="text-5xl md:text-6xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "#2c2c2c" }}
          >
            All Projects
          </h1>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Explore our complete collection of luxury interior design projects from around the world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allProjects.map((project, index) => (
            <div
              key={project.id}
              onClick={() => handleProjectClick(project.id)}
              className={`group relative overflow-hidden rounded-sm cursor-pointer transition-all duration-700 ${
                visibleCards.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ height: "400px" }}
            >
              <div className="w-full h-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="text-xs text-[#D4AF37] uppercase tracking-wider mb-2">
                  {project.category}
                </p>
                <h3
                  className="text-2xl font-bold mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {project.name}
                </h3>
                <p className="text-sm text-white/90 mb-2">{project.location}</p>
                <p className="text-sm text-[#D4AF37] uppercase tracking-wider transition-all duration-500 transform translate-y-0 group-hover:-translate-y-2 opacity-0 group-hover:opacity-100">
                  {project.quote}
                </p>
              </div>

              <div className="absolute inset-0 border-2 border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllProjectsPage;
