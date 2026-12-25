import type { Movie } from '@/types/movie';

type MoviesResponse = {
    results: Movie[];
};

export async function fetchMovies(query: string): Promise<Movie[]>{
    const params = new URLSearchParams({query: query});
    const url = `https://api.themoviedb.org/3/search/movie?${params}`;

    const res = await fetch(url, {
        headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
        },
    });

    if (!res.ok) {
        throw new Error("Request failed");
    }

    const data: MoviesResponse = await res.json();
    return data.results;
}