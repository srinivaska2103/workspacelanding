import { LegalLayout } from '../../components/LegalLayout';
import { refundPolicySections } from '../../config/legal';

export const metadata = {
  title: 'Refund & Cancellation Policy | Freelance Workspace',
  description:
    'Understand subscription cancellation, monthly plan refund eligibility, and Lifetime Ownership refund conditions for Freelance Workspace.',
  alternates: { canonical: '/refund-policy' },
};

export default function RefundPolicyPage() {
  return (
    <LegalLayout
      title="Refund & Cancellation Policy"
      intro="Freelance Workspace – A Product by Freelance Tech. This policy explains subscription cancellations and refund eligibility."
      sections={refundPolicySections}
    />
  );
}
