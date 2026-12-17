import React, { useEffect, useRef, useState } from 'react';
import { GatefoldDoorArt, SilkTassel } from './MehraabOrnaments';

export default function GatefoldCover({ isOpen, isOpening, onOpen }) {
  const [pullY, setPullY] = useState(0);
  const dragRef = useRef({ active: false, startY: 0, moved: false });
  const triggeredRef = useRef(false);

  useEffect(() => {
    if (!isOpen && !isOpening) {
      triggeredRef.current = false;
      setPullY(0);
    }
  }, [isOpen, isOpening]);

  if (isOpen) return null;

  const triggerOpen = (offset) => {
    if (triggeredRef.current || isOpening) return;
    triggeredRef.current = true;
    setPullY(offset);
    onOpen();
  };

  const handlePointerDown = (e) => {
    if (triggeredRef.current || isOpening) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, startY: e.clientY, moved: false };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active || triggeredRef.current || isOpening) return;
    const delta = Math.max(0, Math.min(82, e.clientY - dragRef.current.startY));
    if (delta > 6) dragRef.current.moved = true;
    setPullY(delta);
    if (delta >= 52) {
      dragRef.current.active = false;
      triggerOpen(64);
    }
  };

  const handlePointerUp = () => {
    if (!dragRef.current.active) return;
    const wasTap = !dragRef.current.moved || pullY < 18;
    dragRef.current.active = false;
    if (wasTap) {
      triggerOpen(28);
    } else if (pullY >= 34) {
      triggerOpen(64);
    } else {
      setPullY(0);
    }
  };

  return (
    <div
      className={`gatefold-overlay ${isOpening ? 'is-opening' : ''}`}
      role="dialog"
      aria-label="Wedding Invitation Gatefold Cover"
    >
      <div className="gatefold-stage">
        {/* Left Gatefold Door */}
        <div className="gatefold-door gatefold-door-left">
          <div className="paper-grain" />
          <GatefoldDoorArt side="left" />
          <div className="door-edge-shadow left-edge" />
        </div>

        {/* Right Gatefold Door */}
        <div className="gatefold-door gatefold-door-right">
          <div className="paper-grain" />
          <GatefoldDoorArt side="right" />
          <div className="door-edge-shadow right-edge" />
        </div>

        {/* Center vertical seam shadow */}
        <div className={`gatefold-seam ${isOpening ? 'fade-out' : ''}`} />

        {/* Horizontal Gold Silk Cord */}
        <div
          className={`silk-cord-band ${isOpening ? 'untie' : ''}`}
          style={{
            transform: `translateY(${pullY * 0.14}px)`,
          }}
        />

        {/* Interactive Silk Tassel */}
        <button
          type="button"
          className={`tassel-trigger ${isOpening ? 'tassel-release' : ''}`}
          onClick={() => {
            triggerOpen(28);
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label="Pull or tap the silk tassel to open the wedding invitation"
        >
          <SilkTassel pullOffset={pullY} />
        </button>

        {/* Bottom Script Caption & Pull Hint */}
        <div className={`gatefold-footer-caption ${isOpening ? 'fade-out' : ''}`}>
          <p className="gatefold-invited-script">You are invited</p>
          <p className="gatefold-hint">
            <span className="hint-dot" />
            Pull or tap the silk tassel to open
          </p>
        </div>
      </div>
    </div>
  );
}
