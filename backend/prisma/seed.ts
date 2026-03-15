import bcrypt from "bcryptjs";
import { PrismaClient, Role, WatchStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.like.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.review.deleteMany();
  await prisma.watchHistory.deleteMany();
  await prisma.watchlist.deleteMany();
  await prisma.session.deleteMany();
  await prisma.emailVerificationToken.deleteMany();
  await prisma.passwordResetToken.deleteMany();
  await prisma.movie.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("password123", 10);

  const [admin, critic, user] = await Promise.all([
    prisma.user.create({
      data: {
        username: "NovaWatcher",
        email: "nova@example.com",
        passwordHash,
        avatar: "https://i.pravatar.cc/100?img=5",
        bio: "Collector of midnight screenings, synthwave playlists, and impossible plot twists.",
        role: Role.ADMIN,
        emailVerified: true
      }
    }),
    prisma.user.create({
      data: {
        username: "Lena Quartz",
        email: "lena@example.com",
        passwordHash,
        avatar: "https://i.pravatar.cc/100?img=11",
        bio: "Critic focused on future noir, cinematic sound design, and emotional sci-fi.",
        role: Role.CRITIC,
        emailVerified: true
      }
    }),
    prisma.user.create({
      data: {
        username: "Kai Mercer",
        email: "kai@example.com",
        passwordHash,
        avatar: "https://i.pravatar.cc/100?img=22",
        bio: "Action and sci-fi loyalist. Rates with heart and velocity.",
        role: Role.USER,
        emailVerified: true
      }
    })
  ]);

  const movieRecords = await Promise.all([
    prisma.movie.create({
      data: {
        slug: "neon-empire",
        title: "Neon Empire",
        description: "A renegade archivist hacks a city-wide dream network to expose a corporate coup hidden beneath the skyline.",
        genre: ["Sci-Fi", "Thriller"],
        releaseYear: 2025,
        duration: 128,
        posterUrl: "https://images.unsplash.com/photo-1517602302552-471fe67acf66?auto=format&fit=crop&w=900&q=80",
        backdropUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
        videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        trailerUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        rating: 4.8,
        criticScore: 96,
        qualityOptions: ["4K", "1080p", "720p"],
        subtitleTracks: [{ label: "English CC", src: "https://raw.githubusercontent.com/videojs/video.js/main/docs/examples/shared/example-captions.vtt", srcLang: "en" }],
        cast: ["Aya Voss", "Kieran Flux", "Nova Sato"],
        tags: ["Cyberpunk", "Featured", "Critic Pick"],
        featured: true
      }
    }),
    prisma.movie.create({
      data: {
        slug: "crimson-drift",
        title: "Crimson Drift",
        description: "A starship racer takes one final illegal route through a collapsing wormhole to save her fractured crew.",
        genre: ["Adventure", "Action"],
        releaseYear: 2024,
        duration: 114,
        posterUrl: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=900&q=80",
        backdropUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
        videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        trailerUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        rating: 4.5,
        criticScore: 89,
        qualityOptions: ["1080p", "720p"],
        subtitleTracks: [{ label: "English CC", src: "https://raw.githubusercontent.com/videojs/video.js/main/docs/examples/shared/example-captions.vtt", srcLang: "en" }],
        cast: ["Lio Mercer", "Dara Quill", "Benji Vale"],
        tags: ["Fast-Paced", "Trending"]
      }
    }),
    prisma.movie.create({
      data: {
        slug: "echoes-of-titan",
        title: "Echoes of Titan",
        description: "On Saturn's moon, a memory diver uncovers a chorus of voices preserved in the ice and tied to her past.",
        genre: ["Drama", "Mystery"],
        releaseYear: 2023,
        duration: 142,
        posterUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
        backdropUrl: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1600&q=80",
        videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
        trailerUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
        rating: 4.7,
        criticScore: 92,
        qualityOptions: ["4K", "1080p"],
        subtitleTracks: [{ label: "English CC", src: "https://raw.githubusercontent.com/videojs/video.js/main/docs/examples/shared/example-captions.vtt", srcLang: "en" }],
        cast: ["Mira Lane", "Jonas El", "Pia Rehn"],
        tags: ["Emotional", "Slow Burn"]
      }
    }),
    prisma.movie.create({
      data: {
        slug: "quantum-veil",
        title: "Quantum Veil",
        description: "When reality starts to desync, a detective uses black-market time edits to solve tomorrow's murders today.",
        genre: ["Crime", "Sci-Fi"],
        releaseYear: 2026,
        duration: 121,
        posterUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80",
        backdropUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1600&q=80",
        videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        trailerUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        rating: 4.6,
        criticScore: 91,
        qualityOptions: ["4K", "1080p", "720p"],
        subtitleTracks: [{ label: "English CC", src: "https://raw.githubusercontent.com/videojs/video.js/main/docs/examples/shared/example-captions.vtt", srcLang: "en" }],
        cast: ["Theo March", "Rin Sable", "Eva Trace"],
        tags: ["Noir", "Mind-Bending"],
        featured: true
      }
    })
  ]);

  const review = await prisma.review.create({
    data: {
      userId: critic.id,
      movieId: movieRecords[0].id,
      rating: 5,
      title: "A neon opera with real emotional voltage",
      reviewText: "The visual language is outrageous in the best way, but what stays with you is the ache beneath the spectacle. The city feels alive, and every frame looks engineered for a giant screen.",
      likesCount: 928
    }
  });

  await prisma.comment.create({
    data: {
      reviewId: review.id,
      userId: user.id,
      comment: "Totally agree. The sound design in the final act is unreal.",
      upvotes: 51,
      downvotes: 2
    }
  });

  await prisma.review.create({
    data: {
      userId: user.id,
      movieId: movieRecords[1].id,
      rating: 4,
      title: "Pure propulsion",
      reviewText: "Crimson Drift wastes no time. The chase scenes have a propulsive rhythm, and the crew dynamics are scrappy in a fun way.",
      likesCount: 314
    }
  });

  await prisma.watchlist.createMany({
    data: [
      { userId: admin.id, movieId: movieRecords[0].id, status: WatchStatus.WATCHING },
      { userId: admin.id, movieId: movieRecords[2].id, status: WatchStatus.SAVED },
      { userId: admin.id, movieId: movieRecords[3].id, status: WatchStatus.WATCHED }
    ]
  });

  await prisma.watchHistory.create({
    data: {
      userId: admin.id,
      movieId: movieRecords[0].id,
      progress: 78
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
