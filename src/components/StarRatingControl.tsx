import React, { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingControlProps {
  value: number;
  onChange: (nextRating: number) => void;
}

const SLOT_WIDTH = 28;
const HOLD_DELAY_MS = 230;

export const StarRatingControl: React.FC<StarRatingControlProps> = ({ value, onChange }) => {
  const [holding, setHolding] = useState(false);
  const [draftValue, setDraftValue] = useState<number>(value);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const pointerStartRef = useRef<{ id: number; x: number; y: number } | null>(null);
  const holdingRef = useRef(false);
  const draftRef = useRef(value);
  const rightAnchorRef = useRef(0);

  useEffect(() => {
    if (!holdingRef.current) {
      setDraftValue(value);
      draftRef.current = value;
    }
  }, [value]);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current !== null) {
        window.clearTimeout(holdTimerRef.current);
      }
    };
  }, []);

  const clearTimer = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  const computeStarsFromX = (clientX: number): number => {
    const distFromRight = rightAnchorRef.current - clientX;
    if (distFromRight < -12) return 0;
    const raw = Math.floor(Math.max(0, distFromRight) / SLOT_WIDTH) + 1;
    return Math.max(1, Math.min(5, raw));
  };

  const enterHoldMode = (initialClientX?: number) => {
    if (holdingRef.current) return;
    holdingRef.current = true;
    setHolding(true);
    const startStars =
      typeof initialClientX === 'number'
        ? computeStarsFromX(initialClientX)
        : value > 0
          ? value
          : 1;
    draftRef.current = startStars;
    setDraftValue(startStars);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (e.button && e.button !== 0) return;

    const rect = containerRef.current?.getBoundingClientRect();
    rightAnchorRef.current = rect ? rect.right : e.clientX;
    pointerStartRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY };

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture errors on synthetic events
    }

    clearTimer();
    holdTimerRef.current = window.setTimeout(() => {
      enterHoldMode();
    }, HOLD_DELAY_MS);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    if (!start || start.id !== e.pointerId) return;
    e.stopPropagation();

    const dx = e.clientX - start.x;
    const dy = Math.abs(e.clientY - start.y);

    if (!holdingRef.current) {
      // If user immediately drags left before hold timer fires, pop stars right away
      if (dx < -10 && Math.abs(dx) > dy) {
        clearTimer();
        enterHoldMode(e.clientX);
      } else if (Math.abs(dx) > 14 || dy > 14) {
        clearTimer();
      }
      return;
    }

    const next = computeStarsFromX(e.clientX);
    if (next !== draftRef.current) {
      draftRef.current = next;
      setDraftValue(next);
    }
  };

  const finishInteraction = (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const start = pointerStartRef.current;
    if (!start || start.id !== e.pointerId) return;
    e.stopPropagation();
    clearTimer();

    const wasHolding = holdingRef.current;
    const committed = draftRef.current;

    holdingRef.current = false;
    pointerStartRef.current = null;
    setHolding(false);

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }

    if (cancelled) return;

    if (wasHolding) {
      onChange(committed);
    } else {
      const moved = Math.hypot(e.clientX - start.x, e.clientY - start.y);
      if (moved <= 10) {
        onChange(value > 0 ? 0 : 1);
      }
    }
  };

  const activeCount = holding ? draftValue : value;
  // Ordered left-to-right: 5, 4, 3, 2 (sprung left) and 1 (main anchor on right)
  const stars = [5, 4, 3, 2, 1];

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={`Rating ${value} out of 5 stars`}
      aria-valuemin={0}
      aria-valuemax={5}
      aria-valuenow={value}
      onClick={(e) => e.stopPropagation()}
      onDoubleClick={(e) => e.stopPropagation()}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => finishInteraction(e, false)}
      onPointerCancel={(e) => finishInteraction(e, true)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          e.stopPropagation();
          onChange(Math.min(5, value + 1));
        } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          e.stopPropagation();
          onChange(Math.max(0, value - 1));
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          onChange(value > 0 ? 0 : 1);
        }
      }}
      className={`relative h-8 flex items-center justify-end select-none touch-none cursor-pointer rounded-[9px] border border-black/10 dark:border-0 transition-all duration-200 ${
        holding
          ? 'bg-[var(--bg-card)]/95 backdrop-blur-md px-1.5 shadow-xl'
          : 'bg-[var(--bg-card)] hover:bg-[var(--bg-hover)]'
      }`}
    >
      {/* Sprung 4 stars to the left + anchor star on the right */}
      <div className="flex items-center">
        {stars.map((starNum) => {
          const isExtra = starNum > 1;
          const isFilled = starNum <= activeCount;
          const isCurrentTip = holding && starNum === activeCount;
          const targetWidth = isExtra ? (holding ? 26 : 0) : holding ? 26 : value > 0 ? 40 : 32;

          return (
            <span
              key={starNum}
              aria-hidden={isExtra && !holding ? true : undefined}
              style={{
                width: targetWidth,
                opacity: isExtra && !holding ? 0 : 1,
                transform: isExtra
                  ? holding
                    ? isCurrentTip
                      ? 'translateX(0px) scale(1.18)'
                      : 'translateX(0px) scale(1)'
                    : 'translateX(12px) scale(0.35)'
                  : isCurrentTip
                    ? 'scale(1.18)'
                    : 'scale(1)',
                transition: `width 240ms cubic-bezier(0.34, 1.56, 0.64, 1), transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1) ${
                  holding && isExtra ? `${(starNum - 2) * 26}ms` : '0ms'
                }, opacity 160ms ease`,
              }}
              className="h-8 overflow-hidden flex items-center justify-center shrink-0"
            >
              <span className="inline-flex items-center justify-center gap-1">
                <Star
                  className={`w-3.5 h-3.5 transition-colors duration-150 ${
                    isFilled
                      ? 'fill-[var(--text-primary)] text-[var(--text-primary)]'
                      : isExtra
                        ? 'text-zinc-400/55'
                        : 'text-[var(--text-muted)]'
                  }`}
                />
                {!holding && starNum === 1 && value > 0 && (
                  <span className="text-[11px] font-mono tabular-nums font-medium text-[var(--text-primary)] leading-none">
                    {value}
                  </span>
                )}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
};
