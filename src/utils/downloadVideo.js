/**
 * Universal Desktop, Android & iPhone video download helper.
 * - On Desktop & Android: triggers immediate browser download of the MP4 file.
 * - On iPhone/iPad: uses native Share Sheet ("Save Video" to Photos) when available,
 *   or falls back to an in-app preview modal with a direct Save/Download link.
 */
export async function downloadInvitationVideo(
  videoUrl,
  filename = 'bilal-sana-wedding-invitation.mp4'
) {
  if (!videoUrl) return null;

  const ua = navigator.userAgent || '';
  const isIOS = /iPhone|iPad|iPod/i.test(ua);

  // Desktop & Android: stream directly via anchor download so it starts instantly
  if (!isIOS) {
    const link = document.createElement('a');
    link.href = videoUrl;
    link.download = filename;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return { method: 'download', type: 'video', url: videoUrl, filename, isStatic: true };
  }

  // iOS: try native Web Share with File so guests can tap "Save Video" directly to Photos
  if (typeof File !== 'undefined' && navigator.share) {
    try {
      const response = await fetch(videoUrl);
      if (response.ok) {
        const blob = await response.blob();
        const file = new File([blob], filename, { type: 'video/mp4' });
        if (!navigator.canShare || navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: 'M. Bilal & Sana Nazeer — Wedding Invitation',
          });
          return { method: 'share', type: 'video', url: videoUrl, filename, isStatic: true };
        }
      }
    } catch (err) {
      if (err && err.name === 'AbortError') {
        return { method: 'cancelled', type: 'video', url: videoUrl, filename, isStatic: true };
      }
    }
  }

  // Fallback for iOS in-app browsers (WhatsApp/Instagram) without file sharing
  return { method: 'preview', type: 'video', url: videoUrl, filename, isStatic: true };
}
