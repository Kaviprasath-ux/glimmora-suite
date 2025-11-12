import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';

export default function ConfirmationPage() {
  const booking = {
    id: 'BK123456',
    room: 'Deluxe Ocean Suite',
    checkIn: '15 Nov 2025',
    checkOut: '18 Nov 2025',
    guests: 2,
    total: 897,
  };

  return (
    <div className="min-h-screen bg-background-secondary flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-background-primary rounded-xl shadow-card p-8 text-center">
        <div className="flex justify-center mb-8">
          <div className="w-12 h-12 bg-success-100 rounded-full flex items-center justify-center">
            <Icon name="CheckCircleIcon" variant="solid" size="lg" className="text-success-600" />
          </div>
        </div>
        <h1 className="text-2xl font-semibold text-heading-primary mb-2">Booking Confirmed!</h1>
        <p className="text-body mb-6">Your reservation has been confirmed. We look forward to welcoming you.</p>

        <div className="bg-background-primary-cards rounded-lg p-6 mb-6 text-left">
          <h3 className="font-semibold text-heading-secondary mb-3">Booking Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-body">Booking ID</span><span className="font-medium text-heading-primary">{booking.id}</span></div>
            <div className="flex justify-between"><span className="text-body">Room</span><span className="font-medium text-heading-primary">{booking.room}</span></div>
            <div className="flex justify-between"><span className="text-body">Check-in</span><span className="font-medium text-heading-primary">{booking.checkIn}</span></div>
            <div className="flex justify-between"><span className="text-body">Check-out</span><span className="font-medium text-heading-primary">{booking.checkOut}</span></div>
            <div className="flex justify-between"><span className="text-body">Guests</span><span className="font-medium text-heading-primary">{booking.guests}</span></div>
            <div className="flex justify-between"><span className="text-body">Total</span><span className="font-bold text-brand-500">${booking.total}</span></div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button variant="primary" className="flex-1" icon="ArrowDownTrayIcon" iconPosition="right">
            Download Invoice
          </Button>
          <Link href="/pre-checkin" className="flex-1">
            <Button variant="secondary" className="w-full" icon="CalendarIcon" iconPosition="right">
              Pre-Check-In
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
