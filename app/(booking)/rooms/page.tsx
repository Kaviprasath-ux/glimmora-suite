import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';

export default function RoomsPage() {
  const rooms = [
    { id: 1, name: 'Deluxe Ocean Suite', price: 299, image: '/room1.jpg', amenities: ['Ocean View', 'King Bed', 'Mini Bar'] },
    { id: 2, name: 'Executive City Room', price: 199, image: '/room2.jpg', amenities: ['City View', 'Queen Bed', 'Work Desk'] },
    { id: 3, name: 'Family Garden Room', price: 249, image: '/room3.jpg', amenities: ['Garden View', 'Twin Beds', 'Sofa Bed'] },
  ];

  return (
    <div className="min-h-screen bg-background-primary">
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-3xl font-semibold text-heading-primary mb-8 flex items-center gap-3">
            <Icon name="HomeIcon" variant="solid" className="text-brand-500" />
            Our Rooms
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room) => (
              <div key={room.id} className="bg-background-primary-cards rounded-xl shadow-card overflow-hidden hover:shadow-lg transition group">
                <div className="h-48 bg-neutral-200 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-full p-2">
                    <Icon name="HeartIcon" size="sm" className="text-icon-quinary group-hover:text-error-secondary transition" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-heading-primary mb-2">{room.name}</h3>
                  <p className="text-body mb-4 flex items-center gap-2">
                    <Icon name="MapPinIcon" size="sm" className="text-icon-brand-secondary" />
                    {room.amenities.join(' " ')}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-brand-500">${room.price}/night</span>
                    <Link href={`/rooms/${room.id}`}>
                      <Button variant="secondary" icon="EyeIcon" size="sm">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
