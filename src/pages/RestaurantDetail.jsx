import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import {CalendarCheck, CheckCircle, Heart, Star} from "lucide-react";
import api from "../axiosConfig";
import {toast} from "react-toastify";

export default function RestaurantDetail() {
    const {id} = useParams();
    const [restaurant, setRestaurant] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [date, setDate] = useState("");
    const [seats, setSeats] = useState(2);
    const [msg, setMsg] = useState("");
    const [user, setUser] = useState(null);

    useEffect(() => {
        const u = localStorage.getItem("tt_user");
        if (u) setUser(JSON.parse(u));
    }, []);

    useEffect(() => {
        api
            .get(`/api/restaurants/${id}`)
            .then((r) => setRestaurant(r.data))
            .catch(() => {
            });
    }, [id]);

    async function submitBooking(e) {
        e.preventDefault();
        try {
            await api.post("/api/bookings", {restaurant_id: id, date, seats});
            toast.success(`Thank you for your reservation!`);
            setMsg(
                "You can view your reservations in the ‘My Bookings’ tab."
            );
            setShowForm(false);
        } catch (err) {
            toast.error('Something went wrong while making the reservation.');
        }
    }

    function addFav() {
        api
            .post("/api/favorites", {restaurant_id: id})
            .then(() => {
                toast.success(`Successfully marked as a favorite!`);
                setMsg(
                    "You can view your favorites in the ‘Favorites’ tab."
                );
            })
            .catch(() => {
                toast.error('Something went wrong');
            });
    }

    const onReservationCancel = () => {
        setShowForm(false);
        setMsg("");
    };

    const onReserveClick = () => {
        if (user) {
            setShowForm(true);
            setMsg("");
        } else {
            setMsg("Please log in first to make a reservation!");
        }
    };

    const onFavClick = () => {
        if (user) {
            addFav();
            setMsg("");
        } else {
            setMsg("Please log in first to mark this restaurant as favorite!");
        }
    };

    if (!restaurant) return <p className="text-gray-500 italic">Loading...</p>;

    return (
        <div
            className="p-6 bg-gradient-to-br from-indigo-50 to-white rounded-2xl shadow-lg border border-indigo-100 max-w-3xl ml-10">
            <h1 className="text-3xl font-bold text-indigo-800 mb-2">{restaurant.name}</h1>
            <p className="text-gray-500 mb-1">{restaurant.city}</p>
            <p className="text-gray-600 mb-1">
                Cuisine:{" "}
                {Array.isArray(restaurant.cuisine)
                    ? restaurant.cuisine.join(", ")
                    : restaurant.cuisine}
            </p>
            <p className="flex items-center gap-1 text-yellow-500 font-semibold mb-2">
                <Star className="w-5 h-5"/> {restaurant.rating}
            </p>
            <p className="text-gray-700 mb-4">{restaurant.description}</p>

            {/* Action buttons */}
            <div className="flex gap-4 mb-4">
                <button
                    onClick={onReserveClick}
                    className="flex items-center gap-2 px-5 py-2 bg-green-600 hover:bg-green-700 transition text-white rounded-lg font-medium"
                >
                    <CalendarCheck className="w-5 h-5"/>
                    Reserve a Table
                </button>
                <button
                    onClick={onFavClick}
                    className="flex items-center gap-2 px-5 py-2 bg-red-600 hover:bg-red-700 transition text-white rounded-lg font-medium"
                >
                    <Heart className="w-5 h-5"/>
                    Mark as Favorite
                </button>
            </div>

            {/* Reservation Form */}
            {showForm && (
                <form
                    onSubmit={submitBooking}
                    className="mt-4 p-4 bg-gray-50 border rounded-xl shadow-inner space-y-3"
                >
                    <label className="block text-gray-700 font-medium">
                        Date & Time
                        <input
                            required
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            type="datetime-local"
                            className="mt-1 w-full border p-2 rounded-lg focus:ring-2 focus:ring-green-400"
                        />
                    </label>
                    <label className="block text-gray-700 font-medium">
                        Seats
                        <input
                            required
                            value={seats}
                            onChange={(e) => setSeats(e.target.value)}
                            type="number"
                            min="1"
                            className="mt-1 w-full border p-2 rounded-lg focus:ring-2 focus:ring-green-400"
                        />
                    </label>
                    <div className="flex gap-3">
                        <button
                            type="submit"
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition"
                        >
                            <CheckCircle className="w-5 h-5"/>
                            Confirm
                        </button>
                        <button
                            type="button"
                            onClick={onReservationCancel}
                            className="px-4 py-2 border rounded-lg hover:bg-gray-100 transition"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {/* Feedback message */}
            {msg && (
                <p className="mt-3 p-3 bg-green-50 text-green-800 border-l-4 border-green-400 rounded">
                    {msg}
                </p>
            )}
        </div>
    );
}