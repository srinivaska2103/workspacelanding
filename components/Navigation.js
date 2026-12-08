'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, Menu, X } from 'lucide-react';

const nav = [
  ['Home', '#home'],
  ['Features', '#features'],
  ['Solutions', '#solutions'],
  ['Pricing', '#pricing'],
  ['About', '#about'],
  ['Contact', '#contact'],
];

const mobileNav = [
  ['Home', '#home'],
  ['Features', '#features'],
  ['Solutions', '#solutions'],
  ['Pricing', '#pricing'],
  ['Customer Stories', '#testimonials'],
  ['About', '#about'],
  ['Contact', '#contact'],
];

export function Brand() {
  return (
    <a href="#home" className="brand">
      <img src="/logo.jpg" alt="Freelance Workspace" className="h-9 w-auto object-contain" />
    </a>
  );
}

export function InfoLink({ href, title, children, detail }) {
  const dialog = useRef(null);
  const heading = useId();
  if (href) return <a href={href}>{children}</a>;
  return (
    <>
      <button type="button" className="text-link" onClick={() => dialog.current.showModal()}>{children}</button>
      <dialog ref={dialog} className="info-dialog" aria-labelledby={heading}>
        <form method="dialog"><button className="dialog-close" aria-label="Close dialog"><X size={19} /></button></form>
        <h2 id={heading}>{title}</h2>
        <p>{detail || `${title} information is pending. Contact Freelance Tech for details.`}</p>
        <a className="button primary" href="#contact" onClick={() => dialog.current.close()}>Contact Freelance Tech</a>
      </dialog>
    </>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('#home');
  const toggle = useRef(null);
  const close = () => setOpen(false);

  useEffect(() => {
    const sections = nav
      .map(([, href]) => document.getElementById(href.slice(1)))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveNav(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock background scroll and handle Escape when mobile menu is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        close();
        toggle.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const actions = (
    <motion.a
      href="#contact?type=demo"
      onClick={close}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className="inline-flex items-center gap-2 rounded-full bg-[#7c16e8] px-5 py-2.5 text-xs font-semibold !text-white shadow-sm shadow-[#7c16e8]/25 transition-colors hover:bg-[#6511c2]"
    >
      <CalendarDays size={15} />
      Book a Demo
    </motion.a>
  );

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="site-header"
      >
        <div className="nav-shell">
          <Brand />
          <nav aria-label="Main navigation" className="desktop-nav">
            {nav.map(([label, href]) => {
              const isActive = activeNav === href;
              return (
                <a
                  key={label}
                  href={href}
                  onClick={() => setActiveNav(href)}
                  className={isActive ? '!bg-white !text-[#7c16e8] !font-semibold shadow-xs' : ''}
                >
                  {label}
                </a>
              );
            })}
          </nav>
          <div className="nav-actions">{actions}</div>
        </div>
      </motion.header>

      {/* Floating Bottom-Right Mobile Navigation Button (hidden on desktop lg+) */}
      <motion.button
        ref={toggle}
        type="button"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        aria-controls="mobile-floating-nav"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        style={{ bottom: 'calc(24px + env(safe-area-inset-bottom, 0px))' }}
        className="fixed right-5 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#7c16e8] text-white shadow-lg shadow-[#7c16e8]/35 transition-colors hover:bg-[#6511c2] lg:hidden"
      >
        {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
      </motion.button>

      {/* Mobile Bottom Sheet Navigation Overlay */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs lg:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-floating-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              style={{ paddingBottom: 'calc(24px + env(safe-area-inset-bottom, 0px))' }}
              className="fixed inset-x-0 bottom-0 z-50 rounded-t-3xl border-t border-[#ece7f3] bg-white px-6 pt-5 shadow-2xl lg:hidden"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider text-[#7c16e8] uppercase">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#f5eeff] text-[#7c16e8] transition-colors hover:bg-[#ebe0fc]"
                >
                  <X size={18} />
                </button>
              </div>

              <ul className="space-y-1">
                {mobileNav.map(([label, href]) => {
                  const isActive = activeNav === href;
                  return (
                    <li key={label}>
                      <a
                        href={href}
                        onClick={() => {
                          setActiveNav(href);
                          close();
                        }}
                        className={`block rounded-xl px-4 py-2.5 text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-[#f5eeff] font-semibold text-[#7c16e8]'
                            : 'text-[#160e22] hover:bg-[#faf8fd] hover:text-[#7c16e8]'
                        }`}
                      >
                        {label}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 border-t border-[#ece7f3] pt-4">
                <a
                  href="#contact?type=demo"
                  onClick={close}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#7c16e8] px-5 py-3 text-sm font-semibold !text-white shadow-sm shadow-[#7c16e8]/25 transition-colors hover:bg-[#6511c2]"
                >
                  <CalendarDays size={16} />
                  Book a Demo
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
