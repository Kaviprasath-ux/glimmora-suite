import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Icon } from '@/components/ui/Icon';

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen bg-background-secondary flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-background-primary rounded-xl shadow-card p-8">
        <div className="flex justify-center mb-8">
          <div className="w-12 h-12 bg-brand-500 rounded-lg flex items-center justify-center">
            <Icon name="KeyIcon" variant="solid" size="lg" className="text-white" />
          </div>
        </div>
        <h1 className="text-2xl font-semibold text-heading-primary text-center mb-2">Set New Password</h1>
        <p className="text-body text-center mb-8">Enter your new password below.</p>
        <form className="space-y-6">
          <Input label="New Password" type="password" placeholder="New password" leftIcon="LockClosedIcon" required />
          <Input label="Confirm Password" type="password" placeholder="Confirm password" leftIcon="LockClosedIcon" required />
          <Button variant="primary" type="submit" className="w-full" icon="CheckIcon" iconPosition="right">
            Reset Password
          </Button>
        </form>
      </div>
    </div>
  );
}
