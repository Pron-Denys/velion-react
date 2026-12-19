import type { Movie } from "../../types/MoviesType";
import "../styles/MovieDetails.css";

type MovieDetailsProps = {
  movie: Movie;
  onBack?: () => void;
  onPlay?: (url: string) => void;
};

export const MovieDetails = ({ movie, onBack, onPlay }: MovieDetailsProps) => {
  const canWatchFull = movie.isAvailable && Boolean(movie.fullVideoUrl);
  const hasTrailer = Boolean(movie.trailer);

  return (
    <article className="details-page">
      <div
        className="details-hero"
        style={{ backgroundImage: `url(${movie.poster})` }}
      >
        <div className="details-gradient" />

        {onBack && (
          <button type="button" className="details-back" onClick={onBack}>
            ← Назад
          </button>
        )}

        <div className="details-content">
          <div className="details-meta">
            <span className="details-badge">{movie.contentType}</span>
            <span>{movie.releaseYear}</span>
            <span>•</span>
            <span>{movie.genreName}</span>
            {!movie.isAvailable && (
              <span className="details-unavailable">Недоступно</span>
            )}
          </div>

          <h1 className="details-title">{movie.name}</h1>

          <p className="details-description">{movie.description}</p>

          <div className="details-actions">
            {canWatchFull && (
              <button
                type="button"
                className="btn-primary"
                onClick={() => onPlay?.(movie.fullVideoUrl!)}
              >
                ▶ Дивитися
              </button>
            )}

            {hasTrailer && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onPlay?.(movie.trailer!)}
              >
                Трейлер
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};