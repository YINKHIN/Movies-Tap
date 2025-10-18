import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  PlayIcon,
  HeartIcon,
  ClockIcon,
  StarIcon,
  FireIcon,
  ArrowTrendingUpIcon,
  FilmIcon,
  TvIcon,
} from "@heroicons/react/24/solid";

const TrendingPage = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [timeRange, setTimeRange] = useState("today");

  const trendingData = {
    movies: [
      {
        id: 1,
        title: "Oppenheimer",
        year: 2023,
        rating: 8.8,
        director: "Christopher Nolan",
        genre: ["Biography", "Drama", "History"],
        duration: "3h 0m",
        description:
          "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
        image:
          "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
        videoShort:
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        trendScore: 95,
        views: "2.4M",
        type: "movie",
      },
      {
        id: 2,
        title: "Spider-Man: Across the Spider-Verse",
        year: 2023,
        rating: 9.0,
        director: "Joaquim Dos Santos",
        genre: ["Animation", "Action", "Adventure"],
        duration: "2h 20m",
        description:
          "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People.",
        image:
          "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
        videoShort:
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        trendScore: 92,
        views: "1.8M",
        type: "movie",
      },
      {
        id: 3,
        title: "Barbie",
        year: 2023,
        rating: 7.5,
        director: "Greta Gerwig",
        genre: ["Adventure", "Comedy", "Fantasy"],
        duration: "1h 54m",
        description:
          "Barbie suffers a crisis that leads her to question her world and her existence.",
        image:
          "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
        videoShort:
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        trendScore: 89,
        views: "3.1M",
        type: "movie",
      },
      {
        id: 4,
        title: "John Wick: Chapter 4",
        year: 2023,
        rating: 8.5,
        director: "Chad Stahelski",
        genre: ["Action", "Crime", "Thriller"],
        duration: "2h 49m",
        description:
          "John Wick uncovers a path to defeating The High Table. But before he can earn his freedom.",
        image:
          "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
        videoShort:
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        trendScore: 87,
        views: "1.5M",
        type: "movie",
      },
    ],
    tvSeries: [
      {
        id: 5,
        title: "The Last of Us",
        year: 2023,
        rating: 9.1,
        creator: "Craig Mazin",
        genre: ["Action", "Adventure", "Drama"],
        seasons: 1,
        episodes: 9,
        duration: "55m",
        description:
          "After a global pandemic destroys civilization, a hardened survivor takes charge of a 14-year-old girl.",
        image:
          "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
        videoShort:
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        trendScore: 96,
        views: "4.2M",
        type: "tv",
      },
      {
        id: 6,
        title: "Wednesday",
        year: 2022,
        rating: 8.3,
        creator: "Alfred Gough",
        genre: ["Comedy", "Crime", "Fantasy"],
        seasons: 1,
        episodes: 8,
        duration: "45m",
        description:
          "Follows Wednesday Addams' years as a student, when she attempts to master her emerging psychic ability.",
        image:
          "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
        videoShort:
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        trendScore: 91,
        views: "3.8M",
        type: "tv",
      },
      {
        id: 7,
        title: "Stranger Things 4",
        year: 2022,
        rating: 8.7,
        creator: "The Duffer Brothers",
        genre: ["Drama", "Fantasy", "Horror"],
        seasons: 4,
        episodes: 34,
        duration: "1h 15m",
        description:
          "When a young boy disappears, his mother, a police chief and his friends confront terrifying forces.",
        image:
          "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
        videoShort:
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
        trendScore: 88,
        views: "2.9M",
        type: "tv",
      },
      {
        id: 8,
        title: "The Mandalorian Season 3",
        year: 2023,
        rating: 8.4,
        creator: "Jon Favreau",
        genre: ["Action", "Adventure", "Sci-Fi"],
        seasons: 3,
        episodes: 24,
        duration: "38m",
        description:
          "The travels of a lone bounty hunter in the outer reaches of the galaxy.",
        image:
          "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=500&fit=crop",
        videoShort:
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
        trendScore: 85,
        views: "2.1M",
        type: "tv",
      },
    ],
  };

  const categories = [
    { id: "all", name: "All Trending", icon: FireIcon },
    { id: "movies", name: "Movies", icon: FilmIcon },
    { id: "tv", name: "TV Series", icon: TvIcon },
  ];

  const timeRanges = [
    { id: "today", name: "Today" },
    { id: "week", name: "This Week" },
    { id: "month", name: "This Month" },
  ];

  const playVideoShort = (videoUrl, title) => {
    alert(`Playing video short for: ${title}\nURL: ${videoUrl}`);
  };

  const getTrendingItems = () => {
    let items = [];
    if (activeCategory === "all") {
      items = [...trendingData.movies, ...trendingData.tvSeries];
    } else if (activeCategory === "movies") {
      items = trendingData.movies;
    } else if (activeCategory === "tv") {
      items = trendingData.tvSeries;
    }

    // Sort by trend score (descending)
    return items.sort((a, b) => b.trendScore - a.trendScore);
  };

  const trendingItems = getTrendingItems();

  const getTrendColor = (score) => {
    if (score >= 90) return "text-red-500";
    if (score >= 80) return "text-orange-500";
    return "text-yellow-500";
  };

  const getTrendGradient = (score) => {
    if (score >= 90) return "from-red-500 to-pink-600";
    if (score >= 80) return "from-orange-500 to-red-500";
    return "from-yellow-500 to-orange-500";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white pt-20">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-orange-900 via-red-800 to-pink-900 py-20">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <FireIcon className="h-12 w-12 text-orange-400 animate-pulse" />
            <ArrowTrendingUpIcon className="h-10 w-10 text-red-400" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
            Trending Now
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover what's hot and happening in the world of entertainment
            right now
          </p>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Time Range Filter */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="flex space-x-2 mb-4 md:mb-0">
            {timeRanges.map((range) => (
              <button
                key={range.id}
                onClick={() => setTimeRange(range.id)}
                className={`px-4 py-2 rounded-full transition-all duration-300 ${
                  timeRange === range.id
                    ? "bg-orange-600 text-white shadow-lg"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
              >
                {range.name}
              </button>
            ))}
          </div>

          <div className="text-lg text-gray-300">
            <span className="text-orange-400 font-semibold">
              {trendingItems.length}
            </span>{" "}
            trending items
          </div>
        </div>

        {/* Category Tabs */}
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-2 mb-8 border border-gray-700">
          <div className="flex space-x-2">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-300 flex-1 justify-center ${
                    activeCategory === category.id
                      ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg"
                      : "text-gray-300 hover:bg-gray-700/50"
                  }`}
                >
                  <IconComponent className="h-5 w-5" />
                  <span className="font-semibold">{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Trending Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
          {trendingItems.map((item, index) => (
            <div
              key={item.id}
              className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl hover:shadow-orange-500/20 transition-all duration-300 hover:transform hover:scale-105 group"
            >
              {/* Trend Rank Badge */}
              <div className="absolute top-4 left-4 z-10">
                <div
                  className={`bg-gradient-to-r ${getTrendGradient(
                    item.trendScore
                  )} text-white px-3 py-1 rounded-full font-bold text-sm flex items-center space-x-1`}
                >
                  <FireIcon className="h-4 w-4" />
                  <span>#{index + 1}</span>
                </div>
              </div>

              {/* Item Image with Video */}
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Video Play Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    onClick={() => playVideoShort(item.videoShort, item.title)}
                    className="bg-orange-600 hover:bg-orange-700 text-white p-4 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300"
                  >
                    <PlayIcon className="h-8 w-8" />
                  </button>
                </div>

                {/* Trend Score */}
                <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full">
                  <div className="flex items-center space-x-1">
                    <ArrowTrendingUpIcon
                      className={`h-4 w-4 ${getTrendColor(item.trendScore)}`}
                    />
                    <span
                      className={`font-bold ${getTrendColor(item.trendScore)}`}
                    >
                      {item.trendScore}
                    </span>
                  </div>
                </div>

                {/* Type Badge */}
                <div className="absolute bottom-4 left-4 bg-blue-500 px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                  {item.type === "movie" ? (
                    <>
                      <FilmIcon className="h-4 w-4" />
                      <span>Movie</span>
                    </>
                  ) : (
                    <>
                      <TvIcon className="h-4 w-4" />
                      <span>TV Series</span>
                    </>
                  )}
                </div>

                {/* Views */}
                <div className="absolute bottom-4 right-4 bg-purple-500 px-3 py-1 rounded-full text-sm">
                  👁️ {item.views}
                </div>
              </div>

              {/* Item Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-2 flex-1">
                    {item.title}
                  </h3>
                  <div className="flex items-center space-x-1 bg-yellow-500 text-gray-900 px-2 py-1 rounded-full ml-3">
                    <StarIcon className="h-4 w-4" />
                    <span className="font-bold">{item.rating}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 text-sm text-gray-300 mb-3">
                  <span>{item.year}</span>
                  <span className="flex items-center space-x-1">
                    <ClockIcon className="h-4 w-4" />
                    <span>{item.duration}</span>
                  </span>
                  {item.type === "tv" && (
                    <span>
                      {item.seasons} Season{item.seasons > 1 ? "s" : ""}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {item.genre.slice(0, 2).map((genre, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-orange-600 rounded-full text-xs font-medium"
                    >
                      {genre}
                    </span>
                  ))}
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-2">
                  {item.description}
                </p>

                {/* Creator/Director */}
                <div className="text-sm text-gray-400 mb-4">
                  {item.type === "movie" ? "Director: " : "Creator: "}
                  <span className="text-orange-400">
                    {item.director || item.creator}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button
                    onClick={() => playVideoShort(item.videoShort, item.title)}
                    className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-3 px-4 rounded-lg transition-colors duration-200 font-semibold text-sm flex items-center justify-center space-x-2"
                  >
                    <PlayIcon className="h-4 w-4" />
                    <span>Watch Trailer</span>
                  </button>
                  <Link
                    to={
                      item.type === "movie"
                        ? `/movie/${item.id}`
                        : `/tv/${item.id}`
                    }
                    className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 px-4 rounded-lg transition-colors duration-200 font-semibold text-sm flex items-center justify-center"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trending Stats */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-white">
                {trendingItems.length}
              </div>
              <div className="text-orange-100">Trending Items</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">
                {Math.max(...trendingItems.map((item) => item.trendScore))}
              </div>
              <div className="text-orange-100">Highest Score</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">
                {trendingItems.filter((item) => item.type === "movie").length}
              </div>
              <div className="text-orange-100">Movies</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">
                {trendingItems.filter((item) => item.type === "tv").length}
              </div>
              <div className="text-orange-100">TV Series</div>
            </div>
          </div>
        </div>

        {/* Video Showcase */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Hot Trailers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingItems.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="bg-gray-800 rounded-xl overflow-hidden group"
              >
                <div className="relative">
                  <video
                    className="w-full h-48 object-cover"
                    poster={item.image}
                    muted
                    onMouseEnter={(e) => e.target.play()}
                    onMouseLeave={(e) => {
                      e.target.pause();
                      e.target.currentTime = 0;
                    }}
                  >
                    <source src={item.videoShort} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div className="flex items-center space-x-2">
                      <div
                        className={`bg-gradient-to-r ${getTrendGradient(
                          item.trendScore
                        )} text-white px-2 py-1 rounded text-xs font-bold`}
                      >
                        #{trendingItems.indexOf(item) + 1}
                      </div>
                      <h4 className="text-white font-semibold text-sm">
                        {item.title}
                      </h4>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-yellow-400 text-sm font-bold">
                      ⭐ {item.rating}
                    </span>
                    <span className="text-orange-400 text-sm font-bold">
                      {item.trendScore} Trend
                    </span>
                  </div>
                  <p className="text-gray-300 text-xs line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendingPage;
