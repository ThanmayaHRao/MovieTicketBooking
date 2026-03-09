import { useEffect, useState } from "react";
import axios from "axios";

function AdminMovies() {

  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [language, setLanguage] = useState("");
  const [posterUrl, setPosterUrl] = useState(""); // ⭐ NEW STATE
  const [editingId, setEditingId] = useState(null);

  const fetchMovies = () => {
    axios.get("http://localhost:8080/movies")
      .then(res => setMovies(res.data));
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const saveMovie = () => {

    const movieData = {
      title,
      genre,
      language,
      posterUrl // ⭐ SEND POSTER URL TO BACKEND
    };

    if (editingId) {

      axios.put(`http://localhost:8080/movies/${editingId}`, movieData)
        .then(() => {
          fetchMovies();
          resetForm();
        });

    } else {

      axios.post("http://localhost:8080/movies", movieData)
        .then(() => {
          fetchMovies();
          resetForm();
        });

    }

  };

  const deleteMovie = (id) => {

    axios.delete(`http://localhost:8080/movies/${id}`)
      .then(fetchMovies);

  };

  const editMovie = (movie) => {

    setEditingId(movie.id);
    setTitle(movie.title);
    setGenre(movie.genre);
    setLanguage(movie.language);
    setPosterUrl(movie.posterUrl); // ⭐ LOAD POSTER WHEN EDITING

  };

  const resetForm = () => {

    setEditingId(null);
    setTitle("");
    setGenre("");
    setLanguage("");
    setPosterUrl(""); // ⭐ RESET

  };

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-8">
        Movies Management
      </h1>

      {/* Form */}

      <div className="bg-white p-6 rounded shadow mb-8 max-w-md">

        <input
          className="border p-3 w-full mb-3 rounded"
          placeholder="Movie Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border p-3 w-full mb-3 rounded"
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />

        <input
          className="border p-3 w-full mb-3 rounded"
          placeholder="Language"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        />

        {/* ⭐ NEW INPUT FOR POSTER URL */}

        <input
          className="border p-3 w-full mb-3 rounded"
          placeholder="Poster Image URL"
          value={posterUrl}
          onChange={(e) => setPosterUrl(e.target.value)}
        />

        <button
          onClick={saveMovie}
          className="bg-sky-500 text-white px-6 py-2 rounded"
        >
          {editingId ? "Update Movie" : "Add Movie"}
        </button>

      </div>

      {/* Movie List */}

      <div className="space-y-4">

        {movies.map(movie => (

          <div
            key={movie.id}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >

            <div className="flex items-center gap-4">

              {/* ⭐ SHOW POSTER */}

              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-16 h-20 object-cover rounded"
              />

              <div>
                <p className="font-semibold">{movie.title}</p>
                <p className="text-gray-500">{movie.genre}</p>
                <p className="text-gray-400 text-sm">{movie.language}</p>
              </div>

            </div>

            <div className="space-x-3">

              <button
                onClick={() => editMovie(movie)}
                className="bg-yellow-400 px-4 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteMovie(movie.id)}
                className="bg-red-500 text-white px-4 py-1 rounded"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AdminMovies;