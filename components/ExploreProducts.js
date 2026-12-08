'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, LayoutGrid, X } from 'lucide-react';

const products = [
  {
    id: 'vexa-invoice',
    name: 'VEXA Invoice',
    description: 'Billing & Inventory Software',
    logo: '/products/vexa-invoice.jpg',
    href: 'https://vexainvoice.vexatech.in/',
  },
  {
    id: 'grab2go',
    name: 'Grab2Go',
    description: 'Food Ordering & Event Platform',
    logo: '/products/grab2go.jpg',
    href: 'https://grab2go.in/',
  },
  {
    id: 'varnam',
    name: 'VARNAM',
    description: 'Bridal Management Software',
    logo: '/products/varnam.jpg',
    href: 'https://varnam.vexatech.in/',
  },
];

export function ExploreProducts() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      style={{ bottom: 'calc(24px + env(safe-area-inset-bottom, 0px))' }}
      className="fixed right-6 z-40 mb-16 lg:mb-0"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Explore Our Products"
            className="absolute right-0 bottom-16 w-[min(300px,calc(100vw-40px))] rounded-2xl border border-[#ece7f3] bg-white p-3 shadow-2xl shadow-[#160e22]/15"
          >
            <div className="mb-2 flex items-center justify-between border-b border-[#f0ecf7] px-2 pb-2">
              <span className="text-xs font-bold tracking-wide text-[#160e22] uppercase">
                Explore Our Products
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close products menu"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#6c647a] transition-colors hover:bg-[#f5eeff] hover:text-[#7c16e8]"
              >
                <X size={15} />
              </button>
            </div>

            <ul className="divide-y divide-[#f2eef8]">
              {products.map((product, index) => (
                <motion.li
                  key={product.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                >
                  <a
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${product.name} – ${product.description} (opens in a new tab)`}
                    className="group flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-[#faf7ff]"
                  >
                    <img
                      src={product.logo}
                      alt={`${product.name} logo`}
                      className="h-10 w-10 shrink-0 rounded-lg border border-[#ece7f3] bg-white object-contain p-0.5"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#160e22] group-hover:text-[#7c16e8]">
                        {product.name}
                      </p>
                      <p className="truncate text-xs text-[#6c647a]">{product.description}</p>
                    </div>
                    <ExternalLink
                      size={14}
                      className="shrink-0 text-[#9c94ab] transition-colors group-hover:text-[#7c16e8]"
                      aria-hidden="true"
                    />
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close Explore Our Products' : 'Explore Our Products'}
        aria-expanded={open}
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
        transition={{ duration: 0.25 }}
        className="flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-full bg-[#7c16e8] text-white shadow-lg shadow-[#7c16e8]/35 transition-colors hover:bg-[#6511c2]"
      >
        {open ? <X size={22} aria-hidden="true" /> : <LayoutGrid size={22} aria-hidden="true" />}
      </motion.button>
    </div>
  );
}
