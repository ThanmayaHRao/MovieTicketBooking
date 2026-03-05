import { useEffect, useState } from "react";
import axios from "axios";

function AdminBookings() {

  const [bookings, setBookings] = useState([]);

  const fetchBookings = () => {

    axios.get("http://localhost:8080/bookings")
      .then(res => setBookings(res.data));

  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-8">
        All Bookings
      </h1>

      <div className="space-y-4">

        {bookings.map(booking => (

          <div
            key={booking.id}
            className="bg-white p-5 rounded shadow flex justify-between"
          >

            <div>

              <p className="font-semibold">
                Customer: {booking.customerName}
              </p>

              <p className="text-gray-600">
                Show ID: {booking.showId}
              </p>

              <p className="text-gray-600">
                Seats: {booking.seats}
              </p>

              <p className="text-gray-400 text-sm">
                Booking Time: {booking.createdAt}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}

export default AdminBookings;