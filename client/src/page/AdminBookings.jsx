import { useEffect, useState } from "react";
import API from "../api/axiosConfig";

function AdminBookings() {

  const [bookings, setBookings] = useState([]);

  const fetchBookings = () => {

    API.get("/bookings")
      .then(res => setBookings(res.data))
      .catch(err => console.error(err));

  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-8">
        Booking Management
      </h1>

      <div className="space-y-4">

        {bookings.map(booking => (

          <div
            key={booking.id}
            className="bg-white p-4 rounded shadow flex justify-between"
          >

            <div>

              <p className="font-semibold">
                Booking ID: {booking.id}
              </p>

              <p>
                User: {booking.username}
              </p>

              <p>
                Show ID: {booking.showId}
              </p>

              <p>
                Seats: {booking.numberOfSeats}
              </p>

              <p>
                Total Price: ₹{booking.totalPrice}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}

export default AdminBookings;