import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import VideoPlayerModal from '../components/VideoPlayerModal';

export default function Watchlist() {
  const { watchlist } = useAuth();
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [playingMovie, setPlayingMovie] = useState(null);

  return (
    <main className="mx-auto min-h-screen max-w-[1440px] px-4 pt-24 pb-16 sm:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">My List</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Titles you saved to watch later on Netlify
          </p>
        </div>
        <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs font-semibold text-zinc-300">
          {watchlist.length} {watchlist.length === 1 ? 'title' : 'titles'}
        </span>
      </div>

      {watchlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-800 bg-[#181818] px-6 py-20 text-center">
          <Bookmark className="mb-4 h-12 w-12 text-zinc-600" />
          <h2 className="text-lg font-semibold text-white">
            Your watchlist is empty
          </h2>
          <p className="mt-1 max-w-sm text-sm text-zinc-400">
            Click the + icon on any movie or series to save it here for quick access.
          </p>
          <Link
            to="/"
            className="mt-6 rounded bg-[#E50914] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#F40612]"
          >
            Explore Catalog
          </Link>
        </div>
      ) : (
        <div className="flex flex-wrap gap-4 sm:gap-5">
          {watchlist.map((movie) => (
            <MovieCard
              key={movie._id}
              movie={movie}
              onPlay={(m) => setPlayingMovie(m)}
              onSelect={(m) => setSelectedMovie(m)}
            />
          ))}
        </div>
      )}

      <MovieModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
        onPlay={(m) => {
          setSelectedMovie(null);
          setPlayingMovie(m);
        }}
      />

      <VideoPlayerModal
        movie={playingMovie}
        onClose={() => setPlayingMovie(null)}
      />
    </main>
  );
}
