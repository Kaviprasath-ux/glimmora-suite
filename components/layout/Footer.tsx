import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';

export default function Footer() {
  return (
    <footer className="bg-solid-primary text-text-inverted py-12 mt-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-footer-headline-inverted font-semibold mb-4">Glimmora Hotels</h3>
            <p className="text-body-inverted text-sm">
              Luxury hospitality redefined through AI-powered experiences.
            </p>
            <div className="flex gap-3 mt-4">
              <Link href="#" className="text-icon-on-fill hover:text-brand-400 transition">
                <Icon name="GlobeAltIcon" size="lg" />
              </Link>
              <Link href="#" className="text-icon-on-fill hover:text-brand-400 transition">
                <Icon name="ShareIcon" size="lg" />
              </Link>
              <Link href="#" className="text-icon-on-fill hover:text-brand-400 transition">
                <Icon name="ChatBubbleLeftIcon" size="lg" />
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/rooms" className="text-body-inverted hover:text-brand-400 transition">Rooms</Link></li>
              <li><Link href="/facilities" className="text-body-inverted hover:text-brand-400 transition">Facilities</Link></li>
              <li><Link href="/contact" className="text-body-inverted hover:text-brand-400 transition">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Guest Services</h4>
            <ul className="space-y-2">
              <li><Link href="/pre-checkin" className="text-body-inverted hover:text-brand-400 transition">Pre-Check-in</Link></li>
              <li><Link href="#" className="text-body-inverted hover:text-brand-400 transition">Digital Key</Link></li>
              <li><Link href="#" className="text-body-inverted hover:text-brand-400 transition">Support</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-body-inverted hover:text-brand-400 transition">Privacy Policy</Link></li>
              <li><Link href="#" className="text-body-inverted hover:text-brand-400 transition">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-solid-tertiary pt-6 text-center text-body-inverted text-sm">
          <p>© 2024 Glimmora, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
