import { X } from 'lucide-react';

export default function VideoPlayerModal({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/95">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
            Netlify Player
          </span>
          <h2 className="text-lg font-bold text-white sm:text-xl">
            {movie.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close player"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 text-white transition hover:bg-[#E50914]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex flex-1 items-center justify-center px-4 pb-8">
        <video
          src={movie.videoUrl}
          poster={movie.backdropUrl}
          controls
          autoPlay
          className="max-h-[82vh] w-full max-w-6xl rounded-lg bg-black shadow-2xl"
        >
          Your browser does not support HTML5 video playback.
        </video>
      </div>
    </div>
  );
}
