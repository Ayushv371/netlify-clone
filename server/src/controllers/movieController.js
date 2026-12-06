const Movie = require('../models/Movie');

const CATEGORY_ORDER = [
  'Trending',
  'Top Rated',
  'Action',
  'Sci-Fi',
  'Drama',
  'Comedy',
  'Horror',
  'Documentary',
];

/**
 * GET /api/movies
 * Supports ?category=, ?genre=, ?search=, ?featured=true, ?limit=
 */
const getMovies = async (req, res, next) => {
  try {
    const { category, genre, search, featured, limit } = req.query;
    const filter = {};

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (genre) {
      filter.genres = { $in: [new RegExp(`^${genre}$`, 'i')] };
    }

    if (featured === 'true') {
      filter.isFeatured = true;
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { title: regex },
        { description: regex },
        { genres: regex },
        { cast: regex },
        { category: regex },
      ];
    }

    let query = Movie.find(filter).sort({ createdAt: -1 });
    if (limit && !Number.isNaN(Number(limit))) {
      query = query.limit(Number(limit));
    }

    const movies = await query;
    return res.json({ movies, total: movies.length });
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /api/movies/browse
 * Returns featured hero movie and movies grouped by category.
 */
const getBrowseCatalog = async (req, res, next) => {
  try {
    const allMovies = await Movie.find().sort({ rating: -1 });
    const featured =
      allMovies.find((m) => m.isFeatured) || allMovies[0] || null;

    const rows = CATEGORY_ORDER.map((category) => ({
      category,
      movies: allMovies.filter((m) => m.category === category),
    })).filter((row) => row.movies.length > 0);

    return res.json({ featured, rows });
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /api/movies/:id
 */
const getMovieById = async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    return res.json({ movie });
  } catch (error) {
    return next(error);
  }
};

module.exports = { getMovies, getBrowseCatalog, getMovieById };
