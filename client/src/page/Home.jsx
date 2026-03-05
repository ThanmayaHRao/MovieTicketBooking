import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900">

      <div className="text-center">

        <h1 className="text-5xl font-bold text-white mb-10">
          Movie Ticket Booking 🎬
        </h1>

        <div className="flex gap-8 justify-center">

          <button
            onClick={() => navigate("/booking")}
            className="bg-blue-500 hover:bg-blue-600 text-white px-10 py-4 rounded-xl text-xl transition"
          >
            User
          </button>

          <button
            onClick={() => navigate("/admin")}
            className="bg-red-500 hover:bg-red-600 text-white px-10 py-4 rounded-xl text-xl transition"
          >
            Admin
          </button>

        </div>

      </div>

    </div>
  );
}

export default Home;