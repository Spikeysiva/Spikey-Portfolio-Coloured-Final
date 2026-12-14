import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

export type EntryDirection = "top" | "right" | "bottom" | "left";

interface SelectionContextValue {
  activeId: string | null;
  direction: EntryDirection;
  dimensions: { width: number; height: number } | null;
  onEnter: (id: string, dir: EntryDirection, rect: DOMRect) => void;
  onLeaveContainer: () => void;
  accentColor: string;
}

const SelectionContext = createContext<SelectionContextValue | null>(null);

function detectEntryDirection(
  e: React.MouseEvent<HTMLElement>,
  rect: DOMRect
): EntryDirection {
  const w = rect.width;
  const h = rect.height;
  const x = (e.clientX - rect.left - w / 2) * (w > h ? h / w : 1);
  const y = (e.clientY - rect.top - h / 2) * (h > w ? w / h : 1);
  const d = Math.round((Math.atan2(y, x) * (180 / Math.PI) + 180) / 90 + 3) % 4;
  if (d === 0) return "top";
  if (d === 1) return "right";
  if (d === 2) return "bottom";
  return "left";
}

interface DirectionAwareGroupProps {
  children: React.ReactNode;
  defaultActiveId?: string | null;
  accentColor?: string;
  className?: string;
}

export const DirectionAwareGroup: React.FC<DirectionAwareGroupProps> = ({
  children,
  defaultActiveId = null,
  accentColor = "#2563EB",
  className = "",
}) => {
  const [activeId, setActiveId] = useState<string | null>(defaultActiveId);
  const [direction, setDirection] = useState<EntryDirection>("left");
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);

  const onEnter = useCallback((id: string, dir: EntryDirection, rect: DOMRect) => {
    setDirection(dir);
    setActiveId(id);
    setDimensions({
      width: Math.round(rect.width),
      height: Math.round(rect.height),
    });
  }, []);

  const onLeaveContainer = useCallback(() => {
    setActiveId(defaultActiveId);
  }, [defaultActiveId]);

  return (
    <SelectionContext.Provider
      value={{
        activeId,
        direction,
        dimensions,
        onEnter,
        onLeaveContainer,
        accentColor,
      }}
    >
      <div onMouseLeave={onLeaveContainer} className={className}>
        {children}
      </div>
    </SelectionContext.Provider>
  );
};

interface DirectionAwareItemProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  layoutId?: string;
  showSizeTag?: boolean;
  fillTint?: string;
  paddingClass?: string;
}

export const DirectionAwareItem: React.FC<DirectionAwareItemProps> = ({
  id,
  children,
  className = "",
  layoutId = "direction-aware-selection-frame",
  showSizeTag = true,
  fillTint = "rgba(37, 99, 235, 0.09)",
  paddingClass = "px-2 -mx-2 py-0.5",
}) => {
  const ctx = useContext(SelectionContext);
  const ref = useRef<HTMLDivElement>(null);
  const [localDims, setLocalDims] = useState<{ width: number; height: number } | null>(null);

  const isActive = ctx?.activeId === id;

  useEffect(() => {
    if (!isActive || !ref.current) return;
    const measure = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      setLocalDims({ width: Math.round(rect.width), height: Math.round(rect.height) });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [isActive]);

  if (!ctx) {
    return <div className={className}>{children}</div>;
  }

  const dir = ctx.direction;

  const initialOffset =
    dir === "left"
      ? { x: "-16%", y: 0 }
      : dir === "right"
        ? { x: "16%", y: 0 }
        : dir === "top"
          ? { x: 0, y: "-18%" }
          : { x: 0, y: "18%" };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setLocalDims({ width: Math.round(rect.width), height: Math.round(rect.height) });
    ctx.onEnter(id, detectEntryDirection(e, rect), rect);
  };

  const handleFocus = () => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setLocalDims({ width: Math.round(rect.width), height: Math.round(rect.height) });
    ctx.onEnter(id, "left", rect);
  };

  const activeDims = localDims || ctx.dimensions;

  return (
    <div
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onFocus={handleFocus}
      className={`relative inline-block ${paddingClass} ${className}`}
    >
      {/* Direction-Aware Subtle Edge Fill */}
      {isActive && (
        <motion.span
          key={`${id}-${dir}`}
          aria-hidden="true"
          initial={{ ...initialOffset, opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="pointer-events-none absolute inset-0 rounded-lg"
          style={{ backgroundColor: fillTint }}
        />
      )}

      {/* Actual Content */}
      <div className="relative z-10">{children}</div>

      {/* Sliding Design-Tool Selection Frame with Corner Resize Handles & Live Size Pill */}
      {isActive && (
        <motion.div
          layoutId={layoutId}
          aria-hidden="true"
          transition={{ type: "spring", stiffness: 420, damping: 32, bounce: 0.2 }}
          className="pointer-events-none absolute inset-0 z-20 rounded-lg border-[1.5px]"
          style={{ borderColor: ctx.accentColor }}
        >
          {/* 4 Corner Handles */}
          <span
            className="absolute -top-1 -left-1 w-2 h-2 bg-white border-[1.5px] rounded-[1px]"
            style={{ borderColor: ctx.accentColor }}
          />
          <span
            className="absolute -top-1 -right-1 w-2 h-2 bg-white border-[1.5px] rounded-[1px]"
            style={{ borderColor: ctx.accentColor }}
          />
          <span
            className="absolute -bottom-1 -left-1 w-2 h-2 bg-white border-[1.5px] rounded-[1px]"
            style={{ borderColor: ctx.accentColor }}
          />
          <span
            className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border-[1.5px] rounded-[1px]"
            style={{ borderColor: ctx.accentColor }}
          />

          {/* Live Width × Height Tag (reset tracking/leading so parent h1 never squishes numerals) */}
          {showSizeTag && activeDims && (
            <span
              className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded px-2 py-0.5 font-mono-ui text-[10px] font-semibold tracking-normal leading-none text-white shadow-sm tabular-nums"
              style={{ backgroundColor: ctx.accentColor }}
            >
              {activeDims.width} × {activeDims.height}
            </span>
          )}
        </motion.div>
      )}
    </div>
  );
};
