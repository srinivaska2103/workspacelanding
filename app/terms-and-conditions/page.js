import { LegalLayout } from '../../components/LegalLayout';
import { termsSections } from '../../config/legal';

export const metadata = {
  title: 'Terms & Conditions | Freelance Workspace',
  description:
    'Read the Terms & Conditions governing your access to and use of Freelance Workspace by Freelance Tech.',
  alternates: { canonical: '/terms-and-conditions' },
};

export default function TermsAndConditionsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      intro="Freelance Workspace – A Product by Freelance Tech. These terms govern your access to, subscription for, and use of Freelance Workspace."
      sections={termsSections}
    />
  );
}
