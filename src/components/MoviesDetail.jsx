import React, { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  PlayIcon,
  HeartIcon,
  ClockIcon,
  StarIcon,
  CalendarIcon,
  UserIcon,
  ArrowLeftIcon,
  XMarkIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from "@heroicons/react/24/solid";

const MoviesDetail = () => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showTrailerModal, setShowTrailerModal] = useState(false);
  const videoRef = useRef(null);
  const { id } = useParams();
  const navigate = useNavigate();

  // Sample movie data with videos
  const movie = {
    id: 1,
    title: "The Shawshank Redemption",
    year: 1994,
    rating: 9.3,
    director: "Frank Darabont",
    genre: ["Drama"],
    duration: "2h 22m",
    description:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    longDescription:
      "The Shawshank Redemption is a 1994 American drama film written and directed by Frank Darabont, based on the 1982 Stephen King novella Rita Hayworth and Shawshank Redemption. It tells the story of banker Andy Dufresne (Tim Robbins), who is sentenced to life in Shawshank State Penitentiary for the murders of his wife and her lover, despite his claims of innocence. Over the following two decades, he befriends a fellow prisoner, contraband smuggler Ellis 'Red' Redding (Morgan Freeman), and becomes instrumental in a money-laundering operation led by the prison warden Samuel Norton (Bob Gunton).",
    image:
      "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=800&h=600&fit=crop",
    poster:
      "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=600&fit=crop",
    trailer:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    videoShorts: [
      {
        id: 1,
        title: "Iconic Scene - The Roof",
        duration: "0:45",
        videoUrl:
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        thumbnail:
          "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=300&h=200&fit=crop",
      },
      {
        id: 2,
        title: "Final Escape",
        duration: "1:20",
        videoUrl:
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        thumbnail:
          "https://images.unsplash.com/photo-1536431311719-398b6704d4cc?w=300&h=200&fit=crop",
      },
      {
        id: 3,
        title: "Brooks Was Here",
        duration: "0:55",
        videoUrl:
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        thumbnail:
          "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=300&h=200&fit=crop",
      },
    ],
    cast: [
      {
        name: "Tim Robbins",
        character: "Andy Dufresne",
        image:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      },
      {
        name: "Morgan Freeman",
        character: "Ellis 'Red' Redding",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      },
      {
        name: "Bob Gunton",
        character: "Warden Samuel Norton",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      },
      {
        name: "William Sadler",
        character: "Heywood",
        image:
          "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop&crop=face",
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1536431311719-398b6704d4cc?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=300&fit=crop",
    ],
    budget: "$25 million",
    boxOffice: "$58.3 million",
    awards: ["Nominated for 7 Academy Awards", "4 Golden Globe nominations"],
    similarMovies: [
      {
        id: 2,
        title: "The Green Mile",
        year: 1999,
        rating: 8.6,
        image:
          "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=200&h=300&fit=crop",
        videoShort:
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      },
      {
        id: 3,
        title: "Forrest Gump",
        year: 1994,
        rating: 8.8,
        image:
          "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=200&h=300&fit=crop",
        videoShort:
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      },
      {
        id: 4,
        title: "The Godfather",
        year: 1972,
        rating: 9.2,
        image:
          "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=200&h=300&fit=crop",
        videoShort:
          "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
      },
    ],
  };

  const toggleVideoPlay = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const playVideoShort = (videoUrl, title) => {
    // In a real app, you might open a modal or navigate to a video player page
    alert(`Playing video short: ${title}\nURL: ${videoUrl}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors mb-6"
        >
          <ArrowLeftIcon className="h-5 w-5" />
          <span>Back to Movies</span>
        </button>
      </div>

      {/* Hero Section with Movie Poster */}
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* Movie Poster with Video Preview */}
          <div className="lg:w-1/3">
            <div className="relative group rounded-2xl shadow-2xl h-100 w-full">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-auto transform group-hover:scale-105 transition-transform duration-300"
              />

              {/* Video Play Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button
                  onClick={() => setShowTrailerModal(true)}
                  className="bg-red-600 hover:bg-red-700 text-white p-4 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300"
                >
                  <PlayIcon className="h-8 w-8" />
                </button>
              </div>

              {/* Video Indicator */}
              <div className="absolute top-4 left-4 bg-blue-500 px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                <PlayIcon className="h-4 w-4" />
                <span>Trailer Available</span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-yellow-400 font-bold text-lg">
                  ⭐ {movie.rating}
                </div>
                <div className="text-gray-400 text-xs">Rating</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-green-400 font-bold text-lg">
                  {movie.duration}
                </div>
                <div className="text-gray-400 text-xs">Duration</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-blue-400 font-bold text-lg">
                  {movie.year}
                </div>
                <div className="text-gray-400 text-xs">Year</div>
              </div>
            </div>
          </div>

          {/* Movie Info */}
          <div className="lg:w-2/3">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2">
                  {movie.title}
                </h1>
                <div className="flex items-center space-x-4 text-gray-300 mb-4">
                  <span className="flex items-center space-x-1">
                    <CalendarIcon className="h-5 w-5" />
                    <span>{movie.year}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <ClockIcon className="h-5 w-5" />
                    <span>{movie.duration}</span>
                  </span>
                  <span className="flex items-center space-x-1 bg-yellow-500 text-gray-900 px-2 py-1 rounded-full">
                    <StarIcon className="h-4 w-4" />
                    <span className="font-bold">{movie.rating}</span>
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className={`p-3 rounded-full transition-all duration-300 ${
                  isFavorite
                    ? "bg-red-500 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-red-500 hover:text-white"
                }`}
              >
                <HeartIcon className="h-6 w-6" />
              </button>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-6">
              {movie.genre.map((genre, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-red-600 rounded-full text-sm font-medium"
                >
                  {genre}
                </span>
              ))}
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4 border border-gray-700">
                <div className="flex items-center space-x-2">
                  <UserIcon className="h-5 w-5 text-red-400" />
                  <span className="font-semibold">Director</span>
                </div>
                <p className="text-gray-300 mt-1">{movie.director}</p>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4 border border-gray-700">
                <div className="font-semibold">Budget</div>
                <p className="text-gray-300 mt-1">{movie.budget}</p>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4 border border-gray-700">
                <div className="font-semibold">Box Office</div>
                <p className="text-gray-300 mt-1">{movie.boxOffice}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={() => setShowTrailerModal(true)}
                className="flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 flex-1"
              >
                <PlayIcon className="h-5 w-5" />
                <span>Watch Trailer</span>
              </button>
              <button className="flex items-center justify-center space-x-2 bg-gray-700 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 flex-1">
                <span>Add to Watchlist</span>
              </button>
            </div>

            {/* Short Description */}
            <p className="text-gray-300 text-lg leading-relaxed">
              {movie.description}
            </p>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="border-b border-gray-700 mb-8">
          <div className="flex space-x-8 overflow-x-auto">
            {["overview", "videos", "cast", "gallery", "awards"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 px-2 font-semibold transition-colors duration-300 border-b-2 whitespace-nowrap ${
                  activeTab === tab
                    ? "text-white border-red-500"
                    : "text-gray-400 border-transparent hover:text-white"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="mb-16">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-4">Storyline</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                {movie.longDescription}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
                  <h4 className="text-xl font-bold mb-4">
                    Awards & Nominations
                  </h4>
                  <ul className="space-y-2">
                    {movie.awards.map((award, index) => (
                      <li
                        key={index}
                        className="text-gray-300 flex items-center space-x-2"
                      >
                        <StarIcon className="h-4 w-4 text-yellow-400" />
                        <span>{award}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
                  <h4 className="text-xl font-bold mb-4">Movie Facts</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Budget</span>
                      <span className="text-white">{movie.budget}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Box Office</span>
                      <span className="text-white">{movie.boxOffice}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Duration</span>
                      <span className="text-white">{movie.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Release Year</span>
                      <span className="text-white">{movie.year}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Videos Tab */}
          {activeTab === "videos" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Video Content</h3>

              {/* Main Trailer */}
              <div className="mb-8">
                <h4 className="text-xl font-semibold mb-4">Official Trailer</h4>
                <div className="relative rounded-2xl overflow-hidden bg-black">
                  <video
                    ref={videoRef}
                    className="w-full h-64 md:h-96 object-cover"
                    poster={movie.poster}
                    muted={isMuted}
                    onClick={toggleVideoPlay}
                  >
                    <source src={movie.trailer} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>

                  {/* Video Controls Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={toggleVideoPlay}
                        className="bg-red-600 hover:bg-red-700 text-white p-4 rounded-full"
                      >
                        {isVideoPlaying ? (
                          <div className="w-6 h-6 bg-white"></div>
                        ) : (
                          <PlayIcon className="h-6 w-6" />
                        )}
                      </button>
                      <button
                        onClick={toggleMute}
                        className="bg-gray-700 hover:bg-gray-600 text-white p-3 rounded-full"
                      >
                        {isMuted ? (
                          <SpeakerXMarkIcon className="h-5 w-5" />
                        ) : (
                          <SpeakerWaveIcon className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Video Shorts */}
              <div>
                <h4 className="text-xl font-semibold mb-4">
                  Video Shorts & Clips
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {movie.videoShorts.map((video) => (
                    <div
                      key={video.id}
                      className="bg-gray-800 rounded-lg overflow-hidden group cursor-pointer"
                      onClick={() =>
                        playVideoShort(video.videoUrl, video.title)
                      }
                    >
                      <div className="relative">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <PlayIcon className="h-8 w-8 text-white" />
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs text-white">
                          {video.duration}
                        </div>
                      </div>
                      <div className="p-3">
                        <h5 className="font-semibold text-white text-sm mb-1">
                          {video.title}
                        </h5>
                        <p className="text-gray-400 text-xs">Click to play</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Cast Tab */}
          {activeTab === "cast" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Cast</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {movie.cast.map((person, index) => (
                  <div key={index} className="text-center group">
                    <div className="relative mb-4">
                      <img
                        src={person.image}
                        alt={person.name}
                        className="w-32 h-32 rounded-full mx-auto object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <h4 className="font-semibold text-white">{person.name}</h4>
                    <p className="text-gray-400 text-sm">{person.character}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Gallery Tab */}
          {activeTab === "gallery" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Movie Gallery</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {movie.images.map((image, index) => (
                  <div
                    key={index}
                    className="group relative overflow-hidden rounded-lg"
                  >
                    <img
                      src={image}
                      alt={`${movie.title} scene ${index + 1}`}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full">
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Awards Tab */}
          {activeTab === "awards" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Awards & Achievements</h3>
              <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
                <div className="space-y-4">
                  {movie.awards.map((award, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-4 p-4 bg-gray-700/50 rounded-lg"
                    >
                      <div className="bg-yellow-500 text-gray-900 p-2 rounded-full">
                        <StarIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{award}</h4>
                        <p className="text-gray-400 text-sm">
                          67th Academy Awards
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Similar Movies */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-6">Similar Movies</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {movie.similarMovies.map((similarMovie) => (
              <div
                key={similarMovie.id}
                className="group cursor-pointer"
                onClick={() => navigate(`/movie/${similarMovie.id}`)}
              >
                <div className="relative overflow-hidden rounded-lg mb-3">
                  <img
                    src={similarMovie.image}
                    alt={similarMovie.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-2 right-2 bg-yellow-500 text-gray-900 px-2 py-1 rounded-full text-xs font-bold">
                    ⭐ {similarMovie.rating}
                  </div>
                  <div className="absolute bottom-2 left-2 bg-blue-500 px-2 py-1 rounded-full text-xs text-white flex items-center space-x-1">
                    <PlayIcon className="h-3 w-3" />
                    <span>Video</span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h4 className="font-semibold text-white group-hover:text-red-400 transition-colors">
                  {similarMovie.title}
                </h4>
                <p className="text-gray-400 text-sm">{similarMovie.year}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailerModal && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setShowTrailerModal(false)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <XMarkIcon className="h-8 w-8" />
            </button>
            <video
              controls
              autoPlay
              className="w-full rounded-lg"
              poster={movie.poster}
            >
              <source src={movie.trailer} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </div>
  );
};

export default MoviesDetail;
