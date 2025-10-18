import React from "react";
import { Link } from "react-router-dom";

const FamousMovies = () => {
  const movies = [
    {
      id: 1,
      title: "The Shawshank Redemption",
      year: 1994,
      rating: 9.3,
      director: "Frank Darabont",
      genre: "Drama",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      duration: "2h 22m",
      description:
        "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    },
    {
      id: 2,
      title: "The Godfather",
      year: 1972,
      rating: 9.2,
      director: "Francis Ford Coppola",
      genre: "Crime, Drama",
      image:
        "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p6326_p_v13_be.jpg",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      duration: "2h 55m",
      description:
        "The aging patriarch of an organized crime dynasty transfers control to his reluctant son.",
    },
    {
      id: 3,
      title: "The Dark Knight",
      year: 2008,
      rating: 9.0,
      director: "Christopher Nolan",
      genre: "Action, Crime, Drama",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      duration: "2h 32m",
      description:
        "When the menace known as the Joker wreaks havoc on Gotham City, Batman must accept one of the greatest psychological tests.",
    },
    {
      id: 4,
      title: "Pulp Fiction",
      year: 1994,
      rating: 8.9,
      director: "Quentin Tarantino",
      genre: "Crime, Drama",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      duration: "2h 34m",
      description:
        "The lives of two mob hitmen, a boxer, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    },
    {
      id: 5,
      title: "Forrest Gump",
      year: 1994,
      rating: 8.8,
      director: "Robert Zemeckis",
      genre: "Drama, Romance",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      duration: "2h 22m",
      description:
        "The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold from the perspective of an Alabama man.",
    },
    {
      id: 6,
      title: "Inception",
      year: 2010,
      rating: 8.8,
      director: "Christopher Nolan",
      genre: "Action, Adventure, Sci-Fi",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      duration: "2h 28m",
      description:
        "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into a CEO's mind.",
    },
    {
      id: 7,
      title: "The Matrix",
      year: 1999,
      rating: 8.7,
      director: "The Wachowskis",
      genre: "Action, Sci-Fi",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
      duration: "2h 16m",
      description:
        "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    },
    {
      id: 8,
      title: "Goodfellas",
      year: 1990,
      rating: 8.7,
      director: "Martin Scorsese",
      genre: "Biography, Crime, Drama",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
      duration: "2h 26m",
      description:
        "The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners.",
    },
    {
      id: 9,
      title: "The Lord of the Rings: The Return of the King",
      year: 2003,
      rating: 8.9,
      director: "Peter Jackson",
      genre: "Action, Adventure, Drama",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
      duration: "3h 21m",
      description:
        "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom.",
    },
    {
      id: 10,
      title: "Fight Club",
      year: 1999,
      rating: 8.8,
      director: "David Fincher",
      genre: "Drama",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
      duration: "2h 19m",
      description:
        "An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much more.",
    },
    {
      id: 11,
      title: "Star Wars: Episode V - The Empire Strikes Back",
      year: 1980,
      rating: 8.7,
      director: "Irvin Kershner",
      genre: "Action, Adventure, Fantasy",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
      duration: "2h 4m",
      description:
        "After the Rebels are brutally overpowered by the Empire on the ice planet Hoth, Luke Skywalker begins Jedi training with Yoda.",
    },
    {
      id: 12,
      title: "The Silence of the Lambs",
      year: 1991,
      rating: 8.6,
      director: "Jonathan Demme",
      genre: "Crime, Drama, Thriller",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
      duration: "1h 58m",
      description:
        "A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer.",
    },
    {
      id: 13,
      title: "Interstellar",
      year: 2014,
      rating: 8.6,
      director: "Christopher Nolan",
      genre: "Adventure, Drama, Sci-Fi",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4",
      duration: "2h 49m",
      description:
        "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    },
    {
      id: 14,
      title: "The Green Mile",
      year: 1999,
      rating: 8.6,
      director: "Frank Darabont",
      genre: "Crime, Drama, Fantasy",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      duration: "3h 9m",
      description:
        "The lives of guards on Death Row are affected by one of their charges: a black man accused of child murder and rape, yet who has a mysterious gift.",
    },
    {
      id: 15,
      title: "Parasite",
      year: 2019,
      rating: 8.5,
      director: "Bong Joon Ho",
      genre: "Comedy, Drama, Thriller",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      duration: "2h 12m",
      description:
        "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    },
    {
      id: 16,
      title: "The Avengers",
      year: 2012,
      rating: 8.0,
      director: "Joss Whedon",
      genre: "Action, Adventure, Sci-Fi",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      duration: "2h 23m",
      description:
        "Earth's mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army from enslaving humanity.",
    },
  ];

  const playVideoShort = (videoUrl, title) => {
    // In a real app, you might open a modal or navigate to a video player page
    alert(`Playing video short for: ${title}\nURL: ${videoUrl}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent mb-4">
            Famous Movies
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover the most iconic and critically acclaimed films of all time
            with video shorts
          </p>
        </div>

        {/* Movies Grid - 4 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="bg-gray-800 rounded-xl overflow-hidden shadow-2xl hover:shadow-red-500/20 transition-all duration-300 hover:transform hover:scale-105 group"
            >
              {/* Movie Image with Video Play Button */}
              <div className="relative overflow-hidden">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Video Play Button Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    onClick={() =>
                      playVideoShort(movie.videoShort, movie.title)
                    }
                    className="bg-red-600 hover:bg-red-700 text-white p-4 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300"
                  >
                    <svg
                      className="w-8 h-8"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                </div>

                {/* Rating Badge */}
                <div className="absolute top-3 right-3 bg-yellow-500 text-gray-900 px-2 py-1 rounded-full font-bold text-xs">
                  ⭐ {movie.rating}
                </div>

                {/* Year Badge */}
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full text-xs text-white">
                  {movie.year}
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-3 left-3 bg-red-600 px-2 py-1 rounded-full text-xs text-white">
                  {movie.duration}
                </div>

                {/* Video Indicator */}
                <div className="absolute bottom-3 right-3 bg-blue-500 px-2 py-1 rounded-full text-xs text-white flex items-center space-x-1">
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <span>Video</span>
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
                    {movie.genre.split(", ")[0]}
                  </span>
                </div>

                {/* Movie Description */}
                <p className="text-gray-300 text-sm leading-relaxed mb-3 line-clamp-2">
                  {movie.description}
                </p>

                {/* Additional Info */}
                <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                  <span>🎬 {movie.year}</span>
                  <span>📊 {movie.rating}/10</span>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <button
                    onClick={() =>
                      playVideoShort(movie.videoShort, movie.title)
                    }
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg transition-colors duration-200 font-semibold text-xs flex items-center justify-center space-x-1"
                  >
                    <svg
                      className="w-3 h-3"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    <span>Play Short</span>
                  </button>
                  <Link
                    to={`/movie/${movie.id}`}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-3 rounded-lg transition-colors duration-200 font-semibold text-xs flex items-center justify-center space-x-1"
                  >
                    <svg
                      className="w-3 h-3"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                    </svg>
                    <span>Details</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Showcase Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Featured Video Shorts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {movies.slice(0, 6).map((movie) => (
              <div
                key={movie.id}
                className="bg-gray-800 rounded-xl overflow-hidden group"
              >
                <div className="relative">
                  <video
                    className="w-full h-48 object-cover"
                    poster={movie.image}
                    muted
                    onMouseEnter={(e) => e.target.play()}
                    onMouseLeave={(e) => {
                      e.target.pause();
                      e.target.currentTime = 0;
                    }}
                  >
                    <source src={movie.videoShort} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <h4 className="text-white font-semibold text-sm">
                      {movie.title}
                    </h4>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-yellow-400 text-sm font-bold">
                      ⭐ {movie.rating}
                    </span>
                    <span className="text-gray-400 text-xs">
                      {movie.duration}
                    </span>
                  </div>
                  <p className="text-gray-300 text-xs line-clamp-2">
                    {movie.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-yellow-500 to-red-500 hover:from-yellow-600 hover:to-red-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
            Load More Movies
          </button>
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-700">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-yellow-400">
                {movies.length}+
              </div>
              <div className="text-gray-400">Iconic Movies</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">8.5+</div>
              <div className="text-gray-400">Average Rating</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">16</div>
              <div className="text-gray-400">Video Shorts</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">
                1972-2023
              </div>
              <div className="text-gray-400">Years Covered</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FamousMovies;
