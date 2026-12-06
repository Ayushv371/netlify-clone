const express = require('express');
const {
  getMovies,
  getBrowseCatalog,
  getMovieById,
} = require('../controllers/movieController');

const router = express.Router();

router.get('/', getMovies);
router.get('/browse', getBrowseCatalog);
router.get('/:id', getMovieById);

module.exports = router;
