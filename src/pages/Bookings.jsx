import {useEffect, useState} from "react";
import {ChefHat, Calendar, Users, UtensilsCrossed} from "lucide-react";
import api from "../axiosConfig";
import {formatBookingDate} from "../utils/commonUtils.js";

export default function Bookings() {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        api.get("/api/bookings").then((r) => setBookings(r.data))
            .catch(() => {});
    }, []);

    return (
        <div
            className="max-w-4xl ml-10 p-6 bg-gradient-to-br from-indigo-50 to-white rounded-2xl shadow-lg border border-indigo-100">
            <h1 className="text-3xl font-extrabold text-indigo-800 mb-6 flex items-center gap-2">
                <UtensilsCrossed className="w-7 h-7 text-indigo-600"/>
                My Bookings
            </h1>

            {bookings.length === 0 ? (
                <p className="text-gray-600">You haven’t made any reservations yet.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {bookings.map((b) => (
                        <div
                            key={b.id}
                            className="p-5 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition"
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <ChefHat className="w-5 h-5 text-blue-600"/>
                                <h2 className="text-lg font-semibold text-gray-800">
                                    {b.restaurant_name}
                                </h2>
                            </div>
                            <div className="space-y-2 text-gray-700 text-sm">
                                <p className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-gray-500"/>
                                    {formatBookingDate(b.booking_date)}
                                </p>
                                <p className="flex items-center gap-2">
                                    <Users className="w-4 h-4 text-gray-500"/>
                                    {b.seats} {b.seats > 1 ? "seats" : "seat"}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}