import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products, Product } from '../data/products';
import { Eyebrow, MaskedHeading } from './Reveal';
import useSpotlight from './useSpotlight';
import { X, ArrowRight, ArrowLeft } from 'lucide-react';

export default function Products() {
  const [filter, setFilter] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const gridRef = useSpotlight<HTMLDivElement>();

  const categories = ['All', 'Computer Vision', 'NLP & LLM', 'Document AI', 'Security', 'Analytics', 'Automation'];

  const filteredProducts = filter === 'All' 
    ? products 
    : products.filter(p => p.category === filter || (filter === 'Security' && p.category.includes('Security')));

  // Handle escape key for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
      // Arrow navigation moves within the currently filtered set
      if (e.key === 'ArrowRight' && selectedProduct) {
        const currentIndex = filteredProducts.findIndex(p => p.id === selectedProduct.id);
        if (currentIndex !== -1 && currentIndex < filteredProducts.length - 1) setSelectedProduct(filteredProducts[currentIndex + 1]);
      }
      if (e.key === 'ArrowLeft' && selectedProduct) {
        const currentIndex = filteredProducts.findIndex(p => p.id === selectedProduct.id);
        if (currentIndex > 0) setSelectedProduct(filteredProducts[currentIndex - 1]);
      }
      // Trap Tab focus inside the modal while it is open
      if (e.key === 'Tab' && selectedProduct && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], input, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!modalRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProduct, filter]);

  // Move focus into the modal when it opens; restore it when it closes
  useEffect(() => {
    if (selectedProduct) {
      if (!modalRef.current?.contains(document.activeElement)) {
        lastFocusRef.current = document.activeElement as HTMLElement | null;
      }
      modalRef.current?.focus();
    } else if (lastFocusRef.current) {
      lastFocusRef.current.focus();
      lastFocusRef.current = null;
    }
  }, [selectedProduct]);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedProduct) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedProduct]);

  return (
    <section className="py-24 md:py-32 relative z-10">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        
        <Eyebrow label="04 — PRODUCTS" className="mb-4" />

        <MaskedHeading
          lines={["AI Systems I've", 'Built & Deployed']}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.1] tracking-tight mb-12"
        />

        {/* Filters */}
        <div className="flex overflow-x-auto hide-scrollbar gap-3 mb-12 pb-4 sticky top-[60px] md:top-[72px] z-30 bg-bg-primary/90 backdrop-blur-md pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`relative whitespace-nowrap px-5 py-2 rounded-full font-sans text-[0.875rem] transition-colors duration-300 border ${
                filter === cat
                  ? 'border-accent text-accent-ink font-semibold'
                  : 'bg-transparent border-border-subtle text-text-caption hover:border-accent/50 hover:text-text-primary'
              }`}
            >
              {filter === cat && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-accent shadow-glow-sm"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">
                {cat} {cat === 'All' && `(${products.length}+)`}
              </span>
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <motion.div layout ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, gridIndex) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: 0.3, delay: gridIndex * 0.03 } }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProduct(product);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Open case study: ${product.title}`}
                className="glass-card spotlight-card p-6 flex flex-col h-full cursor-pointer group hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-card-hover transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-8 h-8 rounded-md bg-accent flex items-center justify-center font-mono text-accent-ink text-[0.875rem] font-bold">
                    {product.num}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-2">
                      {product.flagship && (
                        <span className="font-mono text-[0.625rem] text-accent border border-accent/30 bg-accent/10 rounded px-1.5 py-0.5 tracking-wider">FLAGSHIP</span>
                      )}
                      <span className={`w-2 h-2 rounded-full ${product.status === 'COMPLETED' ? 'bg-status-live' : 'bg-status-dev'}`}></span>
                      <span className="font-mono text-[0.6875rem] text-text-caption tracking-wider uppercase">{product.status}</span>
                    </div>
                    {product.client && (
                      <span className="font-mono text-[0.6875rem] text-amber tracking-wider uppercase">{product.client}</span>
                    )}
                  </div>
                </div>

                <h3 className="font-display text-[1.25rem] font-semibold text-text-primary mb-3 group-hover:text-accent transition-colors">
                  {product.title}
                </h3>
                
                <p className="font-sans text-[0.875rem] text-text-secondary line-clamp-3 mb-6 flex-grow">
                  {product.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {product.tech.slice(0, 4).map((t, i) => (
                    <span key={i} className="px-2 py-1 rounded bg-bg-surface border border-border-subtle font-mono text-[0.6875rem] text-text-secondary">
                      {t}
                    </span>
                  ))}
                  {product.tech.length > 4 && (
                    <span className="px-2 py-1 rounded bg-bg-surface border border-border-subtle font-mono text-[0.6875rem] text-text-secondary">
                      +{product.tech.length - 4}
                    </span>
                  )}
                </div>

                {product.metrics && (
                  <div className="flex gap-4 mb-6">
                    {product.metrics.map((m, i) => (
                      <div key={i} className="flex flex-col">
                        <span className="font-mono text-[0.875rem] text-accent font-bold">{m.value}</span>
                        <span className="font-sans text-[0.6875rem] text-text-caption uppercase">{m.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-auto pt-4 border-t border-border-subtle flex items-center text-accent font-sans text-[0.875rem] font-medium group-hover:gap-2 transition-all">
                  View Case Study <ArrowRight size={16} className="ml-1" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-lenis-prevent
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-bg-void/95 backdrop-blur-sm overflow-y-auto"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-label={selectedProduct.title}
              tabIndex={-1}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-bg-primary border border-border-subtle rounded-2xl w-full max-w-[800px] my-auto relative overflow-hidden shadow-modal"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-bg-primary/90 backdrop-blur-md border-b border-border-subtle px-6 py-4 flex items-center justify-between z-10">
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="text-text-secondary hover:text-text-primary flex items-center gap-2 font-sans text-[0.875rem]"
                >
                  <ArrowLeft size={16} /> Back to Products
                </button>
                <div className="font-mono text-[0.8125rem] text-text-tertiary">
                  {selectedProduct.num} / {products.length.toString().padStart(2, '0')}
                </div>
                <button
                  onClick={() => setSelectedProduct(null)}
                  aria-label="Close case study"
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Content */}
              <div data-lenis-prevent className="p-6 md:p-10 max-h-[80vh] overflow-y-auto">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center font-mono text-accent-ink text-[1rem] font-bold">
                    {selectedProduct.num}
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-text-primary">
                    {selectedProduct.title}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-4 mb-10">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${selectedProduct.status === 'COMPLETED' ? 'bg-status-live' : 'bg-status-dev'}`}></span>
                    <span className="font-mono text-[0.75rem] text-text-secondary tracking-wider uppercase">{selectedProduct.status}</span>
                  </div>
                  {selectedProduct.client && (
                    <div className="px-3 py-1 rounded-full bg-amber/10 border border-amber/20 font-mono text-[0.75rem] text-amber tracking-wider uppercase">
                      Client: {selectedProduct.client}
                    </div>
                  )}
                  <div className="px-3 py-1 rounded-full bg-bg-surface border border-border-subtle font-mono text-[0.75rem] text-text-tertiary tracking-wider uppercase">
                    {selectedProduct.category}
                  </div>
                </div>

                <div className="space-y-10">
                  {/* Description */}
                  <div>
                    <h4 className="font-mono text-[0.8125rem] text-accent tracking-[0.15em] uppercase mb-4 flex items-center gap-4">
                      <span>THE SOLUTION</span>
                      <div className="h-[1px] flex-grow bg-border-subtle"></div>
                    </h4>
                    <div className="font-sans text-[1rem] text-text-secondary leading-relaxed whitespace-pre-line">
                      {selectedProduct.fullDescription || selectedProduct.description}
                    </div>
                  </div>

                  {/* Metrics */}
                  {selectedProduct.metrics && (
                    <div>
                      <h4 className="font-mono text-[0.8125rem] text-accent tracking-[0.15em] uppercase mb-4 flex items-center gap-4">
                        <span>KEY METRICS</span>
                        <div className="h-[1px] flex-grow bg-border-subtle"></div>
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {selectedProduct.metrics.map((m, i) => (
                          <div key={i} className="glass-card p-4 flex flex-col items-center text-center">
                            <span className="font-display text-2xl font-bold text-text-primary mb-1">{m.value}</span>
                            <span className="font-sans text-[0.75rem] text-text-tertiary uppercase">{m.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tech Stack */}
                  <div>
                    <h4 className="font-mono text-[0.8125rem] text-accent tracking-[0.15em] uppercase mb-4 flex items-center gap-4">
                      <span>TECH STACK</span>
                      <div className="h-[1px] flex-grow bg-border-subtle"></div>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.tech.map((t, i) => (
                        <span key={i} className="px-3 py-1.5 rounded bg-bg-surface border border-border-subtle font-mono text-[0.8125rem] text-text-secondary">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* ROI */}
                  {selectedProduct.roi && (
                    <div>
                      <h4 className="font-mono text-[0.8125rem] text-accent tracking-[0.15em] uppercase mb-4 flex items-center gap-4">
                        <span>ROI & IMPACT</span>
                        <div className="h-[1px] flex-grow bg-border-subtle"></div>
                      </h4>
                      <ul className="space-y-3">
                        {selectedProduct.roi.map((item, i) => (
                          <li key={i} className="font-sans text-[1rem] text-text-secondary flex items-start gap-3">
                            <span className="text-accent mt-1">→</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
