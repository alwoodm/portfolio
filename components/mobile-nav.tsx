import Link from 'next/link';

import type { DockItemData } from '@/components/dock';
import { cn } from '@/lib/utils';

type MobileNavProps = Readonly<{
  items: DockItemData[];
}>;

export function MobileNav({ items }: MobileNavProps) {
  return (
    <nav
      aria-label="Main"
      className="mobile-nav-appear pointer-events-none fixed inset-x-0 bottom-0 z-40 bg-linear-to-t from-white from-30% to-transparent px-3 pt-6 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden dark:from-black"
    >
      <ul className="border-border bg-background/90 pointer-events-auto mx-auto flex max-w-md rounded-2xl border-2 px-1 py-2 backdrop-blur">
        {items.map((item) => (
          <li key={item.href} className="flex-1">
            <MobileNavLink item={item} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

function MobileNavLink({ item }: Readonly<{ item: DockItemData }>) {
  return (
    <Link
      aria-current={item.isActive ? 'page' : undefined}
      className={cn(
        'text-foreground focus-visible:outline-ring flex flex-col items-center gap-1.5 rounded-xl text-[11px] leading-none focus-visible:outline-2',
        item.isActive && 'font-semibold',
      )}
      href={item.href}
    >
      <span
        className={cn(
          'border-border bg-background flex h-11 w-11 items-center justify-center rounded-full border-2 shadow-md transition-[box-shadow,border-color] duration-200',
          item.isActive && 'border-primary ring-primary/60 ring-2',
        )}
      >
        {item.icon}
      </span>
      {item.label}
    </Link>
  );
}
