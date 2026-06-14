import { useState, useEffect } from 'react';
import { Movie } from '../types';
import { movieService } from '../services/movieService';

export function useSearch(initialQuery: string = '') {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      try {
        setLoading(true);
        const data = await movieService.searchMovies(query);
        setResults(data);
        setError(null);
      } catch (err) {
        setError('Failed to search movies.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 500); // 500ms debounce

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return { query, setQuery, results, loading, error };
}
