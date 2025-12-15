"use client";
import { useState } from "react";
import { loginAdmin } from "../api/auth";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
  
    try {
      const res = await loginAdmin(form.email, form.password);
      console.log("LOGIN RESPONSE:", res);
  
      if (!res?.data?.token) {
        throw new Error("No token received");
      }
  
      localStorage.setItem("token", res.data.token);
      navigate("/");
    } catch (err) {
      console.error("LOGIN ERROR FULL:", err);
      console.error("RESPONSE:", err?.response);
      alert(
        err?.response?.data?.message ||
        err?.message ||
        "Login failed"
      );
    }
    finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-br from-purple-600 to-purple-300 overflow-hidden">

      {/* Bubble animations */}
      <div className="absolute w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-floating1" />
      <div className="absolute w-72 h-72 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-floating2" />

      <form
        onSubmit={handleLogin}
        className="relative bg-white/90 backdrop-blur-xl p-8 rounded-2xl shadow-xl w-96 space-y-6 animate-slideUp"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800 animate-fadeInDelay">
          Admin Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all duration-300 animate-fadeInDelay2"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all duration-300 animate-fadeInDelay3"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          disabled={loading}
          className={`w-full py-3 rounded-lg text-white font-semibold transition-all duration-300 transform 
            ${loading ? "bg-blue-400 cursor-not-allowed" : "bg-purple-600 hover:bg-blue-700 hover:scale-[1.03] active:scale-[0.97]"}
          `}
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              Logging in...
            </div>
          ) : (
            "Login"
          )}
        </button>

        <div className="text-sm text-gray-600 text-center">
          <p><strong>Email:</strong> admin@gmail.com</p>
          <p><strong>Password:</strong> admin123</p>
        </div>
      </form>
    </div>
  );
}
