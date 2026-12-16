import React from 'react';
import { ChevronDown } from 'lucide-react';
import { MarbleArchArtwork } from './MehraabOrnaments';
import { WEDDING_DATA } from '../data/wedding';

export default function HeroArch({ visibleEvents }) {
  const dateDisplay =
    visibleEvents.length === 1
      ? visibleEvents[0].date.toUpperCase()
      : visibleEvents.length === 2
        ? `${visibleEvents[0].date.split(' ')[0]} & ${visibleEvents[1].date.toUpperCase()}`
        : WEDDING_DATA.dateRange.toUpperCase();

  return (
    <section className="hero-section" id="top">
      <div className="hero-arch-frame">
        <MarbleArchArtwork />

        <div className="hero-arch-content">
          <p className="hero-bismillah" lang="ar" dir="rtl">
            {WEDDING_DATA.bismillah}
          </p>

          <p className="hero-hosts">{WEDDING_DATA.hosts}</p>
          <p className="hero-invite-copy">{WEDDING_DATA.inviteLine}</p>

          <div className="hero-names-block">
            <h1 className="hero-couple-name">{WEDDING_DATA.groom.name}</h1>
            <span className="hero-ampersand">With</span>
            <h1 className="hero-couple-name">{WEDDING_DATA.bride.name}</h1>
            <p className="hero-bride-parents">({WEDDING_DATA.bride.parents})</p>
          </div>

          <div className="hero-meta-strip">
            <span className="hero-meta-date">{dateDisplay}</span>
            <span className="hero-meta-sep">•</span>
            <span className="hero-meta-city">{WEDDING_DATA.city.toUpperCase()}</span>
          </div>
        </div>

        <a href="#countdown" className="hero-scroll-cue" aria-label="Scroll to wedding details">
          <span>Scroll for Events</span>
          <ChevronDown size={16} />
        </a>
      </div>
    </section>
  );
}
