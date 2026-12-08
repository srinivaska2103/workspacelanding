import { LegalLayout } from '../../components/LegalLayout';
import { privacyPolicySections } from '../../config/legal';

export const metadata = {
  title: 'Privacy Policy | Freelance Workspace',
  description:
    'Learn how Freelance Tech collects, uses, stores, and protects personal and business information on Freelance Workspace.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      intro="Freelance Workspace – A Product by Freelance Tech. This policy explains how we collect, use, store, process and protect information."
      sections={privacyPolicySections}
    />
  );
}
