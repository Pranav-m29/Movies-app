import type { AppUser, DashboardStats, Movie, Review } from "../utils/types";

const subtitleTrack = {
  label: "English CC",
  src: "https://raw.githubusercontent.com/videojs/video.js/main/docs/examples/shared/example-captions.vtt",
  srcLang: "en"
};

export const movies: Movie[] = [
  {
    id: "movie-1",
    slug: "neon-empire",
    title: "Neon Empire",
    description:
      "A renegade archivist hacks a city-wide dream network to expose a corporate coup hidden beneath the skyline.",
    genre: ["Sci-Fi", "Thriller"],
    releaseYear: 2025,
    duration: 128,
    posterUrl:
      "https://images.unsplash.com/photo-1517602302552-471fe67acf66?auto=format&fit=crop&w=900&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    trailerUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    rating: 4.8,
    criticScore: 96,
    qualityOptions: ["4K", "1080p", "720p"],
    subtitles: [subtitleTrack],
    cast: ["Aya Voss", "Kieran Flux", "Nova Sato"],
    tags: ["Cyberpunk", "Featured", "Critic Pick"],
    trending: true,
    featured: true
  },
  {
    id: "movie-2",
    slug: "crimson-drift",
    title: "Crimson Drift",
    description:
      "A starship racer takes one final illegal route through a collapsing wormhole to save her fractured crew.",
    genre: ["Adventure", "Action"],
    releaseYear: 2024,
    duration: 114,
    posterUrl:
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=900&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    trailerUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    rating: 4.5,
    criticScore: 89,
    qualityOptions: ["1080p", "720p"],
    subtitles: [subtitleTrack],
    cast: ["Lio Mercer", "Dara Quill", "Benji Vale"],
    tags: ["Fast-Paced", "Trending"],
    trending: true
  },
  {
    id: "movie-3",
    slug: "echoes-of-titan",
    title: "Echoes of Titan",
    description:
      "On Saturn's moon, a memory diver uncovers a chorus of voices preserved in the ice and tied to her past.",
    genre: ["Drama", "Mystery"],
    releaseYear: 2023,
    duration: 142,
    posterUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1600&q=80",
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    trailerUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    rating: 4.7,
    criticScore: 92,
    qualityOptions: ["4K", "1080p"],
    subtitles: [subtitleTrack],
    cast: ["Mira Lane", "Jonas El", "Pia Rehn"],
    tags: ["Emotional", "Slow Burn"]
  },
  {
    id: "movie-4",
    slug: "quantum-veil",
    title: "Quantum Veil",
    description:
      "When reality starts to desync, a detective uses black-market time edits to solve tomorrow's murders today.",
    genre: ["Crime", "Sci-Fi"],
    releaseYear: 2026,
    duration: 121,
    posterUrl:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1600&q=80",
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    trailerUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    rating: 4.6,
    criticScore: 91,
    qualityOptions: ["4K", "1080p", "720p"],
    subtitles: [subtitleTrack],
    cast: ["Theo March", "Rin Sable", "Eva Trace"],
    tags: ["Noir", "Mind-Bending"],
    featured: true
  },
  {
    id: "movie-5",
    slug: "velvet-signal",
    title: "Velvet Signal",
    description:
      "An underground broadcaster turns a pirate radio signal into a rebellion soundtrack across a surveillance state.",
    genre: ["Music", "Drama"],
    releaseYear: 2022,
    duration: 109,
    posterUrl:
      "https://images.unsplash.com/photo-1518932945647-7a1c969f8be2?auto=format&fit=crop&w=900&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1600&q=80",
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
    trailerUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    rating: 4.3,
    criticScore: 85,
    qualityOptions: ["1080p", "720p"],
    subtitles: [subtitleTrack],
    cast: ["Iris Vale", "Mako Rue", "Tess Halo"],
    tags: ["Indie", "Community Favorite"]
  }
];

export const reviews: Review[] = [
  {
    id: "review-1",
    userId: "user-critic",
    userName: "Lena Quartz",
    userAvatar: "https://i.pravatar.cc/100?img=11",
    movieId: "movie-1",
    rating: 5,
    title: "A neon opera with real emotional voltage",
    reviewText:
      "The visual language is outrageous in the best way, but what stays with you is the ache beneath the spectacle. The city feels alive, and every frame looks engineered for a giant screen.",
    createdAt: "2026-03-08T10:00:00.000Z",
    likes: 928,
    containsSpoilers: false,
    criticHighlight: true,
    comments: [
      {
        id: "comment-1",
        reviewId: "review-1",
        userId: "user-2",
        userName: "Kai Mercer",
        userAvatar: "https://i.pravatar.cc/100?img=22",
        comment: "Totally agree. The sound design in the final act is unreal.",
        createdAt: "2026-03-09T09:00:00.000Z",
        upvotes: 51,
        downvotes: 2
      }
    ]
  },
  {
    id: "review-2",
    userId: "user-2",
    userName: "Kai Mercer",
    userAvatar: "https://i.pravatar.cc/100?img=22",
    movieId: "movie-2",
    rating: 4,
    title: "Pure propulsion",
    reviewText:
      "Crimson Drift wastes no time. The chase scenes have a propulsive rhythm, and the crew dynamics are scrappy in a fun way.",
    createdAt: "2026-03-06T12:30:00.000Z",
    likes: 314,
    containsSpoilers: false,
    comments: []
  },
  {
    id: "review-3",
    userId: "user-3",
    userName: "Sora Hale",
    userAvatar: "https://i.pravatar.cc/100?img=33",
    movieId: "movie-3",
    rating: 5,
    title: "Meditative and devastating",
    reviewText:
      "Echoes of Titan unfolds with confidence. It trusts silence, and the ending lands like a delayed heartbeat.",
    createdAt: "2026-03-05T18:45:00.000Z",
    likes: 441,
    containsSpoilers: true,
    comments: []
  },
  {
    id: "review-4",
    userId: "user-4",
    userName: "Milo Ren",
    userAvatar: "https://i.pravatar.cc/100?img=44",
    movieId: "movie-4",
    rating: 4,
    title: "A stylish puzzle box",
    reviewText:
      "Quantum Veil occasionally over-explains itself, but the noir mood and puzzle structure make it irresistible.",
    createdAt: "2026-03-07T20:30:00.000Z",
    likes: 287,
    containsSpoilers: false,
    comments: []
  }
];

export const currentUser: AppUser = {
  id: "user-demo",
  username: "NovaWatcher",
  email: "nova@example.com",
  avatar: "https://i.pravatar.cc/100?img=5",
  role: "ADMIN",
  bio: "Collector of midnight screenings, synthwave playlists, and impossible plot twists.",
  stats: {
    watched: 142,
    reviews: 31,
    following: 224,
    followers: 5800
  }
};

export const dashboardStats: DashboardStats = {
  totalUsers: 12840,
  activeUsers: 5462,
  totalReviews: 28391,
  totalStreams: 94401
};
