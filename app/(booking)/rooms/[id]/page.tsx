import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';

export default function RoomDetailPage({ params }: { params: { id: string } }) {
  const room = {
    id: params.id,
    name: 'Deluxe Ocean Suite',
    price: 299,
    image: '/room1.jpg',
    description: 'Luxurious suite with panoramic ocean views, king-size bed, and private balcony.',
    amenities: ['Ocean View', 'King Bed', 'Mini Bar', 'WiFi', 'Air Conditioning', 'Room Service'],
  };

  return (
    <div className="min-h-screen bg-background-primary">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="h-96 bg-neutral-200 rounded-xl overflow-hidden mb-6">
              <div className="w-full h-full bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 bg-neutral-200 rounded-lg" />
              ))}
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-semibold text-heading-primary mb-4">{room.name}</h1>
            <p className="text-body mb-6">{room.description}</p>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-heading-secondary mb-3">Amenities</h3>
              <div className="grid grid-cols-2 gap-3">
                {room.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2">
                    <Icon name="CheckCircleIcon" variant="solid" size="sm" className="text-success-500" />
                    <span className="text-sm text-body">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between mb-6">
              <span className="text-3xl font-bold text-brand-500">${room.price}/night</span>
              <div className="flex items-center gap-1">
                <Icon name="StarIcon" variant="solid" size="sm" className="text-warning-500" />
                <span className="text-sm text-body">4.8 (124 reviews)</span>
              </div>
            </div>

            <Button variant="primary" className="w-full" icon="ShoppingCartIcon" iconPosition="right">
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
