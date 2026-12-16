'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

interface StatusInfo {
  isOpen: boolean;
  time: string;
}

function getTokyoStatus(): StatusInfo {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Tokyo',
    weekday: 'short',
    hour: 'numeric',
    hour12: false,
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);

  const isSunday = weekday === 'Sun';
  const openHour = isSunday ? 10 : 9;
  const closeHour = isSunday ? 20 : 21;
  const closeLabel = isSunday ? '8 PM' : '9 PM';

  if (hour >= openHour && hour < closeHour) {
    return { isOpen: true, time: closeLabel };
  }

  return { isOpen: false, time: String(openHour) };
}

export function OpenStatusPill() {
  const [status, setStatus] = useState<StatusInfo | null>(null);
  const t = useTranslations('status');

  useEffect(() => {
    const update = () => setStatus(getTokyoStatus());
    queueMicrotask(update);
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  if (!status) return null;

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-[#071f17]/85 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm backdrop-blur-xs">
      <span
        className={`h-2 w-2 rounded-full ${
          status.isOpen ? 'animate-pulse bg-emerald-400' : 'bg-amber-400'
        }`}
      />
      {status.isOpen
        ? t('openNow', { time: status.time })
        : t('closedNow', { time: status.time })}
    </span>
  );
}
