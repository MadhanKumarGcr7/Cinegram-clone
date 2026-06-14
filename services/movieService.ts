import { Movie } from "../types";
import { MOVIES } from "./data";

const DELAY_MS = 800;

function wait(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export const movieService = {
  async getMovies(): Promise<Movie[]> {
    await wait(DELAY_MS);
    return [...MOVIES];
  },

  async getMovieById(id: string): Promise<Movie | null> {
    await wait(DELAY_MS);
    const movie = MOVIES.find(m => m.id === id);
    return movie || null;
  },

  async searchMovies(query: string): Promise<Movie[]> {
    await wait(DELAY_MS);
    const lowerQuery = query.toLowerCase();
    return MOVIES.filter(m => 
      m.title.toLowerCase().includes(lowerQuery) || 
      m.description.toLowerCase().includes(lowerQuery)
    );
  }
};
