import { useNavigate } from "react-router-dom";

function AdminDashboard() {

  const navigate = useNavigate();

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold mb-10">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-2 gap-6 max-w-xl">

        <button
          onClick={() => navigate("/admin/movies")}
          className="bg-sky-500 text-white p-6 rounded-xl shadow hover:bg-sky-600"
        >
          Manage Movies
        </button>

        <button
          onClick={() => navigate("/admin/theatres")}
          className="bg-purple-500 text-white p-6 rounded-xl shadow hover:bg-purple-600"
        >
          Manage Theatres
        </button>

        <button
          onClick={() => navigate("/admin/shows")}
          className="bg-green-500 text-white p-6 rounded-xl shadow hover:bg-green-600"
        >
          Manage Shows
        </button>

        <button
          onClick={() => navigate("/admin/bookings")}
          className="bg-orange-500 text-white p-6 rounded-xl shadow hover:bg-orange-600"
        >
          View Bookings
        </button>

      </div>

    </div>

  );
}

export default AdminDashboard;