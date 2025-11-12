import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function Header() {
  return (
    <header className="bg-background-primary border-b border-border-secondary sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <Icon name="BuildingLibraryIcon" variant="solid" size="lg" className="text-brand-600" />
          <span className="text-xl font-bold text-heading-primary">Glimmora</span>
        </Link>
        <nav className="hidden md:flex gap-8">
          <Link href="/rooms" className="text-body hover:text-brand-500 transition flex items-center gap-1">
            <Icon name="BedDoubleIcon" size="sm" />
            Rooms
          </Link>
          <Link href="/facilities" className="text-body hover:text-brand-500 transition flex items-center gap-1">
            <Icon name="SparklesIcon" size="sm" />
            Facilities
          </Link>
          <Link href="/contact" className="text-body hover:text-brand-500 transition flex items-center gap-1">
            <Icon name="PhoneIcon" size="sm" />
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="tertiary" size="sm">
              Sign In
            </Button>
          </Link>
          <Link href="/signup">
            <Button variant="primary" size="sm">
              Sign Up
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
