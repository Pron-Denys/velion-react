import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { axiosMoviesInfo } from "../../api/MoviesInfo";
import type { ContentType, MediaResponse } from "../../types/MoviesType";
import { CatalogHero } from "../sections/CatalogHero";
import { MovieModal } from "../modal/MovieModal";
import { MoviesSection } from "../sections/MoviesSection";
import "../styles/ShowMovies.css";

type MoviesPageProps = {
    type: ContentType;
    title?: string;
};

const SECTION_TITLES: Record<ContentType, string> = {
    Movie: "Усі фільми",
    Series: "Усі серіали",
    Animation: "Усі мультфільми",
    Anime: "Усе аніме",
};

export const MediaCategoryPage = ({ type, title }: MoviesPageProps) => {
    const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);
    const sectionTitle = title ?? SECTION_TITLES[type];

    useEffect(() => {
        setSelectedMovieId(null);
    }, [type]);

    const { data, isLoading, isError, error } = useQuery<MediaResponse>({
        queryKey: ["moviesInfo"],
        queryFn: axiosMoviesInfo,
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: true,
    });

    const movies = useMemo(
        () => (data?.items ?? []).filter((item) => item.contentType === type),
        [data?.items, type]
    );

    const featuredMovie = movies[0] ?? null;
    const restMovies = useMemo(() => movies.slice(1), [movies]);

    const selectedMovie = useMemo(
        () => movies.find((m) => m.id === selectedMovieId) ?? null,
        [movies, selectedMovieId]
    );

    const handlePlay = (url: string) => {
        window.open(url, "_blank", "noopener,noreferrer");
    };

    if (isLoading) return <p className="status">Завантаження контенту...</p>;
    if (isError) return <p className="error">Помилка: {(error as Error).message}</p>;
    if (!featuredMovie) return <p className="status">Контенту поки немає.</p>;

    return (
        <div className="movies-page">
            <CatalogHero
                item={featuredMovie}
                onPlay={handlePlay}
                onMoreInfo={setSelectedMovieId}
            />

            <div style={{ marginTop: "28px" }}>
                <MoviesSection
                    title={sectionTitle}
                    items={restMovies}
                    onSelectMovie={setSelectedMovieId}
                />
            </div>

            <MovieModal
                movie={selectedMovie}
                onClose={() => setSelectedMovieId(null)}
                onPlay={handlePlay}
            />
        </div>
    );
};