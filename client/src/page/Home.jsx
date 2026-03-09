import { useState } from "react"; // ⭐ ADDED
import { useNavigate } from "react-router-dom";
import axios from "axios"; // ⭐ ADDED

function Home() {

  const navigate = useNavigate();

  const [showUserPopup, setShowUserPopup] = useState(false); // ⭐ ADDED
  const [showAdminPopup, setShowAdminPopup] = useState(false); // ⭐ ADDED

  const [username, setUsername] = useState(""); // ⭐ ADDED
  const [password, setPassword] = useState(""); // ⭐ ADDED

  const [isRegister, setIsRegister] = useState(false); // ⭐ ADDED


  // ⭐ USER LOGIN / REGISTER
  const handleUserAuth = async () => {

    try {

      if (isRegister) {

        await axios.post("http://localhost:8080/auth/register", {
          username,
          password
        });

        alert("User Registered Successfully");

      }
    
      const res = await axios.post("http://localhost:8080/auth/login", {
        username,
        password
      });
        console.log(res.data);
      

      localStorage.setItem("token", res.data.token);

      navigate("/booking");

    } catch (err) {
      alert("Authentication Failed");
    }

  };


  // ⭐ ADMIN LOGIN
  const handleAdminLogin = async () => {

    try {

      const res = await axios.post("http://localhost:8080/auth/login", {
        username,
        password
      });
    

      localStorage.setItem("token", res.data.token);

      navigate("/admin");

    } catch (err) {
      alert("Admin Login Failed");
    }

  };


  return (

    <div className="flex items-center justify-center h-screen bg-[url('/homepagebg.jpg')] bg-cover bg-center">

      <div className="text-center">

        <h1 className="text-5xl font-bold text-white mb-10">
          Movie Ticket Booking
        </h1>

        <div className="flex gap-8 justify-center">

          {/* ⭐ USER BUTTON */}
          <button
            onClick={() => setShowUserPopup(true)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-10 py-4 rounded-xl text-xl transition"
          >
            User
          </button>

          {/* ⭐ ADMIN BUTTON */}
          <button
            onClick={() => setShowAdminPopup(true)}
            className="bg-red-500 hover:bg-red-600 text-white px-10 py-4 rounded-xl text-xl transition"
          >
            Admin
          </button>

        </div>

      </div>


      {/* ⭐ USER POPUP */}

      {showUserPopup && (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">

          <div className="bg-white p-8 rounded-xl w-96">

            <h2 className="text-2xl font-bold mb-4 text-center">
              {isRegister ? "Register" : "Login"}
            </h2>

            <input
              className="border p-3 w-full mb-3 rounded"
              placeholder="Username"
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="password"
              className="border p-3 w-full mb-4 rounded"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              onClick={handleUserAuth}
              className="bg-blue-500 text-white w-full py-2 rounded"
            >
              {isRegister ? "Register" : "Login"}
            </button>

            <p
              className="text-center mt-4 text-blue-500 cursor-pointer"
              onClick={() => setIsRegister(!isRegister)}
            >
              {isRegister ? "Already have account? Login" : "New user? Register"}
            </p>

            <button
              onClick={() => setShowUserPopup(false)}
              className="mt-4 text-gray-500 w-full"
            >
              Close
            </button>

          </div>

        </div>

      )}


      {/* ⭐ ADMIN POPUP */}

      {showAdminPopup && (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">

          <div className="bg-white p-8 rounded-xl w-96">

            <h2 className="text-2xl font-bold mb-4 text-center">
              Admin Login
            </h2>

            <input
              className="border p-3 w-full mb-3 rounded"
              placeholder="Username"
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="password"
              className="border p-3 w-full mb-4 rounded"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              onClick={handleAdminLogin}
              className="bg-red-500 text-white w-full py-2 rounded"
            >
              Login
            </button>

            <button
              onClick={() => setShowAdminPopup(false)}
              className="mt-4 text-gray-500 w-full"
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  );

}

export default Home;