import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  PlayIcon,
  HeartIcon,
  ClockIcon,
  StarIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/solid";

const Movies = () => {
  const [favorites, setFavorites] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [sortBy, setSortBy] = useState("rating");

  const movies = [
    {
      id: 1,
      title: "The Shawshank Redemption",
      year: 1994,
      rating: 9.3,
      director: "Frank Darabont",
      genre: ["Drama"],
      duration: "2h 22m",
      description:
        "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      featured: true,
    },
    {
      id: 2,
      title: "The Godfather",
      year: 1972,
      rating: 9.2,
      director: "Francis Ford Coppola",
      genre: ["Crime", "Drama"],
      duration: "2h 55m",
      description:
        "The aging patriarch of an organized crime dynasty transfers control to his reluctant son.",
      image:
        "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p6326_p_v13_be.jpg",
      featured: true,
    },
    {
      id: 3,
      title: "The Dark Knight",
      year: 2008,
      rating: 9.0,
      director: "Christopher Nolan",
      genre: ["Action", "Crime", "Drama"],
      duration: "2h 32m",
      description:
        "When the menace known as the Joker wreaks havoc on Gotham City, Batman must accept one of the greatest psychological tests.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      featured: true,
    },
    {
      id: 4,
      title: "Pulp Fiction",
      year: 1994,
      rating: 8.9,
      director: "Quentin Tarantino",
      genre: ["Crime", "Drama"],
      duration: "2h 34m",
      description:
        "The lives of two mob hitmen, a boxer, and a pair of diner bandits intertwine in four tales of violence and redemption.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
    },
    {
      id: 5,
      title: "Forrest Gump",
      year: 1994,
      rating: 8.8,
      director: "Robert Zemeckis",
      genre: ["Drama", "Romance"],
      duration: "2h 22m",
      description:
        "The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold from the perspective of an Alabama man.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
    },
    {
      id: 6,
      title: "Inception",
      year: 2010,
      rating: 8.8,
      director: "Christopher Nolan",
      genre: ["Action", "Adventure", "Sci-Fi"],
      duration: "2h 28m",
      description:
        "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into a CEO's mind.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
    },
    {
      id: 7,
      title: "The Matrix",
      year: 1999,
      rating: 8.7,
      director: "The Wachowskis",
      genre: ["Action", "Sci-Fi"],
      duration: "2h 16m",
      description:
        "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
    },
    {
      id: 8,
      title: "Goodfellas",
      year: 1990,
      rating: 8.7,
      director: "Martin Scorsese",
      genre: ["Biography", "Crime", "Drama"],
      duration: "2h 26m",
      description:
        "The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
    },
    {
      id: 9,
      title: "The Lord of the Rings: The Return of the King",
      year: 2003,
      rating: 8.9,
      director: "Peter Jackson",
      genre: ["Action", "Adventure", "Drama"],
      duration: "3h 21m",
      description:
        "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
    },
    {
      id: 10,
      title: "Fight Club",
      year: 1999,
      rating: 8.8,
      director: "David Fincher",
      genre: ["Drama"],
      duration: "2h 19m",
      description:
        "An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much more.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
    },
    {
      id: 11,
      title: "Star Wars: Episode V - The Empire Strikes Back",
      year: 1980,
      rating: 8.7,
      director: "Irvin Kershner",
      genre: ["Action", "Adventure", "Fantasy"],
      duration: "2h 4m",
      description:
        "After the Rebels are brutally overpowered by the Empire on the ice planet Hoth, Luke Skywalker begins Jedi training with Yoda.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
    },
    {
      id: 12,
      title: "The Silence of the Lambs",
      year: 1991,
      rating: 8.6,
      director: "Jonathan Demme",
      genre: ["Crime", "Drama", "Thriller"],
      duration: "1h 58m",
      description:
        "A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
    },
  ];

  const genres = [
    "All",
    "Drama",
    "Action",
    "Crime",
    "Sci-Fi",
    "Adventure",
    "Thriller",
    "Romance",
  ];

  const toggleFavorite = (movieId) => {
    if (favorites.includes(movieId)) {
      setFavorites(favorites.filter((id) => id !== movieId));
    } else {
      setFavorites([...favorites, movieId]);
    }
  };

  const filteredMovies = movies
    .filter(
      (movie) =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        (selectedGenre === "All" || movie.genre.includes(selectedGenre))
    )
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "year") return b.year - a.year;
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return 0;
    });

  const featuredMovies = movies.filter((movie) => movie.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-r from-purple-900 to-red-900">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
              Movie Universe
            </h1>
            <p className="text-xl text-gray-300">
              Discover the greatest films of all time
            </p>
          </div>
        </div>
      </div>

      {/* Featured Movies Carousel */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-6 text-white">Featured Movies</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {featuredMovies.map((movie) => (
            <div
              key={movie.id}
              className="relative group rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src={movie.image}
                alt={movie.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {movie.title}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-300">
                    <span>⭐ {movie.rating}</span>
                    <span>{movie.year}</span>
                    <span>{movie.duration}</span>
                  </div>
                  <Link
                    to={`/movie/${movie.id}`}
                    className="inline-block mt-4 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                  >
                    <PlayIcon className="h-5 w-5" />
                    <span>View Details</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Search and Filter Section */}
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 mb-8 border border-gray-700">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 w-full">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search movies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            {/* Genre Filter */}
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              {genres.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>

            {/* Sort By */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="rating">Sort by Rating</option>
              <option value="year">Sort by Year</option>
              <option value="title">Sort by Title</option>
            </select>
          </div>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMovies.map((movie) => (
            <div
              key={movie.id}
              className="bg-gray-800 rounded-xl overflow-hidden shadow-2xl hover:shadow-red-500/20 transition-all duration-300 hover:transform hover:scale-105 group"
            >
              {/* Movie Image */}
              <div className="relative overflow-hidden">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Rating Badge */}
                <div className="absolute top-3 right-3 bg-yellow-500 text-gray-900 px-2 py-1 rounded-full font-bold text-xs">
                  ⭐ {movie.rating}
                </div>

                {/* Year Badge */}
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full text-xs text-white">
                  {movie.year}
                </div>

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(movie.id)}
                  className={`absolute top-12 left-3 p-2 rounded-full transition-all duration-300 ${
                    favorites.includes(movie.id)
                      ? "bg-red-500 text-white"
                      : "bg-black/70 text-gray-300 hover:bg-red-500 hover:text-white"
                  }`}
                >
                  <HeartIcon className="h-4 w-4" />
                </button>

                {/* Duration Badge */}
                <div className="absolute bottom-3 left-3 bg-red-600 px-2 py-1 rounded-full text-xs text-white flex items-center space-x-1">
                  <ClockIcon className="h-3 w-3" />
                  <span>{movie.duration}</span>
                </div>
              </div>

              {/* Movie Content */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors line-clamp-2">
                  {movie.title}
                </h3>

                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-sm">
                    {movie.director}
                  </span>
                  <span className="text-red-400 text-sm font-semibold">
                    {movie.genre[0]}
                  </span>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-2">
                  {movie.description}
                </p>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <Link
                    to={`/movie/${movie.id}`}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-3 rounded-lg transition-colors duration-200 font-semibold text-xs flex items-center justify-center space-x-1"
                  >
                    <PlayIcon className="h-4 w-4" />
                    <span>Details</span>
                  </Link>
                  <button className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 px-3 rounded-lg transition-colors duration-200 font-semibold text-xs">
                    Watch
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-700">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-yellow-400">
                {movies.length}+
              </div>
              <div className="text-gray-400">Movies</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">8.5+</div>
              <div className="text-gray-400">Avg Rating</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">
                {favorites.length}
              </div>
              <div className="text-gray-400">Favorites</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">
                1972-2023
              </div>
              <div className="text-gray-400">Years</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Movies;
