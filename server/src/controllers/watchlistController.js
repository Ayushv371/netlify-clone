const User = require('../models/User');
const Movie = require('../models/Movie');

/**
 * GET /api/watchlist
 */
const getWatchlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('watchlist');
    return res.json({ watchlist: user ? user.watchlist : [] });
  } catch (error) {
    return next(error);
  }
};

/**
 * POST /api/watchlist/:movieId
 */
const addToWatchlist = async (req, res, next) => {
  try {
    const { movieId } = req.params;
    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $addToSet: { watchlist: movieId } },
      { new: true }
    ).populate('watchlist');

    return res.json({
      message: 'Added to My List',
      watchlist: user.watchlist,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * DELETE /api/watchlist/:movieId
 */
const removeFromWatchlist = async (req, res, next) => {
  try {
    const { movieId } = req.params;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $pull: { watchlist: movieId } },
      { new: true }
    ).populate('watchlist');

    return res.json({
      message: 'Removed from My List',
      watchlist: user.watchlist,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = { getWatchlist, addToWatchlist, removeFromWatchlist };
