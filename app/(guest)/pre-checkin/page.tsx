import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';

export default function PreCheckinPage() {
  return (
    <div className="min-h-screen bg-background-primary">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <Icon name="ClipboardDocumentCheckIcon" variant="solid" size="xl" className="text-brand-500 mx-auto mb-4" />
          <h1 className="text-3xl font-semibold text-heading-primary mb-4">Pre-Check-In</h1>
          <p className="text-body">
            Complete your check-in process before arrival for a seamless experience
          </p>
        </div>

        <div className="bg-background-primary-cards rounded-xl shadow-card p-8 mb-8">
          <h2 className="text-xl font-semibold text-heading-secondary mb-4">Your Booking</h2>
          <div className="space-y-3 mb-6">
            <div className="flex justify-between">
              <span className="text-body">Booking ID</span>
              <span className="font-medium text-heading-primary">BK123456</span>
            </div>
            <div className="flex justify-between">
              <span className="text-body">Room</span>
              <span className="font-medium text-heading-primary">Deluxe Ocean Suite</span>
            </div>
            <div className="flex justify-between">
              <span className="text-body">Check-in</span>
              <span className="font-medium text-heading-primary">15 Nov 2025</span>
            </div>
            <div className="flex justify-between">
              <span className="text-body">Check-out</span>
              <span className="font-medium text-heading-primary">18 Nov 2025</span>
            </div>
          </div>

          <Link href="/pre-checkin/verify">
            <Button variant="primary" className="w-full" icon="ArrowRightIcon" iconPosition="right">
              Start Pre-Check-In
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6">
            <Icon name="IdentificationIcon" variant="solid" size="lg" className="text-brand-500 mx-auto mb-3" />
            <h3 className="font-semibold text-heading-secondary mb-2">Verify Identity</h3>
            <p className="text-sm text-body">Upload your ID document</p>
          </div>
          <div className="text-center p-6">
            <Icon name="CheckCircleIcon" variant="solid" size="lg" className="text-brand-500 mx-auto mb-3" />
            <h3 className="font-semibold text-heading-secondary mb-2">Confirm Details</h3>
            <p className="text-sm text-body">Review your booking information</p>
          </div>
          <div className="text-center p-6">
            <Icon name="DocumentCheckIcon" variant="solid" size="lg" className="text-brand-500 mx-auto mb-3" />
            <h3 className="font-semibold text-heading-secondary mb-2">Complete</h3>
            <p className="text-sm text-body">Get your digital key</p>
          </div>
        </div>
      </div>
    </div>
  );
}
