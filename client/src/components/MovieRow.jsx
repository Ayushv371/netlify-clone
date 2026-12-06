import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';

export default function MovieRow({ title, movies, onPlay, onSelect }) {
  const rowRef = useRef(null);

  if (!movies || movies.length === 0) return null;

  const scroll = (direction) => {
    if (!rowRef.current) return;
    const { scrollLeft, clientWidth } = rowRef.current;
    const offset = direction === 'left' ? -clientWidth * 0.8 : clientWidth * 0.8;
    rowRef.current.scrollTo({
      left: scrollLeft + offset,
      behavior: 'smooth',
    });
  };

  return (
    <section className="group/row relative space-y-2.5 px-4 sm:px-8">
      <h2 className="text-lg font-bold tracking-tight text-zinc-100 sm:text-xl">
        {title}
      </h2>

      <div className="relative">
        <button
          type="button"
          onClick={() => scroll('left')}
          aria-label={`Scroll ${title} left`}
          className="absolute left-0 top-0 bottom-0 z-30 hidden w-10 items-center justify-center bg-black/60 text-white opacity-0 transition hover:bg-black/80 group-hover/row:flex group-hover/row:opacity-100"
        >
          <ChevronLeft className="h-7 w-7" />
        </button>

        <div
          ref={rowRef}
          className="no-scrollbar flex gap-3 overflow-x-auto scroll-smooth py-2"
        >
          {movies.map((movie) => (
            <MovieCard
              key={movie._id}
              movie={movie}
              onPlay={onPlay}
              onSelect={onSelect}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scroll('right')}
          aria-label={`Scroll ${title} right`}
          className="absolute right-0 top-0 bottom-0 z-30 hidden w-10 items-center justify-center bg-black/60 text-white opacity-0 transition hover:bg-black/80 group-hover/row:flex group-hover/row:opacity-100"
        >
          <ChevronRight className="h-7 w-7" />
        </button>
      </div>
    </section>
  );
}
