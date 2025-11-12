import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background-primary">
      {/* Hero Section */}
      <section className="bg-background-brand py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold text-heading-primary mb-4">
            Experience Luxury Redefined
          </h1>
          <p className="text-lg text-body mb-8">
            Your perfect stay awaits at Glimmora Hotels
          </p>
          <Button variant="primary" size="lg" icon="ArrowRightIcon" iconPosition="right">
            Explore Rooms
          </Button>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-heading-primary mb-8 flex items-center gap-3">
            <Icon name="SparklesIcon" variant="solid" className="text-brand-500" />
            Featured Rooms
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-background-primary-cards rounded-xl shadow-card overflow-hidden hover:shadow-lg transition group">
                <div className="h-48 bg-neutral-200 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-full p-2">
                    <Icon name="HeartIcon" size="sm" className="text-icon-quinary group-hover:text-error-secondary transition" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-heading-primary mb-2">
                    Deluxe Suite {i}
                  </h3>
                  <p className="text-body mb-4 flex items-center gap-2">
                    <Icon name="MapPinIcon" size="sm" className="text-icon-brand-secondary" />
                    Ocean view with private balcony
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-brand-500">$299/night</span>
                    <Button variant="secondary" icon="EyeIcon" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-16 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-heading-primary mb-8 text-center">
            Why Choose Glimmora
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: 'WifiIcon', title: 'Free WiFi', desc: 'High-speed internet in all rooms' },
              { icon: 'UsersIcon', title: 'Concierge', desc: '24/7 guest assistance' },
              { icon: 'CalendarIcon', title: 'Flexible Booking', desc: 'Free cancellation up to 48h' },
              { icon: 'ShieldCheckIcon', title: 'Secure', desc: 'PCI-compliant payment' },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={item.icon as any} variant="solid" size="lg" className="text-brand-600" />
                </div>
                <h3 className="font-semibold text-heading-secondary mb-1">{item.title}</h3>
                <p className="text-sm text-body">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
