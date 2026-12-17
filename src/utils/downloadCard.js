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

function createCarvedTilePattern(ctx) {
  const tile = document.createElement('canvas');
  tile.width = 72;
  tile.height = 72;
  const t = tile.getContext('2d');

  // 8-point subtle arabesque star matching MarbleArchArtwork
  t.strokeStyle = 'rgba(161, 132, 93, 0.36)';
  t.lineWidth = 1.2;
  t.beginPath();
  t.moveTo(36, 6);
  t.lineTo(45, 27);
  t.lineTo(66, 36);
  t.lineTo(45, 45);
  t.lineTo(36, 66);
  t.lineTo(27, 45);
  t.lineTo(6, 36);
  t.lineTo(27, 27);
  t.closePath();
  t.stroke();

  t.strokeStyle = 'rgba(158, 127, 85, 0.32)';
  t.lineWidth = 1.1;
  t.beginPath();
  t.arc(36, 36, 6.5, 0, Math.PI * 2);
  t.stroke();

  t.beginPath();
  t.arc(0, 0, 4.5, 0, Math.PI * 2);
  t.stroke();
  t.beginPath();
  t.arc(72, 72, 4.5, 0, Math.PI * 2);
  t.stroke();

  return ctx.createPattern(tile, 'repeat');
}

function buildArchPath(ctx, width, height, inset = 0) {
  const cx = width / 2;
  const topY = 78 + inset;
  const leftX = 82 + inset;
  const rightX = width - 82 - inset;
  const bottomY = height - 46 - inset;

  ctx.beginPath();
  ctx.moveTo(cx, topY);
  ctx.bezierCurveTo(cx - 34, topY + 40, cx - 76, topY + 64, cx - 126, topY + 74);
  ctx.bezierCurveTo(cx - 144, topY + 116, cx - 196, topY + 138, cx - 252, topY + 146);
  ctx.bezierCurveTo(cx - 280, topY + 190, leftX + 22, topY + 218, leftX, topY + 286);
  ctx.lineTo(leftX, bottomY);
  ctx.lineTo(rightX, bottomY);
  ctx.lineTo(rightX, topY + 286);
  ctx.bezierCurveTo(rightX - 22, topY + 218, cx + 280, topY + 190, cx + 252, topY + 146);
  ctx.bezierCurveTo(cx + 196, topY + 138, cx + 144, topY + 116, cx + 126, topY + 74);
  ctx.bezierCurveTo(cx + 76, topY + 64, cx + 34, topY + 40, cx, topY);
  ctx.closePath();
}

/**
 * Generates and downloads a high-resolution Mehraab luxury wedding invitation
 * card PNG styled to match the HeroArch artwork, with dynamic height so there
 * is zero extra empty whitespace for 1, 2, or 3 events.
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
  const cardWidth = 784;
  const cardX = (width - cardWidth) / 2;

  // Measure dynamic card heights for each event so there are zero extra gaps
  const measureCanvas = document.createElement('canvas');
  const mctx = measureCanvas.getContext('2d');

  const eventLayouts = visibleEvents.map((ev) => {
    mctx.font = '400 20px "Plus Jakarta Sans", sans-serif';
    const addrLines = wrapText(mctx, ev.venueAddress, cardWidth - 88).slice(0, 2);
    const scheduleCount = ev.schedule.length;
    // Title + Date + Schedule rows + Venue + Address + balanced padding
    const h = 114 + scheduleCount * 38 + 26 + 34 + addrLines.length * 26 + 32;
    return { ev, addrLines, height: h };
  });

  const contacts = WEDDING_DATA.contacts || [];
  const headerBottomY = 716;
  const eventGap = 24;
  const totalEventsH =
    eventLayouts.reduce((sum, item) => sum + item.height, 0) +
    Math.max(0, eventLayouts.length - 1) * eventGap;

  const eventsStartY = headerBottomY + 28;
  const contactBoxY = eventsStartY + totalEventsH + 26;
  const contactBoxH = contacts.length > 0 ? 196 : 0;
  const footerDividerY = contactBoxY + contactBoxH + (contacts.length > 0 ? 32 : 14);
  const footerTextY = footerDividerY + 42;
  const height = footerTextY + 92;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // 1. Carved ivory-sandstone outer frame (matching HeroArch)
  const frameGrad = ctx.createLinearGradient(0, 0, width, height);
  frameGrad.addColorStop(0, '#e3d3bc');
  frameGrad.addColorStop(0.5, '#d4bfa2');
  frameGrad.addColorStop(1, '#c1a784');
  ctx.fillStyle = frameGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle arabesque carved jali tile pattern on outer spandrels
  const pattern = createCarvedTilePattern(ctx);
  if (pattern) {
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, width, height);
  }

  // Outer carved molding frame
  ctx.strokeStyle = 'rgba(154, 122, 76, 0.55)';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(24, 24, width - 48, height - 48);

  ctx.strokeStyle = 'rgba(247, 236, 214, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(34, 34, width - 68, height - 68);

  // 2. Inside the scalloped Mughal arch: sunlit ivory-to-champagne gradient
  ctx.save();
  buildArchPath(ctx, width, height, 0);
  ctx.clip();

  const innerGrad = ctx.createLinearGradient(0, 80, 0, height - 40);
  innerGrad.addColorStop(0, '#fffdf8');
  innerGrad.addColorStop(0.55, '#fbf4e6');
  innerGrad.addColorStop(0.84, '#f6e5c5');
  innerGrad.addColorStop(1, '#eed1a3');
  ctx.fillStyle = innerGrad;
  ctx.fillRect(0, 0, width, height);

  // Soft sunlit glow behind couple names
  const halo = ctx.createRadialGradient(width / 2, 430, 30, width / 2, 430, 460);
  halo.addColorStop(0, 'rgba(255, 253, 246, 0.95)');
  halo.addColorStop(1, 'rgba(255, 253, 246, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  // 3. Double gold Mughal arch border
  const goldGrad = ctx.createLinearGradient(0, 60, width, height);
  goldGrad.addColorStop(0, '#d9b672');
  goldGrad.addColorStop(0.5, '#a77f3c');
  goldGrad.addColorStop(1, '#e5c88a');

  buildArchPath(ctx, width, height, 0);
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 4;
  ctx.stroke();

  buildArchPath(ctx, width, height, 12);
  ctx.strokeStyle = 'rgba(183, 141, 68, 0.42)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Golden teardrop finial at arch apex (matching HeroArch)
  ctx.fillStyle = '#b48a42';
  ctx.beginPath();
  ctx.moveTo(width / 2, 42);
  ctx.quadraticCurveTo(width / 2 + 9, 60, width / 2, 78);
  ctx.quadraticCurveTo(width / 2 - 9, 60, width / 2, 42);
  ctx.closePath();
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // 4. Bismillah
  ctx.fillStyle = '#8f6a2d';
  ctx.font = '400 38px "Amiri", Georgia, serif';
  ctx.fillText(WEDDING_DATA.bismillah, width / 2, 198);

  // 5. Hosts & invitation line
  ctx.fillStyle = '#6d1828';
  ctx.font = '700 28px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(WEDDING_DATA.hosts.toUpperCase(), width / 2, 256);

  ctx.fillStyle = '#6c5746';
  ctx.font = 'italic 400 25px "Cormorant Garamond", Georgia, serif';
  const inviteLines = wrapText(ctx, WEDDING_DATA.inviteLine, 660);
  inviteLines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, 296 + idx * 32);
  });

  // 6. Couple Names
  ctx.fillStyle = '#6d1828';
  ctx.font = '400 108px "Great Vibes", "Cormorant Garamond", Georgia, serif';
  ctx.fillText(WEDDING_DATA.groom.name, width / 2, 408);

  ctx.fillStyle = '#8b6629';
  ctx.font = 'italic 600 24px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('WITH', width / 2, 470);

  ctx.fillStyle = '#6d1828';
  ctx.font = '400 108px "Great Vibes", "Cormorant Garamond", Georgia, serif';
  ctx.fillText(WEDDING_DATA.bride.name, width / 2, 540);

  ctx.fillStyle = '#6c5746';
  ctx.font = '500 24px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`(${WEDDING_DATA.bride.parents})`, width / 2, 598);

  // 7. Blessing / Dua inside header
  ctx.fillStyle = '#8f6a2d';
  ctx.font = '400 30px "Amiri", Georgia, serif';
  ctx.fillText(
    'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    width / 2,
    648
  );

  ctx.fillStyle = '#5c4738';
  ctx.font = 'italic 400 21px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(
    '“May Allah bless both of you, shower His blessings upon you, and unite you in goodness.”',
    width / 2,
    684
  );

  // Gold horizontal divider with center diamond
  const drawDivider = (y) => {
    ctx.strokeStyle = 'rgba(183, 141, 68, 0.58)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(210, y);
    ctx.lineTo(width / 2 - 22, y);
    ctx.moveTo(width / 2 + 22, y);
    ctx.lineTo(width - 210, y);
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

  drawDivider(headerBottomY);

  // 8. Event Cards (tightly sized, structured dotted-leader schedule rows)
  let currentY = eventsStartY;
  eventLayouts.forEach(({ ev, addrLines, height: cardH }) => {
    const y = currentY;

    // Soft ivory card panel
    ctx.fillStyle = 'rgba(255, 253, 248, 0.94)';
    ctx.strokeStyle = 'rgba(183, 141, 68, 0.54)';
    ctx.lineWidth = 1.8;
    drawRoundedRect(ctx, cardX, y, cardWidth, cardH, 22);
    ctx.fill();
    ctx.stroke();

    // Subtle royal maroon top bar accent
    ctx.strokeStyle = 'rgba(109, 24, 40, 0.28)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 72, y + 14);
    ctx.lineTo(width / 2 + 72, y + 14);
    ctx.stroke();

    // Event Title
    ctx.textAlign = 'center';
    ctx.fillStyle = '#6d1828';
    ctx.font = '700 42px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(ev.title, width / 2, y + 52);

    // Day & Date
    ctx.fillStyle = '#8b6629';
    ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${ev.day.toUpperCase()}, ${ev.date.toUpperCase()}`, width / 2, y + 88);

    // Schedule rows (clean label .... time rows so nothing wraps awkwardly)
    const rowLeft = cardX + 64;
    const rowRight = cardX + cardWidth - 64;
    let rowY = y + 132;

    ev.schedule.forEach((item) => {
      ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
      const labelW = ctx.measureText(item.label).width;
      ctx.font = '700 21px "Plus Jakarta Sans", sans-serif';
      const timeW = ctx.measureText(item.time).width;

      // Label (left)
      ctx.textAlign = 'left';
      ctx.fillStyle = '#5c4738';
      ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(item.label, rowLeft, rowY);

      // Time (right)
      ctx.textAlign = 'right';
      ctx.fillStyle = '#2d1c12';
      ctx.font = '700 21px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(item.time, rowRight, rowY);

      // Dotted leader between label and time
      const dotsStart = rowLeft + labelW + 14;
      const dotsEnd = rowRight - timeW - 14;
      if (dotsEnd > dotsStart + 10) {
        ctx.save();
        ctx.strokeStyle = 'rgba(167, 127, 60, 0.45)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([3, 6]);
        ctx.beginPath();
        ctx.moveTo(dotsStart, rowY + 4);
        ctx.lineTo(dotsEnd, rowY + 4);
        ctx.stroke();
        ctx.restore();
      }

      rowY += 38;
    });

    // Subtle divider above venue
    const venueDividerY = rowY - 10;
    ctx.strokeStyle = 'rgba(183, 141, 68, 0.24)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cardX + 64, venueDividerY);
    ctx.lineTo(cardX + cardWidth - 64, venueDividerY);
    ctx.stroke();

    // Venue name & address
    ctx.textAlign = 'center';
    ctx.fillStyle = '#6d1828';
    ctx.font = '700 27px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(ev.venueName, width / 2, venueDividerY + 30);

    ctx.fillStyle = '#6c5746';
    ctx.font = '400 20px "Plus Jakarta Sans", sans-serif';
    addrLines.forEach((line, aIdx) => {
      ctx.fillText(line, width / 2, venueDividerY + 62 + aIdx * 26);
    });

    currentY += cardH + eventGap;
  });

  // 9. RSVP / Family Contact Numbers Box
  if (contacts.length > 0) {
    ctx.fillStyle = 'rgba(255, 252, 245, 0.94)';
    ctx.strokeStyle = 'rgba(183, 141, 68, 0.54)';
    ctx.lineWidth = 1.8;
    drawRoundedRect(ctx, cardX, contactBoxY, cardWidth, contactBoxH, 20);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#8b6629';
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('RSVP & CONTACT', width / 2, contactBoxY + 30);

    ctx.strokeStyle = 'rgba(183, 141, 68, 0.32)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cardX + 52, contactBoxY + 48);
    ctx.lineTo(cardX + cardWidth - 52, contactBoxY + 48);
    ctx.stroke();

    const colCenters = [cardX + cardWidth * 0.26, cardX + cardWidth * 0.74];
    const rowBaseY = [contactBoxY + 86, contactBoxY + 148];

    contacts.slice(0, 4).forEach((contact, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = colCenters[col];
      const cy = rowBaseY[row];

      ctx.fillStyle = '#6d1828';
      ctx.font = '700 24px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(contact.name, cx, cy);

      ctx.fillStyle = '#2d1c12';
      ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(contact.phones.join(', '), cx, cy + 26);
    });
  }

  // 10. Footer Blessing
  drawDivider(footerDividerY);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#6d1828';
  ctx.font = '600 24px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(
    'With love & prayers — The Family of Mr. & Mrs. Akhtar Bhutta (Late)',
    width / 2,
    footerTextY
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
