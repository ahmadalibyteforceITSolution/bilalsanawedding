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

/**
 * Generates and downloads a high-resolution (1080x1920) Mehraab luxury wedding
 * invitation card PNG containing the couple details and visible ceremonies.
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
  const halo = ctx.createRadialGradient(width / 2, 520, 40, width / 2, 520, 520);
  halo.addColorStop(0, 'rgba(255, 250, 238, 0.92)');
  halo.addColorStop(1, 'rgba(255, 250, 238, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, width, height);

  // 2. Outer double gold frame
  ctx.strokeStyle = '#b99149';
  ctx.lineWidth = 3;
  ctx.strokeRect(38, 38, width - 76, height - 76);

  ctx.strokeStyle = 'rgba(185, 145, 73, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(54, 54, width - 108, height - 108);

  // 3. Ornate Mughal Scalloped Arch (Mehraab) outline
  const drawArch = (inset, strokeStyle, lineWidth) => {
    const cx = width / 2;
    const topY = 92 + inset;
    const leftX = 96 + inset;
    const rightX = width - 96 - inset;
    const bottomY = height - 92 - inset;

    ctx.beginPath();
    ctx.moveTo(cx, topY);
    ctx.bezierCurveTo(cx - 35, topY + 38, cx - 78, topY + 60, cx - 128, topY + 72);
    ctx.bezierCurveTo(cx - 145, topY + 112, cx - 196, topY + 136, cx - 252, topY + 144);
    ctx.bezierCurveTo(cx - 280, topY + 188, leftX + 20, topY + 216, leftX, topY + 286);
    ctx.lineTo(leftX, bottomY);
    ctx.lineTo(rightX, bottomY);
    ctx.lineTo(rightX, topY + 286);
    ctx.bezierCurveTo(rightX - 20, topY + 216, cx + 280, topY + 188, cx + 252, topY + 144);
    ctx.bezierCurveTo(cx + 196, topY + 136, cx + 145, topY + 112, cx + 128, topY + 72);
    ctx.bezierCurveTo(cx + 78, topY + 60, cx + 35, topY + 38, cx, topY);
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
  ctx.moveTo(width / 2, 66);
  ctx.lineTo(width / 2 + 9, 78);
  ctx.lineTo(width / 2, 90);
  ctx.lineTo(width / 2 - 9, 78);
  ctx.closePath();
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // 4. Bismillah
  ctx.fillStyle = '#8f6a2d';
  ctx.font = '400 36px "Amiri", Georgia, serif';
  ctx.fillText(WEDDING_DATA.bismillah, width / 2, 232);

  // 5. Hosts & invitation line
  ctx.fillStyle = '#6d1828';
  ctx.font = '700 28px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(WEDDING_DATA.hosts.toUpperCase(), width / 2, 304);

  ctx.fillStyle = '#6c5746';
  ctx.font = 'italic 400 26px "Cormorant Garamond", Georgia, serif';
  const inviteLines = wrapText(ctx, WEDDING_DATA.inviteLine, 680);
  inviteLines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, 350 + idx * 34);
  });

  // 6. Couple Names
  ctx.fillStyle = '#6d1828';
  ctx.font = '400 106px "Great Vibes", "Cormorant Garamond", Georgia, serif';
  ctx.fillText(WEDDING_DATA.groom.name, width / 2, 478);

  ctx.fillStyle = '#8b6629';
  ctx.font = 'italic 600 26px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('WITH', width / 2, 548);

  ctx.fillStyle = '#6d1828';
  ctx.font = '400 106px "Great Vibes", "Cormorant Garamond", Georgia, serif';
  ctx.fillText(WEDDING_DATA.bride.name, width / 2, 626);

  ctx.fillStyle = '#6c5746';
  ctx.font = '500 25px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`(${WEDDING_DATA.bride.parents})`, width / 2, 694);

  // Gold horizontal divider with center diamond
  const drawDivider = (y) => {
    ctx.strokeStyle = 'rgba(183, 141, 68, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(240, y);
    ctx.lineTo(width / 2 - 22, y);
    ctx.moveTo(width / 2 + 22, y);
    ctx.lineTo(width - 240, y);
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

  drawDivider(746);

  // 7. Events Section
  const eventsCount = visibleEvents.length;
  const startY = eventsCount === 1 ? 940 : eventsCount === 2 ? 860 : 792;
  const cardHeight = eventsCount === 3 ? 286 : 330;
  const cardGap = eventsCount === 3 ? 28 : 38;
  const cardWidth = 760;
  const cardX = (width - cardWidth) / 2;

  visibleEvents.forEach((ev, idx) => {
    const y = startY + idx * (cardHeight + cardGap);

    // Soft ivory card panel
    ctx.fillStyle = 'rgba(255, 253, 248, 0.88)';
    ctx.strokeStyle = 'rgba(183, 141, 68, 0.42)';
    ctx.lineWidth = 1.8;

    const r = 24;
    ctx.beginPath();
    ctx.moveTo(cardX + r, y);
    ctx.lineTo(cardX + cardWidth - r, y);
    ctx.quadraticCurveTo(cardX + cardWidth, y, cardX + cardWidth, y + r);
    ctx.lineTo(cardX + cardWidth, y + cardHeight - r);
    ctx.quadraticCurveTo(cardX + cardWidth, y + cardHeight, cardX + cardWidth - r, y + cardHeight);
    ctx.lineTo(cardX + r, y + cardHeight);
    ctx.quadraticCurveTo(cardX, y + cardHeight, cardX, y + cardHeight - r);
    ctx.lineTo(cardX, y + r);
    ctx.quadraticCurveTo(cardX, y, cardX + r, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Event Title & Date
    ctx.fillStyle = '#6d1828';
    ctx.font = '700 40px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(ev.title, width / 2, y + 48);

    ctx.fillStyle = '#8b6629';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${ev.day.toUpperCase()}, ${ev.date.toUpperCase()}`, width / 2, y + 88);

    // Schedule line(s)
    const scheduleStr = ev.schedule.map((s) => `${s.label}: ${s.time}`).join('   •   ');
    ctx.fillStyle = '#3b2a1e';
    ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
    const schedLines = wrapText(ctx, scheduleStr, cardWidth - 64);
    let cursorY = y + 136;
    schedLines.forEach((line) => {
      ctx.fillText(line, width / 2, cursorY);
      cursorY += 32;
    });

    // Venue name & address
    ctx.fillStyle = '#6d1828';
    ctx.font = '700 25px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(ev.venueName, width / 2, y + cardHeight - 64);

    ctx.fillStyle = '#6c5746';
    ctx.font = '400 20px "Plus Jakarta Sans", sans-serif';
    const addrLines = wrapText(ctx, ev.venueAddress, cardWidth - 70);
    addrLines.slice(0, 2).forEach((line, aIdx) => {
      ctx.fillText(line, width / 2, y + cardHeight - 32 + aIdx * 24);
    });
  });

  // 8. Footer Blessing
  drawDivider(1740);
  ctx.fillStyle = '#8f6a2d';
  ctx.font = '400 26px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(
    'With love & prayers — The Family of Mr. & Mrs. Akhtar Bhutta (Late)',
    width / 2,
    1786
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
      // If user explicitly cancelled the share sheet, don't force an error
      if (err && err.name === 'AbortError') {
        return { method: 'cancelled', url: objectUrl, filename };
      }
      // Otherwise fall through to preview modal / direct download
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
