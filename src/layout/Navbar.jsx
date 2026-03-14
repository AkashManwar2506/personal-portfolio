import Button from "@/components/Button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#testimonials", label: "Testimonials" },
];

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 50);
    }

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 transition-all duration-500 ${isScrolled ? "glass-strong py-3" : "bg-transparent py-5"} z-50`}
    >
      <nav className="container px-6 mx-auto flex items-center justify-between ">
        <a
          href="#"
          className="font-bold text-xl tracking-tight hover:text-primary group transition-all duration-500"
        >
          Akash
          <span className="text-primary group-hover:text-foreground transition-all duration-500">
            Manwar
          </span>
        </a>

        {/* Desktop Navbar */}
        <div className="glass rounded-full py-1 px-1 hidden md:flex items-center gap-1">
          {navLinks.map((e, idx) => {
            return (
              <a
                key={idx}
                href={`${e.href}`}
                className="px-4 py-2 text-sm text-muted-foreground rounded-full hover:text-foreground hover:bg-surface"
              >
                {e.label}
              </a>
            );
          })}
        </div>

        {/* CTA Button */}
        <div>
          <Button className="hidden md:block" size="sm">
            Contact Me
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Blur Overlay */}
      <div
        onClick={() => setIsMobileMenuOpen(false)}
        className={`fixed inset-0 backdrop-blur-sm bg-black/20 z-10 transition-opacity duration-400 ${
          isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-strong animate-fade-in absolute right-3 top-3 rounded-3xl z-20">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {navLinks.map((e, idx) => {
              return (
                <a
                  key={idx}
                  href={`${e.href}`}
                  className="text-lg text-muted-foreground hover:text-foreground py-2"
                >
                  {e.label}
                </a>
              );
            })}
            <Button>Contact Me</Button>
          </div>
          <div onClick={() => setIsMobileMenuOpen((prev) => !prev)}>
            <X
              size={24}
              className="absolute top-3 right-3 rounded-full bg-secondary p-1 "
            />
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
