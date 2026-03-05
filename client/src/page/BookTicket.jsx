import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaCheckCircle } from "react-icons/fa";

function BookTicket() {

  const { showId } = useParams();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState("");
  const [seats, setSeats] = useState(1);

  const [paymentOpen, setPaymentOpen] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const startPayment = () => {
    setPaymentOpen(true);
  };

  const payNow = () => {

    setProcessing(true);

    setTimeout(() => {

      setProcessing(false);
      setSuccess(true);

      axios.post("http://localhost:8080/bookings", {
        customerName,
        showId,
        seats
      });

      // redirect after 2 seconds
      setTimeout(() => {
        navigate("/booking");
      }, 2000);

    }, 2000);

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-white">

      <div className="p-8 border rounded-xl shadow-lg w-96">

        <h1 className="text-2xl font-bold mb-6 text-sky-600">
          Book Ticket
        </h1>

        <input
          className="border p-3 w-full mb-4 rounded"
          placeholder="Customer Name"
          onChange={(e) => setCustomerName(e.target.value)}
        />

        <input
          type="number"
          className="border p-3 w-full mb-6 rounded"
          placeholder="Seats"
          onChange={(e) => setSeats(e.target.value)}
        />

        <button
          className="bg-sky-500 text-white px-6 py-3 rounded w-full hover:bg-sky-600"
          onClick={startPayment}
        >
          Confirm Booking
        </button>

      </div>

      {/* Payment Modal */}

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
                    Pay ₹{seats * 250}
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