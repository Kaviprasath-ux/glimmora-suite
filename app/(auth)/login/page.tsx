import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background-secondary flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-background-primary rounded-xl shadow-card p-8">
        <div className="flex justify-center mb-8">
          <div className="w-12 h-12 bg-brand-500 rounded-lg flex items-center justify-center">
            <Icon name="KeyIcon" variant="solid" size="lg" className="text-white" />
          </div>
        </div>

        <h1 className="text-2xl font-semibold text-heading-primary text-center mb-2">
          Welcome back
        </h1>
        <p className="text-body text-center mb-8">
          Sign in to your Glimmora account
        </p>

        <form className="space-y-6">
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
            placeholder="••••••••"
            leftIcon="LockClosedIcon"
            required
          />

          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input type="checkbox" className="rounded border-border-primary text-brand-500" />
              <span className="ml-2 text-sm text-body">Remember me</span>
            </label>
            <Link href="/forgot-password" className="text-sm text-brand-500 hover:underline flex items-center gap-1">
              Forgot password?
              <Icon name="ArrowRightIcon" size="sm" />
            </Link>
          </div>

          <Button variant="primary" type="submit" className="w-full" icon="ArrowRightIcon" iconPosition="right">
            Sign In
          </Button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-body">
            Don't have an account?{' '}
            <Link href="/signup" className="text-brand-500 hover:underline font-medium flex items-center gap-1 justify-center">
              Sign up
              <Icon name="UserPlusIcon" size="sm" />
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
