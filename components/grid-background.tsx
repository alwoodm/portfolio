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

// Chrome cuts sizes down to small fractions, so without this 62px can become 61.98px
const ROUNDING_MARGIN = 0.001;

/**
 * Browsers draw a 1px outline on whole screen pixels and report the width they really used.
 * devicePixelRatio is not used here, because Firefox can report a false one for privacy.
 */
const measureLine = (grid: HTMLElement) =>
  Number.parseFloat(getComputedStyle(grid).outlineWidth) || 1;

/** Makes the cell a multiple of the line, so every line lands on whole screen pixels. */
function updateGridSize(grid: HTMLElement) {
  const line = measureLine(grid);
  const cell = document.documentElement.clientWidth * CELL_SHARE_OF_WIDTH;
  const clampedCell = Math.min(MAX_CELL_PX, Math.max(MIN_CELL_PX, cell));
  const snappedCell = Math.round(clampedCell / line) * line;
  grid.style.setProperty('--grid-size', `${snappedCell + ROUNDING_MARGIN}px`);
  grid.style.setProperty('--grid-line', `${line}px`);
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
          'pointer-events-none absolute inset-0 outline-1 outline-transparent',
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
