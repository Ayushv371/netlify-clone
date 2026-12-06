import { Play, Info, Plus, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function HeroBanner({ movie, onPlay, onMoreInfo }) {
  const { isInWatchlist, toggleWatchlist } = useAuth();

  if (!movie) return null;

  const inList = isInWatchlist(movie._id);

  return (
    <section className="relative h-[78vh] min-h-[520px] w-full overflow-hidden">
      <img
        src={movie.backdropUrl}
        alt={movie.title}
        className="h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/65 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/30" />

      <div className="absolute inset-0 mx-auto flex max-w-[1440px] flex-col justify-end px-4 pb-16 sm:px-8 sm:pb-24">
        <div className="max-w-xl space-y-4">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-[#E50914]">
            <span className="rounded bg-[#E50914] px-1.5 py-0.5 text-[10px] font-black text-white">
              N
            </span>
            <span>Netlify Original</span>
          </div>

          <h1 className="text-4xl font-black tracking-tight text-white drop-shadow-md sm:text-6xl">
            {movie.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-zinc-300 sm:text-sm">
            <span className="font-semibold text-emerald-400">
              {Math.round((movie.rating || 8.5) * 10)}% Match
            </span>
            <span>{movie.releaseYear}</span>
            <span className="rounded border border-zinc-500 px-1.5 py-0.5 text-[11px]">
              {movie.maturityRating || 'TV-MA'}
            </span>
            <span>{movie.duration}</span>
          </div>

          <p className="line-clamp-3 text-sm leading-relaxed text-zinc-200 sm:text-base">
            {movie.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onPlay(movie)}
              className="flex items-center gap-2 rounded bg-white px-6 py-2.5 text-sm font-bold text-black transition hover:bg-white/85 sm:text-base"
            >
              <Play className="h-5 w-5 fill-black" />
              Play
            </button>

            <button
              type="button"
              onClick={() => onMoreInfo(movie)}
              className="flex items-center gap-2 rounded bg-zinc-600/80 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-zinc-600 sm:text-base"
            >
              <Info className="h-5 w-5" />
              More Info
            </button>

            <button
              type="button"
              onClick={() => toggleWatchlist(movie._id)}
              className="flex items-center gap-2 rounded border border-zinc-500 bg-black/40 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white"
            >
              {inList ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  In My List
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  My List
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
