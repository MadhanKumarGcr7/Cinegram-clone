'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Movie } from '../types';
import { Play, Star, Clock, Heart } from 'lucide-react';

interface MovieCardProps {
  movie: Movie;
  priority?: boolean;
  onHoverEnter?: () => void;
  onHoverLeave?: () => void;
}

export function MovieCard({ movie, priority = false, onHoverEnter, onHoverLeave }: MovieCardProps) {
  const [likes, setLikes] = useState(0);
  const [userLiked, setUserLiked] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`/api/movies/${movie.id}/like`)
      .then(res => res.json())
      .then(data => {
        if (!data.error) {
          setLikes(data.count);
          setUserLiked(data.userLiked);
        }
      })
      .catch(console.error);
  }, [movie.id]);

  const handleLike = async (e: React.MouseEvent) => {
    e.preventDefault(); 
    e.stopPropagation();
    
    if (loading) return;
    
    setLoading(true);
    const previousLiked = userLiked;
    const previousLikes = likes;
    setUserLiked(!userLiked);
    setLikes(likes + (userLiked ? -1 : 1));

    try {
      const res = await fetch(`/api/movies/${movie.id}/like`, { method: 'POST' });
      const data = await res.json();
      if (res.ok && !data.error) {
        setLikes(data.count);
        setUserLiked(data.userLiked);
      } else {
        setUserLiked(previousLiked);
        setLikes(previousLikes);
        if (data.error === 'Unauthorized. Please login to like movies.') {
          alert('Please login to like movies.');
        }
      }
    } catch (err) {
      setUserLiked(previousLiked);
      setLikes(previousLikes);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Link 
      href={`/movie/${movie.id}`}
      onMouseEnter={onHoverEnter}
      onMouseLeave={onHoverLeave}
      className="group relative flex flex-col rounded-lg overflow-hidden transition-all duration-300 hover:scale-108 hover:z-10 focus:outline-none focus:ring-2 focus:ring-[#e50914] focus:ring-offset-2 focus:ring-offset-background hover:shadow-[0_0_20px_rgba(229,9,20,0.5)] border border-transparent hover:border-zinc-800"
    >
      <div className="aspect-video w-full relative overflow-hidden bg-zinc-900">
        <img
          src={movie.backdropUrl || movie.posterUrl}
          alt={movie.title}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-60"
          loading={priority ? "eager" : "lazy"}
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />

        {/* Floating play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-[#e50914]/90 p-3 rounded-full text-white backdrop-blur-sm shadow-lg shadow-black/50 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            <Play className="h-8 w-8 fill-current ml-1" />
          </div>
        </div>

        {/* Hover card info bar */}
        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black via-black/90 to-transparent flex justify-between items-end">
          <div>
            <h3 className="text-white font-bold text-lg mb-1 line-clamp-1 group-hover:text-[#e50914] transition-colors">{movie.title}</h3>
            
            <div className="flex items-center gap-3 text-xs text-zinc-300">
              <div className="flex items-center gap-1 text-green-400 font-medium">
                <Star className="w-3 h-3 fill-current" />
                <span>{movie.rating}</span>
              </div>
              <span>•</span>
              <span>{movie.year}</span>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{movie.duration}</span>
              </div>
            </div>
          </div>
          
          <button 
            onClick={handleLike}
            className="flex flex-col items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            disabled={loading}
          >
            <Heart className={`w-6 h-6 transition-colors ${userLiked ? 'fill-[#e50914] text-[#e50914]' : 'text-white hover:text-[#e50914]'}`} />
            <span className="text-xs text-white font-medium">{likes}</span>
          </button>
        </div>
      </div>
    </Link>
  );
}
