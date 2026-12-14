import React, { useMemo, useRef, useState } from "react";
import {
  Circle,
  Code2,
  Hand,
  MessageCircle,
  Minus,
  MousePointer,
  Pencil,
  Plus,
  Send,
  Square,
  Trash2,
  User,
  X,
} from "lucide-react";
import { playClick, playHover } from "../utils/sound";
import { ATMOSPHERES, AtmosphereTheme } from "../utils/theme";

type ToolId = "select" | "hand" | "pen" | "rect" | "ellipse";
type PersonaId = "original" | "lime" | "solar" | "blueprint" | "noir";

interface StrokeShape {
  id: string;
  type: "pen";
  points: { x: number; y: number }[];
  color: string;
}

interface BoxShape {
  id: string;
  type: "rect" | "ellipse";
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
}

type CanvasShape = StrokeShape | BoxShape;

interface CommentItem {
  id: string;
  author: string;
  initials: string;
  time: string;
  text: string;
}

interface FigJamPlaygroundCanvasProps {
  atmosphere?: AtmosphereTheme;
}

const PERSONAS: {
  id: PersonaId;
  label: string;
  badge: string;
  ringColor: string;
  filterClass: string;
}[] = [
  {
    id: "original",
    label: "Studio Cutout",
    badge: "STUDIO CUTOUT",
    ringColor: "var(--accent-primary)",
    filterClass: "",
  },
  {
    id: "lime",
    label: "Kinetic Highlight",
    badge: "KINETIC MODE",
    ringColor: "var(--accent-highlight)",
    filterClass: "contrast-110 saturate-125",
  },
  {
    id: "solar",
    label: "Warm Brand Pop",
    badge: "BRAND POP",
    ringColor: "#FF4820",
    filterClass: "sepia-[0.28] contrast-115 saturate-150",
  },
  {
    id: "blueprint",
    label: "Blueprint Wire",
    badge: "VECTOR WIRE",
    ringColor: "#A9E6FF",
    filterClass: "hue-rotate-180 contrast-110",
  },
  {
    id: "noir",
    label: "Noir Ink Contrast",
    badge: "HIGH CONTRAST",
    ringColor: "#FAF8F4",
    filterClass: "grayscale contrast-125 brightness-105",
  },
];

const INITIAL_COMMENTS: CommentItem[] = [
  {
    id: "c1",
    author: "Spikey",
    initials: "SK",
    time: "1 hr ago",
    text: "Does the kerning ever feel lonely?",
  },
  {
    id: "c2",
    author: "Spikey",
    initials: "SK",
    time: "4 hrs ago",
    text: "Keyframes > gravity. Always ease-out.",
  },
  {
    id: "c3",
    author: "Spikey",
    initials: "SK",
    time: "Yesterday",
    text: "Optical center beats mathematical center.",
  },
  {
    id: "c4",
    author: "Spikey",
    initials: "SK",
    time: "2 days ago",
    text: "Draw a halo or rectangle on my portrait!",
  },
];

const INITIAL_CODE = `// hero.jsx — go on, type something
export default function Hero() {
  return (
    <section className="hero">
      <h1>Turning complex ideas into human design</h1>
      <Avatar mood="curious" studio="Chennai" />
    </section>
  );
}`;

export const FigJamPlaygroundCanvas: React.FC<FigJamPlaygroundCanvasProps> = ({
  atmosphere = ATMOSPHERES.solar,
}) => {
  const strokeColors = useMemo(
    () =>
      Array.from(
        new Set([atmosphere.primary, atmosphere.highlight, atmosphere.secondary, "#A9E6FF"])
      ),
    [atmosphere.highlight, atmosphere.primary, atmosphere.secondary]
  );

  const [activeTool, setActiveTool] = useState<ToolId>("pen");
  const [customStrokeColor, setCustomStrokeColor] = useState<string | null>(null);
  const strokeColor =
    customStrokeColor && strokeColors.includes(customStrokeColor)
      ? customStrokeColor
      : atmosphere.primary;
  const [devMode, setDevMode] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [personaOpen, setPersonaOpen] = useState(false);
  const [personaId, setPersonaId] = useState<PersonaId>("original");
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [shapes, setShapes] = useState<CanvasShape[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftShape, setDraftShape] = useState<CanvasShape | null>(null);
  const [comments, setComments] = useState<CommentItem[]>(INITIAL_COMMENTS);
  const [commentInput, setCommentInput] = useState("");
  const [codeValue, setCodeValue] = useState(INITIAL_CODE);
  const [toast, setToast] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const draftRef = useRef<CanvasShape | null>(null);
  const dragStateRef = useRef<{
    mode: "none" | "draw" | "pan" | "move";
    startClientX: number;
    startClientY: number;
    startCanvasX: number;
    startCanvasY: number;
    origPanX: number;
    origPanY: number;
    origShape?: CanvasShape;
  }>({
    mode: "none",
    startClientX: 0,
    startClientY: 0,
    startCanvasX: 0,
    startCanvasY: 0,
    origPanX: 0,
    origPanY: 0,
  });

  const activePersona = PERSONAS.find((p) => p.id === personaId) ?? PERSONAS[0];

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const toCanvasCoords = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return { x: 0, y: 0 };
    const rect = el.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    return {
      x: (localX - cx - pan.x) / zoom + cx,
      y: (localY - cy - pan.y) / zoom + cy,
    };
  };

  const hitTestShape = (x: number, y: number): CanvasShape | null => {
    for (let i = shapes.length - 1; i >= 0; i--) {
      const s = shapes[i];
      if (s.type === "pen") {
        for (const pt of s.points) {
          if (Math.hypot(pt.x - x, pt.y - y) < 16) return s;
        }
      } else {
        const minX = Math.min(s.x, s.x + s.w) - 8;
        const maxX = Math.max(s.x, s.x + s.w) + 8;
        const minY = Math.min(s.y, s.y + s.h) - 8;
        const maxY = Math.max(s.y, s.y + s.h) + 8;
        if (x >= minX && x <= maxX && y >= minY && y <= maxY) return s;
      }
    }
    return null;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (devMode) return;
    if ((e.target as HTMLElement).closest("[data-canvas-ui='true']")) return;

    setCommentsOpen(false);
    setPersonaOpen(false);

    const pt = toCanvasCoords(e.clientX, e.clientY);
    e.currentTarget.setPointerCapture?.(e.pointerId);

    if (activeTool === "hand") {
      dragStateRef.current = {
        mode: "pan",
        startClientX: e.clientX,
        startClientY: e.clientY,
        startCanvasX: pt.x,
        startCanvasY: pt.y,
        origPanX: pan.x,
        origPanY: pan.y,
      };
      return;
    }

    if (activeTool === "select") {
      const hit = hitTestShape(pt.x, pt.y);
      setSelectedId(hit ? hit.id : null);
      if (hit) {
        dragStateRef.current = {
          mode: "move",
          startClientX: e.clientX,
          startClientY: e.clientY,
          startCanvasX: pt.x,
          startCanvasY: pt.y,
          origPanX: pan.x,
          origPanY: pan.y,
          origShape: hit,
        };
      }
      return;
    }

    const id = `shape-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    dragStateRef.current = {
      mode: "draw",
      startClientX: e.clientX,
      startClientY: e.clientY,
      startCanvasX: pt.x,
      startCanvasY: pt.y,
      origPanX: pan.x,
      origPanY: pan.y,
    };

    const nextDraft: CanvasShape =
      activeTool === "pen"
        ? { id, type: "pen", points: [pt], color: strokeColor }
        : activeTool === "rect"
          ? { id, type: "rect", x: pt.x, y: pt.y, w: 0, h: 0, color: strokeColor }
          : { id, type: "ellipse", x: pt.x, y: pt.y, w: 0, h: 0, color: strokeColor };

    draftRef.current = nextDraft;
    setDraftShape(nextDraft);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (state.mode === "none") return;

    if (state.mode === "pan") {
      setPan({
        x: state.origPanX + (e.clientX - state.startClientX),
        y: state.origPanY + (e.clientY - state.startClientY),
      });
      return;
    }

    const pt = toCanvasCoords(e.clientX, e.clientY);

    if (state.mode === "move" && state.origShape) {
      const dx = pt.x - state.startCanvasX;
      const dy = pt.y - state.startCanvasY;
      const orig = state.origShape;
      setShapes((prev) =>
        prev.map((s) => {
          if (s.id !== orig.id) return s;
          if (orig.type === "pen") {
            return {
              ...orig,
              points: orig.points.map((p) => ({ x: p.x + dx, y: p.y + dy })),
            };
          }
          return { ...orig, x: orig.x + dx, y: orig.y + dy };
        })
      );
      return;
    }

    const currDraft = draftRef.current;
    if (state.mode === "draw" && currDraft) {
      const updatedDraft: CanvasShape =
        currDraft.type === "pen"
          ? { ...currDraft, points: [...currDraft.points, pt] }
          : {
              ...currDraft,
              w: pt.x - state.startCanvasX,
              h: pt.y - state.startCanvasY,
            };
      draftRef.current = updatedDraft;
      setDraftShape(updatedDraft);
    }
  };

  const handlePointerUp = () => {
    const state = dragStateRef.current;
    const committed = draftRef.current;
    if (state.mode === "draw" && committed) {
      const valid =
        committed.type === "pen"
          ? committed.points.length > 2
          : Math.abs(committed.w) > 6 && Math.abs(committed.h) > 6;
      if (valid) {
        setShapes((prev) => [...prev, committed]);
        setSelectedId(committed.id);
      }
      draftRef.current = null;
      setDraftShape(null);
    }
    dragStateRef.current.mode = "none";
  };

  const handleClearCanvas = () => {
    playClick();
    setShapes([]);
    draftRef.current = null;
    setDraftShape(null);
    setSelectedId(null);
    setPan({ x: 0, y: 0 });
    setZoom(1);
    showToast("Canvas cleared");
  };

  const handleShare = () => {
    playClick();
    try {
      navigator.clipboard?.writeText(window.location.href);
    } catch {
      // Ignore clipboard failures
    }
    showToast("Canvas link copied ✦");
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commentInput.trim();
    if (!trimmed) return;
    playClick();
    setComments((prev) => [
      {
        id: `c-${Date.now()}`,
        author: "You",
        initials: "YO",
        time: "Just now",
        text: trimmed,
      },
      ...prev,
    ]);
    setCommentInput("");
  };

  const renderShapeSvg = (shape: CanvasShape, isSelected: boolean) => {
    if (shape.type === "pen") {
      const d = shape.points
        .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
        .join(" ");
      return (
        <path
          key={shape.id}
          d={d}
          fill="none"
          stroke={shape.color}
          strokeWidth={isSelected ? 4.5 : 3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={isSelected ? 0.9 : 1}
        />
      );
    }

    const x = Math.min(shape.x, shape.x + shape.w);
    const y = Math.min(shape.y, shape.y + shape.h);
    const w = Math.abs(shape.w);
    const h = Math.abs(shape.h);

    if (shape.type === "rect") {
      return (
        <g key={shape.id}>
          <rect
            x={x}
            y={y}
            width={w}
            height={h}
            rx={6}
            fill={`${shape.color}18`}
            stroke={shape.color}
            strokeWidth={2.5}
          />
          {isSelected && (
            <>
              <rect x={x - 3} y={y - 3} width={6} height={6} fill="#FFFDF7" stroke="var(--accent-primary)" strokeWidth={1.5} />
              <rect x={x + w - 3} y={y - 3} width={6} height={6} fill="#FFFDF7" stroke="var(--accent-primary)" strokeWidth={1.5} />
              <rect x={x - 3} y={y + h - 3} width={6} height={6} fill="#FFFDF7" stroke="var(--accent-primary)" strokeWidth={1.5} />
              <rect x={x + w - 3} y={y + h - 3} width={6} height={6} fill="#FFFDF7" stroke="var(--accent-primary)" strokeWidth={1.5} />
            </>
          )}
        </g>
      );
    }

    return (
      <g key={shape.id}>
        <ellipse
          cx={x + w / 2}
          cy={y + h / 2}
          rx={w / 2}
          ry={h / 2}
          fill={`${shape.color}18`}
          stroke={shape.color}
          strokeWidth={2.5}
        />
        {isSelected && (
          <rect
            x={x}
            y={y}
            width={w}
            height={h}
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth={1}
            strokeDasharray="4 3"
          />
        )}
      </g>
    );
  };

  const cursorClass =
    devMode
      ? "cursor-default"
      : activeTool === "hand"
        ? "cursor-grab active:cursor-grabbing"
        : activeTool === "select"
          ? "cursor-default"
          : "cursor-crosshair";

  return (
    <div className="rounded-3xl border-2 border-[#111215] dark:border-white/20 bg-[#FFFDF7] dark:bg-[#14161D] overflow-hidden shadow-[8px_8px_0_var(--accent-primary)] transition-shadow duration-300 mb-12">
      {/* Top Figma Window Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-[#111215]/10 dark:border-white/10 bg-[#FAF8F4] dark:bg-[#191C26]">
        <div className="flex items-center gap-2.5">
          {/* Figma Multicolor Mark */}
          <svg viewBox="0 0 24 36" className="w-4 h-5 shrink-0" aria-hidden="true">
            <path d="M6 12a6 6 0 1 1 0-12h6v12H6Z" fill="#F24E1E" />
            <path d="M12 0h6a6 6 0 1 1 0 12h-6V0Z" fill="#FF7262" />
            <path d="M12 18a6 6 0 1 1 12 0 6 6 0 0 1-12 0Z" fill="#1ABCFE" />
            <path d="M0 30a6 6 0 0 1 6-6h6v6a6 6 0 1 1-12 0Z" fill="#0ACF83" />
            <path d="M0 18a6 6 0 0 1 6-6h6v12H6a6 6 0 0 1-6-6Z" fill="#A259FF" />
          </svg>
          <span className="font-sans-ui text-xs sm:text-sm font-semibold text-[#111215] dark:text-[#FAF8F4]">
            Spikey.fig
          </span>
          <span
            className="font-mono-ui text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#111215]/20"
            style={{ backgroundColor: "var(--accent-highlight)", color: "#111215" }}
          >
            Free
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="font-mono-ui text-[11px] text-[#5A5D66] dark:text-[#A4A8B4] hidden sm:inline">
            {devMode ? "Dev" : "Design"}
          </span>
          <span className="w-7 h-7 rounded-full bg-[#111215] dark:bg-[var(--accent-highlight)] text-[#FAF8F4] dark:text-[#111215] font-mono-ui text-[10px] font-bold flex items-center justify-center">
            SK
          </span>
          <button
            type="button"
            onClick={handleShare}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-[#111215]/15 hover:opacity-90 transition-opacity cursor-pointer"
            style={{
              backgroundColor: "var(--accent-primary)",
              color: "var(--accent-on-primary)",
            }}
          >
            Share
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative h-[440px] sm:h-[490px] w-full overflow-hidden select-none touch-none ${
          devMode ? "bg-[#0F1117]" : "bg-artboard-grid"
        } ${cursorClass}`}
      >
        {!devMode ? (
          <>
            {/* Top-left Mode Tag */}
            <div
              data-canvas-ui="true"
              className="absolute top-4 left-4 z-20 flex items-center gap-2 pointer-events-none"
            >
              <span className="rounded-full border border-[#111215]/15 dark:border-white/15 bg-white/90 dark:bg-[#171A23]/90 backdrop-blur-xs px-3 py-1 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#111215] dark:text-[#FAF8F4]">
                01 / Interactive Canvas · {activePersona.badge}
              </span>
            </div>

            {/* Top-right Zoom Controls */}
            <div
              data-canvas-ui="true"
              className="absolute top-4 right-4 z-20 flex items-center gap-1.5"
            >
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => {
                  playClick();
                  setZoom((z) => Math.max(0.7, Number((z - 0.1).toFixed(2))));
                }}
                className="w-9 h-9 rounded-full border border-[#111215]/15 dark:border-white/20 bg-white dark:bg-[#171A23] text-[#111215] dark:text-[#FAF8F4] hover:border-[var(--accent-primary)] flex items-center justify-center shadow-sm cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Reset zoom"
                onClick={() => {
                  playClick();
                  setZoom(1);
                  setPan({ x: 0, y: 0 });
                }}
                className="px-2.5 h-9 rounded-full border border-[#111215]/15 dark:border-white/20 bg-white dark:bg-[#171A23] text-[#111215] dark:text-[#FAF8F4] font-mono-ui text-[10px] font-bold shadow-sm cursor-pointer tabular-nums"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => {
                  playClick();
                  setZoom((z) => Math.min(1.5, Number((z + 0.1).toFixed(2))));
                }}
                className="w-9 h-9 rounded-full border border-[#111215]/15 dark:border-white/20 bg-white dark:bg-[#171A23] text-[#111215] dark:text-[#FAF8F4] hover:border-[var(--accent-primary)] flex items-center justify-center shadow-sm cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Zoomable & Pannable Content Layer */}
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transformOrigin: "center center",
              }}
            >
              {/* Subtle Persona Backdrop Halo */}
              <div
                className="relative flex items-center justify-center"
                style={{
                  filter:
                    personaId === "blueprint"
                      ? "drop-shadow(0 0 18px rgba(169,230,255,0.45))"
                      : personaId === "lime"
                        ? "drop-shadow(0 0 20px rgba(200,245,66,0.4))"
                        : personaId === "solar"
                          ? "drop-shadow(0 0 20px rgba(255,72,32,0.4))"
                          : undefined,
                }}
              >
                <div
                  className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full border-2 border-dashed transition-colors duration-300 opacity-55"
                  style={{ borderColor: activePersona.ringColor }}
                />
                <img
                  src="/assets/spikey-portrait.png"
                  alt="Spikey interactive studio portrait"
                  draggable={false}
                  className={`relative z-10 h-[270px] sm:h-[310px] w-auto object-contain select-none transition-all duration-300 ${activePersona.filterClass}`}
                />
              </div>

              {/* Vector Drawing SVG Overlay */}
              <svg className="absolute inset-0 w-full h-full overflow-visible z-20">
                {shapes.map((s) => renderShapeSvg(s, s.id === selectedId))}
                {draftShape && renderShapeSvg(draftShape, false)}
              </svg>
            </div>

            {/* Active Tool Helper Pill (e.g., Ellipse — click & drag) */}
            {(activeTool === "ellipse" || activeTool === "rect" || activeTool === "pen") && (
              <div
                data-canvas-ui="true"
                className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 rounded-full border border-[#111215]/15 dark:border-white/15 bg-white/95 dark:bg-[#191C26]/95 px-3 py-1.5 shadow-md"
              >
                <span className="font-mono-ui text-[10px] text-[#5A5D66] dark:text-[#A4A8B4]">
                  {activeTool === "pen"
                    ? "Pen — freehand draw"
                    : activeTool === "rect"
                      ? "Rectangle — click & drag"
                      : "Ellipse — click & drag"}
                </span>
                <span className="h-3 w-px bg-[#111215]/15 dark:bg-white/15" />
                <div className="flex items-center gap-1">
                  {strokeColors.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      aria-label={`Use stroke color ${hex}`}
                      onClick={() => {
                        playClick();
                        setCustomStrokeColor(hex);
                      }}
                      className={`w-3.5 h-3.5 rounded-full border cursor-pointer transition-transform ${
                        strokeColor === hex
                          ? "scale-125 border-[#111215] dark:border-white"
                          : "border-transparent opacity-80 hover:opacity-100"
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Floating Comments Popover */}
            {commentsOpen && (
              <div
                data-canvas-ui="true"
                className="absolute bottom-20 right-4 sm:right-8 z-30 w-[300px] sm:w-[320px] rounded-2xl border-2 border-[#111215] dark:border-white/20 bg-white dark:bg-[#1A1D27] shadow-[0_18px_40px_rgba(0,0,0,0.35)] overflow-hidden"
              >
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#111215]/10 dark:border-white/10">
                  <span className="font-sans-ui text-xs font-bold text-[#111215] dark:text-[#FAF8F4]">
                    Comments
                  </span>
                  <button
                    type="button"
                    aria-label="Close comments"
                    onClick={() => setCommentsOpen(false)}
                    className="p-1 text-[#5A5D66] dark:text-[#A4A8B4] hover:text-[#111215] dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="max-h-[210px] overflow-y-auto divide-y divide-[#111215]/8 dark:divide-white/8">
                  {comments.map((c) => (
                    <div key={c.id} className="flex items-start gap-2.5 px-4 py-2.5">
                      <span className="w-6 h-6 rounded-full bg-[#111215] dark:bg-[var(--accent-highlight)] text-[#FAF8F4] dark:text-[#111215] font-mono-ui text-[9px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {c.initials}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[10px]">
                          <span className="font-bold text-[#111215] dark:text-[#FAF8F4]">
                            {c.author}
                          </span>
                          <span className="text-[#6E6767] dark:text-[#A4A8B4]">{c.time}</span>
                        </div>
                        <p className="text-xs text-[#111215]/85 dark:text-[#FAF8F4]/85 mt-0.5">
                          {c.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleAddComment}
                  className="flex items-center gap-1.5 p-2.5 border-t border-[#111215]/10 dark:border-white/10 bg-[#FAF8F4] dark:bg-[#14161D]"
                >
                  <input
                    type="text"
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="Leave a studio note..."
                    maxLength={80}
                    className="flex-1 min-w-0 bg-white dark:bg-[#1E212D] border border-[#111215]/15 dark:border-white/15 rounded-lg px-2.5 py-1.5 text-xs text-[#111215] dark:text-[#FAF8F4] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                  <button
                    type="submit"
                    aria-label="Post comment"
                    className="p-1.5 rounded-lg hover:opacity-90 cursor-pointer transition-opacity"
                    style={{
                      backgroundColor: "var(--accent-primary)",
                      color: "var(--accent-on-primary)",
                    }}
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            )}

            {/* Floating Persona Switcher Popover */}
            {personaOpen && (
              <div
                data-canvas-ui="true"
                className="absolute bottom-20 left-1/2 -translate-x-1/2 sm:left-auto sm:right-12 sm:translate-x-0 z-30 w-[290px] rounded-2xl border-2 border-[#111215] dark:border-white/20 bg-white dark:bg-[#1A1D27] shadow-[0_18px_40px_rgba(0,0,0,0.35)] overflow-hidden"
              >
                <div className="flex items-start justify-between gap-2 px-4 py-3 border-b border-[#111215]/10 dark:border-white/10">
                  <p className="text-[11px] leading-snug text-[#5A5D66] dark:text-[#A4A8B4] italic">
                    &ldquo;I&apos;m a million different people, from one day to the next&rdquo;
                  </p>
                  <button
                    type="button"
                    aria-label="Close persona menu"
                    onClick={() => setPersonaOpen(false)}
                    className="p-0.5 text-[#5A5D66] dark:text-[#A4A8B4] hover:text-[#111215] dark:hover:text-white cursor-pointer shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="p-1.5 space-y-1">
                  {PERSONAS.map((persona) => {
                    const active = persona.id === personaId;
                    return (
                      <button
                        key={persona.id}
                        type="button"
                        onClick={() => {
                          playClick();
                          setPersonaId(persona.id);
                          setPersonaOpen(false);
                        }}
                        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "bg-[var(--accent-soft)] text-[#111215] dark:bg-[var(--accent-highlight)]/18 dark:text-[var(--accent-highlight)] font-bold"
                            : "text-[#111215] dark:text-[#FAF8F4] hover:bg-[#111215]/5 dark:hover:bg-white/5"
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-[#111215]/30 shrink-0"
                          style={{ backgroundColor: persona.ringColor }}
                        />
                        <span>{persona.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Floating Bottom Figma Toolbar */}
            <div
              data-canvas-ui="true"
              className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 rounded-2xl border border-[#111215]/15 dark:border-white/15 bg-white dark:bg-[#1B1E28] p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.22)] max-w-[95%] overflow-x-auto"
            >
              {(
                [
                  { id: "select" as const, icon: MousePointer, label: "Select & Move" },
                  { id: "hand" as const, icon: Hand, label: "Pan Canvas" },
                  { id: "pen" as const, icon: Pencil, label: "Freehand Pen" },
                  { id: "rect" as const, icon: Square, label: "Rectangle" },
                  { id: "ellipse" as const, icon: Circle, label: "Ellipse" },
                ] as const
              ).map((tool) => {
                const Icon = tool.icon;
                const active = activeTool === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    title={tool.label}
                    aria-label={tool.label}
                    onMouseEnter={() => playHover()}
                    onClick={() => {
                      playClick();
                      setActiveTool(tool.id);
                    }}
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                      active
                        ? "shadow-xs"
                        : "text-[#111215] dark:text-[#FAF8F4]/80 hover:bg-[#111215]/8 dark:hover:bg-white/10"
                    }`}
                    style={
                      active
                        ? {
                            backgroundColor: "var(--accent-primary)",
                            color: "var(--accent-on-primary)",
                          }
                        : undefined
                    }
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                );
              })}

              <span className="h-5 w-px bg-[#111215]/12 dark:bg-white/12 mx-0.5 shrink-0" />

              <button
                type="button"
                title="Comments"
                aria-label="Toggle comments"
                onClick={() => {
                  playClick();
                  setPersonaOpen(false);
                  setCommentsOpen((o) => !o);
                }}
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  commentsOpen
                    ? ""
                    : "text-[#111215] dark:text-[#FAF8F4]/80 hover:bg-[#111215]/8 dark:hover:bg-white/10"
                }`}
                style={
                  commentsOpen
                    ? {
                        backgroundColor: "var(--accent-primary)",
                        color: "var(--accent-on-primary)",
                      }
                    : undefined
                }
              >
                <MessageCircle className="w-4 h-4" />
              </button>

              <button
                type="button"
                title="Dev Mode"
                aria-label="Switch to Dev Mode"
                onClick={() => {
                  playClick();
                  setCommentsOpen(false);
                  setPersonaOpen(false);
                  setDevMode(true);
                }}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-[#111215] dark:text-[#FAF8F4]/80 hover:bg-[#111215]/8 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <Code2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                title="Switch Spikey Mood"
                aria-label="Switch Spikey mood"
                onClick={() => {
                  playClick();
                  setCommentsOpen(false);
                  setPersonaOpen((o) => !o);
                }}
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  personaOpen
                    ? ""
                    : "text-[#111215] dark:text-[#FAF8F4]/80 hover:bg-[#111215]/8 dark:hover:bg-white/10"
                }`}
                style={
                  personaOpen
                    ? {
                        backgroundColor: "var(--accent-primary)",
                        color: "var(--accent-on-primary)",
                      }
                    : undefined
                }
              >
                <User className="w-4 h-4" />
              </button>

              <button
                type="button"
                title="Clear Canvas"
                aria-label="Clear canvas drawings"
                onClick={handleClearCanvas}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-[var(--accent-primary)] hover:bg-[var(--accent-primary)]/12 transition-colors cursor-pointer shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          /* Dev Mode — Dark Code Editor matching video */
          <div className="h-full flex flex-col justify-between bg-[#0F1117] text-[#E5E7EB]">
            <div className="px-5 py-2.5 border-b border-white/10 bg-[#151821] flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono-ui text-xs text-white/80">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-highlight)]" />
                <span>hero.jsx</span>
              </div>
              <span className="font-mono-ui text-[10px] text-white/45">
                EDITABLE SANDBOX
              </span>
            </div>

            <div className="flex-1 p-5 sm:p-6 overflow-auto">
              <textarea
                value={codeValue}
                onChange={(e) => setCodeValue(e.target.value)}
                spellCheck={false}
                aria-label="Editable JSX hero snippet"
                className="w-full h-full resize-none bg-transparent font-mono-ui text-xs sm:text-sm leading-relaxed text-[#A9E6FF] focus:outline-none"
              />
            </div>

            <div className="px-5 py-3 border-t border-white/10 bg-[#151821] flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono-ui text-[11px] text-white/50">
                main · no unsaved changes
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setDevMode(false);
                  }}
                  className="px-4 py-1.5 rounded-lg text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  style={{
                    backgroundColor: "var(--accent-primary)",
                    color: "var(--accent-on-primary)",
                  }}
                >
                  Design mode
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    showToast("Spikey will review your code... just kidding ✦");
                  }}
                  className="px-4 py-1.5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-[#0D0E12] text-xs font-bold transition-colors cursor-pointer"
                >
                  Deploy
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toast Pill Notification */}
        {toast && (
          <div
            data-canvas-ui="true"
            className="absolute bottom-20 left-1/2 -translate-x-1/2 z-40 rounded-full bg-[#111215] text-[#FFFDF7] border border-white/20 px-4 py-1.5 font-mono-ui text-xs font-semibold shadow-xl whitespace-nowrap"
          >
            {toast}
          </div>
        )}
      </div>
    </div>
  );
};
