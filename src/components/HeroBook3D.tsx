import React, { useEffect, useRef } from 'react';
import { ANSWER_FASTER_COVER } from '../data/covers';
import { BrandMark } from './BrandMark';

/**
 * Interactive CSS-3D hero book (Message 09).
 * Four physical faces only: front cover (existing art, untouched), spine,
 * page block edge, and back cover (existing book texts, no new claims).
 * No library, no WebGL: transform / perspective / preserve-3d only.
 */

const THICKNESS = 28; // px, proportional to the hero width (198–286px)
const HALF = THICKNESS / 2;
const MAX_TILT = 12; // degrees, hard cap for pointer tilt
const BREATH_DEG = 2; // idle breathing amplitude
const IDLE_MS = 3000; // breathing resumes after this long without interaction

interface HeroBook3DProps {
  /** Light parallax for the orbit rings behind the book (px offsets). */
  onParallax?: (x: number, y: number) => void;
}

export const HeroBook3D: React.FC<HeroBook3DProps> = ({ onParallax }) => {
  const sceneRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  const state = useRef({
    flipped: false,
    angle: 0, // current rotateY (deg)
    targetAngle: 0, // resting rotateY (0 front / 180 back, plus keyboard offset)
    tiltX: 0,
    tiltY: 0,
    targetTiltX: 0,
    targetTiltY: 0,
    dragging: false,
    dragStartX: 0,
    dragStartAngle: 0,
    dragMoved: 0,
    hovering: false,
    focused: false,
    lastInteraction: 0,
    lastTapAt: 0,
    lastTapX: 0,
    lastTapY: 0,
    reduced: false,
    visible: true,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const s = state.current;
    s.reduced = mq.matches;
    s.lastInteraction = performance.now();
    const onMq = (e: MediaQueryListEvent) => {
      s.reduced = e.matches;
      if (e.matches) {
        s.targetTiltX = 0;
        s.targetTiltY = 0;
      }
    };
    mq.addEventListener('change', onMq);

    const io = new IntersectionObserver(
      (entries) => {
        s.visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    if (sceneRef.current) io.observe(sceneRef.current);

    let raf = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const book = bookRef.current;
      if (!book || !s.visible) return;

      const idle = !s.dragging && !s.hovering && !s.focused && now - s.lastInteraction > IDLE_MS;
      let breathY = 0;
      let breathX = 0;
      if (idle && !s.reduced) {
        const t = now / 1000;
        breathY = Math.sin(t * 0.55) * BREATH_DEG;
        breathX = Math.sin(t * 0.55 + Math.PI / 2) * (BREATH_DEG / 2);
      }

      if (s.reduced) {
        // Static: snap to resting angle, no tilt, no breathing, no easing.
        s.angle = s.targetAngle;
        s.tiltX = 0;
        s.tiltY = 0;
      } else if (s.dragging) {
        s.angle += (s.targetAngle - s.angle) * 0.35;
        s.tiltX += (s.targetTiltX - s.tiltX) * 0.12;
        s.tiltY += (s.targetTiltY - s.tiltY) * 0.12;
      } else {
        // Slow, soft return to the resting position after release / flip.
        s.angle += (s.targetAngle - s.angle) * 0.055;
        if (Math.abs(s.targetAngle - s.angle) < 0.01) s.angle = s.targetAngle;
        s.tiltX += (s.targetTiltX - s.tiltX) * 0.08;
        s.tiltY += (s.targetTiltY - s.tiltY) * 0.08;
      }

      const ry = s.angle + (s.dragging || s.hovering ? s.tiltY : breathY);
      const rx = s.dragging || s.hovering ? s.tiltX : breathX;
      book.style.transform = `rotateY(${ry.toFixed(3)}deg) rotateX(${rx.toFixed(3)}deg)`;

      const shadow = shadowRef.current;
      if (shadow) {
        // Shadow drifts opposite the tilt.
        const sx = -(s.tiltY * 1.6 + breathY * 2);
        const sy = s.tiltX * 1.2;
        shadow.style.transform = `translate(calc(-50% + ${sx.toFixed(2)}px), ${sy.toFixed(2)}px)`;
      }
      onParallax?.(-(s.tiltY * 0.9 + breathY * 1.4), s.tiltX * 0.7 - breathX * 1.2);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener('change', onMq);
      io.disconnect();
    };
    // onParallax is a stable ref-writer from the parent.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const touch = () => {
    state.current.lastInteraction = performance.now();
  };

  const flip = () => {
    const s = state.current;
    s.flipped = !s.flipped;
    s.targetAngle = s.flipped ? 180 : 0;
    touch();
    sceneRef.current?.setAttribute('aria-pressed', String(s.flipped));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    s.dragging = true;
    s.dragStartX = e.clientX;
    s.dragStartAngle = s.targetAngle;
    s.dragMoved = 0;
    touch();
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (s.dragging) {
      const dx = e.clientX - s.dragStartX;
      s.dragMoved = Math.max(s.dragMoved, Math.abs(dx));
      if (s.dragMoved > 4) {
        // Horizontal drag rotates around the vertical axis:
        // pages edge one way, spine the other, back cover at 180°.
        s.targetAngle = s.dragStartAngle + dx * 0.55;
        s.targetTiltX = 0;
        s.targetTiltY = 0;
        touch();
      }
      return;
    }
    if (e.pointerType !== 'mouse' || s.reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    s.targetTiltY = Math.max(-MAX_TILT, Math.min(MAX_TILT, nx * MAX_TILT));
    s.targetTiltX = Math.max(-MAX_TILT, Math.min(MAX_TILT, -ny * MAX_TILT * 0.6));
    touch();
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (!s.dragging) return;
    s.dragging = false;
    touch();
    if (s.dragMoved <= 6) {
      // Tap / click: a second one in quick succession flips and stays.
      const now = performance.now();
      const near =
        Math.abs(e.clientX - s.lastTapX) < 40 && Math.abs(e.clientY - s.lastTapY) < 40;
      if (now - s.lastTapAt < 380 && near) {
        s.lastTapAt = 0;
        flip();
        return;
      }
      s.lastTapAt = now;
      s.lastTapX = e.clientX;
      s.lastTapY = e.clientY;
    }
    // On release the book slowly returns to its resting face.
    s.targetAngle = s.flipped ? 180 : 0;
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const s = state.current;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flip();
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const step = e.key === 'ArrowRight' ? 15 : -15;
      s.targetAngle = Math.max(-180, Math.min(360, s.targetAngle + step));
      s.flipped = Math.abs(((s.targetAngle % 360) + 360) % 360 - 180) < 1;
      sceneRef.current?.setAttribute('aria-pressed', String(s.flipped));
      touch();
    }
  };

  return (
    <div
      ref={sceneRef}
      role="button"
      tabIndex={0}
      aria-pressed={false}
      aria-label="Answer Faster, Stay Human by Mohamed Issaoui, Orvia Press first release. Interactive 3D book: drag horizontally to rotate and see the page edges, spine, and back cover; double-click or press Enter to flip; arrow keys rotate."
      data-hero-book-3d=""
      className="hero-book-scene relative z-20 block cursor-grab select-none focus-visible:outline-offset-8 active:cursor-grabbing"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') {
          state.current.hovering = true;
          touch();
        }
      }}
      onPointerLeave={() => {
        const s = state.current;
        s.hovering = false;
        s.targetTiltX = 0;
        s.targetTiltY = 0;
        touch();
      }}
      onFocus={() => {
        state.current.focused = true;
        touch();
      }}
      onBlur={() => {
        state.current.focused = false;
        touch();
      }}
      onKeyDown={onKeyDown}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* Contact shadow, drifts opposite the tilt */}
      <div
        ref={shadowRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-12px] left-1/2 h-[18px] w-[76%] rounded-full bg-[#0A1F44]/16 blur-[12px]"
        style={{ transform: 'translate(-50%, 0)' }}
      />
      <div ref={bookRef} className="hero-book relative aspect-[0.72] w-[198px] sm:w-[228px] md:w-[224px] lg:w-[260px] xl:w-[286px]">
        {/* 2. Spine — left face, real thickness, outward normal */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 bg-[#0A1F44]"
          style={{
            width: THICKNESS,
            marginLeft: -HALF,
            transform: 'rotateY(-90deg) translateZ(calc(var(--bw) / 2))',
            backfaceVisibility: 'hidden',
          }}
        >
          <div className="flex h-full w-full flex-col items-center justify-between py-4">
            <span className="h-[1px] w-3.5 bg-[#D99A26]" />
            <span
              className="font-sans whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.14em] text-[#FAF6EE] [writing-mode:vertical-rl]"
            >
              Answer Faster, Stay Human
            </span>
            <span className="font-sans whitespace-nowrap text-[7px] font-medium uppercase tracking-[0.14em] text-[#D99A26] [writing-mode:vertical-rl]">
              Orvia Press
            </span>
          </div>
        </div>

        {/* 3. Page block edge — right face, outward normal */}
        <div
          aria-hidden="true"
          className="absolute inset-y-[3px] left-1/2 bg-[#F3EDDF]"
          style={{
            width: THICKNESS,
            marginLeft: -HALF,
            transform: 'rotateY(90deg) translateZ(calc(var(--bw) / 2))',
            backfaceVisibility: 'hidden',
            backgroundImage:
              'repeating-linear-gradient(to right, rgba(10,31,68,0.10) 0px, rgba(10,31,68,0.10) 1px, transparent 1px, transparent 2.5px)',
          }}
        />

        {/* 4. Back cover — existing design language and existing book texts only */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[2px] border border-[#0A1F44]/12 bg-[#F7F3EA] p-[10%] text-[#0A1F44] sm:p-[12%]"
          style={{
            transform: `rotateY(180deg) translateZ(${HALF}px)`,
            backfaceVisibility: 'hidden',
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 240 330"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <circle cx="120" cy="145" r="78" stroke="#0A1F44" strokeOpacity="0.1" strokeWidth="0.8" />
            <ellipse
              cx="120"
              cy="145"
              rx="105"
              ry="34"
              transform="rotate(-22 120 145)"
              stroke="#D99A26"
              strokeOpacity="0.4"
              strokeWidth="0.9"
            />
            <circle cx="182" cy="112" r="3.4" fill="#D99A26" />
          </svg>
          <div className="relative z-10 flex items-center justify-between font-sans text-[7px] uppercase tracking-[0.22em] text-[#0A1F44]/58">
            <span>Practical AI</span>
            <span>Vol. 01</span>
          </div>
          <div className="relative z-10 my-auto py-4 text-center">
            <p className="font-serif text-[12.5px] italic leading-[1.4] sm:text-[16px] sm:leading-[1.45] text-[#0A1F44]">
              AI sorts, drafts, and answers the routine, while the owner decides anything
              sensitive.
            </p>
            <span aria-hidden="true" className="mx-auto mt-4 block h-[1px] w-10 bg-[#D99A26]" />
            <p className="mt-4 font-sans text-[7.5px] leading-[1.6] text-[#0A1F44]/72 sm:text-[8px]">
              22 message templates, 13 prompts, and checklists for small-business customer
              messages.
            </p>
            <p className="mt-3 font-sans text-[6.5px] uppercase tracking-[0.2em] text-[#0A1F44]/52">
              Triage · Voice · Human Judgment
            </p>
          </div>
          <div className="relative z-10 flex items-end justify-between border-t border-[#0A1F44]/12 pt-3">
            <BrandMark className="origin-bottom-left scale-[0.58]" />
            <div className="flex flex-col items-end gap-1 font-sans text-[6px] uppercase tracking-[0.2em] text-[#0A1F44]/52">
              <span>PDF + EPUB</span>
              <span className="tabular-nums">167 pages</span>
            </div>
          </div>
        </div>

        {/* 1. Front cover — the current cover art, exactly as it is */}
        <div
          className="absolute inset-0 overflow-hidden rounded-[2px] border border-[#0A1F44]/12 bg-[#F7F3EA]"
          style={{
            transform: `translateZ(${HALF}px)`,
            backfaceVisibility: 'hidden',
          }}
        >
          <img
            src={ANSWER_FASTER_COVER}
            alt="Answer Faster, Stay Human cover"
            draggable={false}
            className="pointer-events-none h-full w-full object-contain"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[9px] bg-gradient-to-r from-[#0A1F44]/10 via-white/40 to-transparent"
          />
        </div>
      </div>
    </div>
  );
};
