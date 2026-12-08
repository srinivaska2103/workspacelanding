import { plans } from '../config/pricing';

export const sizes = ['1–10', '11–25', '26–50', '51–100', '101+'];
const fields = {
  name: [100, 'Enter your name.'],
  business: [150, 'Enter your business name.'],
  email: [254, 'Enter a valid email address.'],
  phone: [30, 'Enter a valid phone number.'],
  size: [12, 'Select your company size.'],
  plan: [20, 'Select an interested plan.'],
  message: [2000, 'Enter a message.'],
};

export function validateField(name, input) {
  const [limit, required] = fields[name];
  const value = typeof input === 'string' ? input.trim() : '';
  if (!value) return required;
  if (value.length > limit) return `Use ${limit} characters or fewer.`;
  if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return required;
  if (name === 'phone' && (!/^\+?[\d ().-]+$/.test(value) || !/^\d{7,15}$/.test(value.replace(/\D/g, '')))) return required;
  if (name === 'size' && !sizes.includes(value)) return required;
  if (name === 'plan' && value !== 'undecided' && !plans.some(plan => plan.id === value)) return required;
  return true;
}

export function validateInquiry(input) {
  if (!input || !['sales', 'demo'].includes(input.type)) return null;
  const values = { type: input.type };
  for (const name of Object.keys(fields)) {
    if (validateField(name, input[name]) !== true) return null;
    values[name] = input[name].trim();
  }
  return values;
}

export async function submitInquiry(payload) {
  const response = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const result = await response.json();
  if (!response.ok || result.ok !== true) {
    throw new Error(result.error || 'Your request couldn’t be sent. Please try again.');
  }
}
