import { X, Play, Plus, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function MovieModal({ movie, onClose, onPlay }) {
  const { isInWatchlist, toggleWatchlist } = useAuth();

  if (!movie) return null;

  const inList = isInWatchlist(movie._id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-[#181818] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#181818]/90 text-white transition hover:bg-zinc-700"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative h-64 w-full sm:h-80">
          <img
            src={movie.backdropUrl}
            alt={movie.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/30 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 space-y-3">
            <h2 className="text-2xl font-black sm:text-4xl">{movie.title}</h2>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onPlay(movie)}
                className="flex items-center gap-2 rounded bg-white px-5 py-2 text-sm font-bold text-black transition hover:bg-zinc-200"
              >
                <Play className="h-4 w-4 fill-black" />
                Play
              </button>
              <button
                type="button"
                onClick={() => toggleWatchlist(movie._id)}
                className="flex items-center gap-2 rounded border border-zinc-400 bg-black/50 px-4 py-2 text-sm font-semibold text-white transition hover:border-white"
              >
                {inList ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    In My List
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    Add to My List
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-6 p-6 sm:grid-cols-3">
          <div className="space-y-4 sm:col-span-2">
            <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-300">
              <span className="font-semibold text-emerald-400">
                {Math.round((movie.rating || 8.5) * 10)}% Match
              </span>
              <span>{movie.releaseYear}</span>
              <span className="rounded border border-zinc-600 px-1.5 py-0.5 text-xs">
                {movie.maturityRating}
              </span>
              <span>{movie.duration}</span>
            </div>

            <p className="text-sm leading-relaxed text-zinc-200 sm:text-base">
              {movie.description}
            </p>
          </div>

          <div className="space-y-3 text-sm text-zinc-300">
            <div>
              <span className="text-zinc-500">Category: </span>
              <span className="text-white">{movie.category}</span>
            </div>
            {movie.genres?.length > 0 && (
              <div>
                <span className="text-zinc-500">Genres: </span>
                <span className="text-white">{movie.genres.join(', ')}</span>
              </div>
            )}
            {movie.cast?.length > 0 && (
              <div>
                <span className="text-zinc-500">Cast: </span>
                <span className="text-white">{movie.cast.join(', ')}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
