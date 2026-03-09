import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function Shows() {

  const { movieId } = useParams();
  const navigate = useNavigate();

  const [shows, setShows] = useState([]);

  const fetchNearbyShows = (lat, lng) => {

    axios
      .get(`http://localhost:8080/shows/nearby?lat=${lat}&lng=${lng}`)
      .then(res => {

        // filter shows for selected movie
        const filteredShows = res.data.filter(
          show => show.movieId === Number(movieId)
        );

        setShows(filteredShows);

      });

  };

  useEffect(() => {

    if (navigator.geolocation) {

      navigator.geolocation.getCurrentPosition(

        (position) => {

          const lat = position.coords.latitude;
          const lng = position.coords.longitude;

          fetchNearbyShows(lat, lng);

        },

        () => {
          alert("Location access required to find nearby theatres");
        }

      );

    }

  }, [movieId]);

  return (

    <div className="p-10 bg-white min-h-screen bg-[url('/availablepage.webp')] bg-cover bg-center">

      <h1 className="text-3xl font-bold mb-8  text-white shadow-lg flex justify-center">
        Available Show Timings
      </h1>

      <div className="grid grid-cols-3 gap-6">

        {shows.map(show => (

          <div
            key={show.id}
            className="bg-black opacity-55 text-white shadow-lg rounded-xl p-6 border"
          >

            <h2 className="text-xl font-semibold mb-2">
              {show.movieTitle}
            </h2>

            <p className="text-gray-600">
              Theatre: {show.theatreName}
            </p>

            <p className="text-gray-600">
              Time: {new Date(show.showTime).toLocaleString()}
            </p>

            <p className="text-gray-600">
              Price: ₹{show.ticketPrice}
            </p>

            <button
              onClick={() => navigate(`/book/${show.id}`,{ state: show})}
              className="mt-4 bg-red-700 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Book Ticket
            </button>

          </div>

        ))}

      </div>

    </div>

  );

}

export default Shows;