import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [bootFresh, setBootFresh] = useState(false);

  useEffect(() => {
    // The boot overlay lives in index.html and may finish before React mounts.
    // The pulse decays after a few seconds — "fresh" only.
    let decay = 0;
    const activate = () => {
      setBootFresh(true);
      decay = window.setTimeout(() => setBootFresh(false), 8000);
    };
    if ((window as Window & { __bootDone?: boolean }).__bootDone) {
      activate();
      return () => window.clearTimeout(decay);
    }
    const onBootDone = () => activate();
    window.addEventListener('boot:done', onBootDone);
    return () => {
      window.removeEventListener('boot:done', onBootDone);
      window.clearTimeout(decay);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ids = ['about', 'skills', 'products', 'experience', 'publications', 'blog', 'contact'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen]);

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
          <a href="#home" className="font-display font-semibold text-xl tracking-wide text-text-primary inline-flex items-baseline gap-1.5">
            ALIF ARMAN
            <span className="relative flex h-[5px] w-[5px]" aria-hidden>
              {bootFresh && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              )}
              <span className="relative inline-flex h-[5px] w-[5px] rounded-full bg-accent" />
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`font-sans font-medium transition-colors relative group ${
                    isActive ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 h-[2px] bg-accent transition-all duration-300 ${
                      isActive
                        ? 'w-full left-0 shadow-glow-sm'
                        : 'w-0 left-1/2 group-hover:w-full group-hover:left-0'
                    }`}
                  ></span>
                </a>
              );
            })}
            <Magnetic className="ml-4">
              <a
                href="#contact"
                className="px-5 py-2 rounded-full border border-accent text-accent font-sans font-medium hover:bg-accent hover:text-accent-ink hover:-translate-y-[1px] hover:shadow-glow-sm transition-all duration-300 flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-accent"></span>
                Contact
              </a>
            </Magnetic>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-text-primary"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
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
            aria-label="Close navigation menu"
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
