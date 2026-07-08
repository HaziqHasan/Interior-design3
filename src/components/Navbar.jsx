import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, UserCircle2, X } from "lucide-react";
import { companyInfo } from "../data/mockData";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: "Home", path: "/", section: null },
    { name: "Featured Projects", path: "/featured-projects", section: "featured-projects" },
    { name: "All Projects", path: "/all-projects", section: null },
    { name: "About", path: "/about", section: "about" },
    { name: "Testimonials", path: "/testimonials", section: "testimonials" },
    { name: "Contact", path: "/contact", section: "contact" }
  ];

  const handleNavClick = (link, e) => {
    if (location.pathname === "/" && link.section) {
      e.preventDefault();
      scrollToSection(link.section);
    } else {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: isScrolled ? "#D4AF37" : "#D4AF37" }}>
              {companyInfo.name}
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={(e) => handleNavClick(link, e)}
                className={`relative text-sm font-medium transition-colors duration-300 ${
                  location.pathname === link.path
                    ? "text-[#D4AF37]"
                    : isScrolled
                    ? "text-[#2c2c2c] hover:text-[#D4AF37]"
                    : "text-[#2c2c2c] hover:text-[#D4AF37]"
                } after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#D4AF37] after:transition-all after:duration-300 hover:after:w-full`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Founder Profile Icon */}
          <div className="hidden md:block">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-white shadow-md text-[#D4AF37]">
              <UserCircle2 className="h-8 w-8" />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-[#2c2c2c]" />
            ) : (
              <Menu className="w-6 h-6 text-[#2c2c2c]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white shadow-lg transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col space-y-4 p-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={(e) => handleNavClick(link, e)}
              className={`text-base font-medium transition-colors duration-300 ${
                location.pathname === link.path
                  ? "text-[#D4AF37]"
                  : "text-[#2c2c2c] hover:text-[#D4AF37]"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-white text-[#D4AF37]">
              <UserCircle2 className="h-7 w-7" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#2c2c2c]">{companyInfo.founder.name}</p>
              <p className="text-xs text-gray-600">{companyInfo.founder.title}</p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
