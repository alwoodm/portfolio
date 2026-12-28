'use client';

import { Briefcase, Folder, Home, Mail, Sparkles, User } from 'lucide-react';
import { usePathname } from 'next/navigation';

import Dock from '@/components/dock';
import { MobileNav } from '@/components/mobile-nav';

const NAV_ITEMS = [
  { href: '/', label: 'Home', Icon: Home },
  { href: '/about', label: 'About', Icon: User },
  { href: '/skills', label: 'Skills', Icon: Sparkles },
  { href: '/career', label: 'Career', Icon: Briefcase },
  { href: '/projects', label: 'Projects', Icon: Folder },
  { href: '/contact', label: 'Contact', Icon: Mail },
];

export function Navbar() {
  const pathname = usePathname();
  const items = NAV_ITEMS.map(({ href, label, Icon }) => ({
    href,
    label,
    isActive: pathname === href,
    icon: <Icon aria-hidden className="h-5 w-5 md:h-4 md:w-4" />,
  }));

  return (
    <>
      <nav
        aria-label="Main"
        className="pointer-events-none fixed top-[env(safe-area-inset-top)] right-0 left-0 z-40 hidden justify-center py-4 md:flex"
      >
        <Dock
          baseItemSize={44}
          className="pointer-events-auto gap-3"
          distance={170}
          items={items}
          magnification={62}
          panelHeight={64}
          position="top"
        />
      </nav>
      <MobileNav items={items} />
    </>
  );
}
