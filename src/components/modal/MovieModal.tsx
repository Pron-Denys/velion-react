import { useEffect } from "react";
import type { Movie } from "../../types/MoviesType";
import { MovieDetails } from "./MovieDetails";
import "../styles/MovieModal.css";

type MovieModalProps = {
    movie: Movie | null;
    onClose: () => void;
    onPlay?: (url: string) => void;
};

export const MovieModal = ({ movie, onClose, onPlay }: MovieModalProps) => {
    useEffect(() => {
        if (!movie) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [movie, onClose]);

    if (!movie) return null;

    return (
        <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={movie.name}
            onClick={onClose}
        >
            <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
                <button
                    type="button"
                    className="modal-close"
                    onClick={onClose}
                    aria-label="Закрити вікно"
                >
                    ✕
                </button>

                <MovieDetails movie={movie} onPlay={onPlay} />
            </div>
        </div>
    );
};