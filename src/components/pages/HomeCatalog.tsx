import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { axiosMoviesInfo } from "../../api/MoviesInfo";
import type { ContentType, MediaResponse, Movie } from "../../types/MoviesType";
import { MovieModal } from "../modal/MovieModal";
import { MoviesSection } from "../sections/MoviesSection";
import "../styles/ShowMovies.css";

const SECTION_CONFIG: ReadonlyArray<{ type: ContentType; title: string }> = [
    { type: "Movie", title: "Фільми" },
    { type: "Series", title: "Серіали" },
    { type: "Animation", title: "Мультфільми" },
    { type: "Anime", title: "Аніме" },
];

export const HomeCatalog = () => {
    const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);

    const { data, isLoading, isError, error, isFetching } = useQuery<MediaResponse>({
        queryKey: ["moviesInfo"],
        queryFn: axiosMoviesInfo,
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: true,
    });

    const groupedByType = useMemo(() => {
        const map: Record<ContentType, Movie[]> = {
            Movie: [],
            Series: [],
            Animation: [],
            Anime: [],
        };

        for (const item of data?.items ?? []) {
            map[item.contentType]?.push(item);
        }

        return map;
    }, [data?.items]);

    const selectedMovie = useMemo(
        () => data?.items.find((m) => m.id === selectedMovieId) ?? null,
        [data?.items, selectedMovieId]
    );

    const handlePlay = (url: string) => {
        window.open(url, "_blank", "noopener,noreferrer");
    };

    if (isLoading) return <p className="status">Завантаження даних...</p>;
    if (isError) return <p className="error">Помилка: {(error as Error).message}</p>;

    return (
        <div className="movies-page">
            <div className="movies-topbar">
                <h1 className="movies-brand-title">Каталог</h1>
                {isFetching && <p className="fetching">Оновлення...</p>}
            </div>

            {SECTION_CONFIG.map(({ type, title }) => (
                <MoviesSection
                    key={type}
                    title={title}
                    items={groupedByType[type]}
                    onSelectMovie={setSelectedMovieId}
                />
            ))}

            <MovieModal
                movie={selectedMovie}
                onClose={() => setSelectedMovieId(null)}
                onPlay={handlePlay}
            />
        </div>
    );
};