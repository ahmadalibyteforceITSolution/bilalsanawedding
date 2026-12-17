import React from 'react';
import { Calendar, Clock, MapPin, Navigation, CalendarPlus, Download, Phone } from 'lucide-react';
import { WEDDING_DATA, downloadCalendarFile } from '../data/wedding';

export default function EventCard({ event, index, onDownloadSingle }) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    event.mapsQuery
  )}`;

  return (
    <article
      className={`event-card event-accent-${event.accent}`}
      style={{ '--stagger': `${index * 120}ms` }}
    >
      {/* Subtle arched top ornament */}
      <div className="event-arch-crown" aria-hidden="true">
        <svg viewBox="0 0 320 34" className="event-crown-svg">
          <path
            d="M 10 32 C 44 30, 68 24, 92 16 C 118 8, 142 6, 160 2 C 178 6, 202 8, 228 16 C 252 24, 276 30, 310 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="160" cy="11" r="2.6" fill="currentColor" />
        </svg>
      </div>

      <span className="event-badge">{event.badge}</span>
      <h3 className="event-title">{event.title}</h3>
      <p className="event-subtitle">{event.subtitle}</p>

      <div className="event-date-pill">
        <Calendar size={15} />
        <span>
          {event.day}, {event.date}
        </span>
      </div>

      {/* Timings Schedule */}
      <div className="event-schedule-box">
        <div className="event-schedule-header">
          <Clock size={14} />
          <span>Program Timings</span>
        </div>
        <ul className="event-schedule-list">
          {event.schedule.map((item) => (
            <li key={item.label} className="event-schedule-row">
              <span className="schedule-label">{item.label}</span>
              <span className="schedule-dots" aria-hidden="true" />
              <span className="schedule-time">{item.time}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Venue */}
      <div className="event-venue-box">
        <div className="event-venue-icon">
          <MapPin size={17} />
        </div>
        <div className="event-venue-text">
          <p className="venue-name">{event.venueName}</p>
          <p className="venue-address">{event.venueAddress}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="event-actions">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary-outline"
        >
          <Navigation size={14} />
          <span>Directions</span>
        </a>
        <button
          type="button"
          className="btn-ghost-gold"
          onClick={() => downloadCalendarFile(event)}
        >
          <CalendarPlus size={14} />
          <span>Save Date</span>
        </button>
      </div>

      {onDownloadSingle && (
        <button
          type="button"
          className="btn-card-download-single"
          onClick={() => onDownloadSingle(event)}
        >
          <Download size={14} />
          <span>Download {event.title} Card</span>
        </button>
      )}

      {/* RSVP / Family Contact Numbers */}
      {WEDDING_DATA.contacts && WEDDING_DATA.contacts.length > 0 && (
        <div className="event-contacts-box">
          <div className="event-contacts-header">
            <Phone size={13} />
            <span>We Look Forward to Welcoming You</span>
          </div>
          <ul className="event-contacts-list">
            {WEDDING_DATA.contacts.map((contact) => (
              <li key={contact.name} className="event-contact-row">
                <span className="event-contact-name">{contact.name}</span>
                <span className="event-contact-phones">
                  {contact.phones.map((phone, pIdx) => (
                    <React.Fragment key={phone}>
                      {pIdx > 0 && <span className="event-contact-sep">, </span>}
                      <a href={`tel:${phone}`} className="event-contact-link">
                        {phone}
                      </a>
                    </React.Fragment>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
