import React, { useEffect, useState } from 'react';
import { WEDDING_DATA } from '../data/wedding';
import { GoldDivider } from './MehraabOrnaments';

function computeRemaining(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, finished: diff === 0 };
}

export default function Countdown({ visibleEvents = WEDDING_DATA.events }) {
  const isSingleEvent = visibleEvents.length === 1;
  const [timeLeft, setTimeLeft] = useState(() =>
    computeRemaining(WEDDING_DATA.countdownTarget)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeRemaining(WEDDING_DATA.countdownTarget));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section className="section-container countdown-section" id="countdown">
      <p className="section-eyebrow">
        {isSingleEvent ? 'Counting Down to the Celebration' : 'Counting Down to the Celebrations'}
      </p>
      <h2 className="section-title">{isSingleEvent ? 'Save the Date' : 'Save the Dates'}</h2>
      <p className="section-subtitle">
        {isSingleEvent
          ? 'With the blessings of Almighty Allah, we look forward to celebrating this joyful day with you in Lahore.'
          : 'With the blessings of Almighty Allah, we look forward to celebrating these joyful days with you in Lahore.'}
      </p>

      <div className="countdown-grid" role="timer" aria-live="off">
        {units.map((u) => (
          <div className="countdown-cell" key={u.label}>
            <span className="countdown-num">{u.value}</span>
            <span className="countdown-label">{u.label}</span>
          </div>
        ))}
      </div>

      <GoldDivider />
    </section>
  );
}
