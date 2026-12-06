const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Trending',
        'Top Rated',
        'Action',
        'Sci-Fi',
        'Drama',
        'Comedy',
        'Horror',
        'Documentary',
      ],
    },
    genres: {
      type: [String],
      default: [],
    },
    releaseYear: {
      type: Number,
      required: true,
    },
    duration: {
      type: String,
      default: '1h 55m',
    },
    rating: {
      type: Number,
      min: 0,
      max: 10,
      default: 8.0,
    },
    maturityRating: {
      type: String,
      default: 'TV-MA',
    },
    posterUrl: {
      type: String,
      required: [true, 'Poster URL is required'],
    },
    backdropUrl: {
      type: String,
      required: [true, 'Backdrop URL is required'],
    },
    videoUrl: {
      type: String,
      default:
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    },
    cast: {
      type: [String],
      default: [],
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

movieSchema.index({ title: 'text', description: 'text', genres: 'text', cast: 'text' });

module.exports = mongoose.model('Movie', movieSchema);
