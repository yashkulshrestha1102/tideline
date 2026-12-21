import type { Metadata } from 'next';
import SignInForm from '@/components/forms/SignInForm';

export const metadata: Metadata = {
  title: 'Sign in',
  description: 'Raisedesk member workspaces are opening to early-access founders and investors first.',
  robots: { index: false, follow: true },
};

export default function SignInPage() {
  return (
    <main>
      <SignInForm />
    </main>
  );
}
