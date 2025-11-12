import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';

export default function UploadPage() {
  return (
    <div className="min-h-screen bg-background-primary">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-semibold text-heading-primary mb-8">Upload Documents</h1>
        <div className="space-y-6">
          <div className="bg-background-primary-cards rounded-xl shadow-card p-8">
            <h2 className="text-lg font-semibold text-heading-secondary mb-2">ID Document</h2>
            <p className="text-body text-sm mb-4">Upload a clear photo of your passport or driver's license.</p>
            <div className="border-2 border-dashed border-border-secondary rounded-lg p-12 text-center hover:border-brand-500 transition cursor-pointer">
              <Icon name="CloudArrowUpIcon" size="xl" className="text-icon-quinary mx-auto mb-4" />
              <p className="text-body mb-2">Drag & drop or click to upload</p>
              <p className="text-xs text-placeholder">PNG, JPG up to 10MB</p>
            </div>
          </div>

          <div className="bg-background-primary-cards rounded-xl shadow-card p-8">
            <h2 className="text-lg font-semibold text-heading-secondary mb-2">Credit Card (Optional)</h2>
            <p className="text-body text-sm mb-4">For express check-out. Only the last 4 digits will be stored.</p>
            <div className="border-2 border-dashed border-border-secondary rounded-lg p-12 text-center hover:border-brand-500 transition cursor-pointer">
              <Icon name="CreditCardIcon" size="xl" className="text-icon-quinary mx-auto mb-4" />
              <p className="text-body mb-2">Upload card image</p>
              <p className="text-xs text-placeholder">PNG, JPG up to 5MB</p>
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <Link href="/pre-checkin/confirm">
              <Button variant="tertiary">Back</Button>
            </Link>
            <Link href="/pre-checkin/complete">
              <Button variant="primary" icon="ArrowRightIcon" iconPosition="right">
                Complete
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
