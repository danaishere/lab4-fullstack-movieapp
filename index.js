import "dotenv/config";
import express from "express";
import path from "path";

import db from "./components/movies/db.js";

import dns from "node:dns/promises";
dns.setServers(["1.1.1.1"]);

const __dirname = import.meta.dirname;

//express app
const app = express();
const port = process.env.PORT || "1111";

app.set("views", path.join(__dirname, "views")); 
app.set("view engine", "pug");
app.use(express.static(path.join(__dirname, "public")));


//page route
pp.get("/", async (request, response) => {
  let movieList = await db.getMovies();

  if (!movieList.length) {
    await db.initializeMovies(); 
    movieList = await db.getMovies();
  }
  response.render("index", { movies: movieList });
});

app.get("/add", async (request, response) => {
  //add a movie
  await db.addMovie("The Matrix", 1999, "R");
  response.redirect("/");
});

app.get("/update", async (request, response) => {
  //update sth
  await db.updateMovieRating("The Matrix", "PG-13");
  response.redirect("/");
});

app.get("/delete", async (request, response) => {
  await db.deleteMoviesByRating("R");
  response.redirect("/");
});

//server listening
app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
}); 