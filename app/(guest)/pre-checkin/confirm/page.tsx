import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';

export default function ConfirmPage() {
  const booking = {
    room: 'Deluxe Ocean Suite',
    checkIn: '15 Nov 2025',
    checkOut: '18 Nov 2025',
    guests: 2,
    specialRequests: 'Late check-in requested',
  };

  return (
    <div className="min-h-screen bg-background-primary">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-semibold text-heading-primary mb-8">Confirm Booking Details</h1>
        <div className="bg-background-primary-cards rounded-xl shadow-card p-8">
          <div className="space-y-4 mb-8">
            <div className="flex justify-between">
              <span className="text-body">Room</span>
              <span className="font-medium text-heading-primary">{booking.room}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-body">Check-in</span>
              <span className="font-medium text-heading-primary">{booking.checkIn}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-body">Check-out</span>
              <span className="font-medium text-heading-primary">{booking.checkOut}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-body">Guests</span>
              <span className="font-medium text-heading-primary">{booking.guests}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-body">Special Requests</span>
              <span className="font-medium text-heading-primary">{booking.specialRequests}</span>
            </div>
          </div>
          <div className="flex justify-end gap-4">
            <Link href="/pre-checkin/verify">
              <Button variant="tertiary">Back</Button>
            </Link>
            <Link href="/pre-checkin/upload">
              <Button variant="primary" icon="ArrowRightIcon" iconPosition="right">
                Continue
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
