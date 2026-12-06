import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import api from '../services/api';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import VideoPlayerModal from '../components/VideoPlayerModal';

const CATEGORIES = [
  'All',
  'Trending',
  'Top Rated',
  'Action',
  'Sci-Fi',
  'Drama',
  'Comedy',
  'Horror',
  'Documentary',
];

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [playingMovie, setPlayingMovie] = useState(null);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        const params = {};
        if (query.trim()) params.search = query.trim();
        if (category !== 'All') params.category = category;
        const { data } = await api.get('/movies', { params });
        setMovies(data.movies || []);
      } catch {
        setMovies([]);
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [query, category]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  return (
    <main className="mx-auto min-h-screen max-w-[1440px] px-4 pt-24 pb-16 sm:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Browse &amp; Search
        </h1>

        <div className="relative w-full sm:w-80">
          <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              const val = e.target.value;
              setQuery(val);
              const next = new URLSearchParams(searchParams);
              if (val.trim()) next.set('q', val);
              else next.delete('q');
              setSearchParams(next, { replace: true });
            }}
            placeholder="Search movies, genres, cast..."
            className="w-full rounded-md border border-zinc-700 bg-[#181818] py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-400 focus:border-[#E50914] focus:outline-none"
          />
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleCategoryChange(cat)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
              category === cat
                ? 'bg-[#E50914] text-white'
                : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex py-20 items-center justify-center">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#E50914] border-t-transparent" />
        </div>
      ) : movies.length === 0 ? (
        <div className="rounded-lg border border-zinc-800 bg-[#181818] py-16 text-center text-zinc-400">
          No titles matched your search. Try another keyword or category.
        </div>
      ) : (
        <div className="flex flex-wrap gap-4 sm:gap-5">
          {movies.map((movie) => (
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
