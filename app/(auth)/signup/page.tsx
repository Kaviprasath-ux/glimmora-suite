import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-background-secondary flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-background-primary rounded-xl shadow-card p-8">
        <div className="flex justify-center mb-8">
          <div className="w-12 h-12 bg-brand-500 rounded-lg flex items-center justify-center">
            <Icon name="UserPlusIcon" variant="solid" size="lg" className="text-white" />
          </div>
        </div>

        <h1 className="text-2xl font-semibold text-heading-primary text-center mb-2">
          Create Account
        </h1>
        <p className="text-body text-center mb-8">
          Join Glimmora for exclusive benefits
        </p>

        <form className="space-y-6">
          <Input
            label="Full Name"
            type="text"
            placeholder="John Doe"
            leftIcon="UserIcon"
            required
          />
          <Input
            label="Email address"
            type="email"
            placeholder="your@email.com"
            leftIcon="EnvelopeIcon"
            required
          />
          <Input
            label="Password"
            type="password"
            placeholder="Create a password"
            leftIcon="LockClosedIcon"
            required
          />
          <Input
            label="Confirm Password"
            type="password"
            placeholder="Confirm password"
            leftIcon="LockClosedIcon"
            required
          />

          <Button variant="primary" type="submit" className="w-full" icon="ArrowRightIcon" iconPosition="right">
            Create Account
          </Button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-body">
            Already have an account?{' '}
            <Link href="/login" className="text-brand-500 hover:underline font-medium flex items-center gap-1 justify-center">
              Sign in
              <Icon name="ArrowRightIcon" size="sm" />
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
