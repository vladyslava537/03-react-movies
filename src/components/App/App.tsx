import styles from "./App.module.css";
import { useState } from "react";
import type { Movie } from "@/types/movie";
import { SearchBar } from "@/components/SearchBar/SearchBar";
import { toast, Toaster } from "sonner";
import { fetchMovies } from "@/services/movieService";
import { Loader } from "@/components/Loader/Loader";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { MovieGrid } from "@/components/MovieGrid/MovieGrid";
import { MovieModal } from "@/components/MovieModal/MovieModal";

export function App() {

  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setLoading] = useState(false);
  const [isError, setError] = useState(false);
  const [selectedMovie, setSelect] = useState<Movie | null>(null);

  async function searchMovies(query: string) {
    setMovies([]);
    setError(false);
    setLoading(true);

    try {
      const data = await fetchMovies(query);
      if (data.length === 0) {
        toast.error("No movies found for your request.");
      }

      setMovies(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  function selectMovie(movie: Movie) {
    setSelect(movie);
  }

  function closeModal() {
    setSelect(null);
  }

  return (
    <div className={styles.app}>
      <SearchBar onSubmit={searchMovies} />
      <main className={styles.container}>
        {isLoading && <Loader />}
        {isError && <ErrorMessage />}
        {movies.length > 0 && <MovieGrid movies={movies} onSelect={selectMovie} />}
      </main>
      {selectedMovie && <MovieModal movie={selectedMovie} onClose={closeModal} />}
      <Toaster />
    </div>

  );
}
