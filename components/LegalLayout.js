'use client';

import { useEffect, useState } from 'react';
import { ArrowUp, ChevronDown, FileText } from 'lucide-react';
import { legalCompany } from '../config/legal';
import { site } from '../config/site';
import { Footer } from './Marketing';
import { Navbar } from './Navigation';

export function LegalLayout({ title, intro, sections }) {
  const [activeId, setActiveId] = useState(sections[0]?.id || '');
  const [tocOpen, setTocOpen] = useState(false);

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveId(id);
    setTocOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Navbar login={site.login} signup={site.signup} />
      <main id="main" className="min-h-screen bg-white text-[#160e22]">
        {/* Header Banner */}
        <div className="border-b border-[#ece7f3] bg-[#faf8fd] py-14 md:py-20">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e7ddf7] bg-white px-3.5 py-1 text-xs font-semibold tracking-wide text-[#7c16e8] uppercase">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Legal Documentation
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#160e22] sm:text-4xl lg:text-[42px]">
              {title}
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#5c546a]">
              {intro}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[#6c647a]">
              <span>
                <strong className="text-[#160e22]">Effective Date:</strong> {legalCompany.effectiveDate}
              </span>
              <span>
                <strong className="text-[#160e22]">Last Updated:</strong> {legalCompany.lastUpdated}
              </span>
              <span>
                <strong className="text-[#160e22]">Company:</strong> {legalCompany.companyName}
              </span>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 md:py-16">
          {/* Mobile Collapsible TOC */}
          <div className="mb-8 rounded-2xl border border-[#ece7f3] bg-[#faf8fd] lg:hidden">
            <button
              type="button"
              onClick={() => setTocOpen((prev) => !prev)}
              aria-expanded={tocOpen}
              className="flex w-full cursor-pointer items-center justify-between px-5 py-4 text-left text-sm font-semibold text-[#160e22]"
            >
              <span>Table of Contents</span>
              <ChevronDown
                className={`h-4 w-4 text-[#5c546a] transition-transform ${tocOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {tocOpen && (
              <nav aria-label="Table of contents" className="border-t border-[#ece7f3] px-4 py-3">
                <ul className="space-y-1">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(section.id)}
                        className={`w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                          activeId === section.id
                            ? 'bg-[#f5eeff] font-semibold text-[#7c16e8]'
                            : 'text-[#5c546a] hover:bg-white hover:text-[#160e22]'
                        }`}
                      >
                        {section.number}. {section.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Desktop Sticky Left TOC */}
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-24 rounded-2xl border border-[#ece7f3] bg-[#faf8fd] p-5">
                <p className="mb-3 px-2 text-xs font-bold tracking-wider text-[#160e22] uppercase">
                  Table of Contents
                </p>
                <nav aria-label="Table of contents">
                  <ul className="space-y-1">
                    {sections.map((section) => {
                      const isActive = activeId === section.id;
                      return (
                        <li key={section.id}>
                          <button
                            type="button"
                            onClick={() => scrollToSection(section.id)}
                            className={`w-full cursor-pointer rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                              isActive
                                ? 'bg-white font-semibold text-[#7c16e8] shadow-xs'
                                : 'text-[#5c546a] hover:bg-white/70 hover:text-[#160e22]'
                            }`}
                          >
                            {section.number}. {section.title}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>
            </aside>

            {/* Right-Side Policy Content */}
            <article className="space-y-10 lg:col-span-8">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 border-b border-[#f0ecf7] pb-8 last:border-b-0"
                >
                  <h2 className="text-xl font-bold tracking-tight text-[#160e22] sm:text-2xl">
                    {section.number}. {section.title}
                  </h2>

                  {section.paragraphs?.map((p, idx) => (
                    <p key={idx} className="mt-3 text-sm leading-relaxed text-[#4a4358] sm:text-base">
                      {p}
                    </p>
                  ))}

                  {section.subsections?.map((sub) => (
                    <div key={sub.title} className="mt-5 rounded-xl border border-[#f0ecf7] bg-[#fcfbfe] p-5">
                      <h3 className="text-base font-semibold text-[#160e22]">{sub.title}</h3>
                      {sub.intro && (
                        <p className="mt-1.5 text-sm text-[#5c546a]">{sub.intro}</p>
                      )}
                      {sub.paragraphs?.map((sp, sIdx) => (
                        <p key={sIdx} className="mt-2 text-sm leading-relaxed text-[#4a4358]">
                          {sp}
                        </p>
                      ))}
                      {sub.items && (
                        <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-[#4a4358]">
                          {sub.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}

                  {section.items && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#4a4358] sm:text-base">
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className="mt-4 overflow-x-auto rounded-xl border border-[#ece7f3]">
                      <table className="w-full border-collapse text-left text-sm">
                        <thead className="bg-[#faf8fd] text-xs font-semibold tracking-wide text-[#5c546a] uppercase">
                          <tr>
                            {section.table.headers.map((h) => (
                              <th key={h} className="px-4 py-3">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#f0ecf7] bg-white">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-4 py-3 text-[#160e22]">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.closing && (
                    <p className="mt-3 text-sm leading-relaxed text-[#4a4358] sm:text-base">
                      {section.closing}
                    </p>
                  )}

                  {section.contactBlock && (
                    <div className="mt-4 rounded-2xl border border-[#e7ddf7] bg-[#faf8fd] p-5 text-sm text-[#3c3449]">
                      <p className="font-bold text-[#160e22]">{legalCompany.companyName}</p>
                      <p className="mt-1">Product: {legalCompany.productName}</p>
                      <p className="mt-1">
                        Email:{' '}
                        <a href={`mailto:${legalCompany.supportEmail}`} className="font-medium text-[#7c16e8] underline">
                          {legalCompany.supportEmail}
                        </a>
                      </p>
                      <p className="mt-1">
                        Phone:{' '}
                        <a href={`tel:${legalCompany.phone.replace(/\s+/g, '')}`} className="font-medium text-[#7c16e8] underline">
                          {legalCompany.phone}
                        </a>
                      </p>
                      <p className="mt-1">Address: {legalCompany.address}</p>
                      <p className="mt-1">Grievance Officer: {legalCompany.grievanceOfficer}</p>
                      <p className="mt-1">
                        Grievance Email:{' '}
                        <a href={`mailto:${legalCompany.grievanceEmail}`} className="font-medium text-[#7c16e8] underline">
                          {legalCompany.grievanceEmail}
                        </a>
                      </p>
                    </div>
                  )}
                </section>
              ))}

              <div className="pt-4">
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e4ddf0] bg-white px-4 py-2 text-xs font-semibold text-[#4a465d] transition-colors hover:border-[#7c16e8] hover:text-[#7c16e8]"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                  Back to top
                </button>
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer site={site} />
    </>
  );
}
