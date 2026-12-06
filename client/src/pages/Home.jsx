import { useEffect, useState } from 'react';
import api from '../services/api';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';
import MovieModal from '../components/MovieModal';
import VideoPlayerModal from '../components/VideoPlayerModal';

export default function Home() {
  const [featured, setFeatured] = useState(null);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [playingMovie, setPlayingMovie] = useState(null);

  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/movies/browse');
        setFeatured(data.featured);
        setRows(data.rows || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            'Unable to load catalog. Ensure the server and MongoDB are running.'
        );
      } finally {
        setLoading(false);
      }
    };
    fetchCatalog();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#141414]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#E50914] border-t-transparent" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#141414] px-4 text-center">
        <h2 className="text-xl font-bold text-[#E50914]">Connection Error</h2>
        <p className="mt-2 max-w-md text-sm text-zinc-400">{error}</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#141414] pb-16">
      <HeroBanner
        movie={featured}
        onPlay={(movie) => setPlayingMovie(movie)}
        onMoreInfo={(movie) => setSelectedMovie(movie)}
      />

      <div className="-mt-12 relative z-10 space-y-10 sm:-mt-20">
        {rows.length === 0 ? (
          <div className="px-8 py-12 text-center text-zinc-400">
            No movies found in the database. Run <code className="text-white">npm run seed</code> in the server directory.
          </div>
        ) : (
          rows.map((row) => (
            <MovieRow
              key={row.category}
              title={row.category}
              movies={row.movies}
              onPlay={(movie) => setPlayingMovie(movie)}
              onSelect={(movie) => setSelectedMovie(movie)}
            />
          ))
        )}
      </div>

      <MovieModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
        onPlay={(movie) => {
          setSelectedMovie(null);
          setPlayingMovie(movie);
        }}
      />

      <VideoPlayerModal
        movie={playingMovie}
        onClose={() => setPlayingMovie(null)}
      />
    </main>
  );
}
