import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Movies() {

  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:8080/movies")
      .then(res => setMovies(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-white">

      {/* Header */}
      <div className="bg-sky-500 text-white p-6 shadow-md">
        <h1 className="text-3xl font-bold">Now Showing</h1>
      </div>

      {/* Movie Grid */}
      <div className="p-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {movies.map(movie => (

          <div
            key={movie.id}
            onClick={() => navigate(`/shows/${movie.id}`)}
            className="bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-xl cursor-pointer transition transform hover:-translate-y-1"
          >

            {/* Poster Placeholder */}
            <div className="h-56 bg-sky-100 rounded-t-xl flex items-center justify-center text-sky-500 font-bold text-lg">
              Poster
            </div>

            {/* Movie Info */}
            <div className="p-4">

              <h2 className="text-lg font-semibold text-gray-800">
                {movie.title}
              </h2>

              <p className="text-gray-500 text-sm">
                {movie.genre}
              </p>

              <p className="text-gray-400 text-sm">
                {movie.language}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Movies;