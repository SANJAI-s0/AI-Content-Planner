import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="bg-white p-6 rounded shadow">
        <p className="mb-4 text-gray-700">
          You are logged in 🎉
        </p>

        <Link
          to="/generate"
          className="inline-block bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
        >
          Generate Content Ideas
        </Link>
      </div>
    </div>
  );
}
