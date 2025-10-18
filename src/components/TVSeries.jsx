import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  PlayIcon,
  HeartIcon,
  ClockIcon,
  StarIcon,
  CalendarIcon,
  TvIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/solid";

const TVSeries = () => {
  const [favorites, setFavorites] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [sortBy, setSortBy] = useState("rating");
  const [activeFilter, setActiveFilter] = useState("all");

  const tvSeries = [
    {
      id: 1,
      title: "Breaking Bad",
      year: 2008,
      rating: 9.5,
      creator: "Vince Gilligan",
      genre: ["Crime", "Drama", "Thriller"],
      seasons: 5,
      episodes: 62,
      duration: "49m",
      description:
        "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future.",
      image:
        "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      status: "Completed",
      featured: true,
      cast: ["Bryan Cranston", "Aaron Paul", "Anna Gunn"],
    },
    {
      id: 2,
      title: "Game of Thrones",
      year: 2011,
      rating: 9.3,
      creator: "David Benioff, D.B. Weiss",
      genre: ["Action", "Adventure", "Drama"],
      seasons: 8,
      episodes: 73,
      duration: "57m",
      description:
        "Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for millennia.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      status: "Completed",
      featured: true,
      cast: ["Emilia Clarke", "Kit Harington", "Peter Dinklage"],
    },
    {
      id: 3,
      title: "Stranger Things",
      year: 2016,
      rating: 8.7,
      creator: "The Duffer Brothers",
      genre: ["Drama", "Fantasy", "Horror"],
      seasons: 4,
      episodes: 34,
      duration: "51m",
      description:
        "When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      status: "Ongoing",
      featured: true,
      cast: ["Millie Bobby Brown", "Finn Wolfhard", "David Harbour"],
    },
    {
      id: 4,
      title: "The Crown",
      year: 2016,
      rating: 8.7,
      creator: "Peter Morgan",
      genre: ["Biography", "Drama", "History"],
      seasons: 4,
      episodes: 40,
      duration: "58m",
      description:
        "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the twentieth century.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      status: "Completed",
      cast: ["Olivia Colman", "Tobias Menzies", "Helena Bonham Carter"],
    },
    {
      id: 5,
      title: "The Mandalorian",
      year: 2019,
      rating: 8.8,
      creator: "Jon Favreau",
      genre: ["Action", "Adventure", "Sci-Fi"],
      seasons: 3,
      episodes: 24,
      duration: "38m",
      description:
        "The travels of a lone bounty hunter in the outer reaches of the galaxy, far from the authority of the New Republic.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      status: "Ongoing",
      cast: ["Pedro Pascal", "Carl Weathers", "Gina Carano"],
    },
    {
      id: 6,
      title: "The Witcher",
      year: 2019,
      rating: 8.2,
      creator: "Lauren Schmidt Hissrich",
      genre: ["Action", "Adventure", "Drama"],
      seasons: 3,
      episodes: 24,
      duration: "60m",
      description:
        "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      status: "Ongoing",
      cast: ["Henry Cavill", "Anya Chalotra", "Freya Allan"],
    },
    {
      id: 7,
      title: "Money Heist",
      year: 2017,
      rating: 8.3,
      creator: "Álex Pina",
      genre: ["Action", "Crime", "Mystery"],
      seasons: 5,
      episodes: 41,
      duration: "70m",
      description:
        "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history - stealing 2.4 billion euros from the Royal Mint of Spain.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
      status: "Completed",
      cast: ["Úrsula Corberó", "Álvaro Morte", "Itziar Ituño"],
    },
    {
      id: 8,
      title: "The Office",
      year: 2005,
      rating: 8.9,
      creator: "Greg Daniels",
      genre: ["Comedy"],
      seasons: 9,
      episodes: 188,
      duration: "22m",
      description:
        "A mockumentary on a group of typical office workers, where the workday consists of ego clashes, inappropriate behavior, and tedium.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
      status: "Completed",
      cast: ["Steve Carell", "John Krasinski", "Jenna Fischer"],
    },
    {
      id: 9,
      title: "Friends",
      year: 1994,
      rating: 8.9,
      creator: "David Crane, Marta Kauffman",
      genre: ["Comedy", "Romance"],
      seasons: 10,
      episodes: 236,
      duration: "22m",
      description:
        "Follows the personal and professional lives of six twenty to thirty-something-year-old friends living in Manhattan.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
      status: "Completed",
      cast: ["Jennifer Aniston", "Courteney Cox", "Lisa Kudrow"],
    },
    {
      id: 10,
      title: "The Boys",
      year: 2019,
      rating: 8.7,
      creator: "Eric Kripke",
      genre: ["Action", "Comedy", "Crime"],
      seasons: 4,
      episodes: 32,
      duration: "60m",
      description:
        "A group of vigilantes set out to take down corrupt superheroes who abuse their superpowers.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
      status: "Ongoing",
      cast: ["Karl Urban", "Jack Quaid", "Antony Starr"],
    },
    {
      id: 11,
      title: "Black Mirror",
      year: 2011,
      rating: 8.8,
      creator: "Charlie Brooker",
      genre: ["Drama", "Sci-Fi", "Thriller"],
      seasons: 6,
      episodes: 27,
      duration: "60m",
      description:
        "An anthology series exploring a twisted, high-tech world where humanity's greatest innovations and darkest instincts collide.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
      status: "Ongoing",
      cast: ["Various Artists"],
    },
    {
      id: 12,
      title: "The Last of Us",
      year: 2023,
      rating: 8.8,
      creator: "Craig Mazin, Neil Druckmann",
      genre: ["Action", "Adventure", "Drama"],
      seasons: 1,
      episodes: 9,
      duration: "55m",
      description:
        "After a global pandemic destroys civilization, a hardened survivor takes charge of a 14-year-old girl who may be humanity's last hope.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
      videoShort:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
      status: "Ongoing",
      cast: ["Pedro Pascal", "Bella Ramsey"],
    },
  ];

  const genres = [
    "All",
    "Drama",
    "Action",
    "Crime",
    "Comedy",
    "Sci-Fi",
    "Thriller",
    "Adventure",
    "Fantasy",
  ];
  const statusFilters = ["all", "ongoing", "completed"];

  const toggleFavorite = (seriesId) => {
    if (favorites.includes(seriesId)) {
      setFavorites(favorites.filter((id) => id !== seriesId));
    } else {
      setFavorites([...favorites, seriesId]);
    }
  };

  const playVideoShort = (videoUrl, title) => {
    alert(`Playing video short for: ${title}\nURL: ${videoUrl}`);
  };

  const filteredSeries = tvSeries
    .filter((series) => {
      const matchesSearch = series.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesGenre =
        selectedGenre === "All" || series.genre.includes(selectedGenre);
      const matchesStatus =
        activeFilter === "all" ||
        (activeFilter === "ongoing" && series.status === "Ongoing") ||
        (activeFilter === "completed" && series.status === "Completed");

      return matchesSearch && matchesGenre && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "year") return b.year - a.year;
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "seasons") return b.seasons - a.seasons;
      return 0;
    });

  const featuredSeries = tvSeries.filter((series) => series.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-r from-blue-900 to-purple-900">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              TV Series Universe
            </h1>
            <p className="text-xl text-gray-300">
              Discover the greatest television series of all time
            </p>
          </div>
        </div>
      </div>

      {/* Featured Series Carousel */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-6 text-white">Featured Series</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {featuredSeries.map((series) => (
            <div
              key={series.id}
              className="relative group rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src={series.image}
                alt={series.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {series.title}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-300 mb-2">
                    <span>⭐ {series.rating}</span>
                    <span>{series.year}</span>
                    <span>{series.seasons} Seasons</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-gray-300 mb-3">
                    <span
                      className={`px-2 py-1 rounded-full ${
                        series.status === "Ongoing"
                          ? "bg-green-500"
                          : "bg-blue-500"
                      }`}
                    >
                      {series.status}
                    </span>
                    <span>{series.episodes} Episodes</span>
                  </div>
                  <Link
                    to={`/tv/${series.id}`}
                    className="inline-block bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors"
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
                placeholder="Search TV series..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
            </div>

            {/* Genre Filter */}
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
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
              className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            >
              <option value="rating">Sort by Rating</option>
              <option value="year">Sort by Year</option>
              <option value="title">Sort by Title</option>
              <option value="seasons">Sort by Seasons</option>
            </select>
          </div>

          {/* Status Filter Buttons */}
          <div className="flex space-x-4 mt-4">
            {statusFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
                  activeFilter === filter
                    ? "bg-cyan-600 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* TV Series Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSeries.map((series) => (
            <div
              key={series.id}
              className="bg-gray-800 rounded-xl overflow-hidden shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 hover:transform hover:scale-105 group"
            >
              {/* Series Image with Video */}
              <div className="relative overflow-hidden">
                <img
                  src={series.image}
                  alt={series.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Video Play Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    onClick={() =>
                      playVideoShort(series.videoShort, series.title)
                    }
                    className="bg-cyan-600 hover:bg-cyan-700 text-white p-4 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300"
                  >
                    <PlayIcon className="h-6 w-6" />
                  </button>
                </div>

                {/* Rating Badge */}
                <div className="absolute top-3 right-3 bg-yellow-500 text-gray-900 px-2 py-1 rounded-full font-bold text-xs">
                  ⭐ {series.rating}
                </div>

                {/* Year Badge */}
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full text-xs text-white">
                  {series.year}
                </div>

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(series.id)}
                  className={`absolute top-12 left-3 p-2 rounded-full transition-all duration-300 ${
                    favorites.includes(series.id)
                      ? "bg-cyan-500 text-white"
                      : "bg-black/70 text-gray-300 hover:bg-cyan-500 hover:text-white"
                  }`}
                >
                  <HeartIcon className="h-4 w-4" />
                </button>

                {/* Status Badge */}
                <div className="absolute bottom-3 left-3 bg-blue-500 px-2 py-1 rounded-full text-xs text-white">
                  {series.status}
                </div>

                {/* Seasons Badge */}
                <div className="absolute bottom-3 right-3 bg-purple-500 px-2 py-1 rounded-full text-xs text-white">
                  {series.seasons}S
                </div>
              </div>

              {/* Series Content */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors line-clamp-2">
                  {series.title}
                </h3>

                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-sm">
                    {series.creator}
                  </span>
                  <span className="text-cyan-400 text-sm font-semibold">
                    {series.genre[0]}
                  </span>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-2">
                  {series.description}
                </p>

                {/* Series Info */}
                <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                  <div className="flex items-center space-x-1">
                    <TvIcon className="h-4 w-4" />
                    <span>{series.episodes} Eps</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <ClockIcon className="h-4 w-4" />
                    <span>{series.duration}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <button
                    onClick={() =>
                      playVideoShort(series.videoShort, series.title)
                    }
                    className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white py-2 px-3 rounded-lg transition-colors duration-200 font-semibold text-xs flex items-center justify-center space-x-1"
                  >
                    <PlayIcon className="h-4 w-4" />
                    <span>Trailer</span>
                  </button>
                  <Link
                    to={`/tv/${series.id}`}
                    className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 px-3 rounded-lg transition-colors duration-200 font-semibold text-xs flex items-center justify-center space-x-1"
                  >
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
            Featured Trailers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tvSeries.slice(0, 6).map((series) => (
              <div
                key={series.id}
                className="bg-gray-800 rounded-xl overflow-hidden group"
              >
                <div className="relative">
                  <video
                    className="w-full h-48 object-cover"
                    poster={series.image}
                    muted
                    onMouseEnter={(e) => e.target.play()}
                    onMouseLeave={(e) => {
                      e.target.pause();
                      e.target.currentTime = 0;
                    }}
                  >
                    <source src={series.videoShort} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <h4 className="text-white font-semibold text-sm">
                      {series.title}
                    </h4>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-yellow-400 text-sm font-bold">
                      ⭐ {series.rating}
                    </span>
                    <span className="text-gray-400 text-xs">
                      {series.seasons} Seasons
                    </span>
                  </div>
                  <p className="text-gray-300 text-xs line-clamp-2">
                    {series.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-700">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-cyan-400">
                {tvSeries.length}+
              </div>
              <div className="text-gray-400">TV Series</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400">8.5+</div>
              <div className="text-gray-400">Avg Rating</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400">
                {tvSeries.filter((s) => s.status === "Ongoing").length}
              </div>
              <div className="text-gray-400">Ongoing</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400">1994-2023</div>
              <div className="text-gray-400">Years</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TVSeries;
