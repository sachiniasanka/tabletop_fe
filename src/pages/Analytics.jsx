import {useEffect, useState} from "react";
import {BarChart3, Heart, Star, TrendingUp} from "lucide-react";
import api from "../axiosConfig";

export default function Analytics() {
    const [analytics, setAnalytics] = useState(null);

    useEffect(() => {
        loadAnalytics();
    }, []);

    function loadAnalytics() {
        api
            .get("/api/admin/analytics")
            .then((r) => setAnalytics(r.data))
            .catch(() => setAnalytics({error: "No data found"}));
    }

    return (
        <div className="p-6 bg-gradient-to-br from-indigo-50 to-white rounded-2xl shadow-lg border border-indigo-100">
            <h1 className="text-3xl font-extrabold text-indigo-800 mb-6 flex items-center gap-2">
                <BarChart3 className="w-7 h-7 text-indigo-600"/>
                Analytics Dashboard
            </h1>

            {analytics ? (
                analytics.error ? (
                    <p className="text-red-500">{analytics.error}</p>
                ) : (
                    <>
                        <div className="grid md:grid-cols-1 mb-6">
                            {/* Highest Rated */}
                            <div className="p-5 bg-white rounded-xl shadow-md border border-gray-100">
                                <h3 className="font-semibold text-lg text-gray-700 flex items-center gap-2 mb-4">
                                    <Star className="w-5 h-5 text-yellow-500"/>
                                    Highest Rated Restaurants
                                </h3>
                                <ul className="space-y-3">
                                    {analytics.highestRated?.map((h, i) => (
                                        <li
                                            key={h.id}
                                            className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-yellow-50 transition"
                                        >
                    <span className="font-medium text-gray-800">
                      {i + 1}. {h.name}
                    </span>
                                            <span
                                                className="text-sm text-yellow-600 font-semibold flex items-center gap-1">
                      ⭐ {h.rating}
                                                <span className="text-gray-500 ml-1">({h.source})</span>
                    </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            {/* Most Booked */}
                            <div className="p-5 bg-white rounded-xl shadow-md border border-gray-100">
                                <h3 className="font-semibold text-lg text-gray-700 flex items-center gap-2 mb-4">
                                    <TrendingUp className="w-5 h-5 text-green-600"/>
                                    Most Booked Restaurants
                                </h3>
                                <ul className="space-y-3">
                                    {analytics.mostBooked?.map((m, i) => (
                                        <li
                                            key={m.restaurant_id}
                                            className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-indigo-50 transition"
                                        >
                    <span className="font-medium text-gray-800">
                      {i + 1}. {m.restaurant_name}
                    </span>
                                            <span className="text-sm text-indigo-600 font-semibold">
                      {m.cnt} bookings
                    </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Most Favorites */}
                            <div className="p-5 bg-white rounded-xl shadow-md border border-gray-100">
                                <h3 className="font-semibold text-lg text-gray-700 flex items-center gap-2 mb-4">
                                    <Heart className="w-5 h-5 text-green-600"/>
                                    Most Favorites Restaurants
                                </h3>
                                <ul className="space-y-3">
                                    {analytics.mostFavorites?.map((m, i) => (
                                        <li
                                            key={m.restaurant_id}
                                            className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-indigo-50 transition"
                                        >
                    <span className="font-medium text-gray-800">
                      {i + 1}. {m.restaurant_name}
                    </span>
                                            <span className="text-sm text-indigo-600 font-semibold">
                      {m.cnt} favorites
                    </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </>
                )
            ) : (
                <p className="text-gray-500 italic">Loading analytics...</p>
            )}
        </div>
    );
}