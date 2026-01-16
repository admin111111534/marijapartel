import { useEffect, useState } from "react";

type Img = { src: string; alt?: string };

export default function Lightbox({
  images,
  startIndex = 0,
  onClose,
}: {
  images: Img[];
  startIndex?: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(startIndex);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((prev) => Math.min(prev + 1, images.length - 1));
      if (e.key === "ArrowLeft") setIndex((prev) => Math.max(prev - 1, 0));
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [images.length, onClose]);

  useEffect(() => setIndex(startIndex), [startIndex]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <button
        aria-label="Zatvori"
        onClick={onClose}
        className="absolute top-6 right-6 text-white text-2xl"
      >
        ×
      </button>

      <div className="max-w-[1200px] w-full max-h-[90vh] flex items-center justify-center relative">
        <button
          onClick={() => setIndex(Math.max(index - 1, 0))}
          className="absolute left-2 text-white text-3xl p-2 bg-black/30 rounded-full"
          aria-label="Prethodna"
        >
          ‹
        </button>

        <img
          src={images[index].src}
          alt={images[index].alt ?? ""}
          className="max-h-[86vh] w-auto max-w-full object-contain mx-auto rounded"
        />

        <button
          onClick={() => setIndex(Math.min(index + 1, images.length - 1))}
          className="absolute right-2 text-white text-3xl p-2 bg-black/30 rounded-full"
          aria-label="Sledeća"
        >
          ›
        </button>
      </div>
    </div>
  );
}
