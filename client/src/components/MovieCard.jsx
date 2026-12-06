import { Play, Plus, Check, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function MovieCard({ movie, onPlay, onSelect }) {
  const { isInWatchlist, toggleWatchlist } = useAuth();
  const inList = isInWatchlist(movie._id);

  return (
    <div className="group relative flex-shrink-0 w-[180px] sm:w-[220px] md:w-[240px] overflow-hidden rounded-md bg-[#181818] transition-transform duration-300 hover:z-20 hover:scale-105 shadow-md">
      <div
        className="relative aspect-[2/3] w-full cursor-pointer overflow-hidden"
        onClick={() => onSelect(movie)}
      >
        <img
          src={movie.posterUrl}
          alt={movie.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPlay(movie);
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition hover:bg-zinc-200"
              aria-label={`Play ${movie.title}`}
            >
              <Play className="h-4 w-4 fill-black ml-0.5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleWatchlist(movie._id);
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-400 bg-black/60 text-white transition hover:border-white"
              aria-label={inList ? 'Remove from My List' : 'Add to My List'}
            >
              {inList ? (
                <Check className="h-4 w-4 text-emerald-400" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(movie);
              }}
              className="ml-auto flex h-8 w-8 items-center justify-center rounded-full border border-zinc-400 bg-black/60 text-white transition hover:border-white"
              aria-label={`More info about ${movie.title}`}
            >
              <Info className="h-4 w-4" />
            </button>
          </div>

          <div>
            <h3 className="truncate text-sm font-bold text-white">
              {movie.title}
            </h3>
            <div className="mt-0.5 flex items-center gap-2 text-[11px] text-zinc-300">
              <span className="font-semibold text-emerald-400">
                {movie.rating?.toFixed(1)} ★
              </span>
              <span>{movie.releaseYear}</span>
              <span className="rounded border border-zinc-600 px-1 text-[10px]">
                {movie.maturityRating}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
