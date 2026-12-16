import React, { useState } from 'react';
import { CheckCircle2, Heart, Send } from 'lucide-react';
import { WEDDING_DATA } from '../data/wedding';

export default function RsvpSection({ visibleEvents }) {
  const [name, setName] = useState('');
  const [guests, setGuests] = useState('2');
  const [attending, setAttending] = useState('yes');
  const [selectedEvents, setSelectedEvents] = useState(() =>
    visibleEvents.map((e) => e.id)
  );
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleEvent = (id) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);

    if (WEDDING_DATA.rsvpWhatsappNumber) {
      const eventNames = visibleEvents
        .filter((ev) => selectedEvents.includes(ev.id))
        .map((ev) => ev.title)
        .join(', ');
      const text =
        attending === 'yes'
          ? `Assalam-o-Alaikum! RSVP for M. Bilal & Sana Nazeer's Wedding:\nName: ${name}\nGuests: ${guests}\nAttending: ${eventNames || 'All invited events'}${message ? `\nDua/Message: ${message}` : ''}`
          : `Assalam-o-Alaikum! Regretfully unable to attend M. Bilal & Sana Nazeer's Wedding.\nName: ${name}${message ? `\nDua/Message: ${message}` : ''}`;
      window.open(
        `https://wa.me/${WEDDING_DATA.rsvpWhatsappNumber}?text=${encodeURIComponent(text)}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
  };

  return (
    <section className="section-container rsvp-section" id="rsvp">
      <div className="rsvp-card">
        <p className="section-eyebrow">Kindly Respond</p>
        <h2 className="section-title">RSVP &amp; Blessings</h2>
        <p className="section-subtitle">
          Your presence and heartfelt duas mean the world to our family. Please let us know if you
          will be joining us.
        </p>

        {submitted ? (
          <div className="rsvp-success">
            <CheckCircle2 size={36} className="rsvp-success-icon" />
            <h3>JazakAllah Khair, {name}!</h3>
            <p>
              {attending === 'yes'
                ? `We are delighted to welcome you (${guests} ${Number(guests) === 1 ? 'guest' : 'guests'}) to celebrate M. Bilal & Sana Nazeer.`
                : 'Thank you for letting us know. We deeply appreciate your warm duas and blessings.'}
            </p>
            <button
              type="button"
              className="btn-ghost-gold"
              onClick={() => {
                setSubmitted(false);
                setName('');
                setMessage('');
              }}
            >
              Submit Another Response
            </button>
          </div>
        ) : (
          <form className="rsvp-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="guest-name">Your Full Name</label>
                <input
                  id="guest-name"
                  type="text"
                  required
                  placeholder="e.g., Mr. & Mrs. Tariq Mehmood"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-field form-field-small">
                <label htmlFor="guest-count">Guests</label>
                <select
                  id="guest-count"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="attendance-toggle" role="radiogroup" aria-label="Attendance">
              <button
                type="button"
                className={`toggle-pill ${attending === 'yes' ? 'active' : ''}`}
                onClick={() => setAttending('yes')}
              >
                Joyfully Attending
              </button>
              <button
                type="button"
                className={`toggle-pill ${attending === 'no' ? 'active' : ''}`}
                onClick={() => setAttending('no')}
              >
                Regretfully Unable
              </button>
            </div>

            {attending === 'yes' && visibleEvents.length > 1 && (
              <div className="event-checklist">
                <span className="checklist-label">Ceremonies Attending</span>
                <div className="checklist-pills">
                  {visibleEvents.map((ev) => {
                    const checked = selectedEvents.includes(ev.id);
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        className={`check-pill ${checked ? 'checked' : ''}`}
                        onClick={() => toggleEvent(ev.id)}
                      >
                        <Heart size={13} fill={checked ? 'currentColor' : 'none'} />
                        <span>{ev.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="form-field">
              <label htmlFor="guest-message">Duas &amp; Wishes for the Couple (Optional)</label>
              <textarea
                id="guest-message"
                rows={3}
                placeholder="May Allah bless M. Bilal & Sana Nazeer with a lifetime of love and barakah..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-royal-maroon">
              <Send size={15} />
              <span>Confirm RSVP</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
