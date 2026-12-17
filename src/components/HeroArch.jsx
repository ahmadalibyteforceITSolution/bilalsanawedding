import React from 'react';
import { ChevronDown } from 'lucide-react';
import { MarbleArchArtwork } from './MehraabOrnaments';
import { WEDDING_DATA } from '../data/wedding';

export default function HeroArch({ visibleEvents = WEDDING_DATA.events }) {
  const dateDisplay = WEDDING_DATA.dateRange.toUpperCase();
  const isSingleEvent = visibleEvents.length === 1;

  return (
    <section className="hero-section" id="top">
      <div className="hero-arch-frame">
        <MarbleArchArtwork />

        <div className="hero-arch-content">
          <p className="hero-bismillah" lang="ar" dir="rtl">
            {WEDDING_DATA.bismillah}
          </p>

          <div className="hero-blessing-block">
            <p className="hero-blessing-arabic" lang="ar" dir="rtl">
              بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
            </p>
            <p className="hero-blessing-translation">
              “May Allah bless both of you, shower His blessings upon you, and unite you in
              goodness.”
            </p>
          </div>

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
          <span>{isSingleEvent ? 'Scroll for Event' : 'Scroll for Events'}</span>
          <ChevronDown size={16} />
        </a>
      </div>
    </section>
  );
}
