import { useState, useEffect } from "react";
import { Menu, X, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import data from "@/data/websiteData.json";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { navLinks, doctor } = data;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass-card shadow-md" : "bg-transparent"
        }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        <a
          href="#home"
          className={`flex items-center gap-2 font-serif text-xl transition-colors ${scrolled ? "text-primary" : "text-white"
            }`}
        >
          <Stethoscope className="w-6 h-6" />
          <span>{doctor.name}</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${scrolled
                ? "text-muted-foreground hover:text-primary"
                : "text-white/90 hover:text-white"
                }`}
            >
              {link.label}
            </a>
          ))}
          <a href="#booking">
            <Button size="sm" variant={scrolled ? "default" : "secondary"}>Book Appointment</Button>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden p-2 transition-colors ${scrolled ? "text-foreground" : "text-white"
            }`}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-card border-t border-border animate-fade-in-up">
          <div className="container py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-muted-foreground hover:text-primary py-2 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a href="#booking" onClick={() => setIsOpen(false)}>
              <Button className="w-full" size="sm">Book Appointment</Button>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
