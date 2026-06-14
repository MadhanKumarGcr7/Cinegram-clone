import { Movie } from "../types";

// ─────────────────────────────────────────────────────────────────────────────
// HOW TO ADD YOUR OWN CONTENT:
//
//  posterUrl   → Drop your poster image in:   public/images/poster-{id}.jpg
//  backdropUrl → Drop your backdrop image in: public/images/backdrop-{id}.jpg
//  videoUrl    → Drop your video file in:     public/videos/movie-{id}.mp4
//
//  Then update the URLs below to e.g. "/images/poster-1.jpg"
// ─────────────────────────────────────────────────────────────────────────────

export const MOVIES: Movie[] = [
  {
    id: "1",
    title: "Intergalactic Drift",
    description: "In a distant future, a crew of outcasts must navigate the treacherous outer rims to find a new home for humanity before the collapsing sun devours Earth.",
    posterUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800&h=1200",
    backdropUrl: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=1920&h=1080",
    videoUrl: "/videos/movie-1.mp4",
    rating: 4.8,
    year: 2024,
    duration: "2h 15m",
    genre: ["Sci-Fi", "Adventure", "Drama"]
  },
  {
    id: "2",
    title: "Echoes of the Abyss",
    description: "A deep-sea exploration team discovers strange auditory anomalies that seem to be communicating with them from the Mariana Trench.",
    posterUrl: "https://images.unsplash.com/photo-1518144591331-17a5dd71c477?auto=format&fit=crop&q=80&w=800&h=1200",
    backdropUrl: "https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&q=80&w=1920&h=1080",
    videoUrl: "/videos/movie-2.mp4",
    rating: 4.5,
    year: 2023,
    duration: "1h 58m",
    genre: ["Thriller", "Mystery"]
  },
  {
    id: "3",
    title: "The Silent Symphony",
    description: "A deaf piano prodigy navigates the cutthroat world of classical music, finding an unexpected mentor in a retired rockstar.",
    posterUrl: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&q=80&w=800&h=1200",
    backdropUrl: "https://images.unsplash.com/photo-1549834125-82d3c48159a3?auto=format&fit=crop&q=80&w=1920&h=1080",
    videoUrl: "/videos/movie-3.mp4",
    rating: 4.9,
    year: 2024,
    duration: "2h 10m",
    genre: ["Drama", "Music"]
  },
  {
    id: "4",
    title: "Neon Horizon",
    description: "In a cyberpunk metropolis, a rogue hacker tries to bring down the megacorporation controlling the city's power grid.",
    posterUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&q=80&w=800&h=1200",
    backdropUrl: "https://images.unsplash.com/photo-1515630278258-407f66498911?auto=format&fit=crop&q=80&w=1920&h=1080",
    videoUrl: "/videos/movie-4.mp4",
    rating: 4.2,
    year: 2025,
    duration: "2h 30m",
    genre: ["Action", "Sci-Fi"]
  },
  {
    id: "5",
    title: "Crimson Fall",
    description: "An autumn hunting trip turns into a fight for survival when two brothers realize they are being hunted by an unknown entity.",
    posterUrl: "https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?auto=format&fit=crop&q=80&w=800&h=1200",
    backdropUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=1920&h=1080",
    videoUrl: "/videos/movie-5.mp4",
    rating: 4.6,
    year: 2022,
    duration: "1h 45m",
    genre: ["Horror", "Thriller"]
  },
  {
    id: "6",
    title: "Love in the Time of Quantum",
    description: "Two physicists fall in love but are physically separated across different dimensions due to a lab accident. They must find a way back to each other.",
    posterUrl: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?auto=format&fit=crop&q=80&w=800&h=1200",
    backdropUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920&h=1080",
    videoUrl: "/videos/movie-6.mp4",
    rating: 4.3,
    year: 2024,
    duration: "1h 50m",
    genre: ["Romance", "Sci-Fi"]
  },
  {
    id: "7",
    title: "The Last Ronin",
    description: "In feudal Japan, a samurai who lost his master wanders the countryside, eventually getting caught up in a civil war he wants no part of.",
    posterUrl: "https://images.unsplash.com/photo-1533054173872-6800742d4588?auto=format&fit=crop&q=80&w=800&h=1200",
    backdropUrl: "https://images.unsplash.com/photo-1580136608260-4ebf15facdaf?auto=format&fit=crop&q=80&w=1920&h=1080",
    videoUrl: "/videos/movie-7.mp4",
    rating: 4.7,
    year: 2023,
    duration: "2h 20m",
    genre: ["Action", "History"]
  },
  {
    id: "8",
    title: "Beyond the Canvas",
    description: "A young artist discovers that her paintings are coming to life, forcing her to confront the demons she put onto the canvas.",
    posterUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800&h=1200",
    backdropUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=1920&h=1080",
    videoUrl: "/videos/movie-8.mp4",
    rating: 4.4,
    year: 2024,
    duration: "2h 05m",
    genre: ["Fantasy", "Drama"]
  },
  {
    id: "9",
    title: "Velocity",
    description: "An underground street racer finds himself indebted to a local mob boss and must pull off a dangerous heist to clear his name.",
    posterUrl: "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&q=80&w=800&h=1200",
    backdropUrl: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920&h=1080",
    videoUrl: "/videos/movie-9.mp4",
    rating: 4.1,
    year: 2023,
    duration: "1h 55m",
    genre: ["Action", "Crime"]
  },
  {
    id: "10",
    title: "The Forgotten King",
    description: "A group of archeologists uncover the tomb of an unknown king, unwittingly releasing an ancient curse that threatens the modern world.",
    posterUrl: "https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&q=80&w=800&h=1200",
    backdropUrl: "https://images.unsplash.com/photo-1505908994783-a44733e387e6?auto=format&fit=crop&q=80&w=1920&h=1080",
    videoUrl: "/videos/movie-10.mp4",
    rating: 3.9,
    year: 2025,
    duration: "2h 12m",
    genre: ["Adventure", "Fantasy"]
  },
  {
    id: "11",
    title: "Vaazhai",
    description: "A poignant coming-of-age story set in the sugarcane fields of rural Tamil Nadu, following children who navigate poverty, dreams, and the harsh realities of life.",
    posterUrl: "/1-1.jpg",
    backdropUrl: "/1-1.jpg",
    videoUrl: "",
    rating: 4.7,
    year: 2023,
    duration: "2h 08m",
    genre: ["Drama", "Tamil"]
  },
  {
    id: "12",
    title: "Bison",
    description: "A gripping action thriller about a man who fights against an oppressive system threatening the lives of his community, drawing power from raw human resilience.",
    posterUrl: "/1-2.jpg",
    backdropUrl: "/1-2.jpg",
    videoUrl: "",
    rating: 4.4,
    year: 2024,
    duration: "1h 52m",
    genre: ["Action", "Thriller", "Tamil"]
  },
  {
    id: "13",
    title: "Karnan",
    description: "Inspired by true events, a fearless young man becomes the voice of his oppressed village, standing up against systemic injustice in a powerful tale of rebellion and identity.",
    posterUrl: "/1-3.jpg",
    backdropUrl: "/1-3.jpg",
    videoUrl: "",
    rating: 4.8,
    year: 2021,
    duration: "2h 23m",
    genre: ["Drama", "Action", "Tamil"]
  },
  {
    id: "14",
    title: "Maamannan",
    description: "A politically charged drama about power, dignity, and caste — where two men from opposite ends of the social hierarchy collide in a battle that shakes the foundations of society.",
    posterUrl: "/1-4.jpg",
    backdropUrl: "/1-4.jpg",
    videoUrl: "",
    rating: 4.6,
    year: 2023,
    duration: "2h 38m",
    genre: ["Political", "Drama", "Tamil"]
  },
  {
    id: "15",
    title: "Vadachennai",
    description: "A young carrom player in north Chennai becomes reluctant friends with local gangsters and gets embroiled in their violent feud.",
    posterUrl: "/2-1.jpg",
    backdropUrl: "/2-1.jpg",
    videoUrl: "",
    rating: 4.8,
    year: 2018,
    duration: "2h 46m",
    genre: ["Action", "Crime", "Tamil"]
  },
  {
    id: "16",
    title: "Asuran",
    description: "A farmer goes on the run with his family to protect his hot-headed teenage son, who killed an upper-caste landlord in a fit of rage.",
    posterUrl: "/2-2.jpg",
    backdropUrl: "/2-2.jpg",
    videoUrl: "",
    rating: 4.9,
    year: 2019,
    duration: "2h 21m",
    genre: ["Action", "Drama", "Tamil"]
  },
  {
    id: "17",
    title: "Aadukalam",
    description: "In a town where rooster fighting is a way of life, a young man's loyalty to his boss is tested when success brings jealousy and betrayal.",
    posterUrl: "/2-3.jpg",
    backdropUrl: "/2-3.jpg",
    videoUrl: "",
    rating: 4.7,
    year: 2011,
    duration: "2h 40m",
    genre: ["Drama", "Sport", "Tamil"]
  },
  {
    id: "18",
    title: "Bad Girl",
    description: "A gripping drama exploring the complexities of modern relationships, society's judgment, and a woman's journey to reclaim her identity.",
    posterUrl: "/2-4.jpg",
    backdropUrl: "/2-4.jpg",
    videoUrl: "",
    rating: 4.3,
    year: 2024,
    duration: "1h 55m",
    genre: ["Thriller", "Drama", "Tamil"]
  },
  {
    id: "19",
    title: "Anniyan",
    description: "A rules-abiding lawyer, frustrated by the corruption in society, develops multiple personality disorder: a romantic model named Remo and a vigilante named Anniyan.",
    posterUrl: "/3-1.jpg",
    backdropUrl: "/3-1.jpg",
    videoUrl: "",
    rating: 4.8,
    year: 2005,
    duration: "3h 01m",
    genre: ["Action", "Thriller", "Tamil"]
  },
  {
    id: "20",
    title: "Mudhalvan",
    description: "An ambitious television reporter is challenged by the Chief Minister of Tamil Nadu to run the state for one single day, leading to monumental reforms.",
    posterUrl: "/3-2.jpg",
    backdropUrl: "/3-2.jpg",
    videoUrl: "",
    rating: 4.9,
    year: 1999,
    duration: "2h 50m",
    genre: ["Drama", "Action", "Tamil"]
  },
  {
    id: "21",
    title: "I",
    description: "A bodybuilder turned model is deformed by his rivals using an experimental virus. He seeks brutal, poetic revenge against those who ruined his life.",
    posterUrl: "/3-3.jpg",
    backdropUrl: "/3-3.jpg",
    videoUrl: "",
    rating: 4.2,
    year: 2015,
    duration: "3h 08m",
    genre: ["Action", "Romance", "Tamil"]
  },
  {
    id: "22",
    title: "Enthiran",
    description: "A brilliant scientist creates a sophisticated humanoid robot named Chitti, which is designed to protect humans but falls in love with the scientist's fiancée.",
    posterUrl: "/34.jpg",
    backdropUrl: "/34.jpg",
    videoUrl: "",
    rating: 4.7,
    year: 2010,
    duration: "2h 45m",
    genre: ["Sci-Fi", "Action", "Tamil"]
  }
];

