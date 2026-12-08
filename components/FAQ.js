'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { faqs } from '../config/content';
import { Reveal } from './Motion';

export function FAQ() {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section className="section faq" id="faq">
      <div className="container faq-grid">
        <Reveal className="section-heading">
          <span className="eyebrow">FAQ</span>
          <h2>Frequently asked questions.</h2>
          <p>Ask our team about the product, pricing or booking a walkthrough.</p>
          <a className="text-cta" href="#contact">Contact our team <span aria-hidden="true">↗</span></a>
        </Reveal>
        <div className="accordion">
          {faqs.map(([question, answer], index) => (
            <div className="faq-item" key={question}>
              <h3><button type="button" aria-expanded={index === open} aria-controls={`answer-${index}`} onClick={() => setOpen(open === index ? null : index)}>
                {question}<Plus size={19} aria-hidden="true" />
              </button></h3>
              <div id={`answer-${index}`} aria-hidden={open !== index}>
                <AnimatePresence initial={false}>
                  {open === index && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2 }}>
                    <p>{answer}</p>
                  </motion.div>}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
