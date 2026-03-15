import { useMemo, useRef, useState } from "react";
import { Maximize, Pause, Play, Settings2, Volume2 } from "lucide-react";
import type { Movie } from "../utils/types";

interface VideoPlayerProps {
  movie: Movie;
}

export function VideoPlayer({ movie }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [currentQuality, setCurrentQuality] = useState(movie.qualityOptions[0]);
  const [subtitlesEnabled, setSubtitlesEnabled] = useState(true);

  const primarySubtitle = useMemo(() => movie.subtitles[0], [movie.subtitles]);

  const togglePlay = async () => {
    if (!videoRef.current) {
      return;
    }

    if (videoRef.current.paused) {
      await videoRef.current.play();
      setPlaying(true);
    } else {
      videoRef.current.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-[32px] border border-white/10 bg-black/50 shadow-[0_0_60px_rgba(157,0,255,0.15)]">
      <div className="relative">
        <video
          ref={videoRef}
          src={movie.videoUrl}
          poster={movie.backdropUrl}
          className="aspect-video w-full bg-black object-cover"
          controls={false}
        >
          {primarySubtitle && subtitlesEnabled && (
            <track default kind="captions" label={primarySubtitle.label} src={primarySubtitle.src} srcLang={primarySubtitle.srcLang} />
          )}
        </video>

        <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.88))] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={togglePlay}
                className="rounded-full border border-white/10 bg-white/10 p-3 text-white transition hover:border-neonRed/60 hover:bg-white/20"
              >
                {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 fill-current" />}
              </button>
              <button
                type="button"
                className="rounded-full border border-white/10 bg-white/10 p-3 text-white transition hover:border-neonPurple/60 hover:bg-white/20"
              >
                <Volume2 className="h-5 w-5" />
              </button>
              <div>
                <p className="font-display text-lg uppercase tracking-[0.1em] text-white">{movie.title}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-soft">
                  {currentQuality} • {subtitlesEnabled ? "Subtitles On" : "Subtitles Off"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.2em] text-soft">
                <Settings2 className="h-4 w-4 text-neonPurple" />
                <select
                  value={currentQuality}
                  onChange={(event) => setCurrentQuality(event.target.value)}
                  className="bg-transparent text-white outline-none"
                >
                  {movie.qualityOptions.map((quality) => (
                    <option key={quality} value={quality} className="bg-black">
                      {quality}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                onClick={() => setSubtitlesEnabled((current) => !current)}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white transition hover:border-neonRed/60"
              >
                CC
              </button>
              <button
                type="button"
                onClick={() => videoRef.current?.requestFullscreen()}
                className="rounded-full border border-white/10 bg-white/5 p-3 text-white transition hover:border-neonRed/60"
              >
                <Maximize className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
