'use client';

import { useSearch } from '@/hooks/useSearch';
import { MovieCard } from '@/components/MovieCard';
import { Loader } from '@/components/Loader';
import { Search as SearchIcon, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SearchPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { query, setQuery, results, loading, error } = useSearch();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (!user) {
      router.push('/');
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  useEffect(() => {
    if (isAuthenticated) {
      inputRef.current?.focus();
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) return null;

  return (
    <main className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-12 relative max-w-3xl mx-auto">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <SearchIcon className="h-6 w-6 text-zinc-400 group-focus-within:text-white transition-colors" />
          </div>
          <input
            ref={inputRef}
            type="text"
            className="block w-full pl-12 pr-12 py-4 bg-zinc-900 border border-zinc-800 rounded-xl text-xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#e50914] focus:border-transparent transition-all shadow-lg"
            placeholder="Search movies, TV shows..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-zinc-400 hover:text-white transition-colors focus:outline-none"
            >
              <X className="h-6 w-6" />
            </button>
          )}
        </div>
      </div>

      <div className="min-h-[400px]">
        {loading ? (
          <Loader />
        ) : error ? (
          <div className="text-center text-red-500">{error}</div>
        ) : query && results.length === 0 ? (
          <div className="text-center text-zinc-400 mt-20">
            <p className="text-2xl font-semibold mb-2 text-zinc-300">No results found for "{query}"</p>
            <p>Try searching for a different title or genre.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {query && <h2 className="text-xl font-medium text-zinc-400">Search Results</h2>}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
              {results.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
