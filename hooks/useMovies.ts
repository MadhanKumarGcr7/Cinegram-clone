import { useState, useEffect } from 'react';
import { Movie } from '../types';
import { movieService } from '../services/movieService';

export function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMovies() {
      try {
        setLoading(true);
        const data = await movieService.getMovies();
        setMovies(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch movies.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  return { movies, loading, error };
}
