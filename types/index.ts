export interface Movie {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  backdropUrl?: string; // High-res for detail page
  videoUrl?: string;    // Optional: path to video file e.g. /videos/movie-1.mp4
  rating: number; // e.g., 4.5
  year: number;
  duration: string; // e.g., "2h 15m"
  genre: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}
