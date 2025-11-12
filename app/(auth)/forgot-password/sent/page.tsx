import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';

export default function ForgotPasswordSent() {
  return (
    <div className="min-h-screen bg-background-secondary flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-background-primary rounded-xl shadow-card p-8 text-center">
        <div className="flex justify-center mb-8">
          <div className="w-12 h-12 bg-success-100 rounded-full flex items-center justify-center">
            <Icon name="CheckCircleIcon" variant="solid" size="lg" className="text-success-600" />
          </div>
        </div>
        <h1 className="text-2xl font-semibold text-heading-primary mb-2">Check Your Email</h1>
        <p className="text-body mb-6">
          We've sent a password-reset link to your email. Please check your inbox and follow the instructions.
        </p>
        <Link href="/login">
          <Button variant="primary" className="w-full" icon="ArrowLeftIcon" iconPosition="left">
            Back to Login
          </Button>
        </Link>
      </div>
    </div>
  );
}
