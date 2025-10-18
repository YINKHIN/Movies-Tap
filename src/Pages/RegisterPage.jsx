import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlusIcon, ArrowLeftIcon } from "@heroicons/react/24/solid";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      // Replace this URL with your actual backend API endpoint
      const response = await fetch("http://your-backend-api.com/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      setLoading(false);

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setErrorMessage(data.message || "Registration failed. Try again.");
      }
    } catch (error) {
      setLoading(false);
      setErrorMessage("Server error. Please try later.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-gray-800/70 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-gray-700">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <UserPlusIcon className="h-12 w-12 text-purple-400" />
          </div>
          <h2 className="text-3xl font-bold text-white">Create an Account</h2>
          <p className="text-gray-400 text-sm">Join us and start exploring!</p>
        </div>

        {errorMessage && (
          <div className="bg-red-600/50 text-white text-sm p-3 rounded-lg">
            {errorMessage}
          </div>
        )}

        {success && (
          <div className="bg-green-600/50 text-white text-sm p-3 rounded-lg">
            🎉 Registration successful! Redirecting to login...
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <input
              name="name"
              type="text"
              required
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-purple-500"
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-purple-500"
            />
            <input
              name="password"
              type="password"
              required
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-purple-500"
            />
            <input
              name="password_confirmation"
              type="password"
              required
              placeholder="Confirm Password"
              value={formData.password_confirmation}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-purple-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <div className="flex justify-between items-center pt-4">
          <Link
            to="/login"
            className="text-sm text-purple-400 hover:text-purple-200"
          >
            Already have an account? Login
          </Link>
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-gray-400 hover:text-white"
          >
            <ArrowLeftIcon className="h-5 w-5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
