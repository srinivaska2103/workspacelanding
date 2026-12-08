'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Minus,
  Sparkles,
  X,
} from 'lucide-react';
import { comparisonFeatures, plans } from '../config/pricing';
import { MotionCard } from './animations/MotionCard';

const initialEnquiry = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  message: '',
};

export function PricingSection() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [planConfirmed, setPlanConfirmed] = useState(false);
  const [planConsent, setPlanConsent] = useState(false);
  const [planConsentError, setPlanConsentError] = useState('');
  const [lifetimeOpen, setLifetimeOpen] = useState(false);
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const [enquiry, setEnquiry] = useState(initialEnquiry);
  const [enquiryConsent, setEnquiryConsent] = useState(false);
  const [enquiryError, setEnquiryError] = useState('');
  const [enquirySuccess, setEnquirySuccess] = useState(false);

  const handleSelectPlan = (plan) => {
    if (plan.lifetime) {
      setEnquiry(initialEnquiry);
      setEnquiryConsent(false);
      setEnquiryError('');
      setEnquirySuccess(false);
      setLifetimeOpen(true);
      return;
    }
    setPlanConfirmed(false);
    setPlanConsent(false);
    setPlanConsentError('');
    setSelectedPlan(plan);
  };

  const handleEnquirySubmit = (event) => {
    event.preventDefault();
    if (
      !enquiry.fullName.trim() ||
      !enquiry.companyName.trim() ||
      !enquiry.email.trim() ||
      !enquiry.phone.trim() ||
      !enquiry.message.trim()
    ) {
      setEnquiryError('Please fill in all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email.trim())) {
      setEnquiryError('Please enter a valid email address.');
      return;
    }
    if (!enquiryConsent) {
      setEnquiryError('Please agree to the Terms & Conditions and acknowledge the Privacy Policy.');
      return;
    }
    setEnquiryError('');
    setEnquirySuccess(true);
  };

  return (
    <section className="bg-white py-20 md:py-28" id="pricing">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#e7ddf7] bg-[#f7f2fe] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#6b14cf] uppercase">
            Pricing
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#160e22] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            Choose a plan for your business.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5c546a] sm:text-lg">
            Start with a monthly plan or make a one-time payment for Lifetime Ownership.
          </p>
        </div>

        {/* 4 Pricing Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan, index) => (
            <MotionCard key={plan.id} delay={index * 0.08} className="flex">
              <article
                className={`group relative flex w-full flex-col rounded-2xl p-6 transition-all duration-200 hover:shadow-lg ${
                  plan.recommended
                    ? 'border-2 border-[#7c16e8] bg-white shadow-md shadow-[#7c16e8]/10'
                    : plan.lifetime
                      ? 'border border-[#dfd0f5] bg-[#faf6ff]'
                      : 'border border-[#e8e3f0] bg-white hover:border-[#d1c3ea]'
                }`}
              >
              {/* Top badge row */}
              <div className="mb-3 flex min-h-[26px] items-center justify-between">
                {plan.recommended ? (
                  <span className="inline-flex items-center rounded-full bg-[#7c16e8] px-3 py-1 text-[11px] font-semibold tracking-wide text-white uppercase">
                    Recommended
                  </span>
                ) : plan.lifetime ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#efe5fc] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#5b10b5] uppercase">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Full Ownership
                  </span>
                ) : (
                  <span className="text-xs font-medium text-[#7b7388]">Monthly Plan</span>
                )}
              </div>

              <h3 className="text-xl font-bold tracking-tight text-[#160e22]">{plan.name}</h3>
              <p className="mt-1.5 text-sm text-[#5c546a]">{plan.description}</p>

              <div className="mt-6 flex items-baseline gap-1.5 border-b border-[#efeaf6] pb-6">
                <span className="text-4xl font-bold tracking-tight text-[#160e22]">
                  ₹{plan.price}
                </span>
                <span className="text-sm font-medium text-[#6c647a]">{plan.frequency}</span>
              </div>

              <ul className="mt-6 flex-1 space-y-3 text-sm text-[#3c3449]">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#7c16e8]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => handleSelectPlan(plan)}
                className={`mt-8 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  plan.recommended
                    ? 'bg-[#7c16e8] text-white shadow-sm shadow-[#7c16e8]/25 hover:bg-[#6511c2]'
                    : plan.lifetime
                      ? 'bg-[#160e22] text-white hover:bg-[#2b1d40]'
                      : 'border border-[#dfd9ea] bg-white text-[#160e22] hover:border-[#7c16e8] hover:bg-[#faf7ff] hover:text-[#5b10b5]'
                }`}
              >
                {plan.action}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              </article>
            </MotionCard>
          ))}
        </div>

        {/* Expandable Compare Plan Features */}
        <div className="mt-14 rounded-2xl border border-[#e8e3f0] bg-white">
          <button
            type="button"
            onClick={() => setComparisonOpen((prev) => !prev)}
            aria-expanded={comparisonOpen}
            className="flex w-full cursor-pointer items-center justify-between px-6 py-5 text-left transition-colors hover:bg-[#faf8fd]"
          >
            <div>
              <span className="text-base font-semibold text-[#160e22]">
                Compare plan features
              </span>
              <p className="mt-0.5 text-sm text-[#6c647a]">
                View a detailed breakdown of what is included in each plan.
              </p>
            </div>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-[#5c546a] transition-transform duration-200 ${
                comparisonOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {comparisonOpen && (
            <div className="border-t border-[#e8e3f0] px-4 py-4 sm:px-6">
              <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Pricing feature comparison">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#ece7f3] text-xs font-semibold tracking-wide text-[#5c546a] uppercase">
                      <th scope="col" className="py-3.5 pr-4">Feature</th>
                      {plans.map((plan) => (
                        <th scope="col" key={plan.id} className="px-4 py-3.5 text-center">
                          {plan.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f2eef8]">
                    {comparisonFeatures.map((row) => (
                      <tr key={row.feature} className="hover:bg-[#fcfafe]">
                        <th scope="row" className="py-3.5 pr-4 font-medium text-[#160e22]">
                          {row.feature}
                        </th>
                        {plans.map((plan) => {
                          const val = row.values[plan.id];
                          return (
                            <td key={plan.id} className="px-4 py-3.5 text-center">
                              {val === true ? (
                                <span className="inline-flex items-center justify-center text-[#7c16e8]" aria-label="Included">
                                  <Check className="h-4 w-4" aria-hidden="true" />
                                </span>
                              ) : val === false ? (
                                <span className="inline-flex items-center justify-center text-[#b7b0c4]" aria-label="Not included">
                                  <Minus className="h-4 w-4" aria-hidden="true" />
                                </span>
                              ) : (
                                <span className="inline-flex items-center rounded-full bg-[#f5f1fc] px-2.5 py-0.5 text-xs font-medium text-[#4a3a66]">
                                  {val}
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Plan Selection Modal (Starter, Growth, Professional) */}
      {selectedPlan && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="plan-modal-title"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-[#e8e3f0] bg-white p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setSelectedPlan(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 cursor-pointer rounded-lg p-1.5 text-[#6c647a] transition-colors hover:bg-[#f5f1fc] hover:text-[#160e22]"
            >
              <X className="h-5 w-5" />
            </button>

            {planConfirmed ? (
              <div className="py-4 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#7c16e8]" aria-hidden="true" />
                <h3 id="plan-modal-title" className="mt-4 text-xl font-bold text-[#160e22]">
                  {selectedPlan.name} Plan Selected
                </h3>
                <p className="mt-2 text-sm text-[#5c546a]">
                  You selected the <strong className="text-[#160e22]">{selectedPlan.name}</strong> plan
                  at <strong className="text-[#160e22]">₹{selectedPlan.price} {selectedPlan.frequency}</strong>.
                  Our team will guide you through onboarding.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedPlan(null)}
                  className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#7c16e8] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#6511c2]"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <span className="inline-flex items-center rounded-full bg-[#f5f1fc] px-3 py-1 text-xs font-semibold text-[#6b14cf]">
                  {selectedPlan.billingType}
                </span>
                <h3 id="plan-modal-title" className="mt-3 text-2xl font-bold text-[#160e22]">
                  {selectedPlan.name}
                </h3>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-[#160e22]">₹{selectedPlan.price}</span>
                  <span className="text-sm text-[#6c647a]">{selectedPlan.frequency}</span>
                </div>
                <p className="mt-2 text-sm text-[#5c546a]">{selectedPlan.description}</p>

                <div className="mt-5 max-h-52 overflow-y-auto rounded-xl border border-[#efeaf6] bg-[#fcfbfe] p-4">
                  <p className="mb-2.5 text-xs font-semibold tracking-wide text-[#5c546a] uppercase">
                    Included features
                  </p>
                  <ul className="space-y-2 text-sm text-[#3c3449]">
                    {selectedPlan.features.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7c16e8]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 space-y-2">
                  <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#4a4358]">
                    <input
                      type="checkbox"
                      checked={planConsent}
                      onChange={(e) => {
                        setPlanConsent(e.target.checked);
                        if (e.target.checked) setPlanConsentError('');
                      }}
                      className="mt-0.5 h-4 w-4 rounded border-[#dfd9ea] accent-[#7c16e8]"
                    />
                    <span>
                      I have read and agree to the{' '}
                      <a href="/terms-and-conditions" className="font-semibold text-[#7c16e8] underline">
                        Terms &amp; Conditions
                      </a>{' '}
                      and acknowledge the{' '}
                      <a href="/privacy-policy" className="font-semibold text-[#7c16e8] underline">
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </label>
                  <p className="text-[11px] text-[#6c647a]">
                    Review our{' '}
                    <a href="/refund-policy" className="font-medium text-[#7c16e8] underline">
                      Refund &amp; Cancellation Policy
                    </a>{' '}
                    before purchase.
                  </p>
                  {planConsentError && (
                    <p className="text-xs font-medium text-red-600" role="alert">
                      {planConsentError}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPlan(null)}
                    className="cursor-pointer rounded-xl border border-[#dfd9ea] px-4 py-2.5 text-sm font-semibold text-[#3c3449] hover:bg-[#f8f6fc]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!planConsent) {
                        setPlanConsentError('Please agree to the Terms & Conditions and acknowledge the Privacy Policy.');
                        return;
                      }
                      setPlanConfirmed(true);
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#7c16e8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6511c2]"
                  >
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Lifetime Ownership Enquiry Modal */}
      {lifetimeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lifetime-modal-title"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-[#e8e3f0] bg-white p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setLifetimeOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 cursor-pointer rounded-lg p-1.5 text-[#6c647a] transition-colors hover:bg-[#f5f1fc] hover:text-[#160e22]"
            >
              <X className="h-5 w-5" />
            </button>

            {enquirySuccess ? (
              <div className="py-4 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#7c16e8]" aria-hidden="true" />
                <h3 id="lifetime-modal-title" className="mt-4 text-xl font-bold text-[#160e22]">
                  Ownership Enquiry Received
                </h3>
                <p className="mt-2 text-sm text-[#5c546a]">
                  Thank you, <strong className="text-[#160e22]">{enquiry.fullName}</strong>. Your
                  Lifetime Ownership enquiry for{' '}
                  <strong className="text-[#160e22]">{enquiry.companyName}</strong> has been
                  recorded. Our team will reach out to {enquiry.email} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setLifetimeOpen(false)}
                  className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#7c16e8] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#6511c2]"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#efe5fc] px-3 py-1 text-xs font-semibold text-[#5b10b5]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Lifetime Ownership — ₹64,999 one-time
                </span>
                <h3 id="lifetime-modal-title" className="mt-3 text-2xl font-bold text-[#160e22]">
                  Request Lifetime Ownership
                </h3>
                <p className="mt-1 text-sm text-[#5c546a]">
                  Share your company details to receive the ownership agreement and deployment handover plan.
                </p>

                <form onSubmit={handleEnquirySubmit} noValidate className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="lo-name" className="block text-xs font-semibold text-[#3c3449]">
                        Full Name *
                      </label>
                      <input
                        id="lo-name"
                        type="text"
                        value={enquiry.fullName}
                        onChange={(e) => setEnquiry({ ...enquiry, fullName: e.target.value })}
                        placeholder="Your full name"
                        className="mt-1 w-full rounded-xl border border-[#dfd9ea] px-3.5 py-2.5 text-sm text-[#160e22] outline-none focus:border-[#7c16e8]"
                      />
                    </div>
                    <div>
                      <label htmlFor="lo-company" className="block text-xs font-semibold text-[#3c3449]">
                        Company Name *
                      </label>
                      <input
                        id="lo-company"
                        type="text"
                        value={enquiry.companyName}
                        onChange={(e) => setEnquiry({ ...enquiry, companyName: e.target.value })}
                        placeholder="Your company"
                        className="mt-1 w-full rounded-xl border border-[#dfd9ea] px-3.5 py-2.5 text-sm text-[#160e22] outline-none focus:border-[#7c16e8]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="lo-email" className="block text-xs font-semibold text-[#3c3449]">
                        Email Address *
                      </label>
                      <input
                        id="lo-email"
                        type="email"
                        value={enquiry.email}
                        onChange={(e) => setEnquiry({ ...enquiry, email: e.target.value })}
                        placeholder="you@company.com"
                        className="mt-1 w-full rounded-xl border border-[#dfd9ea] px-3.5 py-2.5 text-sm text-[#160e22] outline-none focus:border-[#7c16e8]"
                      />
                    </div>
                    <div>
                      <label htmlFor="lo-phone" className="block text-xs font-semibold text-[#3c3449]">
                        Phone Number *
                      </label>
                      <input
                        id="lo-phone"
                        type="tel"
                        value={enquiry.phone}
                        onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="mt-1 w-full rounded-xl border border-[#dfd9ea] px-3.5 py-2.5 text-sm text-[#160e22] outline-none focus:border-[#7c16e8]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="lo-message" className="block text-xs font-semibold text-[#3c3449]">
                      Message *
                    </label>
                    <textarea
                      id="lo-message"
                      rows={3}
                      value={enquiry.message}
                      onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                      placeholder="Tell us about your team size, deployment preferences, or questions..."
                      className="mt-1 w-full rounded-xl border border-[#dfd9ea] px-3.5 py-2.5 text-sm text-[#160e22] outline-none focus:border-[#7c16e8]"
                    />
                  </div>

                  <div className="space-y-2 pt-1">
                    <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#4a4358]">
                      <input
                        type="checkbox"
                        checked={enquiryConsent}
                        onChange={(e) => setEnquiryConsent(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-[#dfd9ea] accent-[#7c16e8]"
                      />
                      <span>
                        I have read and agree to the{' '}
                        <a href="/terms-and-conditions" className="font-semibold text-[#7c16e8] underline">
                          Terms &amp; Conditions
                        </a>{' '}
                        and acknowledge the{' '}
                        <a href="/privacy-policy" className="font-semibold text-[#7c16e8] underline">
                          Privacy Policy
                        </a>
                        .
                      </span>
                    </label>
                    <p className="text-[11px] text-[#6c647a]">
                      Review our{' '}
                      <a href="/refund-policy" className="font-medium text-[#7c16e8] underline">
                        Refund &amp; Cancellation Policy
                      </a>{' '}
                      before purchase.
                    </p>
                  </div>

                  {enquiryError && (
                    <p className="text-xs font-medium text-red-600" role="alert">
                      {enquiryError}
                    </p>
                  )}

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setLifetimeOpen(false)}
                      className="cursor-pointer rounded-xl border border-[#dfd9ea] px-4 py-2.5 text-sm font-semibold text-[#3c3449] hover:bg-[#f8f6fc]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#7c16e8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6511c2]"
                    >
                      Submit Enquiry
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
