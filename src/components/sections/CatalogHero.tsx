import type { Movie } from "../../types/MoviesType";
import "../styles/CatalogHero.css";

type CatalogHeroProps = {
  item: Movie;
  onPlay?: (url: string) => void;
  onMoreInfo?: (id: number) => void;
};

export const CatalogHero = ({ item, onPlay, onMoreInfo }: CatalogHeroProps) => {
  const canWatchFull = item.isAvailable && Boolean(item.fullVideoUrl);
  const hasTrailer = Boolean(item.trailer);

  return (
    <section
      className="catalog-hero"
      style={{ backgroundImage: `url(${item.poster})` }}
    >
      <div className="catalog-hero__gradient" />

      <div className="catalog-hero__content">
        <div className="catalog-hero__meta">
          <span className="catalog-hero__badge">{item.contentType}</span>
          <span>{item.releaseYear}</span>
          <span>•</span>
          <span>{item.genreName}</span>
          {!item.isAvailable && (
            <span className="catalog-hero__unavailable">Недоступно</span>
          )}
        </div>

        <h1 className="catalog-hero__title">{item.name}</h1>
        <p className="catalog-hero__description">{item.description}</p>

        <div className="catalog-hero__actions">
          {canWatchFull && (
            <button
              type="button"
              className="hero-btn hero-btn--primary"
              onClick={() => onPlay?.(item.fullVideoUrl!)}
            >
              ▶ Дивитися
            </button>
          )}

          {hasTrailer && (
            <button
              type="button"
              className="hero-btn hero-btn--secondary"
              onClick={() => onPlay?.(item.trailer!)}
            >
              Трейлер
            </button>
          )}

          <button
            type="button"
            className="hero-btn hero-btn--ghost"
            onClick={() => onMoreInfo?.(item.id)}
          >
            Детальніше
          </button>
        </div>
      </div>
    </section>
  );
};