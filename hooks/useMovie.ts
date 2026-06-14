import { useState, useEffect } from 'react';
import { Movie } from '../types';
import { movieService } from '../services/movieService';

export function useMovie(id: string) {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMovie() {
      if (!id) return;
      
      try {
        setLoading(true);
        const data = await movieService.getMovieById(id);
        if (data) {
          setMovie(data);
          setError(null);
        } else {
          setError('Movie not found.');
        }
      } catch (err) {
        setError('Failed to fetch movie.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchMovie();
  }, [id]);

  return { movie, loading, error };
}
