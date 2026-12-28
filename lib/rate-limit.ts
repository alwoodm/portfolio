type RateLimitOptions = Readonly<{
  limit: number;
  windowMs: number;
}>;

/** Lets each key through `limit` times per window. Lives in memory, so a restart clears it. */
export function createRateLimiter({ limit, windowMs }: RateLimitOptions) {
  const windows = new Map<string, { count: number; endsAt: number }>();

  const removeEndedWindows = (now: number) => {
    for (const [key, { endsAt }] of windows) {
      if (endsAt <= now) windows.delete(key);
    }
  };

  return function isAllowed(key: string, now = Date.now()) {
    removeEndedWindows(now);
    const current = windows.get(key) ?? { count: 0, endsAt: now + windowMs };
    if (current.count >= limit) return false;

    windows.set(key, { ...current, count: current.count + 1 });
    return true;
  };
}
