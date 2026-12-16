import React, { useState } from 'react';
import { Check, Copy, Link2, X } from 'lucide-react';

const PRESET_LINKS = [
  {
    label: 'All Events',
    audience: 'Close family & inner circle',
    path: '/',
    description: 'Rasm-e-Hina + Barat + Walima',
  },
  {
    label: 'Mehndi + Barat',
    audience: 'Relatives & close friends',
    path: '/?events=mehndi,barat',
    description: 'Rasm-e-Hina & Barat Ceremony only',
  },
  {
    label: 'Walima Only',
    audience: 'General guests & colleagues',
    path: '/?events=walima',
    description: 'Walima Ceremony only',
  },
  {
    label: 'Barat + Walima',
    audience: 'Extended family',
    path: '/?events=barat,walima',
    description: 'Barat & Walima Ceremonies',
  },
];

export default function GuestLinksModal({ isOpen, onClose }) {
  const [copiedPath, setCopiedPath] = useState('');

  if (!isOpen) return null;

  const origin = window.location.origin;

  const handleCopy = async (path) => {
    const fullUrl = `${origin}${path}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedPath(path);
      setTimeout(() => setCopiedPath(''), 2000);
    } catch {
      window.prompt('Copy this invitation link:', fullUrl);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <Link2 size={18} />
            <h3>One Card, A Link for Every Guest List</h3>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <p className="modal-intro">
          Share the right link with each guest group — they will only see the ceremonies included on
          their link.
        </p>

        <div className="guest-link-list">
          {PRESET_LINKS.map((item) => {
            const isCopied = copiedPath === item.path;
            return (
              <div className="guest-link-row" key={item.path}>
                <div className="guest-link-info">
                  <div className="guest-link-top">
                    <strong>{item.label}</strong>
                    <span className="guest-link-audience">{item.audience}</span>
                  </div>
                  <span className="guest-link-desc">{item.description}</span>
                </div>
                <button
                  type="button"
                  className={`btn-copy-link ${isCopied ? 'copied' : ''}`}
                  onClick={() => handleCopy(item.path)}
                >
                  {isCopied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{isCopied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
