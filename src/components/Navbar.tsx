import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Products', href: '#products' },
    { name: 'Experience', href: '#experience' },
    { name: 'Publications', href: '#publications' },
    { name: 'Blog', href: '#blog' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-bg-void/80 backdrop-blur-md border-b border-border-subtle h-[60px] md:h-[72px]'
            : 'bg-transparent h-[72px] md:h-[90px]'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 h-full flex items-center justify-between">
          <a href="#home" className="font-display font-semibold text-xl tracking-wide text-text-primary">
            ALIF ARMAN
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans font-medium text-text-secondary hover:text-text-primary transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-1/2 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
              </a>
            ))}
            <a
              href="#contact"
              className="ml-4 px-5 py-2 rounded-full border border-accent text-accent font-sans font-medium hover:bg-accent hover:text-accent-ink transition-all duration-300 flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-accent"></span>
              Contact
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-text-primary"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-bg-void/95 backdrop-blur-xl flex flex-col items-center justify-center">
          <button
            className="absolute top-6 right-6 text-text-primary"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={32} />
          </button>
          <nav className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-display text-3xl text-text-secondary hover:text-accent transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-4 px-8 py-3 rounded-full bg-accent text-accent-ink font-sans font-semibold text-lg"
            >
              Contact Me
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
