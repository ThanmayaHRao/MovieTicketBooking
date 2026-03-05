import { useEffect, useState } from "react";
import axios from "axios";

function AdminShows() {

  const [movies, setMovies] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [shows, setShows] = useState([]);

  const [movieId, setMovieId] = useState("");
  const [theatreId, setTheatreId] = useState("");
  const [showTime, setShowTime] = useState("");
  const [ticketPrice, setTicketPrice] = useState("");
  const [availableSeats, setAvailableSeats] = useState("");

  const [editingId, setEditingId] = useState(null);

  // Fetch Movies
  const fetchMovies = () => {
    axios.get("http://localhost:8080/movies")
      .then(res => setMovies(res.data))
      .catch(err => console.error(err));
  };

  // Fetch Theatres
  const fetchTheatres = () => {
    axios.get("http://localhost:8080/theatres")
      .then(res => setTheatres(res.data))
      .catch(err => console.error(err));
  };

  // Fetch Shows
  const fetchShows = () => {
    axios.get("http://localhost:8080/shows")
      .then(res => setShows(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchMovies();
    fetchTheatres();
    fetchShows();
  }, []);

  // CREATE SHOW
  const createShow = () => {

    axios.post("http://localhost:8080/shows", {
      movieId: Number(movieId),
      theatreId: Number(theatreId),
      showTime: showTime,
      ticketPrice: Number(ticketPrice),
      availableSeats: Number(availableSeats)
    })
    .then(() => {

      fetchShows();

      setMovieId("");
      setTheatreId("");
      setShowTime("");
      setTicketPrice("");
      setAvailableSeats("");

    });

  };

  // DELETE SHOW
  const deleteShow = (id) => {

    axios.delete(`http://localhost:8080/shows/${id}`)
      .then(() => {
        fetchShows();
      });

  };

  // EDIT SHOW
  const editShow = (show) => {

    setEditingId(show.id);

    setMovieId(show.movieId);
    setTheatreId(show.theatreId);
    setShowTime(show.showTime);
    setTicketPrice(show.ticketPrice);
    setAvailableSeats(show.availableSeats);

  };

  // UPDATE SHOW
  const updateShow = () => {

    axios.put(`http://localhost:8080/shows/${editingId}`, {
      movieId: Number(movieId),
      theatreId: Number(theatreId),
      showTime: showTime,
      ticketPrice: Number(ticketPrice),
      availableSeats: Number(availableSeats)
    })
    .then(() => {

      fetchShows();

      setEditingId(null);

      setMovieId("");
      setTheatreId("");
      setShowTime("");
      setTicketPrice("");
      setAvailableSeats("");

    });

  };

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-8">
        Show Management
      </h1>

      {/* FORM */}

      <div className="bg-white p-6 rounded shadow mb-8 max-w-md">

        <select
          className="border p-3 w-full mb-3 rounded"
          value={movieId}
          onChange={(e) => setMovieId(e.target.value)}
        >
          <option value="">Select Movie</option>

          {movies.map(movie => (
            <option key={movie.id} value={movie.id}>
              {movie.title}
            </option>
          ))}

        </select>

        <select
          className="border p-3 w-full mb-3 rounded"
          value={theatreId}
          onChange={(e) => setTheatreId(e.target.value)}
        >
          <option value="">Select Theatre</option>

          {theatres.map(theatre => (
            <option key={theatre.id} value={theatre.id}>
              {theatre.name}
            </option>
          ))}

        </select>

        <input
          type="datetime-local"
          className="border p-3 w-full mb-3 rounded"
          value={showTime}
          onChange={(e) => setShowTime(e.target.value)}
        />

        <input
          type="number"
          placeholder="Ticket Price"
          className="border p-3 w-full mb-3 rounded"
          value={ticketPrice}
          onChange={(e) => setTicketPrice(e.target.value)}
        />

        <input
          type="number"
          placeholder="Available Seats"
          className="border p-3 w-full mb-3 rounded"
          value={availableSeats}
          onChange={(e) => setAvailableSeats(e.target.value)}
        />

        {editingId ? (

          <button
            onClick={updateShow}
            className="bg-yellow-500 text-white px-6 py-2 rounded"
          >
            Update Show
          </button>

        ) : (

          <button
            onClick={createShow}
            className="bg-green-500 text-white px-6 py-2 rounded"
          >
            Create Show
          </button>

        )}

      </div>

      {/* SHOW LIST */}

      <div className="space-y-4">

        {shows.map(show => (

          <div
            key={show.id}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >

            <div>

              <p className="font-semibold">
                Movie ID: {show.movieId}
              </p>

              <p>
                Theatre ID: {show.theatreId}
              </p>

              <p>
                Time: {new Date(show.showTime).toLocaleString()}
              </p>

              <p>
                Price: ₹{show.ticketPrice}
              </p>

            </div>

            <div className="flex gap-3">

              <button
                onClick={() => editShow(show)}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteShow(show.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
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

export default AdminShows;