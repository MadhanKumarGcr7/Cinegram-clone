'use client';

import { useState, useEffect } from 'react';
import { useMovies } from '@/hooks/useMovies';
import { MovieCard } from '@/components/MovieCard';
import { Loader } from '@/components/Loader';
import { Play, Info, X, ChevronLeft, Film, Tv, Flame, Heart, Sparkles, TrendingUp } from 'lucide-react';
import { Button } from '@/components/Button';
import { Movie } from '../../types';
import { VideoPlayer } from '@/components/VideoPlayer';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// Director data with custom poster images
const DIRECTORS = [
  {
    name: 'Mari Selvaraj',
    img: '/mari-img.jpg',
    role: 'Director',
    posters: [
      { src: '/1-1.jpg', title: 'Vaazhai' },
      { src: '/1-2.jpg', title: 'Bison' },
      { src: '/1-3.jpg', title: 'Karnan' },
      { src: '/1-4.jpg', title: 'Maamannan' },
    ],
  },
  {
    name: 'Vetrimaaran',
    img: '/vetri-img.jpg',
    role: 'Director',
    posters: [
      { src: '/2-1.jpg', title: 'Vadachennai' },
      { src: '/2-2.jpg', title: 'Asuran' },
      { src: '/2-3.jpg', title: 'Aadukalam' },
      { src: '/2-4.jpg', title: 'Bad Girl' },
    ],
  },
  {
    name: 'Shankar',
    img: '/shankar-img.jpg',
    role: 'Director',
    posters: [
      { src: '/3-1.jpg', title: 'Anniyan' },
      { src: '/3-2.jpg', title: 'Mudhalvan' },
      { src: '/3-3.jpg', title: 'I' },
      { src: '/34.jpg', title: 'Enthiran' },
    ],
  },
];

const TV_SHOWS = [
  {
    id: "tv-1",
    title: "Suzhal: The Vortex",
    description: "A crime thriller set in a small industrial town in Tamil Nadu, where the investigation of a minor case unravels a dark, mythological secret.",
    posterUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=800&h=1200",
    backdropUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=1920&h=1080",
    rating: 4.8,
    year: 2022,
    duration: "1 Season (8 Episodes)",
    genre: ["Thriller", "Crime", "Mystery", "Tamil"]
  },
  {
    id: "tv-2",
    title: "The Family Man",
    description: "A world-class intelligence officer struggles to balance his secret, highly dangerous undercover career with his mundane domestic life.",
    posterUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800&h=1200",
    backdropUrl: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80&w=1920&h=1080",
    rating: 4.9,
    year: 2021,
    duration: "2 Seasons (19 Episodes)",
    genre: ["Action", "Drama", "Comedy"]
  },
  {
    id: "tv-3",
    title: "Farzi",
    description: "A brilliant small-time artist designs the ultimate counterfeit cash scheme, pulling him into a high-stakes game of cat-and-mouse with a fiery task force officer.",
    posterUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800&h=1200",
    backdropUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=1920&h=1080",
    rating: 4.7,
    year: 2023,
    duration: "1 Season (8 Episodes)",
    genre: ["Crime", "Drama", "Thriller"]
  },
  {
    id: "tv-4",
    title: "Stranger Things",
    description: "When a young boy vanishes from a sleepy Indiana town, his friends uncover a series of extraordinary mysteries involving secret government experiments and terrifying supernatural forces.",
    posterUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=800&h=1200",
    backdropUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1920&h=1080",
    rating: 4.8,
    year: 2022,
    duration: "4 Seasons (34 Episodes)",
    genre: ["Sci-Fi", "Drama", "Mystery"]
  },
  {
    id: "tv-5",
    title: "Dark",
    description: "A missing child sets four families on a frantic hunt for answers as they unearth a mind-bending mystery that spans three generations and defies time itself.",
    posterUrl: "https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&q=80&w=800&h=1200",
    backdropUrl: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=1920&h=1080",
    rating: 4.9,
    year: 2020,
    duration: "3 Seasons (26 Episodes)",
    genre: ["Sci-Fi", "Thriller", "Mystery"]
  },
  {
    id: "tv-6",
    title: "Breaking Bad",
    description: "A terminally ill high school chemistry teacher teams up with a former student to manufacture and sell premium crystal meth to secure his family's financial future.",
    posterUrl: "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?auto=format&fit=crop&q=80&w=800&h=1200",
    backdropUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=1920&h=1080",
    rating: 4.9,
    year: 2013,
    duration: "5 Seasons (62 Episodes)",
    genre: ["Crime", "Drama", "Thriller"]
  }
];

type Director = (typeof DIRECTORS)[number];
type Poster = { src: string; title: string };

export default function Home() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { movies, loading, error } = useMovies();
  const [hoveredMovie, setHoveredMovie] = useState<Movie | null>(null);
  const [activeVideoMovie, setActiveVideoMovie] = useState<Movie | null>(null);
  const [selectedDirector, setSelectedDirector] = useState<Director | null>(null);
  const [activePosterId, setActivePosterId] = useState<string | null>(null);

  // Tab & Custom Search Parameter states
  const [activeTab, setActiveTab] = useState('home');
  const [movieFilter, setMovieFilter] = useState('All');
  const [likedMovieIds, setLikedMovieIds] = useState<string[]>([]);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (!user) {
      router.push('/');
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  // Bulletproof client-side query param listener
  useEffect(() => {
    const handleUrlChange = () => {
      const params = new URLSearchParams(window.location.search);
      setActiveTab(params.get('tab') || 'home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    handleUrlChange();
    window.addEventListener('popstate', handleUrlChange);

    const originalPushState = window.history.pushState;
    window.history.pushState = function(...args) {
      originalPushState.apply(this, args);
      handleUrlChange();
    };

    const originalReplaceState = window.history.replaceState;
    window.history.replaceState = function(...args) {
      originalReplaceState.apply(this, args);
      handleUrlChange();
    };

    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.history.pushState = originalPushState;
      window.history.replaceState = originalReplaceState;
    };
  }, []);

  // Fetch liked movies list
  const fetchLikedMovies = async () => {
    try {
      const res = await fetch('/api/movies/likes');
      if (res.ok) {
        const data = await res.json();
        setLikedMovieIds(data.likedIds || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchLikedMovies();
    }
  }, [isAuthenticated, activeTab]);

  // Lock body scroll when any modal is open
  useEffect(() => {
    if (activeVideoMovie || selectedDirector) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeVideoMovie, selectedDirector]);

  if (!isAuthenticated) return null;
  if (loading) return <Loader />;
  if (error) return <div className="text-center text-red-500 mt-20">{error}</div>;
  if (!movies.length) return null;

  const featuredMovie = hoveredMovie || movies[0];

  // Posters for the selected director
  const directorPosters: Poster[] = selectedDirector?.posters ?? [];

  return (
    <main className="min-h-screen pb-24 bg-black pt-16">
      
      {/* ── TABS RENDERING ── */}

      {/* 1. HOME VIEW */}
      {activeTab === 'home' && (
        <>
          {/* Featured Hero Section */}
          <section className="relative h-[78vh] w-full mb-10 overflow-hidden">
            <div className="absolute inset-0">
              <img
                key={`img-${featuredMovie.id}`}
                src={featuredMovie.backdropUrl || featuredMovie.posterUrl}
                alt={featuredMovie.title}
                className="w-full h-full object-cover animate-hero-fade"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </div>

            <div className="relative h-full flex items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
              <div key={`content-${featuredMovie.id}`} className="max-w-2xl mt-20 animate-hero-fade">
                <div className="flex items-center gap-2 mb-3 bg-[#e50914]/15 border border-[#e50914]/30 px-3 py-1 rounded-full w-max text-xs font-semibold text-[#e50914] tracking-wider uppercase select-none">
                  <Sparkles className="w-3.5 h-3.5" />
                  Featured Cinematic Masterpiece
                </div>
                <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                  {featuredMovie.title}
                </h1>
                <p className="text-base md:text-lg text-zinc-300 mb-8 line-clamp-3 md:line-clamp-none max-w-xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] leading-relaxed">
                  {featuredMovie.description}
                </p>

                <div className="flex items-center gap-4">
                  <Button
                    size="lg"
                    className="gap-2.5 text-black bg-white hover:bg-zinc-200 shadow-xl shadow-black/40 font-bold transition-all duration-300 hover:scale-105"
                    onClick={() => setActiveVideoMovie(featuredMovie)}
                  >
                    <Play className="w-5 h-5 fill-current" />
                    Play Now
                  </Button>
                  <Link href={`/movie/${featuredMovie.id}`} passHref>
                    <Button size="lg" variant="secondary" className="gap-2 bg-zinc-800/80 hover:bg-zinc-700 backdrop-blur-md text-white transition-all duration-300 hover:scale-105">
                      <Info className="w-5 h-5" />
                      More Info
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Movie Sections */}
          <section className="w-full overflow-hidden flex flex-col gap-14 pb-16">
            {/* All Movies (Marquee) */}
            <div>
              <h2 className="text-2xl font-bold mb-4 text-zinc-100 flex items-center gap-2.5 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Sparkles className="w-5 h-5 text-[#e50914]" />
                All Movies
              </h2>
              <div className="flex relative w-full overflow-hidden mask-image-gradient">
                <div className="flex gap-4 md:gap-6 animate-marquee w-max py-2 hover:pause pl-4 sm:pl-6 lg:pl-8">
                  {[...movies, ...movies].map((movie, index) => (
                    <div key={`all-${movie.id}-${index}`} className="w-[280px] sm:w-[320px] md:w-[400px] flex-shrink-0">
                      <MovieCard
                        movie={movie}
                        priority={index < 5}
                        onHoverEnter={() => setHoveredMovie(movie)}
                        onHoverLeave={() => setHoveredMovie(null)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Gems for You (Scrollable) */}
            <div>
              <h2 className="text-2xl font-bold mb-4 text-zinc-100 flex items-center gap-2.5 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <TrendingUp className="w-5 h-5 text-[#e50914]" />
                Gems for You
              </h2>
              <div className="w-full overflow-x-auto hide-scrollbar mask-image-gradient-right">
                <div className="flex gap-4 md:gap-6 w-max py-2 px-4 sm:px-6 lg:px-8">
                  {[...movies].reverse().map((movie, index) => (
                    <div key={`gems-${movie.id}-${index}`} className="w-[280px] sm:w-[320px] md:w-[400px] flex-shrink-0">
                      <MovieCard
                        movie={movie}
                        priority={false}
                        onHoverEnter={() => setHoveredMovie(movie)}
                        onHoverLeave={() => setHoveredMovie(null)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Rated Movies (Scrollable) */}
            <div>
              <h2 className="text-2xl font-bold mb-4 text-zinc-100 flex items-center gap-2.5 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Flame className="w-5 h-5 text-[#e50914]" />
                Top Rated Movies
              </h2>
              <div className="w-full overflow-x-auto hide-scrollbar mask-image-gradient-right">
                <div className="flex gap-4 md:gap-6 w-max py-2 px-4 sm:px-6 lg:px-8">
                  {[...movies].sort((a, b) => b.rating - a.rating).map((movie, index) => (
                    <div key={`top-${movie.id}-${index}`} className="w-[280px] sm:w-[320px] md:w-[400px] flex-shrink-0">
                      <MovieCard
                        movie={movie}
                        priority={false}
                        onHoverEnter={() => setHoveredMovie(movie)}
                        onHoverLeave={() => setHoveredMovie(null)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Popular Directors */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="flex items-center justify-between mb-8 border-b border-zinc-900 pb-3">
                <h2 className="text-2xl font-bold text-zinc-100 flex items-center gap-2.5">
                  <Film className="w-5 h-5 text-[#e50914]" />
                  Popular Directors
                </h2>
              </div>
              <div className="flex gap-8 md:gap-14 flex-wrap justify-center sm:justify-start">
                {DIRECTORS.map((director) => (
                  <button
                    key={director.name}
                    onClick={() => setSelectedDirector(director)}
                    className="director-card flex flex-col items-center gap-4 cursor-pointer group bg-transparent border-none outline-none"
                  >
                    <div className="relative w-[130px] h-[130px] md:w-[150px] md:h-[150px] rounded-full overflow-hidden ring-4 ring-zinc-900 group-hover:ring-[#e50914] transition-all duration-500 shadow-xl group-hover:shadow-[0_0_25px_rgba(229,9,20,0.5)]">
                      <img
                        src={director.img}
                        alt={director.name}
                        className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="text-center">
                      <p className="text-white font-semibold text-sm md:text-base group-hover:text-[#e50914] transition-colors duration-200">
                        {director.name}
                      </p>
                      <p className="text-zinc-500 text-xs mt-0.5 font-medium uppercase tracking-wider">Director</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* 2. MOVIES TAB VIEW */}
      {activeTab === 'movies' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 border-b border-zinc-900 pb-8">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-white flex items-center gap-3">
                <Film className="w-8 h-8 text-[#e50914] animate-pulse" />
                Featured Movies
              </h1>
              <p className="text-zinc-400 text-sm mt-1">Explore our exclusive catalog of global and blockbuster cinema.</p>
            </div>
            
            {/* Category Quick Filter pills */}
            <div className="flex flex-wrap gap-2.5 bg-zinc-950/60 p-1.5 rounded-full border border-zinc-900">
              {['All', 'Action', 'Drama', 'Sci-Fi', 'Tamil', 'Thriller'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setMovieFilter(cat)}
                  className={`px-4.5 py-1.5 rounded-full text-xs font-semibold tracking-wide border-0 cursor-pointer transition-all duration-300 outline-none ${
                    movieFilter === cat
                      ? 'bg-[#e50914] text-white shadow-[0_0_15px_rgba(229,9,20,0.35)] scale-105'
                      : 'bg-transparent text-zinc-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout */}
          {(() => {
            const filtered = movies.filter(m => 
              movieFilter === 'All' || m.genre.includes(movieFilter)
            );
            if (filtered.length === 0) {
              return (
                <div className="text-center py-24 bg-zinc-950/20 border border-zinc-900 rounded-3xl p-8 max-w-md mx-auto">
                  <p className="text-zinc-500 text-lg">No movies found in this category.</p>
                </div>
              );
            }
            return (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map((movie) => (
                  <div key={movie.id} className="transition-all duration-300">
                    <MovieCard movie={movie} />
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      )}

      {/* 3. TV SHOWS TAB VIEW */}
      {activeTab === 'tv' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 animate-fade-in">
          <div className="mb-10 border-b border-zinc-900 pb-8">
            <h1 className="text-4xl font-extrabold tracking-tight text-white flex items-center gap-3">
              <Tv className="w-8 h-8 text-[#e50914] animate-pulse" />
              TV Shows & Series
            </h1>
            <p className="text-zinc-400 text-sm mt-1">Binge-worthy drama, action packed seasons, and phenomenal stories.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TV_SHOWS.map((show) => (
              <div key={show.id}>
                <MovieCard 
                  movie={{
                    id: show.id,
                    title: show.title,
                    description: show.description,
                    posterUrl: show.posterUrl,
                    backdropUrl: show.backdropUrl,
                    videoUrl: "",
                    rating: show.rating,
                    year: show.year,
                    duration: show.duration,
                    genre: show.genre
                  }} 
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. NEW & POPULAR (TRENDING) TAB VIEW */}
      {activeTab === 'popular' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 animate-fade-in">
          <div className="mb-10 border-b border-zinc-900 pb-8">
            <h1 className="text-4xl font-extrabold tracking-tight text-white flex items-center gap-3">
              <Flame className="w-8 h-8 text-[#e50914] animate-pulse" />
              New & Popular
            </h1>
            <p className="text-zinc-400 text-sm mt-1">The absolute hottest and top-trending releases right now.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {movies.slice(0, 10).map((movie, index) => (
              <div 
                key={movie.id} 
                className="flex gap-6 sm:gap-8 items-center bg-zinc-950/40 p-5 rounded-2xl border border-zinc-900 hover:border-zinc-800/80 transition-all duration-500 group hover:-translate-y-1 relative overflow-hidden"
              >
                {/* Netflix-style Top 10 Giant Numbers */}
                <div className="text-8xl md:text-9xl font-black text-zinc-900 group-hover:text-[#e50914]/20 transition-all duration-500 select-none font-sans w-24 text-center leading-none">
                  {index + 1}
                </div>
                
                {/* Movie card display area */}
                <div className="flex-grow">
                  <div className="w-[200px] sm:w-[260px] md:w-[300px]">
                    <MovieCard movie={movie} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. MY LIST TAB VIEW */}
      {activeTab === 'mylist' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 animate-fade-in">
          <div className="mb-10 border-b border-zinc-900 pb-8">
            <h1 className="text-4xl font-extrabold tracking-tight text-white flex items-center gap-3">
              <Heart className="w-8 h-8 text-[#e50914] animate-pulse fill-[#e50914]" />
              My List
            </h1>
            <p className="text-zinc-400 text-sm mt-1">Your personally curated collection of favorite films and series.</p>
          </div>

          {(() => {
            const likedMovies = movies.filter(m => likedMovieIds.includes(m.id));
            if (likedMovies.length === 0) {
              return (
                <div className="text-center py-20 flex flex-col items-center justify-center bg-zinc-950/20 border border-dashed border-zinc-800/80 rounded-3xl p-10 max-w-xl mx-auto animate-scale-up">
                  <Heart className="w-16 h-16 text-zinc-700 mb-4 animate-bounce" />
                  <h3 className="text-xl font-bold text-zinc-300">Your List is Empty</h3>
                  <p className="text-zinc-500 text-sm mt-2 max-w-sm">
                    Explore movies on Home, then click the Heart icon on any card to add them here!
                  </p>
                  <button
                    onClick={() => {
                      router.push('/home?tab=home');
                    }}
                    className="mt-6 px-6 py-2.5 bg-[#e50914] hover:bg-red-700 text-white font-bold text-sm rounded-lg transition-all shadow-[0_4px_15px_rgba(229,9,20,0.4)] border-none cursor-pointer outline-none"
                  >
                    Start Exploring
                  </button>
                </div>
              );
            }
            return (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {likedMovies.map((movie) => (
                  <div key={movie.id}>
                    <MovieCard movie={movie} />
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      )}

      {/* ── Director Movies Modal ── */}
      {selectedDirector && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md animate-fade-in overflow-y-auto">
          {/* Header bar */}
          <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-sm border-b border-zinc-800 px-4 sm:px-8 py-4 flex items-center gap-4">
            <button
              onClick={() => setSelectedDirector(null)}
              className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors duration-200 group bg-transparent border-none cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-200" />
              <span className="text-sm font-medium">Back</span>
            </button>

            <div className="flex items-center gap-4 ml-2">
              <img
                src={selectedDirector.img}
                alt={selectedDirector.name}
                className="w-12 h-12 rounded-full object-cover object-top ring-2 ring-[#e50914]"
              />
              <div>
                <h2 className="text-white font-bold text-lg leading-tight">{selectedDirector.name}</h2>
                <p className="text-zinc-400 text-xs">{directorPosters.length} Movies</p>
              </div>
            </div>
          </div>

          {/* Poster Grid */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h3 className="text-zinc-400 text-sm font-semibold uppercase tracking-widest mb-8">
              Films by {selectedDirector.name}
            </h3>

            {directorPosters.length === 0 ? (
              <p className="text-zinc-500 text-center mt-20">No movies found for this director.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 md:gap-7">
                {directorPosters.map((poster) => (
                  <div
                    key={poster.src}
                    className="group relative rounded-xl overflow-hidden cursor-pointer shadow-lg hover:shadow-[0_0_30px_rgba(229,9,20,0.35)] transition-all duration-300 hover:-translate-y-1"
                    onClick={() => setActivePosterId(poster.src)}
                  >
                    {/* Poster Image */}
                    <div className="aspect-[2/3] w-full bg-zinc-900">
                      <img
                        src={poster.src}
                        alt={poster.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-md">
                          <Play className="w-4 h-4 fill-black text-black ml-0.5" />
                        </div>
                      </div>
                    </div>

                    {/* Title bar always visible at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent px-3 py-3">
                      <p className="text-white font-semibold text-sm md:text-base leading-tight">
                        {poster.title}
                      </p>
                      <p className="text-zinc-400 text-xs mt-0.5">Dir. {selectedDirector.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Video Player Modal Overlay ── */}
      {activeVideoMovie && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-8 animate-fade-in">
          <button
            onClick={() => setActiveVideoMovie(null)}
            className="absolute top-4 right-4 md:top-6 md:right-6 text-white/80 hover:text-white bg-zinc-900/60 hover:bg-zinc-800 p-3 rounded-full transition-all duration-200 z-[60] focus:outline-none focus:ring-2 focus:ring-[#e50914] focus:ring-offset-2 focus:ring-offset-black border-none cursor-pointer"
            aria-label="Close video player"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="w-full max-w-5xl aspect-video rounded-xl overflow-hidden shadow-2xl border border-zinc-800 bg-black relative">
            <VideoPlayer
              title={activeVideoMovie.title}
              posterUrl={activeVideoMovie.backdropUrl || activeVideoMovie.posterUrl}
              videoUrl={activeVideoMovie.videoUrl}
              autoPlay={true}
            />
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes heroFade {
          from { opacity: 0.3; filter: brightness(0.75) blur(4px); }
          to   { opacity: 1;   filter: brightness(1) blur(0); }
        }
        .animate-hero-fade { animation: heroFade 0.5s cubic-bezier(0.16,1,0.3,1) forwards; }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards; }

        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(calc(-50% - 0.5rem)); }
        }
        .animate-marquee { animation: marquee 100s linear infinite; }
        .animate-marquee:hover { animation-play-state: paused; }

        .mask-image-gradient {
          mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
        }
        .mask-image-gradient-right {
          mask-image: linear-gradient(to right, black 90%, transparent 100%);
          -webkit-mask-image: linear-gradient(to right, black 90%, transparent 100%);
        }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </main>
  );
}
