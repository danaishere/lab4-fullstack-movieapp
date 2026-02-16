import mongoose from "mongoose";

// Connect to MongoDB
const dbUrl = `${process.env.MONGO_URI}${process.env.DB_NAME}`;
console.log("Connecting to:", dbUrl);

// Define Movie Schema
const MovieSchema = new mongoose.Schema({
  title: String,
  year: Number,
  rating: String
});

const Movie = mongoose.model("Movie", MovieSchema);
await mongoose.connect(dbUrl);

console.log("Connected to MongoDB");

// Get all movies
async function getMovies() {
  return await Movie.find({});
}

// Initialize with sample movies
async function initializeMovies() {
  const count = await Movie.countDocuments();
  if (count === 0) {
    const movies = [
      { title: "The Shawshank Redemption", year: 1994, rating: "R" },
      { title: "The Lion King", year: 1994, rating: "G" },
      { title: "Toy Story", year: 1995, rating: "G" },
      { title: "The Dark Knight", year: 2008, rating: "PG-13" }
    ];
    await Movie.insertMany(movies);
    console.log("Sample movies added");
  }
}

// Add a new movie
async function addMovie(title, year, rating) {
  const movie = new Movie({ title, year, rating });
  await movie.save();
}

// Update movie rating
async function updateMovieRating(title, newRating) {
  await Movie.updateOne({ title: title }, { rating: newRating });
}

// Delete movies by rating
async function deleteMoviesByRating(rating) {
  const result = await Movie.deleteMany({ rating: rating });
  return result.deletedCount;
}

export default {
  initializeMovies,
  getMovies,
  addMovie,
  updateMovieRating,
  deleteMoviesByRating
};
