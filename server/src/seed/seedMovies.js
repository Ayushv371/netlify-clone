require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Movie = require('../models/Movie');
const moviesData = require('./moviesData');

const seedMovies = async () => {
  await connectDB();
  await Movie.deleteMany({});
  const inserted = await Movie.insertMany(moviesData);
  console.log(`Seeded ${inserted.length} movies into Netlify database.`);
  await mongoose.connection.close();
};

seedMovies().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
