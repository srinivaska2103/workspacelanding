import { ArrowDownRight, ArrowRight, ArrowUpRight, CalendarDays, Check, Quote, Sparkles } from 'lucide-react';
import { benefits, features, solutions, steps, testimonials, valueLinks } from '../config/content';
export { PricingSection } from './PricingSection';

import { Icon } from './icons';
import { Reveal } from './Motion';
import { Brand, InfoLink } from './Navigation';

export function ActionPair({ signup, hero = false }) {
  return (
    <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
      <a
        href={signup || '#contact?type=sales'}
        className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#7c16e8] to-[#9333ea] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#7c16e8]/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#7c16e8]/35"
      >
        Get Started
        <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-1" />
      </a>
      <a
        href="#contact?type=demo"
        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#dfd9ea] bg-white/95 px-6 py-3.5 text-sm font-semibold text-[#160e22] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7c16e8] hover:bg-[#faf7ff] hover:text-[#5b10b5]"
      >
        <CalendarDays size={17} />
        {hero ? 'Book a Free Demo' : 'Book a Demo'}
      </a>
    </div>
  );
}

export function HeroSection({ signup }) {
  return (
    <section className="hero bg-gradient-to-b from-[#f5eeff] via-[#faf7ff] to-white" id="home" aria-labelledby="hero-title">
      <div className="container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="hero-copy relative lg:col-span-7 lg:!mx-0 lg:!text-left" entrance>
            <span className="hero-badge"><Sparkles size={14} /> Business management software</span>
            <h1 id="hero-title">Run Your Entire Business<br className="hero-line" /> From <span>One Workspace.</span></h1>
            <p className="hero-description lg:!mx-0">Manage your employees, projects, clients, attendance and daily operations with one intelligent business management platform.</p>
            <div className="flex justify-center lg:justify-start">
              <ActionPair signup={signup} hero />
            </div>
            <p className="hero-caption lg:!justify-start"><Check size={14} /> Everything your team needs. All in one workspace.</p>
          </Reveal>
          <Reveal entrance delay={0.12} className="lg:col-span-5">
            <div className="mx-auto flex max-w-md justify-center lg:ml-auto lg:mr-0">
              <div className="overflow-hidden rounded-3xl border-2 border-[#e2d4f6] bg-[#efe5fc] p-2 shadow-xl shadow-[#7c16e8]/10">
                <img
                  src="/hero-mascot.png"
                  alt="Freelance Workspace mascot"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Heading({ eyebrow, title, summary, centered = false }) {
  return (
    <Reveal className={`section-heading ${centered ? 'centered' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {summary && <p>{summary}</p>}
    </Reveal>
  );
}

export function TrustSection() {
  return (
    <section className="trust">
      <div className="container">
        <Reveal>
          <h2>Everything Your Business Needs. One Platform.</h2>
          <ul className="trust-list">{valueLinks.map(([icon, label]) => <li key={label}><Icon name={icon} size={19} />{label}</li>)}</ul>
        </Reveal>
      </div>
    </section>
  );
}

export function FeatureSection() {
  return (
    <section className="section" id="features">
      <div className="container">
        <Heading eyebrow="Features" title="A place for every part of your business." summary="Give each team the tools it needs, with one shared view of the work." />
        <div className="feature-grid">
          {features.map(({ title, intro, items, icon, color }, index) => (
            <Reveal className="reveal-card" key={title} delay={(index % 3) * 0.05}>
              <article className="feature-card">
                <span className={`feature-icon tone-${color}`}><Icon name={icon} size={22} /></span>
                <h3>{title}</h3><p>{intro}</p>
                <ul>{items.map(item => <li key={item}><Check size={14} aria-hidden="true" />{item}</li>)}</ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Heading eyebrow="How it works" title="Set up your workspace in four steps." centered />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([icon, title, detail], index) => (
            <Reveal key={title} delay={index * 0.06}>
              <article className="flex h-full flex-col rounded-2xl border border-[#ece7f3] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#d5c6ee] hover:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f5eeff] text-[#7c16e8]">
                    <Icon name={icon} size={22} />
                  </span>
                  <span className="rounded-full bg-[#faf7ff] px-3 py-1 text-xs font-bold text-[#7c16e8]">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-bold text-[#160e22]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5c546a]">{detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SolutionsSection() {
  return (
    <section className="bg-[#faf8fd] py-20 md:py-28" id="solutions">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Heading eyebrow="Solutions" title="Organize your team around the way you work." />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map(([icon, title, detail], index) => (
            <Reveal className="reveal-card" key={title} delay={(index % 4) * 0.05}>
              <article className="group flex h-full flex-col rounded-2xl border border-[#ece7f3] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#7c16e8]/40 hover:shadow-md">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5eeff] text-[#7c16e8] transition-colors group-hover:bg-[#7c16e8] group-hover:text-white">
                  <Icon name={icon} size={20} />
                </span>
                <h3 className="mt-5 text-base font-bold text-[#160e22]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5c546a]">{detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}



export { AboutSection as BenefitsSection } from './AboutSection';

function Testimonial({ quote, attribution, company, initials }) {
  return (
    <article className="testimonial !rounded-none flex flex-col justify-between">
      <div>
        <Quote size={23} aria-hidden="true" />
        <blockquote className="mt-3">{quote}</blockquote>
      </div>
      <div className="mt-6 flex items-center gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#efe5fc] text-xs font-bold text-[#6b14cf]"
          aria-hidden="true"
        >
          {initials}
        </span>
        <p className="!mt-0 text-sm leading-snug">
          <strong className="font-semibold text-[#160e22]">{attribution}</strong>
          <br />
          <span className="text-xs text-[#6c647a]">{company}</span>
        </p>
      </div>
    </article>
  );
}

export function Testimonials() {
  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <Heading eyebrow="Testimonials" title="Customer stories." summary="See how growing teams run their daily operations with Freelance Workspace." />
        <Reveal className="testimonial-grid">{testimonials.map((entry, index) => <Testimonial key={index} {...entry} />)}</Reveal>
      </div>
    </section>
  );
}

export function FinalCTA({ signup }) {
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl border border-[#e2d4f6] bg-gradient-to-br from-[#faf6ff] via-white to-[#f3ebff] px-6 py-14 text-center shadow-sm sm:px-12 md:py-20">
          <span className="inline-flex items-center rounded-full border border-[#e2d4f6] bg-white px-3.5 py-1 text-xs font-semibold tracking-wide text-[#6b14cf] uppercase">
            Get Started Today
          </span>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight text-[#160e22] sm:text-4xl">
            Ready to Organize Your Entire Business?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#5c546a]">
            Bring your team, projects and daily operations together with Freelance Workspace.
          </p>
          <ActionPair signup={signup} />
        </Reveal>
      </div>
    </section>
  );
}

export function Footer({ site }) {
  return (
    <footer className="border-t border-[#ece7f3] bg-gradient-to-b from-white to-[#faf8fd] pt-16 pb-10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Brand />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#5c546a]">
              A product by Freelance Tech. Manage your employees, projects, attendance, and daily operations in one workspace.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {[
                {
                  label: 'LinkedIn',
                  href: '#contact',
                  svg: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  ),
                },
                {
                  label: 'X (Twitter)',
                  href: '#contact',
                  svg: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                    </svg>
                  ),
                },
                {
                  label: 'Instagram',
                  href: 'https://www.instagram.com/_freelancetech_/',
                  external: true,
                  svg: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  ),
                },
                {
                  label: 'YouTube',
                  href: '#contact',
                  svg: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                      <path d="m10 15 5-3-5-3v6z" />
                    </svg>
                  ),
                },
              ].map(({ label, href, external, svg }) => (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e4ddf0] bg-white text-[#5c546a] transition-all hover:-translate-y-0.5 hover:border-[#7c16e8] hover:bg-[#f5eeff] hover:text-[#7c16e8]"
                >
                  {svg}
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold tracking-wider text-[#160e22] uppercase">Product</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#5c546a]">
              <li><a href="#features" className="transition-colors hover:text-[#7c16e8]">Features</a></li>
              <li><a href="#pricing" className="transition-colors hover:text-[#7c16e8]">Pricing</a></li>
              <li><a href="#solutions" className="transition-colors hover:text-[#7c16e8]">Solutions</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold tracking-wider text-[#160e22] uppercase">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#5c546a]">
              <li><a href="#about" className="transition-colors hover:text-[#7c16e8]">About Freelance Tech</a></li>
              <li><a href="#contact" className="transition-colors hover:text-[#7c16e8]">Contact</a></li>
              <li><a href="#contact?type=demo" className="transition-colors hover:text-[#7c16e8]">Book a Demo</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold tracking-wider text-[#160e22] uppercase">Legal</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#5c546a]">
              <li><a href="/privacy-policy" className="transition-colors hover:text-[#7c16e8]">Privacy Policy</a></li>
              <li><a href="/terms-and-conditions" className="transition-colors hover:text-[#7c16e8]">Terms &amp; Conditions</a></li>
              <li><a href="/refund-policy" className="transition-colors hover:text-[#7c16e8]">Refund &amp; Cancellation</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold tracking-wider text-[#160e22] uppercase">Contact</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#5c546a]">
              {site.email && <li><a href={`mailto:${site.email}`} className="transition-colors hover:text-[#7c16e8]">{site.email}</a></li>}
              {site.phone && <li><a href={`tel:${site.phone}`} className="transition-colors hover:text-[#7c16e8]">{site.phone}</a></li>}
              {site.address && <li className="text-xs leading-relaxed">{site.address}</li>}
              <li>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-1 font-medium text-[#6b14cf] transition-colors hover:text-[#5b10b5]"
                >
                  Sales inquiries
                  <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            </ul>

            <h2 className="mt-7 text-xs font-bold tracking-wider text-[#160e22] uppercase">
              Explore Our Products
            </h2>
            <div className="mt-3 flex items-center gap-3">
              {[
                { name: 'VEXA Invoice', href: 'https://vexainvoice.vexatech.in/', logo: '/products/vexa-invoice.jpg' },
                { name: 'Grab2Go', href: 'https://grab2go.in/', logo: '/products/grab2go.jpg' },
                { name: 'VARNAM', href: 'https://varnam.vexatech.in/', logo: '/products/varnam.jpg' },
              ].map((product) => (
                <a
                  key={product.name}
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={product.name}
                  aria-label={`${product.name} (opens in a new tab)`}
                  className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[#e4ddf0] bg-white p-1 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#7c16e8] hover:shadow-sm"
                >
                  <img
                    src={product.logo}
                    alt={`${product.name} logo`}
                    className="h-full w-full rounded-full object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#ece7f3] pt-6 text-xs text-[#6c647a] sm:flex-row">
          <p>Freelance Workspace – A Product by Freelance Tech.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#e4ddf0] bg-white px-3.5 py-1.5 font-medium text-[#4a465d] transition-colors hover:border-[#7c16e8] hover:text-[#6b14cf]"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
