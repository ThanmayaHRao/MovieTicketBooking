import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./page/Home";
import Movies from "./page/Movies";
import Shows from "./page/Shows";
import BookTicket from "./page/BookTicket";
import AdminDashboard from "./page/AdminDashboard";

import AdminMovies from "./page/AdminMovies";
import AdminTheatres from "./page/AdminTheatres";
import AdminShows from "./page/AdminShows";
import AdminBookings from "./page/AdminBookings";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/booking" element={<Movies />} />
        <Route path="/shows/:movieId" element={<Shows />} />
        <Route path="/book/:showId" element={<BookTicket />} />

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/movies" element={<AdminMovies />} />
        <Route path="/admin/theatres" element={<AdminTheatres />} />
        <Route path="/admin/shows" element={<AdminShows />} />
        <Route path="/admin/bookings" element={<AdminBookings />} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;