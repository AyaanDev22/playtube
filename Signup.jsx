import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


const Signup = () => {
  const navigate = useNavigate();
  const [Step, setStep] = useState(1);
  const [Username, setUsername] = useState("");
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [Confirm_password, setConfirm_password] = useState("");
  const [Frontend_img, setFrontend_img] = useState("");
  const [backend_img, setbackend_img] = useState(null);
  const [Error, setError] = useState("");

  // ✅ Removed e.preventDefault() — form submission handles that
  const NextStep = () => {
    if (Step === 1) {
      if (!Username || !Email) {
        setError("Please fill out username and email");
        return;
      }
    }

    if (Step === 2) {
      if (!Password || Confirm_password !== Password) {
        setError("Passwords do not match");
        return;
      }
    }

    setError("");
    setStep(Step + 1);
  };

  const handleimg = (e) => {
    const file = e.target.files[0];
    setbackend_img(file);
    setFrontend_img(URL.createObjectURL(file));
  };

  const HandleSignup = async (e) => {
    e.preventDefault();

    // 🧠 Move through steps before submitting
    if (Step < 3) {
      NextStep();
      return;
    }

    try {
      const form_data = new FormData();
      form_data.append("username", Username);
      form_data.append("email", Email);
      form_data.append("password", Password);
      form_data.append("PhotoUrl", backend_img);

      const res = await axios.post("http://localhost:5000/signup", form_data, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      console.log("Signup response:", res.data);


 
      // ✅ Navigation will now work

      setStep(1);
      setUsername('');
      setEmail('');
      setPassword('');
      setConfirm_password('');
      setFrontend_img('');
      setbackend_img(null);
      navigate('/');
      

    } catch (error) {
      console.error("Signup error:", error);
      setError("Signup failed. Try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Sign Up for <span className="text-red-500">Playtube</span>
        </h2>

        <form
          className="space-y-5"
          onSubmit={HandleSignup}
          encType="multipart/form-data"
        >
          {Step === 1 && (
            <>
              <div>
                <label className="block text-gray-300 mb-1">Username</label>
                <input
                  type="text"
                  placeholder="Enter your username"
                  value={Username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-1">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={Email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
                />
              </div>

              <button
                type="button"
                onClick={NextStep}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition"
              >
                Next
              </button>
            </>
          )}

          {Step === 2 && (
            <>
              <div>
                <label className="block text-gray-300 mb-1">Password</label>
                <input
                  type="password"
                  placeholder="password"
                  value={Password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-1">Confirm Password</label>
                <input
                  type="password"
                  placeholder="confirm password"
                  value={Confirm_password}
                  onChange={(e) => setConfirm_password(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
                />
              </div>

              <button
                type="button"
                onClick={NextStep}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition"
              >
                Next
              </button>
            </>
          )}

          {Step === 3 && (
            <>
              <div>
                <label className="block text-gray-300 mb-1">Profile Picture</label>
                <input
                  type="file"
                  onChange={handleimg}
                  className="w-full text-gray-300 bg-gray-800 border border-gray-700 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-red-600 file:text-white hover:file:bg-red-700"
                />
              </div>

              {Frontend_img && (
                <img
                  src={Frontend_img}
                  alt="Preview"
                  className="w-24 h-24 rounded-full mt-3"
                />
              )}

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition"
              >
                Sign Up
              </button>
            </>
          )}

          <p className="text-gray-400 text-center text-sm mt-3">
            Already have an account?{" "}
            <a href="/login" className="text-red-500 hover:underline">
              Login
            </a>
          </p>
        </form>

        {Error && <p className="text-red-500 mt-2 text-center">{Error}</p>}
      </div>
    </div>
  );
};

export default Signup;
