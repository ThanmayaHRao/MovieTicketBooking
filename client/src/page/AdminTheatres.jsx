import { useEffect, useState, useRef } from "react";
import API from "../api/axiosConfig";
import { useLoadScript, Autocomplete } from "@react-google-maps/api";

const libraries = ["places"];

function AdminTheatres() {

  const [theatres, setTheatres] = useState([]);

  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  const [editingId, setEditingId] = useState(null);

  const autocompleteRef = useRef(null);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "YOUR_GOOGLE_MAPS_API_KEY",
    libraries
  });

  // FETCH THEATRES
  const fetchTheatres = () => {

    API.get("/theatres")
      .then(res => {
        setTheatres(res.data);
      })
      .catch(err => {
        console.error(err);
      });

  };

  useEffect(() => {
    fetchTheatres();
  }, []);

  // GOOGLE PLACE SELECT
  const handlePlaceSelect = () => {

    const place = autocompleteRef.current.getPlace();

    if (!place.geometry) return;

    const lat = place.geometry.location.lat();
    const lng = place.geometry.location.lng();

    setCity(place.formatted_address);
    setLatitude(lat);
    setLongitude(lng);

  };

  // CREATE THEATRE
  const saveTheatre = () => {

    API.post("/theatres", {
      name,
      city,
      latitude,
      longitude
    })
    .then(() => {

      fetchTheatres();

      setName("");
      setCity("");
      setLatitude("");
      setLongitude("");

    })
    .catch(err => {
      console.error(err);
    });

  };

  // DELETE THEATRE
  const deleteTheatre = (id) => {

    API.delete(`/theatres/${id}`)
      .then(() => {
        fetchTheatres();
      })
      .catch(err => {
        console.error(err);
      });

  };

  // EDIT THEATRE
  const editTheatre = (theatre) => {

    setEditingId(theatre.id);

    setName(theatre.name);
    setCity(theatre.city);
    setLatitude(theatre.latitude);
    setLongitude(theatre.longitude);

  };

  // UPDATE THEATRE
  const updateTheatre = () => {

    API.put(`/theatres/${editingId}`, {
      name,
      city,
      latitude,
      longitude
    })
    .then(() => {

      fetchTheatres();

      setEditingId(null);

      setName("");
      setCity("");
      setLatitude("");
      setLongitude("");

    })
    .catch(err => {
      console.error(err);
    });

  };

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-8">
        Theatre Management
      </h1>

      {/* FORM */}

      <div className="bg-white p-6 rounded shadow mb-8 max-w-md">

        <input
          className="border p-3 w-full mb-3 rounded"
          placeholder="Theatre Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {isLoaded && (

          <Autocomplete
            onLoad={(ref) => (autocompleteRef.current = ref)}
            onPlaceChanged={handlePlaceSelect}
          >

            <input
              type="text"
              placeholder="Search theatre location"
              className="border p-3 w-full mb-3 rounded"
            />

          </Autocomplete>

        )}

        <input
          className="border p-3 w-full mb-3 rounded"
          placeholder="Latitude"
          value={latitude}
          readOnly
        />

        <input
          className="border p-3 w-full mb-3 rounded"
          placeholder="Longitude"
          value={longitude}
          readOnly
        />

        {editingId ? (

          <button
            onClick={updateTheatre}
            className="bg-yellow-500 text-white px-6 py-2 rounded"
          >
            Update Theatre
          </button>

        ) : (

          <button
            onClick={saveTheatre}
            className="bg-purple-500 text-white px-6 py-2 rounded"
          >
            Add Theatre
          </button>

        )}

      </div>

      {/* THEATRE LIST */}

      <div className="space-y-4">

        {theatres.map(theatre => (

          <div
            key={theatre.id}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >

            <div>

              <p className="font-semibold">
                {theatre.name}
              </p>

              <p className="text-gray-500">
                {theatre.city}
              </p>

              <p className="text-gray-400 text-sm">
                {theatre.latitude} , {theatre.longitude}
              </p>

            </div>

            <div className="flex gap-3">

              <button
                onClick={() => editTheatre(theatre)}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteTheatre(theatre.id)}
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

export default AdminTheatres;