import { useCallback, useEffect, useRef, useState } from "react";
import type { Movie } from "../../types/MoviesType";

type MoviesSectionProps = {
  title: string;
  items: Movie[];
  onSelectMovie: (id: number) => void;
};

export const MoviesSection = ({
  title,
  items,
  onSelectMovie,
}: MoviesSectionProps) => {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const el = railRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [items.length, updateScrollButtons]);

  const handleScroll = (direction: "left" | "right") => {
    const el = railRef.current;
    if (!el) return;

    const offset = Math.round(el.clientWidth * 0.8);
    el.scrollBy({
      left: direction === "left" ? -offset : offset,
      behavior: "smooth",
    });
  };

  if (items.length === 0) return null;

  return (
    <section className="movies-section">
      <div className="movies-header">
        <h2 className="movies-title">{title}</h2>
      </div>

      <div className="rail-wrapper">
        {canScrollLeft && (
          <button
            type="button"
            className="rail-btn rail-btn--prev"
            onClick={() => handleScroll("left")}
            aria-label={`Прокрутити ${title} вліво`}
          >
            ‹
          </button>
        )}

        <div
          ref={railRef}
          className="movies-grid"
          onScroll={updateScrollButtons}
        >
          {items.map((m) => (
            <button
              key={m.id}
              type="button"
              className="movie-card"
              onClick={() => onSelectMovie(m.id)}
            >
              <img className="movie-poster" src={m.poster} alt={m.name} />
              <div className="movie-overlay">
                <h3 className="movie-name">{m.name}</h3>
                <div className="movie-meta">
                  <span>{m.releaseYear}</span>
                  <span>•</span>
                  <span>{m.genreName}</span>
                  <span className="movie-badge">{m.contentType}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {canScrollRight && (
          <button
            type="button"
            className="rail-btn rail-btn--next"
            onClick={() => handleScroll("right")}
            aria-label={`Прокрутити ${title} вправо`}
          >
            ›
          </button>
        )}
      </div>
    </section>
  );
};