import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin, PinIcon as Pinterest, Mail, Phone, MapPin } from "lucide-react";
import { companyInfo } from "../data/mockData";
import { useEffect, useRef, useState } from "react";

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef(null);

  useEffect(() => {
    const element = footerRef.current;
    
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

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Featured Projects", path: "/featured-projects" },
    { name: "All Projects", path: "/all-projects" },
    { name: "About Us", path: "/about" }
  ];

  const contactLinks = [
    { name: "Testimonials", path: "/testimonials" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <footer ref={footerRef} className="bg-[#2c2c2c] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "0ms" }}
          >
            <h3
              className="text-2xl font-bold mb-4"
              style={{ fontFamily: "'Playfair Display', serif", color: "#D4AF37" }}
            >
              {companyInfo.name}
            </h3>
            <p className="text-gray-400 mb-4">{companyInfo.tagline}</p>
            <p className="text-sm text-gray-400">{companyInfo.about.intro}</p>
          </div>

          {/* Quick Links */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "150ms" }}
          >
            <h4 className="text-lg font-semibold mb-4" style={{ color: "#D4AF37" }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li
                  key={link.name}
                  className={`transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  }`}
                  style={{ transitionDelay: `${200 + index * 50}ms` }}
                >
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              {contactLinks.map((link, index) => (
                <li
                  key={link.name}
                  className={`transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  }`}
                  style={{ transitionDelay: `${400 + index * 50}ms` }}
                >
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "300ms" }}
          >
            <h4 className="text-lg font-semibold mb-4" style={{ color: "#D4AF37" }}>
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
                <span className="text-gray-400 text-sm">{companyInfo.contact.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <a
                  href={`tel:${companyInfo.contact.phone}`}
                  className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300 text-sm"
                >
                  {companyInfo.contact.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <a
                  href={`mailto:${companyInfo.contact.email}`}
                  className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300 text-sm"
                >
                  {companyInfo.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "450ms" }}
          >
            <h4 className="text-lg font-semibold mb-4" style={{ color: "#D4AF37" }}>
              Follow Us
            </h4>
            <div className="flex space-x-4">
              <a
                href={companyInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#3a3a3a] flex items-center justify-center hover:bg-[#D4AF37] transition-all duration-300 transform hover:scale-110"
              >
                <Instagram className="w-5 h-5" />
              </a>
              {/* <a
                href={companyInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#3a3a3a] flex items-center justify-center hover:bg-[#D4AF37] transition-all duration-300 transform hover:scale-110"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={companyInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#3a3a3a] flex items-center justify-center hover:bg-[#D4AF37] transition-all duration-300 transform hover:scale-110"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={companyInfo.social.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#3a3a3a] flex items-center justify-center hover:bg-[#D4AF37] transition-all duration-300 transform hover:scale-110"
              >
                <Pinterest className="w-5 h-5" />
              </a> */}
            </div>
            <p className="text-sm text-gray-400 mt-6">{companyInfo.contact.hours}</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} {companyInfo.name}. All rights reserved. | Crafted with
            passion for luxury living.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
