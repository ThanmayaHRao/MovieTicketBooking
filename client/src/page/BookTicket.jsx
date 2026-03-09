import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import API from "../api/axiosConfig";
import { FaCheckCircle } from "react-icons/fa";

function BookTicket() {

  const { showId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const show = location.state;

  const ticketPrice = show?.ticketPrice || 0;

  const [customerName, setCustomerName] = useState("");
  const [seats, setSeats] = useState(1);

  const [paymentOpen, setPaymentOpen] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const startPayment = () => {

    if (!customerName) {
      alert("Please enter customer name");
      return;
    }

    if (seats < 1) {
      alert("Seats must be at least 1");
      return;
    }

    setPaymentOpen(true);
  };

  const payNow = () => {

    setProcessing(true);

    setTimeout(() => {

      API.post("/bookings", {
        customerName,
        showId: Number(showId),
        seats
      })
      .then(() => {

        setProcessing(false);
        setSuccess(true);

        setTimeout(() => {
          navigate("/booking");
        }, 2000);

      })
      .catch((err) => {

        console.error(err);
        setProcessing(false);
        alert("Booking failed");

      });

    }, 2000);

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-[url('/bookigconfirm.jpg')] bg-cover bg-center">

      <div className="p-8 border rounded-xl shadow-lg w-96 bg-black/60 backdrop-blur">

        <h1 className="text-2xl font-bold mb-6 text-white text-center">
          Book Ticket
        </h1>

        <p className="text-white mb-2">
          Movie: {show?.movieTitle}
        </p>

        <p className="text-white mb-2">
          Theatre: {show?.theatreName}
        </p>

        <p className="text-white mb-4">
          Ticket Price: ₹{ticketPrice}
        </p>

        <input
          className="border p-3 w-full mb-4 rounded"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />

        <input
          type="number"
          className="border p-3 w-full mb-6 rounded"
          placeholder="Seats"
          value={seats}
          onChange={(e) => setSeats(Number(e.target.value))}
        />

        <button
          className="bg-red-800 text-white px-6 py-3 rounded w-full hover:bg-red-600 transition"
          onClick={startPayment}
        >
          Confirm Booking
        </button>

      </div>

      {paymentOpen && (

        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">

          <div className="bg-white rounded-xl shadow-xl w-96 overflow-hidden">

            <div className="bg-purple-600 text-white p-4 text-center font-bold">
              PhonePe Payment
            </div>

            <div className="p-6 text-center">

              {!processing && !success && (
                <>
                  <p className="mb-4">
                    Pay ₹{seats * ticketPrice}
                  </p>

                  <button
                    onClick={payNow}
                    className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
                  >
                    Pay with PhonePe
                  </button>
                </>
              )}

              {processing && (

                <div className="flex flex-col items-center">

                  <div className="w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mb-3"></div>

                  <p>Processing Payment...</p>

                </div>

              )}

              {success && (

                <div className="flex flex-col items-center text-green-600">

                  <FaCheckCircle size={60} className="mb-3 animate-bounce"/>

                  <p className="font-bold">
                    Payment Successful 🎉
                  </p>

                </div>

              )}

            </div>

          </div>

        </div>

      )}

    </div>

  );

}

export default BookTicket;