export interface SubtitleTrack {
  label: string;
  src: string;
  srcLang: string;
}

export interface Movie {
  id: string;
  slug: string;
  title: string;
  description: string;
  genre: string[];
  releaseYear: number;
  duration: number;
  posterUrl: string;
  backdropUrl: string;
  videoUrl: string;
  trailerUrl?: string;
  rating: number;
  criticScore: number;
  qualityOptions: string[];
  subtitles: SubtitleTrack[];
  cast: string[];
  tags: string[];
  trending?: boolean;
  featured?: boolean;
}

export interface Comment {
  id: string;
  reviewId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  comment: string;
  createdAt: string;
  upvotes: number;
  downvotes: number;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  movieId: string;
  rating: number;
  title: string;
  reviewText: string;
  createdAt: string;
  likes: number;
  containsSpoilers: boolean;
  criticHighlight?: boolean;
  comments: Comment[];
}

export interface AppUser {
  id: string;
  username: string;
  email: string;
  avatar: string;
  role: "USER" | "ADMIN" | "CRITIC";
  bio: string;
  stats: {
    watched: number;
    reviews: number;
    following: number;
    followers: number;
  };
}

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  totalReviews: number;
  totalStreams: number;
}
