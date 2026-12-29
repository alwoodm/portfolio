'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/lib/utils';

import type { ReactNode } from 'react';

type GridBackgroundProps = Readonly<{
  children: ReactNode;
  fade?: boolean;
}>;

const MIN_CELL_PX = 44;
const MAX_CELL_PX = 56;
const CELL_SHARE_OF_WIDTH = 0.12;

// Browsers cut sizes down to small fractions, so without this 62px can become 61.98px
const ROUNDING_MARGIN = 0.01;

/** Rounds to whole screen pixels. A line between two pixels would be blurred or not drawn. */
const snapToScreenPixels = (cssPixels: number) => {
  const ratio = globalThis.devicePixelRatio;
  const screenPixels = Math.max(1, Math.round(cssPixels * ratio));
  return (screenPixels + ROUNDING_MARGIN) / ratio;
};

function updateGridSize(grid: HTMLElement) {
  const cell = document.documentElement.clientWidth * CELL_SHARE_OF_WIDTH;
  const clampedCell = Math.min(MAX_CELL_PX, Math.max(MIN_CELL_PX, cell));
  grid.style.setProperty('--grid-size', `${snapToScreenPixels(clampedCell)}px`);
  grid.style.setProperty('--grid-line', `${snapToScreenPixels(1)}px`);
}

/** Calls back on resize, zoom, and when the window moves to a screen with another density. */
function watchScreen(onChange: () => void) {
  const controller = new AbortController();
  const { signal } = controller;

  // The query covers only the current density, so it is set up again after each change
  function watchDensity() {
    const ratio = globalThis.devicePixelRatio;
    const query = `(min-resolution: ${ratio - 0.01}dppx) and (max-resolution: ${ratio + 0.01}dppx)`;
    globalThis
      .matchMedia(query)
      .addEventListener('change', handleDensityChange, { once: true, signal });
  }

  function handleDensityChange() {
    onChange();
    watchDensity();
  }

  watchDensity();
  globalThis.addEventListener('resize', onChange, { signal });
  return () => controller.abort();
}

export function GridBackground({ children, fade = false }: GridBackgroundProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const update = () => updateGridSize(grid);
    update();
    return watchScreen(update);
  }, []);

  return (
    <div
      className={cn(
        'text-foreground relative min-h-[100svh] w-full overflow-x-hidden bg-white dark:bg-black',
        'transition-colors duration-300 motion-reduce:transition-none',
      )}
    >
      <div
        ref={gridRef}
        className={cn(
          'pointer-events-none absolute inset-0',
          '[--grid-line:1px] [--grid-size:clamp(44px,12vw,56px)]',
          '[background-size:var(--grid-size)_var(--grid-size)]',
          '[background-image:linear-gradient(to_right,#e4e4e7_var(--grid-line),transparent_var(--grid-line)),linear-gradient(to_bottom,#e4e4e7_var(--grid-line),transparent_var(--grid-line))]',
          'dark:[background-image:linear-gradient(to_right,#262626_var(--grid-line),transparent_var(--grid-line)),linear-gradient(to_bottom,#262626_var(--grid-line),transparent_var(--grid-line))]',
        )}
      />
      {fade ? (
        <div className="pointer-events-none absolute inset-0 bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black" />
      ) : null}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
