'use client';

import { use, useState, useEffect } from 'react';
import { useMovie } from '@/hooks/useMovie';
import { VideoPlayer } from '@/components/VideoPlayer';
import { Loader } from '@/components/Loader';
import { Star, Clock, Calendar, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/Button';
import { useRouter } from 'next/navigation';

export default function MoviePage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const unwrappedParams = use(params);
  const { movie, loading, error } = useMovie(unwrappedParams.id);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (!user) {
      router.push('/');
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  if (!isAuthenticated) return null;

  if (loading) return <Loader />;
  if (error || !movie) return <div className="text-center text-red-500 mt-20">{error || 'Movie not found'}</div>;

  return (
    <main className="min-h-screen pb-20 bg-black">
      {/* Video Player Section */}
      <section className="w-full max-w-[1600px] mx-auto bg-black pt-4">
        <VideoPlayer 
          title={movie.title}
          posterUrl={movie.backdropUrl || movie.posterUrl}
          videoUrl={movie.videoUrl}
        />
      </section>

      {/* Details Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Main Info */}
          <div className="md:col-span-2 space-y-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">{movie.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400 font-medium">
                <span className="flex items-center gap-1 text-green-400">
                  <Star className="w-4 h-4 fill-current" /> {movie.rating} Match
                </span>
                <span>{movie.year}</span>
                <span className="flex items-center gap-1 border border-zinc-700 px-2 py-0.5 rounded text-xs text-zinc-300">
                  HD
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" /> {movie.duration}
                </span>
              </div>
            </div>

            <p className="text-lg text-zinc-300 leading-relaxed md:pr-10">
              {movie.description}
            </p>
            
            <div className="flex gap-4">
              <Button size="lg" className="w-full sm:w-auto">Add to My List</Button>
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">Rate</Button>
            </div>
          </div>

          {/* Sidebar Metadata */}
          <div className="space-y-6 text-sm text-zinc-400">
            <div>
              <span className="text-zinc-500 block mb-1">Genres:</span>
              <div className="flex flex-wrap gap-2">
                {movie.genre.map((g) => (
                  <span key={g} className="text-white hover:underline cursor-pointer">{g}</span>
                ))}
              </div>
            </div>
            
            <div>
              <span className="text-zinc-500 block mb-1">Maturity Rating:</span>
              <div className="flex items-center gap-2">
                <span className="border border-zinc-600 px-2 py-1 rounded text-white font-medium">PG-13</span>
                <span>Recommended for ages 13 and up</span>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
