import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../api/client";

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (mode === "login") {
        const data = await loginUser(email, password);
        localStorage.setItem("token", data.access_token);
        navigate("/dashboard");
      } else {
        await registerUser(email, password);
        setMode("login");
      }
    } catch (err) {
      setError(err.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute w-[400px] h-[400px] bg-cyan-500/30 blur-[120px] rounded-full -top-40 -left-40" />
      <div className="absolute w-[300px] h-[300px] bg-purple-500/30 blur-[120px] rounded-full bottom-0 right-0" />

      {/* Auth Card */}
      <div className="relative z-10 bg-white text-black rounded-2xl p-8 w-[360px] shadow-2xl">
        <h1 className="text-2xl font-bold text-center mb-2">
          AI Content Planner
        </h1>
        <p className="text-center text-gray-500 mb-6">
          {mode === "login" ? "Welcome back" : "Create your free account"}
        </p>

        {error && (
          <p className="text-red-500 text-sm text-center mb-3">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email Address"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
          >
            {mode === "login" ? "Sign In" : "Sign Up"}
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-5">
          {mode === "login" ? (
            <>
              Don’t have an account?{" "}
              <button
                className="text-cyan-600 font-medium"
                onClick={() => setMode("signup")}
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                className="text-cyan-600 font-medium"
                onClick={() => setMode("login")}
              >
                Login
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
