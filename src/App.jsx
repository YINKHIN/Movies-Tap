import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import HomePage from "./Pages/HomePage";
import Footer from "./components/Footer";
import Movies from "./components/Movies";
import MoviesDetail from "./components/MoviesDetail";
import TVSeries from "./components/TVSeries";
// import TVSeriesDetail from "./components/TVSeriesDetail";
import TrendingPage from "./Pages/TrendingPage";
import LoginPage from "./Pages/LoginPage";
import GetStart from "./Pages/GetStart";
import RegisterPage from "./Pages/RegisterPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movie/:id" element={<MoviesDetail />} />
        <Route path="/tv" element={<TVSeries />} />
        <Route path="/tv/:id" element={<MoviesDetail />} />
        <Route path="/trending" element={<TrendingPage />} />
        <Route path="/getstart" element={<GetStart />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/logout" element={<RegisterPage />} />
        {/* Add a catch-all route for 404 pages */}
        <Route
          path="*"
          element={
            <div className="min-h-screen bg-gray-900 flex items-center justify-center">
              <h1 className="text-white text-2xl">404 - Page Not Found</h1>
            </div>
          }
        />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
