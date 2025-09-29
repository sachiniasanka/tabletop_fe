import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {Lock, UserPlus} from "lucide-react";
import api from "../axiosConfig";
import {toast} from "react-toastify";

export default function Signup({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      await api.post("/api/auth/register", { username, password });
      const res = await api.post("/api/auth/login", { username, password });
      const { token, user } = res.data;
      localStorage.setItem("tt_token", token);
      localStorage.setItem("tt_user", JSON.stringify(user));
      setUser(user);
      navigate("/");
      toast.success(`Account Created!`);
    } catch (e) {
      setErr("Signup failed (maybe username is already taken).");
    }
  }

  return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-full max-w-md bg-gradient-to-br from-indigo-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
            Create an Account on TableTop.lk
          </h2>
          <form onSubmit={submit} className="space-y-4">
            <div className="relative">
              <UserPlus className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
              <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                  required
              />
            </div>
            <div className="relative">
              <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
              <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  type="password"
                  className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                  required
              />
            </div>
            <button
                className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition"
                type="submit"
            >
              Create Account
            </button>
            {err && <p className="text-red-600 text-sm mt-2">{err}</p>}
          </form>

          {/* Link to Login */}
          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
                to="/login"
                className="text-green-600 hover:underline font-medium"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
  );
}