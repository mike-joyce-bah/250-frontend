import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/(app)/puzzle")({
  component: PuzzlePage,
});

const COLS = 3;
const ROWS = 4;
const PIECE_W = 120;
const PIECE_H = 120;
const IMG_W = COLS * PIECE_W; // 360px
const IMG_H = ROWS * PIECE_H; // 480px

// Gilbert Stuart's famous portrait of George Washington (public domain)
const IMAGE_URL =
  "https://imgs.search.brave.com/-xhfVD2AodTNm1UmO1l1xhbWSwNWM5YrXTs6bLgm__M/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YmF0dGxlZmllbGRz/Lm9yZy9zaXRlcy9k/ZWZhdWx0L2ZpbGVz/L3N0eWxlcy9zcXVh/cmlzaF93ZWJwL3B1/YmxpYy9XYXNoaW5n/dG9uX0xhbnNkb3du/ZS5qcGcud2VicD9o/PTcyNmQzMjFhJml0/b2s9QTg1RW41UVA";

interface PieceInfo {
  id: string;
  row: number;
  col: number;
  title: string;
  description: string;
}

// Pieces ordered row-major (top-left → bottom-right) for CSS grid layout
const PIECES: PieceInfo[] = [
  {
    id: "0-0",
    row: 0,
    col: 0,
    title: "A Virginia Childhood",
    description:
      "George Washington was born on February 22, 1732, in Westmoreland County, Virginia. Growing up on a plantation, he learned farming and land surveying. These early lessons in hard work and responsibility shaped the great leader he would become.",
  },
  {
    id: "0-1",
    row: 0,
    col: 1,
    title: "Young Surveyor",
    description:
      "As a teenager, Washington mapped wild Virginia forests as a surveyor. Trekking through rugged wilderness built his toughness and sharp eye for the land. This adventurous work prepared him well for the challenges of leading an army.",
  },
  {
    id: "0-2",
    row: 0,
    col: 2,
    title: "Soldier in the Wilderness",
    description:
      "Washington first fought as a soldier in the French and Indian War at age 21. Though defeated in early battles, he showed remarkable bravery under fire. He learned from every setback and grew stronger and wiser with each challenge.",
  },
  {
    id: "1-0",
    row: 1,
    col: 0,
    title: "Life at Mount Vernon",
    description:
      "Washington's cherished home was Mount Vernon, a beautiful Virginia estate overlooking the Potomac River. He loved farming and caring for the land. No matter how far duty called him, he always longed to return to his beloved home.",
  },
  {
    id: "1-1",
    row: 1,
    col: 1,
    title: "Martha Washington",
    description:
      "George married Martha Dandridge Custis in 1759. She was a devoted partner who supported him through every trial. Martha even traveled to army camps during the Revolutionary War to encourage the weary soldiers and boost their spirits.",
  },
  {
    id: "1-2",
    row: 1,
    col: 2,
    title: "A Leader Steps Up",
    description:
      "In 1775, the Continental Congress chose Washington to command the new American army. His calm confidence and respected reputation made him the clear choice. He accepted humbly, refusing any salary, saying it was his duty to serve.",
  },
  {
    id: "2-0",
    row: 2,
    col: 0,
    title: "Crossing the Delaware",
    description:
      "On Christmas night 1776, Washington led his troops across an icy river for a daring surprise attack. This bold victory lifted American spirits when hope was nearly gone. It proved that Washington would never quit, even in the darkest times.",
  },
  {
    id: "2-1",
    row: 2,
    col: 1,
    title: "Valley Forge",
    description:
      "The winter of 1777–1778 at Valley Forge was brutal — freezing cold, little food, and exhausting. Washington stayed with his men through every hardship. His loyalty kept the army together when many soldiers were ready to give up.",
  },
  {
    id: "2-2",
    row: 2,
    col: 2,
    title: "Victory at Yorktown",
    description:
      "In 1781, Washington trapped British General Cornwallis at Yorktown, Virginia. After a fierce siege, Cornwallis surrendered. This great victory effectively ended the Revolutionary War and secured freedom for the new United States of America.",
  },
  {
    id: "3-0",
    row: 3,
    col: 0,
    title: "Shaping the Constitution",
    description:
      "In 1787, Washington led the Constitutional Convention in Philadelphia. Delegates from every state trusted him to guide the creation of the U.S. Constitution. His steady leadership helped craft the laws that still govern America today.",
  },
  {
    id: "3-1",
    row: 3,
    col: 1,
    title: "First President",
    description:
      "On April 30, 1789, Washington became America's first President, elected unanimously. He created many traditions presidents still follow today. Known as the 'Father of His Country,' he set the standard for every leader who came after him.",
  },
  {
    id: "3-2",
    row: 3,
    col: 2,
    title: "Farewell Address",
    description:
      "In 1797, Washington chose to step down after two terms as President. His Farewell Address warned Americans to stay united and avoid unnecessary wars. By peacefully giving up power, he showed the whole world what true democracy looks like.",
  },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

const pieceMap = Object.fromEntries(PIECES.map((p) => [p.id, p]));

function PuzzlePage() {
  const [available, setAvailable] = useState(() =>
    shuffle(PIECES.map((p) => p.id)),
  );
  const [placed, setPlaced] = useState<Set<string>>(new Set());
  const [dragging, setDragging] = useState<string | null>(null);
  const [modal, setModal] = useState<PieceInfo | null>(null);
  const [wrongSlot, setWrongSlot] = useState<string | null>(null);

  const handleDrop = (slotRow: number, slotCol: number) => {
    if (!dragging) return;
    const piece = pieceMap[dragging]!;
    if (piece.row === slotRow && piece.col === slotCol) {
      setPlaced((prev) => new Set([...prev, dragging]));
      setAvailable((prev) => prev.filter((id) => id !== dragging));
      setModal(piece);
    } else {
      const slotId = `${slotRow}-${slotCol}`;
      setWrongSlot(slotId);
      setTimeout(() => setWrongSlot(null), 600);
    }
    setDragging(null);
  };

  const allPlaced = placed.size === PIECES.length;

  return (
    <div className="p-6 min-h-full bg-amber-50">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-amber-900">
          George Washington Puzzle
        </h1>
        <p className="text-amber-700 mt-1">
          Drag each piece to its correct spot to reveal the portrait!
        </p>
      </div>

      <div className="flex gap-8 items-start flex-wrap">
        {/* Left: Piece tray */}
        <div
          style={{ width: 422 }}
          className="bg-amber-100 border-2 border-amber-300 rounded-xl p-4 shrink-0"
        >
          <h2 className="text-sm font-semibold text-amber-800 mb-3 uppercase tracking-wide">
            Puzzle Pieces
          </h2>
          <div className="flex flex-wrap gap-2">
            {available.map((id) => {
              const piece = pieceMap[id]!;
              return (
                <div
                  key={id}
                  draggable
                  onDragStart={() => setDragging(id)}
                  onDragEnd={() => setDragging(null)}
                  style={{
                    width: PIECE_W,
                    height: PIECE_H,
                    backgroundImage: `url(${IMAGE_URL})`,
                    backgroundSize: `${IMG_W}px ${IMG_H}px`,
                    backgroundPosition: `-${piece.col * PIECE_W}px -${piece.row * PIECE_H}px`,
                    cursor: "grab",
                    opacity: dragging === id ? 0.4 : 1,
                  }}
                  className="rounded-lg shadow-md border-2 border-amber-400 hover:scale-105 transition-transform hover:shadow-lg select-none"
                />
              );
            })}
            {available.length === 0 && (
              <p className="text-sm text-amber-600 italic py-2">
                All pieces placed!
              </p>
            )}
          </div>
        </div>

        {/* Right: Puzzle board */}
        <div className="shrink-0">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${COLS}, ${PIECE_W}px)`,
              gridTemplateRows: `repeat(${ROWS}, ${PIECE_H}px)`,
              gap: 2,
              background: "#92400e",
              padding: 2,
              borderRadius: 12,
            }}
            className="shadow-xl"
          >
            {PIECES.map((piece) => {
              const isPlaced = placed.has(piece.id);
              const slotId = `${piece.row}-${piece.col}`;
              const isWrong = wrongSlot === slotId;
              return (
                <div
                  key={piece.id}
                  onDragOver={(e) => {
                    if (!isPlaced) e.preventDefault();
                  }}
                  onDrop={() => !isPlaced && handleDrop(piece.row, piece.col)}
                  style={{
                    width: PIECE_W,
                    height: PIECE_H,
                    ...(isPlaced
                      ? {
                          backgroundImage: `url(${IMAGE_URL})`,
                          backgroundSize: `${IMG_W}px ${IMG_H}px`,
                          backgroundPosition: `-${piece.col * PIECE_W}px -${piece.row * PIECE_H}px`,
                        }
                      : {}),
                  }}
                  className={[
                    "flex items-center justify-center select-none transition-colors duration-200",
                    isPlaced
                      ? ""
                      : isWrong
                        ? "bg-red-200"
                        : "bg-amber-900/20 hover:bg-amber-900/30",
                  ].join(" ")}
                >
                  {!isPlaced && (
                    <span className="text-3xl text-amber-200/40 select-none">
                      ?
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-amber-700 text-center font-medium">
            {placed.size} / {PIECES.length} pieces placed
          </p>
        </div>
      </div>

      {/* Completion banner */}
      {allPlaced && (
        <div className="mt-8 p-6 bg-green-100 border-2 border-green-400 rounded-xl text-center max-w-lg">
          <p className="text-2xl font-bold text-green-800">
            Congratulations! 🎉
          </p>
          <p className="text-green-700 mt-2">
            You completed the George Washington puzzle and learned 12 amazing
            facts about our first President!
          </p>
        </div>
      )}

      {/* Educational fact modal */}
      {modal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setModal(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Placeholder for the educational image */}
            <div className="w-full h-36 bg-amber-50 flex items-center justify-center border-b border-amber-100">
              <div className="text-center">
                <span className="text-5xl">🏛️</span>
                <p className="text-xs text-amber-400 mt-1">Image coming soon</p>
              </div>
            </div>

            <div className="p-6">
              <span className="inline-block bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full mb-3 uppercase tracking-wide">
                Did you know?
              </span>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {modal.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {modal.description}
              </p>
              <button
                type="button"
                onClick={() => setModal(null)}
                className="mt-5 w-full bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-semibold py-2.5 rounded-xl transition-colors"
              >
                Keep Puzzling!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
