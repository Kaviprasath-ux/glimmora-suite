import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';

export default function PreCheckinComplete() {
  const guestName = 'Sarah';
  const email = 'sarah@email.com';

  return (
    <div className="min-h-screen bg-background-secondary flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-background-primary rounded-2xl shadow-card p-8 md:p-10">

        {/* Success header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-full bg-success-100 flex items-center justify-center">
            <svg className="w-6 h-6 text-success-600" fill="none" stroke="currentColor" strokeWidth={2}
                 viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-heading-primary">Pre-Check-in Complete!</h1>
            <p className="text-body">You're all set, {guestName}!</p>
          </div>
        </div>

        <h2 className="text-lg font-semibold text-heading-primary mt-8 mb-4">What's Next?</h2>

        <ul className="space-y-4">
          <Item icon="🔑" label="Digital Key"
                desc="Will be sent via SMS 4 hours before check-in (Nov 15, 2025 at 11:00 AM)" />
          <Item icon="📧" label="Confirmation Email"
                desc={`Sent to ${email}`} />
          <Item icon="🏃‍♀️" label="Skip the Front Desk"
                desc="Use your digital key to go straight to your room" />
        </ul>

        {/* CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button variant="primary" className="flex-1" icon="ArrowDownTrayIcon" iconPosition="right">
            Download Confirmation
          </Button>
          <Button variant="secondary" className="flex-1" icon="CalendarIcon" iconPosition="right">
            Add to Calendar
          </Button>
        </div>

        {/* extra link */}
        <div className="mt-6 text-center">
          <Link href="#" className="text-sm text-brand-500 hover:underline font-medium">
            View Booking details
          </Link>
        </div>

        {/* footer */}
        <p className="text-xs text-neutral-500 mt-10 text-center">
          © 2024 Glimmora, Inc. All rights reserved.
        </p>
      </div>
    </div>
  );
}

function Item({ icon, label, desc }: { icon: string; label: string; desc: string }) {
  return (
    <li className="flex gap-4">
      <span className="text-xl" aria-hidden>{icon}</span>
      <div>
        <p className="font-medium text-heading-primary">{label}</p>
        <p className="text-sm text-body">{desc}</p>
      </div>
    </li>
  );
}
