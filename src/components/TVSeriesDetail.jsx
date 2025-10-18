import React, { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  PlayIcon,
  HeartIcon,
  ClockIcon,
  StarIcon,
  CalendarIcon,
  UserIcon,
  TvIcon,
  ArrowLeftIcon,
  XMarkIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from "@heroicons/react/24/solid";

const TVSeriesDetail = () => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showTrailerModal, setShowTrailerModal] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const videoRef = useRef(null);
  const { id } = useParams();
  const navigate = useNavigate();

  // TV series data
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
      longDescription:
        "Breaking Bad follows Walter White, a meek high school science teacher who transforms into a ruthless player in the local methamphetamine drug trade. Driven by a desire to provide for his family after being diagnosed with terminal lung cancer, he teams up with former student Jesse Pinkman to produce and distribute crystal meth.",
      image:
        "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=800&h=600&fit=crop",
      poster:
        "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=400&h=600&fit=crop",
      trailer:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      status: "Completed",
      network: "AMC",
      cast: [
        {
          name: "Bryan Cranston",
          character: "Walter White",
          image:
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        },
        {
          name: "Aaron Paul",
          character: "Jesse Pinkman",
          image:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        },
        {
          name: "Anna Gunn",
          character: "Skyler White",
          image:
            "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        },
      ],
      videoShorts: [
        {
          id: 1,
          title: "Pilot Episode Scene",
          duration: "2:15",
          videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
          thumbnail:
            "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=300&h=200&fit=crop",
          description: "Walter White's life-changing diagnosis",
        },
        {
          id: 2,
          title: "I Am The Danger",
          duration: "1:45",
          videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
          thumbnail:
            "https://images.unsplash.com/photo-1536431311719-398b6704d4cc?w=300&h=200&fit=crop",
          description: "Walter's transformation speech",
        },
      ],
      images: [
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1536431311719-398b6704d4cc?w=400&h=300&fit=crop",
      ],
      seasons: [
        { number: 1, episodes: 7, year: 2008 },
        { number: 2, episodes: 13, year: 2009 },
      ],
      awards: ["16 Emmy Awards", "2 Golden Globes"],
      similarSeries: [
        {
          id: 2,
          title: "Better Call Saul",
          year: 2015,
          rating: 8.9,
          image:
            "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=200&h=300&fit=crop",
        },
      ],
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
      longDescription:
        "Game of Thrones is an epic fantasy series that chronicles the violent dynastic struggles among the realm's noble families for control of the Iron Throne.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=800&h=600&fit=crop",
      poster:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=600&fit=crop",
      trailer:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      status: "Completed",
      network: "HBO",
      cast: [
        {
          name: "Emilia Clarke",
          character: "Daenerys Targaryen",
          image:
            "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        },
        {
          name: "Kit Harington",
          character: "Jon Snow",
          image:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        },
      ],
      videoShorts: [
        {
          id: 1,
          title: "Winter is Coming",
          duration: "2:30",
          videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
          thumbnail:
            "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=300&h=200&fit=crop",
          description: "The Stark family finds direwolf pups",
        },
      ],
      images: [
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=300&fit=crop",
      ],
      seasons: [
        { number: 1, episodes: 10, year: 2011 },
        { number: 2, episodes: 10, year: 2012 },
      ],
      awards: ["59 Emmy Awards"],
      similarSeries: [
        {
          id: 1,
          title: "Breaking Bad",
          year: 2008,
          rating: 9.5,
          image:
            "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=200&h=300&fit=crop",
        },
      ],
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
      longDescription:
        "Stranger Things is set in the 1980s in the fictional town of Hawkins, Indiana, and follows a group of kids who encounter supernatural forces and secret government exploits.",
      image:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=800&h=600&fit=crop",
      poster:
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=600&fit=crop",
      trailer:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      status: "Ongoing",
      network: "Netflix",
      cast: [
        {
          name: "Millie Bobby Brown",
          character: "Eleven",
          image:
            "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        },
      ],
      videoShorts: [
        {
          id: 1,
          title: "Season 1 Trailer",
          duration: "2:30",
          videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
          thumbnail:
            "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=300&h=200&fit=crop",
          description: "Official season 1 trailer",
        },
      ],
      images: [
        "https://images.unsplash.com/photo-1489599809505-7c8e1c75fd6c?w=400&h=300&fit=crop",
      ],
      seasons: [
        { number: 1, episodes: 8, year: 2016 },
        { number: 2, episodes: 9, year: 2017 },
      ],
      awards: ["6 Emmy Awards"],
      similarSeries: [
        {
          id: 1,
          title: "Breaking Bad",
          year: 2008,
          rating: 9.5,
          image:
            "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=200&h=300&fit=crop",
        },
      ],
    },
  ];

  const series = tvSeries.find((s) => s.id === parseInt(id));

  // All hooks must be called before any conditional returns
  useEffect(() => {
    if (series) {
      setIsLoading(false);
    }
  }, [series]);

  // Add keyboard escape to close modal - this must be before conditional returns
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.keyCode === 27) {
        setShowTrailerModal(false);
        setSelectedVideo(null);
      }
    };
    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  // Series not found state
  if (!series) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl text-white">TV Series not found</h1>
          <button
            onClick={() => navigate("/tv")}
            className="mt-4 bg-cyan-600 text-white px-6 py-2 rounded-lg"
          >
            Back to TV Series
          </button>
        </div>
      </div>
    );
  }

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

  const playVideoShort = (video) => {
    setSelectedVideo(video);
    setShowTrailerModal(true);
  };

  const handleVideoError = (e) => {
    console.error("Video failed to load:", e);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-6">
        <button
          onClick={() => navigate("/tv")}
          className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors mb-6"
        >
          <ArrowLeftIcon className="h-5 w-5" />
          <span>Back to TV Series</span>
        </button>
      </div>

      {/* Hero Section with Series Poster */}
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* Series Poster with Video Preview */}
          <div className="lg:w-1/3">
            <div className="relative group rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={series.poster}
                alt={series.title}
                className="w-full h-auto transform group-hover:scale-105 transition-transform duration-300"
              />

              {/* Video Play Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button
                  onClick={() => setShowTrailerModal(true)}
                  className="bg-cyan-600 hover:bg-cyan-700 text-white p-4 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300"
                >
                  <PlayIcon className="h-8 w-8" />
                </button>
              </div>

              {/* Video Indicator */}
              <div className="absolute top-4 left-4 bg-cyan-500 px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                <PlayIcon className="h-4 w-4" />
                <span>Trailer Available</span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-6 grid grid-cols-2 gap-4 text-center">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-yellow-400 font-bold text-lg">
                  ⭐ {series.rating}
                </div>
                <div className="text-gray-400 text-xs">Rating</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-green-400 font-bold text-lg">
                  {series.seasons} Seasons
                </div>
                <div className="text-gray-400 text-xs">Seasons</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-blue-400 font-bold text-lg">
                  {series.episodes}
                </div>
                <div className="text-gray-400 text-xs">Episodes</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <div className="text-purple-400 font-bold text-lg">
                  {series.duration}
                </div>
                <div className="text-gray-400 text-xs">Avg Duration</div>
              </div>
            </div>
          </div>

          {/* Series Info */}
          <div className="lg:w-2/3">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2">
                  {series.title}
                </h1>
                <div className="flex items-center space-x-4 text-gray-300 mb-4">
                  <span className="flex items-center space-x-1">
                    <CalendarIcon className="h-5 w-5" />
                    <span>{series.year}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <TvIcon className="h-5 w-5" />
                    <span>{series.network}</span>
                  </span>
                  <span className="flex items-center space-x-1 bg-yellow-500 text-gray-900 px-2 py-1 rounded-full">
                    <StarIcon className="h-4 w-4" />
                    <span className="font-bold">{series.rating}</span>
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className={`p-3 rounded-full transition-all duration-300 ${
                  isFavorite
                    ? "bg-cyan-500 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-cyan-500 hover:text-white"
                }`}
              >
                <HeartIcon className="h-6 w-6" />
              </button>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-6">
              {series.genre.map((genre, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-cyan-600 rounded-full text-sm font-medium"
                >
                  {genre}
                </span>
              ))}
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4 border border-gray-700">
                <div className="flex items-center space-x-2">
                  <UserIcon className="h-5 w-5 text-cyan-400" />
                  <span className="font-semibold">Creator</span>
                </div>
                <p className="text-gray-300 mt-1">{series.creator}</p>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4 border border-gray-700">
                <div className="font-semibold">Status</div>
                <p className="text-gray-300 mt-1">{series.status}</p>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4 border border-gray-700">
                <div className="font-semibold">Network</div>
                <p className="text-gray-300 mt-1">{series.network}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={() => setShowTrailerModal(true)}
                className="flex items-center justify-center space-x-2 bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 flex-1"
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
              {series.description}
            </p>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="border-b border-gray-700 mb-8">
          <div className="flex space-x-8 overflow-x-auto">
            {["overview", "videos", "seasons", "cast", "gallery", "awards"].map(
              (tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 px-2 font-semibold transition-colors duration-300 border-b-2 whitespace-nowrap ${
                    activeTab === tab
                      ? "text-white border-cyan-500"
                      : "text-gray-400 border-transparent hover:text-white"
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              )
            )}
          </div>
        </div>

        {/* Tab Content */}
        <div className="mb-16">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-4">Storyline</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                {series.longDescription}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
                  <h4 className="text-xl font-bold mb-4">
                    Awards & Nominations
                  </h4>
                  <ul className="space-y-2">
                    {series.awards.map((award, index) => (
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
                  <h4 className="text-xl font-bold mb-4">Series Facts</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Seasons</span>
                      <span className="text-white">{series.seasons}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Episodes</span>
                      <span className="text-white">{series.episodes}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Duration</span>
                      <span className="text-white">{series.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Release Year</span>
                      <span className="text-white">{series.year}</span>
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
                    poster={series.poster}
                    muted={isMuted}
                    onClick={toggleVideoPlay}
                    onError={handleVideoError}
                  >
                    <source src={series.trailer} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>

                  {/* Video Controls Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={toggleVideoPlay}
                        className="bg-cyan-600 hover:bg-cyan-700 text-white p-4 rounded-full"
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
                <h4 className="text-xl font-semibold mb-4">Episodes & Clips</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {series.videoShorts.map((video) => (
                    <div
                      key={video.id}
                      className="bg-gray-800 rounded-lg overflow-hidden group cursor-pointer"
                      onClick={() => playVideoShort(video)}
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
                        <p className="text-gray-400 text-xs mb-2">
                          {video.description}
                        </p>
                        <p className="text-cyan-400 text-xs">Click to play</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Seasons Tab */}
          {activeTab === "seasons" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Seasons</h3>
              <div className="space-y-4">
                {series.seasons.map((season, index) => (
                  <div
                    key={index}
                    className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xl font-bold text-white">
                          Season {season.number}
                        </h4>
                        <p className="text-gray-400">
                          {season.episodes} Episodes • {season.year}
                        </p>
                      </div>
                      <button className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg transition-colors">
                        Watch Season
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Cast Tab */}
          {activeTab === "cast" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Cast</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {series.cast.map((person, index) => (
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
              <h3 className="text-2xl font-bold mb-6">Series Gallery</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {series.images.map((image, index) => (
                  <div
                    key={index}
                    className="group relative overflow-hidden rounded-lg"
                  >
                    <img
                      src={image}
                      alt={`${series.title} scene ${index + 1}`}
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
                  {series.awards.map((award, index) => (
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
                          Various Award Ceremonies
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Similar Series */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-6">Similar Series</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {series.similarSeries.map((similarSeries) => (
              <div
                key={similarSeries.id}
                className="group cursor-pointer"
                onClick={() => navigate(`/tv/${similarSeries.id}`)}
              >
                <div className="relative overflow-hidden rounded-lg mb-3">
                  <img
                    src={similarSeries.image}
                    alt={similarSeries.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-2 right-2 bg-yellow-500 text-gray-900 px-2 py-1 rounded-full text-xs font-bold">
                    ⭐ {similarSeries.rating}
                  </div>
                  <div className="absolute bottom-2 left-2 bg-cyan-500 px-2 py-1 rounded-full text-xs text-white flex items-center space-x-1">
                    <PlayIcon className="h-3 w-3" />
                    <span>Video</span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h4 className="font-semibold text-white group-hover:text-cyan-400 transition-colors">
                  {similarSeries.title}
                </h4>
                <p className="text-gray-400 text-sm">{similarSeries.year}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showTrailerModal && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => {
                setShowTrailerModal(false);
                setSelectedVideo(null);
              }}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <XMarkIcon className="h-8 w-8" />
            </button>
            <video
              controls
              autoPlay
              className="w-full rounded-lg"
              poster={selectedVideo ? selectedVideo.thumbnail : series.poster}
              onError={handleVideoError}
            >
              <source
                src={selectedVideo ? selectedVideo.videoUrl : series.trailer}
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
            {selectedVideo && (
              <div className="mt-4 text-white">
                <h3 className="text-xl font-bold">{selectedVideo.title}</h3>
                <p className="text-gray-300">{selectedVideo.description}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TVSeriesDetail;
