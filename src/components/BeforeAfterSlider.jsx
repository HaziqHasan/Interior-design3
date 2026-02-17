import { useState, useRef } from "react";
import { MoveHorizontal } from "lucide-react";
import { beforeAfterImages } from "../data/mockData";

const BeforeAfterSlider = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const boundedPercentage = Math.min(Math.max(percentage, 0), 100);
    setSliderPosition(boundedPercentage);
  };

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleTouchStart = () => {
    setIsDragging(true);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return (
    <section className="py-20 bg-[#f8f8f8]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "#2c2c2c" }}
          >
            Transformation Gallery
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Witness the remarkable journey from ordinary to extraordinary. Slide to reveal the
            stunning transformation.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div
            ref={containerRef}
            className={`relative w-full aspect-[16/10] overflow-hidden rounded-sm shadow-2xl cursor-ew-resize select-none transition-shadow duration-300 ${isDragging ? "shadow-[0_0_30px_rgba(212,175,55,0.4)]" : ""}`}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Before Image (Right Side) */}
            <div className="absolute inset-0">
              <img
                src={beforeAfterImages.before}
                alt="Before"
                className="w-full h-full object-cover"
                draggable="false"
              />
              <div className="absolute top-4 right-4 bg-black/70 text-white px-4 py-2 rounded-sm text-sm font-semibold backdrop-blur-sm">
                BEFORE
              </div>
            </div>

            {/* After Image (Left Side) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src={beforeAfterImages.after}
                alt="After"
                className="w-full h-full object-cover"
                draggable="false"
              />
              <div className="absolute top-4 left-4 bg-[#D4AF37] text-white px-4 py-2 rounded-sm text-sm font-semibold shadow-lg">
                AFTER
              </div>
            </div>

            {/* Slider Divider Line */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-[#D4AF37] cursor-ew-resize transition-shadow duration-300"
              style={{ 
                left: `${sliderPosition}%`,
                boxShadow: isDragging || isHovering ? "0 0 20px rgba(212, 175, 55, 0.8)" : "none"
              }}
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
            >
              {/* Handle Circle */}
              <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-[#D4AF37] rounded-full shadow-xl flex items-center justify-center cursor-ew-resize border-4 border-white transition-all duration-200"
                style={{
                  transform: isDragging ? "translate(-50%, -50%) scale(1.15)" : "translate(-50%, -50%) scale(1)",
                  boxShadow: isDragging || isHovering ? "0 0 24px rgba(212, 175, 55, 0.8), 0 0 40px rgba(212, 175, 55, 0.4)" : "0 8px 24px rgba(0, 0, 0, 0.15)"
                }}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <MoveHorizontal className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="text-center mt-8">
            <p className="text-sm text-gray-500 flex items-center justify-center space-x-2">
              <MoveHorizontal className="w-4 h-4" />
              <span>Drag the slider to compare before and after</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSlider;
