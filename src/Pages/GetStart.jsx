import React from "react";
import { Link } from "react-router-dom";
import {
  PlayIcon,
  FilmIcon,
  TvIcon,
  StarIcon,
  CheckCircleIcon,
  DevicePhoneMobileIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/solid";

const GetStart = () => {
  const features = [
    {
      icon: FilmIcon,
      title: "10,000+ Movies",
      description:
        "Access a vast library of movies from classics to latest releases",
    },
    {
      icon: TvIcon,
      title: "5,000+ TV Shows",
      description: "Binge-watch your favorite TV series and discover new ones",
    },
    {
      icon: DevicePhoneMobileIcon,
      title: "Watch Anywhere",
      description: "Stream on your phone, tablet, laptop, and TV",
    },
    {
      icon: StarIcon,
      title: "Personalized Recommendations",
      description: "Get suggestions based on your watching habits",
    },
    {
      icon: ShieldCheckIcon,
      title: "Safe & Secure",
      description: "Your data is protected with industry-standard security",
    },
    {
      icon: PlayIcon,
      title: "Offline Downloads",
      description: "Download your favorites to watch without internet",
    },
  ];

  const plans = [
    {
      name: "Basic",
      price: "$9.99",
      period: "month",
      features: [
        "HD Available",
        "1 Screen",
        "Watch on 1 device at a time",
        "Limited Downloads",
      ],
      popular: false,
    },
    {
      name: "Standard",
      price: "$14.99",
      period: "month",
      features: [
        "Full HD Available",
        "2 Screens",
        "Watch on 2 devices at a time",
        "100+ Downloads",
      ],
      popular: true,
    },
    {
      name: "Premium",
      price: "$19.99",
      period: "month",
      features: [
        "Ultra HD Available",
        "4 Screens",
        "Watch on 4 devices at a time",
        "Unlimited Downloads",
      ],
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 text-white pt-20">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Start Your Journey
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Join millions of users enjoying unlimited access to movies, TV
            shows, and exclusive content
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              to="/login"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Start Free Trial
            </Link>
            <Link
              to="/movies"
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105"
            >
              Browse Content
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-800/50 backdrop-blur-lg py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose Movies-Tap?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-700/50 rounded-2xl p-6 text-center group hover:transform hover:scale-105 transition-all duration-300"
                >
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-300">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">
            Choose Your Plan
          </h2>
          <p className="text-xl text-gray-300 text-center mb-12">
            Start with a 30-day free trial. Cancel anytime.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-8 transition-all duration-300 hover:transform hover:scale-105 ${
                  plan.popular
                    ? "bg-gradient-to-br from-purple-600 to-pink-600 border-2 border-purple-400 shadow-2xl"
                    : "bg-gray-800/50 border border-gray-700"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-gray-900 px-4 py-1 rounded-full font-bold text-sm">
                    MOST POPULAR
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-300">/{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center space-x-2"
                    >
                      <CheckCircleIcon className="h-5 w-5 text-green-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/login"
                  className={`block w-full text-center py-3 rounded-lg font-bold transition-all duration-300 ${
                    plan.popular
                      ? "bg-white text-gray-900 hover:bg-gray-100"
                      : "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Streaming?</h2>
          <p className="text-xl text-purple-100 mb-8">
            Join CineVerse today and discover a world of entertainment
          </p>
          <Link
            to="/login"
            className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 inline-block"
          >
            Start Your Free Trial
          </Link>
          <p className="text-purple-200 mt-4">
            No credit card required • Cancel anytime
          </p>
        </div>
      </div>
    </div>
  );
};

export default GetStart;
