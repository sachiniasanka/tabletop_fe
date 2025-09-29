import {Link, Route, Routes, useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import {BookMarked, BriefcaseBusiness, Heart, LogIn, LogOut, NotebookPen, SquareKanban, UserPlus} from "lucide-react";
import Home from './pages/Home'
import RestaurantDetail from './pages/RestaurantDetail'
import Bookings from './pages/Bookings'
import Favorites from './pages/Favorites'
import Admin from './pages/Admin'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Analytics from "./pages/Analytics.jsx";
import {toast} from "react-toastify";

export default function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const u = localStorage.getItem("tt_user");
    if (u) setUser(JSON.parse(u));
  }, []);

  function logout() {
    localStorage.removeItem("tt_token");
    localStorage.removeItem("tt_user");
    setUser(null);
    navigate("/");
    toast.success(`Successfully logout!`);
  }

  return (
      <div className="h-screen flex bg-gray-50">
        <aside className="w-64 bg-[#162242] text-white p-6 flex flex-col justify-between shadow-lg h-screen">
          {/* Top links */}
          <div>
            <Link to="/" className="font-bold text-2xl mb-8 block text-white">
              TableTop.lk
            </Link>
            <nav className="flex flex-col space-y-4 text-indigo-100">
              {(!user || (user && !user?.is_admin)) && (
                  <Link
                      to="/"
                      className="flex items-center gap-2 p-2 rounded hover:bg-indigo-800 transition"
                  >
                    <NotebookPen className="w-5 h-5"/> Reserve
                  </Link>
              )}
              {user && user?.is_admin && (
                  <>
                    <Link
                        to="/analytics"
                        className="flex items-center gap-2 p-2 rounded hover:bg-indigo-800 transition"
                    >
                      <SquareKanban className="w-5 h-5"/> Dashboard
                    </Link>
                    <Link
                        to="/admin"
                        className="flex items-center gap-2 p-2 rounded hover:bg-indigo-800 transition"
                    >
                      <BriefcaseBusiness className="w-5 h-5"/> Manage
                    </Link>
                  </>
              )}
              {user && !user?.is_admin && (
                  <>
                    <Link
                        to="/bookings"
                        className="flex items-center gap-2 p-2 rounded hover:bg-indigo-800 transition"
                    >
                      <BookMarked className="w-5 h-5"/> My Bookings
                    </Link>
                    <Link
                        to="/favorites"
                        className="flex items-center gap-2 p-2 rounded hover:bg-indigo-800 transition"
                    >
                      <Heart className="w-5 h-5"/> Favorites
                    </Link>
                  </>
              )}
            </nav>
          </div>

          {/* Bottom links */}
          <div className="flex flex-col space-y-4 text-indigo-100">
            {!user ? (
                <>
                  <Link
                      to="/login"
                      className="flex items-center gap-2 p-2 rounded hover:bg-indigo-800 transition"
                  >
                    <LogIn className="w-5 h-5"/> Login
                  </Link>
                  <Link
                      to="/signup"
                      className="flex items-center gap-2 p-2 rounded hover:bg-indigo-800 transition"
                  >
                    <UserPlus className="w-5 h-5"/> Signup
                  </Link>
                </>
            ) : (
                <>
                  <div className="text-sm text-indigo-200">
                    Logged in as <span
                      className="font-semibold">{user?.username} {user.is_admin ? '(Admin)' : ''}</span>
                  </div>
                  <button
                      onClick={logout}
                      className="flex items-center gap-2 p-2 rounded hover:bg-indigo-800 transition text-left"
                  >
                    <LogOut className="w-5 h-5"/> Logout
                  </button>
                </>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 h-screen overflow-y-auto">
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/restaurant/:id" element={<RestaurantDetail/>}/>
            <Route path="/bookings" element={<Bookings/>}/>
            <Route path="/favorites" element={<Favorites/>}/>
            <Route path="/admin" element={<Admin/>}/>
            <Route path="/analytics" element={<Analytics/>}/>
            <Route path="/login" element={<Login setUser={setUser}/>}/>
            <Route path="/signup" element={<Signup setUser={setUser}/>}/>
          </Routes>
        </main>
      </div>
  );
}