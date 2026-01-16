import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/cce12c7d-ad71-410e-846c-3ff8cf32d2b1/1.jpg",
  "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/7c8deb50-3a7f-4e4f-a41e-75ba6de21dd7/2.jpg",
  "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/7cd12ab3-9e65-4add-85fb-d04c98e46d57/3.jpg",
  "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/8a2024d3-a5e6-4fa2-9682-4563b5966d5f/4.jpg",
  "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/fb72e1aa-06c9-4030-b99e-cae7872f5f66/5.jpg",
  "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/835d6bdf-ea7c-4017-a928-f81b4ea06009/6.jpg",
  "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/fd7d9d01-6880-498c-8e1d-65561d1f8b3a/7.jpg",
  "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/b6d47ea3-13a1-48ad-8ca8-c40cf2efb022/8.jpg",
  "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/6b88be12-d056-46c7-99d1-b61db45e0b4d/9.jpg",
  "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/f13fd3b1-4873-4de2-bcbd-327d4da02423/10.jpg",
  "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/339daa87-97c1-4d1e-930b-10626fb002cc/11.jpg",
];

const MenuGallery = () => {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + images.length) % images.length);
      if (e.key === "Escape") navigate(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <div className="min-h-screen min-w-screen bg-background text-foreground flex flex-col">
      <div className="flex items-center justify-between p-6 border-b border-champagne/10">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 rounded-md border border-champagne/20 text-foreground hover:bg-transparent hover:text-champagne hover:border-champagne transition-colors duration-200"
        >
          <span className="font-body uppercase text-xs tracking-[0.15em]">Nazad</span>
        </button>
        <div className="text-center">
          <span className="font-display text-xl md:text-2xl">Jelovnik</span>
        </div>
        <div style={{ width: 64 }} />
      </div>

      <div className="flex-1 relative flex items-center justify-center overflow-hidden">
        <img
          src={images[index]}
          alt={`Jelovnik ${index + 1}`}
          className="w-full h-full object-contain max-h-[calc(100vh-96px)] cursor-pointer"
          onClick={next}
        />

        {/* Prev */}
        <button
          onClick={prev}
          aria-label="Prethodna"
          className="absolute left-6 top-1/2 -translate-y-1/2 bg-espresso/60 text-champagne p-3 rounded-full hover:bg-espresso transition-colors"
        >
          <ChevronLeft />
        </button>

        {/* Next */}
        <button
          onClick={next}
          aria-label="Sledeca"
          className="absolute right-6 top-1/2 -translate-y-1/2 bg-espresso/60 text-champagne p-3 rounded-full hover:bg-espresso transition-colors"
        >
          <ChevronRight />
        </button>

        {/* Counter at bottom */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-espresso/40 px-4 py-2 rounded-md text-xs font-body tracking-wider text-champagne">
          {index + 1} / {images.length}
        </div>

        {/* Click zones for previous/next on sides (mobile friendly) */}
        <div className="absolute inset-0 flex">
          <div className="flex-1" onClick={prev} />
          <div className="flex-1" onClick={next} />
        </div>
      </div>
    </div>
  );
};

export default MenuGallery;
