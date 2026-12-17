import { WEDDING_DATA } from '../data/wedding';

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Generates and downloads a high-resolution (1080x1920) Mehraab luxury wedding
 * invitation card PNG containing the couple details, Dua, visible ceremonies,
 * and RSVP contact numbers.
 */
export async function downloadInvitationCard(visibleEvents = WEDDING_DATA.events) {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // proceed with loaded fonts
    }
  }

  const width = 1080;
  const height = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // 1. Luxury ivory-sandstone background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, '#fbf6ec');
  bgGrad.addColorStop(0.5, '#f6eee0');
  bgGrad.addColorStop(1, '#ede0cb');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle sunlit radial glow behind couple names
  const halo = ctx.createRadialGradient(width / 2, 460, 40, width / 2, 460, 520);
  halo.addColorStop(0, 'rgba(255, 250, 238, 0.94)');
  halo.addColorStop(1, 'rgba(255, 250, 238, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, width, height);

  // 2. Outer double gold frame + corner ornaments
  ctx.strokeStyle = '#b99149';
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, width - 72, height - 72);

  ctx.strokeStyle = 'rgba(185, 145, 73, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(52, 52, width - 104, height - 104);

  // Subtle corner diamond accents
  const drawCornerDiamond = (cx, cy) => {
    ctx.fillStyle = '#b99149';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 7);
    ctx.lineTo(cx + 7, cy);
    ctx.lineTo(cx, cy + 7);
    ctx.lineTo(cx - 7, cy);
    ctx.closePath();
    ctx.fill();
  };
  drawCornerDiamond(52, 52);
  drawCornerDiamond(width - 52, 52);
  drawCornerDiamond(52, height - 52);
  drawCornerDiamond(width - 52, height - 52);

  // 3. Ornate Mughal Scalloped Arch (Mehraab) outline
  const drawArch = (inset, strokeStyle, lineWidth) => {
    const cx = width / 2;
    const topY = 82 + inset;
    const leftX = 88 + inset;
    const rightX = width - 88 - inset;
    const bottomY = height - 82 - inset;

    ctx.beginPath();
    ctx.moveTo(cx, topY);
    ctx.bezierCurveTo(cx - 35, topY + 34, cx - 78, topY + 54, cx - 128, topY + 66);
    ctx.bezierCurveTo(cx - 145, topY + 102, cx - 196, topY + 124, cx - 252, topY + 132);
    ctx.bezierCurveTo(cx - 280, topY + 174, leftX + 20, topY + 200, leftX, topY + 266);
    ctx.lineTo(leftX, bottomY);
    ctx.lineTo(rightX, bottomY);
    ctx.lineTo(rightX, topY + 266);
    ctx.bezierCurveTo(rightX - 20, topY + 200, cx + 280, topY + 174, cx + 252, topY + 132);
    ctx.bezierCurveTo(cx + 196, topY + 124, cx + 145, topY + 102, cx + 128, topY + 66);
    ctx.bezierCurveTo(cx + 78, topY + 54, cx + 35, topY + 34, cx, topY);
    ctx.closePath();

    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  };

  drawArch(0, '#b78d44', 3.2);
  drawArch(14, 'rgba(183, 141, 68, 0.45)', 1.4);

  // Crown finial diamond at arch apex
  ctx.fillStyle = '#b78d44';
  ctx.beginPath();
  ctx.moveTo(width / 2, 58);
  ctx.lineTo(width / 2 + 9, 70);
  ctx.lineTo(width / 2, 82);
  ctx.lineTo(width / 2 - 9, 70);
  ctx.closePath();
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // 4. Bismillah
  ctx.fillStyle = '#8f6a2d';
  ctx.font = '400 34px "Amiri", Georgia, serif';
  ctx.fillText(WEDDING_DATA.bismillah, width / 2, 198);

  // 5. Hosts & invitation line
  ctx.fillStyle = '#6d1828';
  ctx.font = '700 26px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(WEDDING_DATA.hosts.toUpperCase(), width / 2, 256);

  ctx.fillStyle = '#6c5746';
  ctx.font = 'italic 400 24px "Cormorant Garamond", Georgia, serif';
  const inviteLines = wrapText(ctx, WEDDING_DATA.inviteLine, 680);
  inviteLines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, 294 + idx * 30);
  });

  // 6. Couple Names
  ctx.fillStyle = '#6d1828';
  ctx.font = '400 98px "Great Vibes", "Cormorant Garamond", Georgia, serif';
  ctx.fillText(WEDDING_DATA.groom.name, width / 2, 404);

  ctx.fillStyle = '#8b6629';
  ctx.font = 'italic 600 24px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('WITH', width / 2, 464);

  ctx.fillStyle = '#6d1828';
  ctx.font = '400 98px "Great Vibes", "Cormorant Garamond", Georgia, serif';
  ctx.fillText(WEDDING_DATA.bride.name, width / 2, 532);

  ctx.fillStyle = '#6c5746';
  ctx.font = '500 23px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`(${WEDDING_DATA.bride.parents})`, width / 2, 588);

  // 7. Blessing / Dua inside header
  ctx.fillStyle = '#8f6a2d';
  ctx.font = '400 28px "Amiri", Georgia, serif';
  ctx.fillText(
    'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    width / 2,
    638
  );

  ctx.fillStyle = '#6c5746';
  ctx.font = 'italic 400 19px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(
    '“May Allah bless both of you, shower His blessings upon you, and unite you in goodness.”',
    width / 2,
    674
  );

  // Gold horizontal divider with center diamond
  const drawDivider = (y) => {
    ctx.strokeStyle = 'rgba(183, 141, 68, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(220, y);
    ctx.lineTo(width / 2 - 22, y);
    ctx.moveTo(width / 2 + 22, y);
    ctx.lineTo(width - 220, y);
    ctx.stroke();

    ctx.fillStyle = '#6d1828';
    ctx.beginPath();
    ctx.moveTo(width / 2, y - 7);
    ctx.lineTo(width / 2 + 7, y);
    ctx.lineTo(width / 2, y + 7);
    ctx.lineTo(width / 2 - 7, y);
    ctx.closePath();
    ctx.fill();
  };

  drawDivider(708);

  // 8. Events Section
  const eventsCount = visibleEvents.length;
  const cardWidth = 780;
  const cardX = (width - cardWidth) / 2;

  const cardHeight = eventsCount === 3 ? 236 : eventsCount === 2 ? 296 : 340;
  const cardGap = eventsCount === 3 ? 20 : 32;
  const totalEventsHeight = eventsCount * cardHeight + (eventsCount - 1) * cardGap;
  const availableTop = 732;
  const availableBottom = 1500;
  const startY = Math.round(
    availableTop + Math.max(0, (availableBottom - availableTop - totalEventsHeight) / 2)
  );

  visibleEvents.forEach((ev, idx) => {
    const y = startY + idx * (cardHeight + cardGap);

    // Soft ivory card panel with top maroon accent bar
    ctx.fillStyle = 'rgba(255, 253, 248, 0.92)';
    ctx.strokeStyle = 'rgba(183, 141, 68, 0.48)';
    ctx.lineWidth = 1.8;
    drawRoundedRect(ctx, cardX, y, cardWidth, cardHeight, 22);
    ctx.fill();
    ctx.stroke();

    // Decorative top accent line inside card
    ctx.strokeStyle = 'rgba(109, 24, 40, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 90, y + 12);
    ctx.lineTo(width / 2 + 90, y + 12);
    ctx.stroke();

    // Event Title & Date
    ctx.fillStyle = '#6d1828';
    ctx.font = `700 ${eventsCount === 3 ? 36 : 42}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText(ev.title, width / 2, y + (eventsCount === 3 ? 44 : 54));

    ctx.fillStyle = '#8b6629';
    ctx.font = `600 ${eventsCount === 3 ? 19 : 21}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText(
      `${ev.day.toUpperCase()}, ${ev.date.toUpperCase()}`,
      width / 2,
      y + (eventsCount === 3 ? 78 : 94)
    );

    // Schedule line(s)
    const scheduleStr = ev.schedule.map((s) => `${s.label}: ${s.time}`).join('   •   ');
    ctx.fillStyle = '#3b2a1e';
    ctx.font = `500 ${eventsCount === 3 ? 19 : 21}px "Plus Jakarta Sans", sans-serif`;
    const schedLines = wrapText(ctx, scheduleStr, cardWidth - 64);
    let cursorY = y + (eventsCount === 3 ? 116 : 144);
    schedLines.forEach((line) => {
      ctx.fillText(line, width / 2, cursorY);
      cursorY += eventsCount === 3 ? 26 : 30;
    });

    // Venue name & address
    ctx.fillStyle = '#6d1828';
    ctx.font = `700 ${eventsCount === 3 ? 23 : 26}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText(ev.venueName, width / 2, y + cardHeight - (eventsCount === 3 ? 52 : 66));

    ctx.fillStyle = '#6c5746';
    ctx.font = `400 ${eventsCount === 3 ? 18 : 20}px "Plus Jakarta Sans", sans-serif`;
    const addrLines = wrapText(ctx, ev.venueAddress, cardWidth - 70);
    addrLines.slice(0, 2).forEach((line, aIdx) => {
      ctx.fillText(line, width / 2, y + cardHeight - (eventsCount === 3 ? 26 : 34) + aIdx * 22);
    });
  });

  // 9. RSVP / Family Contact Numbers Box
  const contacts = WEDDING_DATA.contacts || [];
  if (contacts.length > 0) {
    const contactBoxY = 1522;
    const contactBoxH = 198;

    ctx.fillStyle = 'rgba(255, 252, 245, 0.9)';
    ctx.strokeStyle = 'rgba(183, 141, 68, 0.52)';
    ctx.lineWidth = 1.6;
    drawRoundedRect(ctx, cardX, contactBoxY, cardWidth, contactBoxH, 20);
    ctx.fill();
    ctx.stroke();

    // Header pill label
    ctx.fillStyle = '#8b6629';
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('RSVP & CONTACT', width / 2, contactBoxY + 30);

    // Subtle divider below header
    ctx.strokeStyle = 'rgba(183, 141, 68, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cardX + 44, contactBoxY + 48);
    ctx.lineTo(cardX + cardWidth - 44, contactBoxY + 48);
    ctx.stroke();

    // 2x2 Grid of contacts
    const colCenters = [cardX + cardWidth * 0.26, cardX + cardWidth * 0.74];
    const rowBaseY = [contactBoxY + 86, contactBoxY + 150];

    contacts.slice(0, 4).forEach((contact, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = colCenters[col];
      const cy = rowBaseY[row];

      ctx.fillStyle = '#6d1828';
      ctx.font = '700 22px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(contact.name, cx, cy);

      ctx.fillStyle = '#3b2a1e';
      ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(contact.phones.join(', '), cx, cy + 25);
    });
  }

  // 10. Footer Blessing
  drawDivider(1748);
  ctx.fillStyle = '#8f6a2d';
  ctx.font = '500 24px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(
    'With love & prayers — The Family of Mr. & Mrs. Akhtar Bhutta (Late)',
    width / 2,
    1788
  );

  // Convert canvas to PNG Blob for universal Android, iPhone & Desktop support
  const suffix =
    visibleEvents.length === 3
      ? 'all-events'
      : visibleEvents.map((e) => e.id).join('-');
  const filename = `bilal-sana-wedding-${suffix}.png`;

  const blob = await new Promise((resolve) =>
    canvas.toBlob((b) => resolve(b), 'image/png', 1.0)
  );

  if (!blob) {
    const dataUrl = canvas.toDataURL('image/png', 1.0);
    return { method: 'preview', url: dataUrl, filename, isDataUrl: true };
  }

  const objectUrl = URL.createObjectURL(blob);
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '');

  // On iPhone & Android: use native Share Sheet (includes "Save Image" to Photos on iOS & Android)
  if (isMobile && typeof File !== 'undefined' && navigator.share) {
    try {
      const file = new File([blob], filename, { type: 'image/png' });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'M. Bilal & Sana Nazeer — Wedding Invitation',
        });
        return { method: 'share', url: objectUrl, filename };
      }
    } catch (err) {
      if (err && err.name === 'AbortError') {
        return { method: 'cancelled', url: objectUrl, filename };
      }
    }
  }

  // On Android (non-share browsers) or Desktop: trigger Blob file download
  if (!/iPhone|iPad|iPod/i.test(navigator.userAgent || '')) {
    const link = document.createElement('a');
    link.download = filename;
    link.href = objectUrl;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return { method: 'download', url: objectUrl, filename, blob };
  }

  // Fallback for iOS browsers without Web Share (e.g. WhatsApp/Instagram in-app browser)
  return { method: 'preview', url: objectUrl, filename, blob };
}
