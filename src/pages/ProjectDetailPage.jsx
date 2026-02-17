import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { allProjects } from "../data/mockData";
import { MapPin, Calendar, Maximize } from "lucide-react";

const ProjectDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const foundProject = allProjects.find((p) => p.id === parseInt(id));
    if (foundProject) {
      setProject(foundProject);
      setTimeout(() => setIsLoaded(true), 100);
    } else {
      navigate("/all-projects");
    }
  }, [id, navigate]);

  if (!project) {
    return null;
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero Banner */}
      <div
        className={`relative h-[60vh] overflow-hidden transition-all duration-1000 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="container mx-auto">
            <p className="text-[#D4AF37] text-sm uppercase tracking-widest mb-2">
              {project.category}
            </p>
            <h1
              className="text-4xl md:text-6xl font-bold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {project.name}
            </h1>
            <p className="text-white/90 text-lg italic">"{project.quote}"</p>
          </div>
        </div>
      </div>

      {/* Project Details */}
      <div className="container mx-auto px-4 py-16">
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 transition-all duration-1000 delay-200 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-[#f8f8f8] p-6 rounded-sm hover:bg-[#D4AF37] hover:text-white transition-all duration-300 group">
            <MapPin className="w-8 h-8 mb-3 text-[#D4AF37] group-hover:text-white" />
            <h3 className="font-semibold mb-1">Location</h3>
            <p className="text-sm">{project.location}</p>
          </div>
          <div className="bg-[#f8f8f8] p-6 rounded-sm hover:bg-[#D4AF37] hover:text-white transition-all duration-300 group">
            <Maximize className="w-8 h-8 mb-3 text-[#D4AF37] group-hover:text-white" />
            <h3 className="font-semibold mb-1">Area</h3>
            <p className="text-sm">{project.area}</p>
          </div>
          <div className="bg-[#f8f8f8] p-6 rounded-sm hover:bg-[#D4AF37] hover:text-white transition-all duration-300 group">
            <Calendar className="w-8 h-8 mb-3 text-[#D4AF37] group-hover:text-white" />
            <h3 className="font-semibold mb-1">Completed</h3>
            <p className="text-sm">{project.year}</p>
          </div>
        </div>

        {/* Description */}
        <div
          className={`max-w-4xl mx-auto mb-16 transition-all duration-1000 delay-300 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2
            className="text-3xl md:text-4xl font-bold mb-6 text-center"
            style={{ fontFamily: "'Playfair Display', serif", color: "#2c2c2c" }}
          >
            About This Project
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8"></div>
          <p className="text-gray-700 text-lg leading-relaxed text-center">
            {project.description}
          </p>
        </div>

        {/* Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <div
            className={`transition-all duration-1000 delay-400 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <h2
              className="text-3xl md:text-4xl font-bold mb-6 text-center"
              style={{ fontFamily: "'Playfair Display', serif", color: "#2c2c2c" }}
            >
              Project Gallery
            </h2>
            <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-12"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
              {project.gallery.slice(0, 5).map((image, index) => {
                const iconTypes = ["💡", "🏮", "🪴", "🛋️", "✨"];
                return (
                  <div
                    key={index}
                    className="group relative overflow-hidden rounded-sm shadow-lg hover:shadow-2xl transition-all duration-300"
                    style={{ height: "350px", aspectRatio: "1" }}
                  >
                    <img
                      src={image}
                      alt={`${project.name} - View ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    
                    {/* Gold circular icon overlay - top right */}
                    <div className="absolute top-4 right-4 w-12 h-12 bg-[#D4AF37] rounded-full shadow-lg flex items-center justify-center text-lg transition-transform duration-300 group-hover:scale-110">
                      {iconTypes[index % iconTypes.length]}
                    </div>
                    
                    {/* Dark gradient overlay with quote */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      {project.galleryDescriptions && project.galleryDescriptions[index] && (
                        <p className="text-white text-center px-6 text-sm md:text-base font-light italic">
                          "{project.galleryDescriptions[index]}"
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Back Button */}
        <div className="text-center mt-16">
          <button
            onClick={() => navigate("/all-projects")}
            className="px-8 py-3 bg-[#2c2c2c] text-white font-semibold rounded-sm hover:bg-[#D4AF37] transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Back to All Projects
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;
