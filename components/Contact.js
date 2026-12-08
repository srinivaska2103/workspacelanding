'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { plans } from '../config/pricing';
import { sizes, submitInquiry, validateField } from '../lib/inquiry';
import { Reveal } from './Motion';

const inputs = [
  ['name', 'Name', 'text', 'name', 'Your full name'],
  ['business', 'Business name', 'text', 'organization', 'Your company'],
  ['email', 'Email', 'email', 'email', 'you@company.com'],
  ['phone', 'Phone', 'tel', 'tel', 'Your phone number'],
];

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function ModernSelect({ id, value, options, placeholder, onChange, hasError }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const selected = options.find((opt) => opt.value === value);

  return (
    <div ref={ref} className="relative">
      <button
        id={id}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-invalid={hasError}
        className={`flex w-full cursor-pointer items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-left text-sm transition-colors outline-none ${
          open
            ? 'border-[#7c16e8] ring-2 ring-[#7c16e8]/15'
            : hasError
              ? 'border-red-500'
              : 'border-[#dfd9ea] hover:border-[#c3b3e0]'
        }`}
      >
        <span className={selected ? 'text-[#160e22]' : 'text-[#8b829a]'}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-[#6c647a] transition-transform duration-150 ${
            open ? 'rotate-180 text-[#7c16e8]' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute z-30 mt-1.5 max-h-56 w-full overflow-auto rounded-xl border border-[#e8e3f0] bg-white p-1.5 shadow-xl shadow-[#160e22]/10"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    isSelected
                      ? 'bg-[#f5eeff] font-semibold text-[#6b14cf]'
                      : 'text-[#3c3449] hover:bg-[#faf7ff] hover:text-[#5b10b5]'
                  }`}
                >
                  <span>{opt.label}</span>
                  {isSelected && <Check size={15} className="text-[#7c16e8]" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function ModernDatePicker({ id, value, onChange }) {
  const [open, setOpen] = useState(false);
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const ref = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const formatDate = (y, m, d) =>
    `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  const displayValue = value
    ? new Date(value + 'T00:00:00').toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : '';

  return (
    <div ref={ref} className="relative">
      <button
        id={id}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full cursor-pointer items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-left text-sm transition-colors outline-none ${
          open
            ? 'border-[#7c16e8] ring-2 ring-[#7c16e8]/15'
            : 'border-[#dfd9ea] hover:border-[#c3b3e0]'
        }`}
      >
        <span className={displayValue ? 'text-[#160e22]' : 'text-[#8b829a]'}>
          {displayValue || 'Select preferred date'}
        </span>
        <CalendarDays size={16} className="shrink-0 text-[#7c16e8]" />
      </button>

      {open && (
        <div className="absolute z-30 mt-1.5 w-72 rounded-2xl border border-[#e8e3f0] bg-white p-4 shadow-xl shadow-[#160e22]/12">
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              onClick={prevMonth}
              aria-label="Previous month"
              className="cursor-pointer rounded-lg p-1.5 text-[#5c546a] hover:bg-[#f5eeff] hover:text-[#6b14cf]"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-sm font-semibold text-[#160e22]">
              {MONTHS[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              onClick={nextMonth}
              aria-label="Next month"
              className="cursor-pointer rounded-lg p-1.5 text-[#5c546a] hover:bg-[#f5eeff] hover:text-[#6b14cf]"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#8b829a]">
            {WEEKDAYS.map((day) => (
              <span key={day} className="py-1">
                {day}
              </span>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-1 text-center text-xs">
            {cells.map((day, idx) => {
              if (!day) return <span key={`empty-${idx}`} />;
              const dateStr = formatDate(viewYear, viewMonth, day);
              const isSelected = value === dateStr;
              const isPast =
                new Date(viewYear, viewMonth, day) <
                new Date(today.getFullYear(), today.getMonth(), today.getDate());

              return (
                <button
                  key={dateStr}
                  type="button"
                  disabled={isPast}
                  onClick={() => {
                    onChange(dateStr);
                    setOpen(false);
                  }}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                    isPast
                      ? 'cursor-not-allowed text-[#cbc5d6]'
                      : isSelected
                        ? 'cursor-pointer bg-[#7c16e8] font-semibold text-white'
                        : 'cursor-pointer text-[#160e22] hover:bg-[#f5eeff] hover:text-[#6b14cf]'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

const TIME_SLOTS = [
  '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM',
  '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM',
];

function ModernTimePicker({ id, value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        id={id}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full cursor-pointer items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-left text-sm transition-colors outline-none ${
          open
            ? 'border-[#7c16e8] ring-2 ring-[#7c16e8]/15'
            : 'border-[#dfd9ea] hover:border-[#c3b3e0]'
        }`}
      >
        <span className={value ? 'text-[#160e22]' : 'text-[#8b829a]'}>
          {value || 'Select preferred time'}
        </span>
        <Clock size={16} className="shrink-0 text-[#7c16e8]" />
      </button>

      {open && (
        <div className="absolute z-30 mt-1.5 w-64 rounded-2xl border border-[#e8e3f0] bg-white p-3 shadow-xl shadow-[#160e22]/12">
          <p className="mb-2 px-1 text-[11px] font-semibold tracking-wide text-[#8b829a] uppercase">
            Select a time slot
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {TIME_SLOTS.map((slot) => {
              const isSelected = value === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    onChange(slot);
                    setOpen(false);
                  }}
                  className={`cursor-pointer rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-[#7c16e8] text-white'
                      : 'border border-[#ece7f3] bg-[#faf8fd] text-[#3c3449] hover:border-[#7c16e8] hover:bg-[#f5eeff] hover:text-[#6b14cf]'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function ContactSection({ email, phone, address, salesAvailable, demoAvailable }) {
  const [type, setType] = useState('sales');
  const [status, setStatus] = useState(null);
  const [demoDate, setDemoDate] = useState('');
  const [demoTime, setDemoTime] = useState('');
  const { register, handleSubmit, setValue, watch, reset, formState: { errors, isSubmitting } } = useForm();
  const typeAvailable = type === 'demo' ? demoAvailable : salesAvailable;

  const sizeValue = watch('size') || '';
  const planValue = watch('plan') || '';

  useEffect(() => {
    register('size', { validate: (value) => validateField('size', value) });
    register('plan', { validate: (value) => validateField('plan', value) });
  }, [register]);

  useEffect(() => {
    function readHash() {
      const [section, query] = window.location.hash.slice(1).split('?');
      if (section !== 'contact') return;
      const params = new URLSearchParams(query);
      const intent = params.get('type');
      const selectedPlan = params.get('plan');
      setType(intent === 'demo' ? 'demo' : 'sales');
      if (plans.some(plan => plan.id === selectedPlan)) setValue('plan', selectedPlan, { shouldValidate: true });
      setStatus(null);
    }
    readHash();
    window.addEventListener('hashchange', readHash);
    return () => window.removeEventListener('hashchange', readHash);
  }, [setValue]);

  function chooseType(value) {
    if (window.location.hash.startsWith('#contact?')) {
      window.history.replaceState(window.history.state, '', '#contact');
    }
    setType(value);
    setStatus(null);
  }

  async function onSubmit(values) {
    setStatus(null);
    const summaryLines = [
      `Hi Freelance Tech, I submitted a ${type === 'demo' ? 'Demo Request' : 'Sales Inquiry'}:`,
      `Name: ${values.name}`,
      `Company: ${values.business}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      `Company Size: ${values.size}`,
      `Plan: ${values.plan}`,
      ...(demoDate ? [`Preferred Date: ${demoDate}`] : []),
      ...(demoTime ? [`Preferred Time: ${demoTime}`] : []),
      `Message: ${values.message}`,
    ];
    const waLink = `https://wa.me/918946029205?text=${encodeURIComponent(summaryLines.join('\n'))}`;
    if (!typeAvailable) {
      window.open(waLink, '_blank', 'noopener,noreferrer');
      reset();
      setDemoDate('');
      setDemoTime('');
      setStatus({
        success: true,
        text: type === 'demo' ? 'Opening WhatsApp to send your demo request.' : 'Opening WhatsApp to send your inquiry.',
      });
      return;
    }
    try {
      await submitInquiry({ ...values, type, ...(demoDate ? { demoDate } : {}) });
      window.open(waLink, '_blank', 'noopener,noreferrer');
      reset();
      setDemoDate('');
      setDemoTime('');
      setStatus({ success: true, text: type === 'demo' ? 'Your demo request was sent.' : 'Your sales inquiry was sent.' });
    } catch (error) {
      setStatus({ success: false, text: error.message });
    }
  }

  function field(name) {
    return {
      id: `inquiry-${name}`,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `error-${name}` : undefined,
      required: true,
      ...register(name, { validate: (value) => validateField(name, value) }),
    };
  }

  function errorText(name) {
    return errors[name] && <span className="field-error" id={`error-${name}`}>{errors[name].message}</span>;
  }

  const sizeOptions = sizes.map((s) => ({ value: s, label: s }));
  const planOptions = [
    ...plans.map((p) => ({ value: p.id, label: p.name })),
    { value: 'undecided', label: 'Still deciding' },
  ];

  return (
    <section id="contact" className="section contact-section">
      {['demo', 'sales'].map(intent => <span className="anchor-point" id={`contact?type=${intent}`} key={intent} />)}
      {plans.map(plan => <span className="anchor-point" id={`contact?plan=${plan.id}`} key={plan.id} />)}
      <div className="container contact-grid">
        <Reveal className="section-heading">
          <span className="eyebrow">Contact</span>
          <h2>Talk to Freelance Tech.</h2>
          <p>Tell us what you’re looking for or request a walkthrough of Freelance Workspace.</p>
          {(email || phone || address) && <ul className="contact-details">
            {email && <li><Mail size={18} /><a href={`mailto:${email}`}>{email}</a></li>}
            {phone && <li><Phone size={18} /><a href={`tel:${phone}`}>{phone}</a></li>}
            {address && <li><MapPin size={18} />{address}</li>}
          </ul>}
        </Reveal>
        <div className="contact-form-card">
          <fieldset className="inquiry-choice" disabled={isSubmitting}>
            <legend>Request type</legend>
            {[['sales', 'Sales inquiry', Mail], ['demo', 'Book a demo', CalendarDays]].map(([value, label, Icon]) => (
              <label key={value}>
                <input type="radio" name="request-type" value={value} checked={type === value} onChange={() => chooseType(value)} />
                <span><Icon size={16} />{label}</span>
              </label>
            ))}
          </fieldset>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="form-grid">
              {inputs.map(([name, label, inputType, autoComplete, placeholder]) => (
                <div className="field" key={name}><label htmlFor={`inquiry-${name}`}>{label}</label>
                  <input type={inputType} autoComplete={autoComplete} placeholder={placeholder} {...field(name)} />{errorText(name)}</div>
              ))}
              <div className="field">
                <label htmlFor="inquiry-size">Company size</label>
                <ModernSelect
                  id="inquiry-size"
                  value={sizeValue}
                  options={sizeOptions}
                  placeholder="Select company size"
                  hasError={Boolean(errors.size)}
                  onChange={(val) => setValue('size', val, { shouldValidate: true })}
                />
                {errorText('size')}
              </div>
              <div className="field">
                <label htmlFor="inquiry-plan">Interested plan</label>
                <ModernSelect
                  id="inquiry-plan"
                  value={planValue}
                  options={planOptions}
                  placeholder="Select a plan"
                  hasError={Boolean(errors.plan)}
                  onChange={(val) => setValue('plan', val, { shouldValidate: true })}
                />
                {errorText('plan')}
              </div>
              {type === 'demo' && (
                <>
                  <div className="field">
                    <label htmlFor="inquiry-date">Preferred demo date</label>
                    <ModernDatePicker
                      id="inquiry-date"
                      value={demoDate}
                      onChange={setDemoDate}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="inquiry-time">Preferred demo time</label>
                    <ModernTimePicker
                      id="inquiry-time"
                      value={demoTime}
                      onChange={setDemoTime}
                    />
                  </div>
                </>
              )}
              <div className="field field-wide"><label htmlFor="inquiry-message">Message</label>
                <textarea {...field('message')} rows={4} placeholder="Tell us about your team and how you work." />{errorText('message')}</div>
            </div>
            {status && <p className={status.success ? 'form-success' : 'field-error'} role={status.success ? 'status' : 'alert'}>{status.text}</p>}
            <button className="button primary" disabled={isSubmitting} type="submit">
              {isSubmitting ? 'Sending…' : type === 'demo' ? 'Request a demo' : 'Send inquiry'} <ArrowRight size={17} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
