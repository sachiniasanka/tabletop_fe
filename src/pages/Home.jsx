import {useEffect, useState} from "react";
import {Link} from "react-router-dom";
import {Star, Utensils} from "lucide-react";
import api from "../axiosConfig";

export default function Home() {
    const [city, setCity] = useState("");
    const [cuisine, setCuisine] = useState("");
    const [rating, setRating] = useState("");
    const [results, setResults] = useState([]);
    const [filterApplied, setFilterApplied] = useState(false);

    const search = async (isFilter = false) => {
        const res = await api.get("/api/restaurants", {
            params: isFilter ? {city, cuisine, rating} : {},
        });
        setResults(res.data);
        setFilterApplied(isFilter);
    };

    const reset = async () => {
        search();
        setCity("");
        setCuisine("");
        setRating("");
        setFilterApplied(false);
    };

    useEffect(() => {
        search();
    }, []);

    return (
        <div
            className="max-w-6xl mx-auto p-6 bg-gradient-to-br from-indigo-50 to-white rounded-2xl shadow-lg border border-indigo-100">
            <h1 className="text-3xl font-extrabold text-indigo-800 mb-6 flex items-center gap-2">
                <Utensils className="w-7 h-7 text-indigo-600"/>
                Reserve Your Table
            </h1>
            <h1 className="text-3xl font-bold text-gray-800 mb-6"></h1>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-3 mb-6">
                <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="border p-3 rounded-lg flex-1 focus:ring-2 focus:ring-blue-400"
                />
                <input
                    value={cuisine}
                    onChange={(e) => setCuisine(e.target.value)}
                    placeholder="Cuisine"
                    className="border p-3 rounded-lg flex-1 focus:ring-2 focus:ring-blue-400"
                />
                <select
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
                >
                    <option value="">Min rating</option>
                    <option value="1">1 ⭐</option>
                    <option value="2">2 ⭐</option>
                    <option value="3">3 ⭐</option>
                    <option value="4">4 ⭐</option>
                    <option value="4.5">4.5 ⭐</option>
                </select>
                <button
                    onClick={() => search(true)}
                    className="bg-blue-600 text-white px-5 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
                >
                    Search
                </button>
                {filterApplied && (
                    <button
                        onClick={reset}
                        className="bg-gray-200 text-gray-800 px-5 py-3 rounded-lg font-medium hover:bg-gray-300 transition"
                    >
                        Reset
                    </button>
                )}
            </div>

            {/* Restaurant cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((r) => (
                    <div
                        key={r.id}
                        className="p-5 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition"
                    >
                        <h3 className="font-semibold text-lg text-gray-800 mb-1">
                            {r.name}{" "}
                            <span className="text-sm text-gray-500">({r.source})</span>
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                            {r.city} •{" "}
                            {Array.isArray(r.cuisine) ? r.cuisine.join(", ") : r.cuisine} •{" "}
                            <span className="flex items-center gap-1 inline-block text-yellow-500 font-semibold">
                <Star className="w-4 h-4"/> {r.rating}
              </span>
                        </p>
                        <p className="text-gray-700 text-sm mb-4">{r.description}</p>
                        <Link
                            to={`/restaurant/${r.id}`}
                            className="inline-block text-blue-600 font-medium hover:underline"
                        >
                            View Details
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}