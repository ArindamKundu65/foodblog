import React, { useState } from "react";
import axios from "axios";

export default function InputForm({ setIsOpen }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState("");

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    let endpoint = isSignUp ? "signUp" : "login";
    await axios
      .post(`http://localhost:5000/${endpoint}`, { email, password })
      .then((res) => {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        setIsOpen();
      })
      .catch((data) => setError(data.response?.data?.error));
  };

  return (
    <form
      onSubmit={handleOnSubmit}
      className="w-11/12 max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-6 text-center">
        {isSignUp ? "Sign Up" : "Login"}
      </h2>

      <div className="flex flex-col mb-4">
        <label className="mb-1 font-medium">Email</label>
        <input
          type="email"
          required
          onChange={(e) => setEmail(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex flex-col mb-4">
        <label className="mb-1 font-medium">Password</label>
        <input
          type="password"
          required
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-700 text-white py-2 rounded-md hover:bg-blue-800 transition-colors mb-4"
      >
        {isSignUp ? "Sign Up" : "Login"}
      </button>

      {error && <h6 className="text-red-600 text-sm mb-4">{error}</h6>}

      <p
        onClick={() => setIsSignUp((pre) => !pre)}
        className="text-blue-600 text-sm cursor-pointer text-center hover:underline"
      >
        {isSignUp ? "Already have an account?" : "Create new account"}
      </p>
    </form>
  );
}