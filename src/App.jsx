import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, VolumeX, RotateCcw, Share2, Download, Video, Check, X } from 'lucide-react';
import { WEDDING_DATA, getVisibleEvents } from './data/wedding';
import { weddingAudio } from './utils/ambientMusic';
import { downloadInvitationCard } from './utils/downloadCard';
import { downloadInvitationVideo } from './utils/downloadVideo';
import GatefoldCover from './components/GatefoldCover';
import HeroArch from './components/HeroArch';
import Countdown from './components/Countdown';
import EventCard from './components/EventCard';
import GuestLinksModal from './components/GuestLinksModal';
import { GoldDivider } from './components/MehraabOrnaments';

export default function App() {
  const [isOpening, setIsOpening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [linksModalOpen, setLinksModalOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [downloadingVideo, setDownloadingVideo] = useState(false);
  const [videoDownloaded, setVideoDownloaded] = useState(false);
  const [cardPreview, setCardPreview] = useState(null);
  const openingRef = useRef(false);
  const openTimerRef = useRef(null);

  const visibleEvents = useMemo(() => getVisibleEvents(WEDDING_DATA.events), []);

  useEffect(() => {
    const unsubscribe = weddingAudio.subscribe((playing) => {
      setMusicOn(playing);
    });
    weddingAudio.tryAutoplay();
    return () => {
      unsubscribe();
      if (openTimerRef.current) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleOpenGatefold = () => {
    if (openingRef.current || isOpening || isOpen) return;
    openingRef.current = true;
    setIsOpening(true);
    // Start the real MP3 synchronously inside the user tap/pull gesture (required on iOS/Android)
    weddingAudio.start();

    openTimerRef.current = window.setTimeout(() => {
      setIsOpen(true);
      setIsOpening(false);
      openingRef.current = false;
      openTimerRef.current = null;
    }, 1550);
  };

  const handleReplayGatefold = () => {
    if (openTimerRef.current) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    openingRef.current = false;
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIsOpen(false);
    setIsOpening(false);
  };

  const handleToggleMusic = () => {
    weddingAudio.toggle();
  };

  const hasInvitationVideo = Boolean(
    WEDDING_DATA.invitationVideoUrl && visibleEvents.length === 3
  );

  const handleDownloadCard = async (eventsOverride = null) => {
    if (downloading) return;
    setDownloading(true);
    try {
      const targetEvents = Array.isArray(eventsOverride) ? eventsOverride : visibleEvents;
      const result = await downloadInvitationCard(targetEvents);

      if (result && result.method === 'preview') {
        setCardPreview(result);
      } else if (result && result.method !== 'cancelled') {
        setDownloaded(true);
        window.setTimeout(() => setDownloaded(false), 2600);
        if (result.url && !result.isDataUrl && !result.isStatic) {
          window.setTimeout(() => URL.revokeObjectURL(result.url), 10000);
        }
      }
    } finally {
      setDownloading(false);
    }
  };

  const handleDownloadVideo = async () => {
    if (downloadingVideo || !hasInvitationVideo) return;
    setDownloadingVideo(true);
    try {
      const result = await downloadInvitationVideo(
        WEDDING_DATA.invitationVideoUrl,
        'bilal-sana-wedding-invitation.mp4'
      );
      if (result && result.method === 'preview') {
        setCardPreview(result);
      } else if (result && result.method !== 'cancelled') {
        setVideoDownloaded(true);
        window.setTimeout(() => setVideoDownloaded(false), 2600);
      }
    } finally {
      setDownloadingVideo(false);
    }
  };

  const closeCardPreview = () => {
    if (cardPreview?.url && !cardPreview.isDataUrl && !cardPreview.isStatic) {
      URL.revokeObjectURL(cardPreview.url);
    }
    setCardPreview(null);
  };

  return (
    <div className="wedding-shell">
      {/* Interactive Mehraab Silk-Tassel Gatefold Cover */}
      <GatefoldCover
        isOpen={isOpen}
        isOpening={isOpening}
        onOpen={handleOpenGatefold}
      />

      {/* Floating Top Controls (Download Card + Music) */}
      {isOpen && (
        <div className="floating-top-controls">
          <button
            type="button"
            className="floating-music-btn"
            onClick={() => handleDownloadCard()}
            disabled={downloading}
            aria-label="Download wedding invitation card"
            title="Download Invitation Card"
          >
            {downloaded ? <Check size={17} /> : <Download size={17} />}
            <span className="music-label">
              {downloaded ? 'Saved!' : downloading ? 'Saving...' : 'Download Card'}
            </span>
          </button>

          {hasInvitationVideo && (
            <button
              type="button"
              className="floating-music-btn"
              onClick={handleDownloadVideo}
              disabled={downloadingVideo}
              aria-label="Download wedding invitation video"
              title="Download Invitation Video"
            >
              {videoDownloaded ? <Check size={17} /> : <Video size={17} />}
              <span className="music-label">
                {videoDownloaded ? 'Saved!' : downloadingVideo ? 'Saving...' : 'Download Video'}
              </span>
            </button>
          )}

          <button
            type="button"
            className={`floating-music-btn ${musicOn ? 'is-playing' : ''}`}
            data-music-toggle="true"
            onClick={handleToggleMusic}
            aria-label={musicOn ? 'Mute wedding music' : 'Play wedding music'}
            title={musicOn ? 'Mute music' : 'Play music'}
          >
            {musicOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
            <span className="music-label">{musicOn ? 'Music On' : 'Play Music'}</span>
          </button>
        </div>
      )}

      {/* Main Invitation Canvas */}
      <main className={`invitation-main ${isOpen || isOpening ? 'is-revealed' : ''}`}>
        <HeroArch visibleEvents={visibleEvents} />

        <Countdown visibleEvents={visibleEvents} />

        {/* Wedding Ceremonies Section */}
        <section className="section-container events-section" id="events">
          <p className="section-eyebrow">Wedding Itinerary</p>
          <h2 className="section-title">
            {visibleEvents.length === 1 ? 'The Celebration' : 'The Celebrations'}
          </h2>
          <p className="section-subtitle">
            {visibleEvents.length === 3
              ? 'Three cherished celebrations of tradition, joy, and togetherness.'
              : `We warmly look forward to celebrating with you at ${visibleEvents
                  .map((e) => e.title)
                  .join(' & ')}.`}
          </p>

          <div className={`events-grid events-count-${visibleEvents.length}`}>
            {visibleEvents.map((event, idx) => (
              <EventCard
                key={event.id}
                event={event}
                index={idx}
                onDownloadSingle={(ev) => handleDownloadCard([ev])}
              />
            ))}
          </div>

          <GoldDivider />
        </section>

        {/* Footer */}
        <footer className="invitation-footer">
          <p className="footer-monogram">B &amp; S</p>
          <p className="footer-names">M. Bilal &amp; Sana Nazeer · January 2027 · Lahore</p>

          <div className="footer-tools">
            <button
              type="button"
              className="footer-tool-btn"
              onClick={() => handleDownloadCard()}
              disabled={downloading}
            >
              <Download size={14} />
              <span>Download Card</span>
            </button>

            {hasInvitationVideo && (
              <button
                type="button"
                className="footer-tool-btn"
                onClick={handleDownloadVideo}
                disabled={downloadingVideo}
              >
                <Video size={14} />
                <span>Download Video</span>
              </button>
            )}

            <button
              type="button"
              className="footer-tool-btn"
              onClick={handleReplayGatefold}
            >
              <RotateCcw size={14} />
              <span>Replay Gatefold</span>
            </button>

            <button
              type="button"
              className="footer-tool-btn"
              onClick={() => setLinksModalOpen(true)}
            >
              <Share2 size={14} />
              <span>Guest List Links</span>
            </button>
          </div>
        </footer>
      </main>

      <GuestLinksModal
        isOpen={linksModalOpen}
        onClose={() => setLinksModalOpen(false)}
      />

      {/* Universal iPhone / Android / In-App Browser Card Preview & Save Modal */}
      {cardPreview && (
        <div
          className="modal-backdrop"
          onClick={closeCardPreview}
          role="dialog"
          aria-modal="true"
          aria-label="Save Invitation Card"
        >
          <div
            className="modal-card card-preview-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div className="modal-title-group">
                <Download size={18} />
                <h3>Save Invitation Card</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={closeCardPreview}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <p className="modal-intro">
              {cardPreview.type === 'video' ? (
                <>
                  Tap <strong>Download Video</strong> below to save the wedding invitation video on
                  your device.
                </>
              ) : (
                <>
                  Press and hold the card below to <strong>Save to Photos</strong> on iPhone or
                  Android, or tap Download Image.
                </>
              )}
            </p>

            <div className="card-preview-frame">
              {cardPreview.type === 'video' ? (
                <video
                  src={cardPreview.url}
                  controls
                  playsInline
                  className="card-preview-img"
                />
              ) : (
                <img
                  src={cardPreview.url}
                  alt="M. Bilal & Sana Nazeer Wedding Invitation Card"
                  className="card-preview-img"
                />
              )}
            </div>

            <a
              href={cardPreview.url}
              download={cardPreview.filename}
              className="btn-download-card card-preview-btn"
            >
              <Download size={16} />
              <span>{cardPreview.type === 'video' ? 'Download Video' : 'Download Image'}</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
