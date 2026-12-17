export const WEDDING_DATA = {
  bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  bismillahTranslation: 'In the Name of Allah, the Most Gracious, the Most Merciful',
  hosts: 'Mr. & Mrs. Akhtar Bhutta (Late)',
  inviteLine: 'are delighted to invite you to the Wedding Ceremony of their beloved son',
  groom: {
    name: 'M. Bilal',
    parents: 'S/o Mr. & Mrs. Akhtar Bhutta (Late)',
  },
  bride: {
    name: 'Sana Nazeer',
    parents: 'D/o Mr. & Mrs. Nazeer Hussain',
  },
  dateRange: '01 – 03 January 2027',
  city: 'Lahore, Pakistan',
  // ISO target for countdown (Rasm-e-Hina start, PKT +05:00)
  countdownTarget: '2027-01-01T18:30:00+05:00',
  // Wedding music file in public/wedding-music.mp3
  customMusicUrl: '/wedding-music.mp3?v=4',
  // Full wedding invitation video in public/wedding-invitation.mp4
  invitationVideoUrl: '/wedding-invitation.mp4',
  contacts: [
    { name: 'Arshad Ali', phones: ['03014370342'] },
    { name: 'Ahsan Javaid', phones: ['03036663223'] },
    { name: 'Mohsin Bhutta', phones: ['03201010167'] },
    { name: 'M. AbuBakar', phones: ['03206235743'] },
  ],
  events: [
    {
      id: 'mehndi',
      key: 'mehndi',
      badge: '01 · Evening of Henna & Joy',
      title: 'Rasm-e-Hina',
      subtitle: 'Mehndi Ceremony',
      day: 'Friday',
      date: '1 January 2027',
      isoStart: '20270101T183000',
      isoEnd: '20270101T220000',
      accent: 'mehndi',
      schedule: [
        { label: 'Timings', time: '6:30 PM – 10:00 PM' },
      ],
      venueName: 'Oralia Event Complex',
      venueAddress: 'Raiwind Road, near BNU Adda Plot, Lahore',
      mapsQuery: 'Oralia Event Complex Raiwind Road near BNU Adda Plot Lahore',
    },
    {
      id: 'barat',
      key: 'barat',
      badge: '02 · The Royal Procession',
      title: 'Barat Ceremony',
      subtitle: 'Nikah & Rukhsati',
      day: 'Saturday',
      date: '2 January 2027',
      isoStart: '20270102T120000',
      isoEnd: '20270102T160000',
      accent: 'barat',
      schedule: [
        { label: 'Sehrabandi (at Home)', time: '12:00 PM' },
        { label: 'Departure', time: '12:30 PM' },
        { label: 'Lunch', time: '2:00 PM' },
      ],
      venueName: 'White Palace Marquee',
      venueAddress: 'Along Ring Road, Bhagat Pura, near PSO Pump, Lahore',
      mapsQuery: 'White Palace Marquee Ring Road Bhagat Pura near PSO Pump Lahore',
    },
    {
      id: 'walima',
      key: 'walima',
      badge: '03 · Reception & Blessings',
      title: 'Walima Ceremony',
      subtitle: 'Wedding Reception',
      day: 'Sunday',
      date: '3 January 2027',
      isoStart: '20270103T190000',
      isoEnd: '20270103T220000',
      accent: 'walima',
      schedule: [
        { label: 'Timings', time: '7:00 PM – 10:00 PM' },
        { label: 'Dinner', time: '8:30 PM' },
      ],
      venueName: '7 Star Event Complex',
      venueAddress: 'Near Adda Plot, Lahore',
      mapsQuery: '7 Star Event Complex near Adda Plot Lahore',
    },
  ],
};

/**
 * Resolve which events to display based on URL pathname or ?events= query param.
 * Defaults to all three events (mehndi, barat, walima).
 */
export function getVisibleEvents(allEvents = WEDDING_DATA.events) {
  const params = new URLSearchParams(window.location.search);
  const queryEvents = params.get('events');
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();

  let requested = null;
  if (queryEvents && queryEvents !== 'all') {
    requested = queryEvents
      .toLowerCase()
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  } else if (path && path !== 'all') {
    const aliases = {
      mehndi: ['mehndi'],
      'rasm-e-hina': ['mehndi'],
      barat: ['barat'],
      baraat: ['barat'],
      walima: ['walima'],
      'mehndi-barat': ['mehndi', 'barat'],
      'mehndi-baraat': ['mehndi', 'barat'],
      'barat-walima': ['barat', 'walima'],
      'baraat-walima': ['barat', 'walima'],
    };
    if (aliases[path]) {
      requested = aliases[path];
    }
  }

  if (!requested || requested.length === 0) {
    return allEvents;
  }

  const normalized = requested.map((r) => (r === 'baraat' ? 'barat' : r));
  const filtered = allEvents.filter((ev) => normalized.includes(ev.id));
  return filtered.length > 0 ? filtered : allEvents;
}

/**
 * Generate a downloadable .ics calendar file for an event.
 */
export function downloadCalendarFile(event) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bilal & Sana Wedding//Mehraab Invitation//EN',
    'BEGIN:VEVENT',
    `DTSTART;TZID=Asia/Karachi:${event.isoStart}`,
    `DTEND;TZID=Asia/Karachi:${event.isoEnd}`,
    `SUMMARY:${event.title} — M. Bilal & Sana Nazeer`,
    `DESCRIPTION:${WEDDING_DATA.hosts} invite you to the ${event.title} of M. Bilal & Sana Nazeer.`,
    `LOCATION:${event.venueName}, ${event.venueAddress}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `bilal-sana-${event.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
