'use client';
import { useEffect, useState } from 'react';
import { FaMapMarkerAlt } from 'react-icons/fa';

function getTaipeiTime() {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Taipei',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

export default function LiveStatusStrip() {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    setTime(getTaipeiTime());
    const id = window.setInterval(() => setTime(getTaipeiTime()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className="mt-4 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[var(--text-secondary)] tabular-nums">
      <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]">
        <FaMapMarkerAlt
          aria-hidden="true"
          size={11}
          style={{ color: 'var(--accent-ink)' }}
        />
        <span>Hualien, Taiwan</span>
      </span>
      <span aria-hidden="true" className="opacity-50">
        ·
      </span>
      <span>{time ? `${time} UTC+8` : 'UTC+8'}</span>
      <span aria-hidden="true" className="opacity-50">
        ·
      </span>
      <span>M.Sc. AI @ NDHU</span>
    </p>
  );
}
