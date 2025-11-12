import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Icon } from '@/components/ui/Icon';

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-background-primary">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-semibold text-heading-primary mb-8">Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Booking Details */}
          <div>
            <h2 className="text-xl font-semibold text-heading-secondary mb-4">Booking Details</h2>
            <div className="bg-background-primary-cards rounded-xl shadow-card p-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-body">Deluxe Ocean Suite</span>
                <span className="font-semibold text-heading-primary">$299/night</span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-body">Check-in: 15 Nov 2025</span>
                <span className="text-body">Check-out: 18 Nov 2025</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-body">3 nights</span>
                <span className="font-semibold text-heading-primary">$897</span>
              </div>
            </div>

            <h2 className="text-xl font-semibold text-heading-secondary mb-4">Guest Information</h2>
            <div className="space-y-4">
              <Input label="Full Name" type="text" placeholder="John Doe" required />
              <Input label="Email" type="email" placeholder="john@example.com" required />
              <Input label="Phone" type="tel" placeholder="+1 555 123 4567" required />
            </div>
          </div>

          {/* Payment Form */}
          <div>
            <h2 className="text-xl font-semibold text-heading-secondary mb-4">Payment Information</h2>
            <div className="bg-background-primary-cards rounded-xl shadow-card p-6">
              <Input label="Card Number" type="text" placeholder="1234 5678 9012 3456" leftIcon="CreditCardIcon" required />
              <div className="grid grid-cols-2 gap-4 mt-4">
                <Input label="Expiry" type="text" placeholder="MM/YY" required />
                <Input label="CVV" type="text" placeholder="123" required />
              </div>
              <Input label="Billing Address" type="text" placeholder="123 Main St" className="mt-4" required />
            </div>

            <div className="mt-6">
              <Button variant="primary" className="w-full" icon="CreditCardIcon" iconPosition="right">
                Complete Booking
              </Button>
              <p className="text-xs text-body text-center mt-4">
                By completing this booking, you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
