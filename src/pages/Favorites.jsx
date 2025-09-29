import {useEffect, useState} from "react";
import {Heart, Star, UtensilsCrossed} from "lucide-react";
import api from "../axiosConfig";
import {toast} from "react-toastify";

export default function Favorites() {
    const [favorites, setFavorites] = useState([]);

    function load() {
        api.get("/api/favorites")
            .then((r) => setFavorites(r.data)).catch(() => {
            toast.error('Something went wrong');
        });
    }

    useEffect(() => {
        load();
    }, []);

    const removeFavorites = (id) => {
        api.delete(`/api/favorites/${id}`)
            .then(() => {
                load();
                toast.success(`Successfully removed from favorites`);
            })
            .catch(() => {
                toast.error('Something went wrong');
            });
    }

    return (
        <div
            className="max-w-4xl p-6 max-w-4xl ml-10 p-6 bg-gradient-to-br from-indigo-50 to-white rounded-2xl shadow-lg border border-indigo-100">
            <h1 className="text-3xl font-extrabold text-indigo-800 mb-6 flex items-center gap-2">
                <Heart className="w-7 h-7 text-indigo-600"/>
                My Favorites
            </h1>

            {favorites.length === 0 ? (
                <p className="text-gray-600">You haven’t marked any favorites yet.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {favorites.map((f) => (
                        <div
                            key={f.restaurant_id}
                            className="p-5 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-3">
                                    <UtensilsCrossed className="w-5 h-5 text-red-500"/>
                                    <h2 className="text-lg font-semibold text-gray-800">
                                        {f.restaurant_name}
                                    </h2>
                                </div>
                                <Heart className="w-5 h-5 text-red-500 fill-red-500 cursor-pointer"
                                       onClick={() => removeFavorites(f.id)}/>
                            </div>
                            <div className="flex items-center gap-2 text-gray-700 text-sm">
                                <Star className="w-4 h-4 text-yellow-500"/>
                                {f.rating ?? "No rating"}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}