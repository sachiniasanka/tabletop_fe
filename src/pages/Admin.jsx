import {useEffect, useState} from "react";
import api from "../axiosConfig";
import {BookCheck, BrickWallShield, Trash, User} from "lucide-react";
import {toast} from "react-toastify";

export default function Admin() {
    const [reservations, setReservations] = useState(null);

    useEffect(() => {
        loadReservations();
    }, []);

    function loadReservations() {
        api
            .get("/api/admin/reservations")
            .then((r) => setReservations(r.data))
            .catch(() => setReservations({error: "No data found"}));
    }

    const deleteReservation = (id) => {
        api.delete(`/api/admin/reservations/${id}`)
            .then(() => {
                toast.success(`Successfully deleted the reservation`);
                loadReservations();
            })
            .catch(() => {
                toast.error('Something went wrong');
            });
    }

    if (!reservations) {
        return <p className="text-gray-500 italic">Loading reservations...</p>;
    }

    if (reservations.error) {
        return <p className="text-red-500">{reservations.error}</p>;
    }

    return (
        <div className="p-6 bg-gradient-to-br from-indigo-50 to-white rounded-2xl shadow-lg border border-indigo-100 space-y-8">
            <h1 className=" text-3xl font-extrabold text-indigo-800 mb-6 flex items-center gap-2">
                <BrickWallShield className=" w-7 h-7 text-indigo-600"/>
                Admin Panel
            </h1>

            <div className="space-y-6">
                <h2 className=" text-xl font-bold text-balck mb-6 flex items-center gap-2">
                    <BookCheck className=" w-7 h-7 text-black"/>Reservations</h2>
                {reservations.map((res) => (
                    <div
                        key={res.user_id}
                        className=" bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl
             transition"
                    >
                        <div className=" flex items-center justify-between mb-4">
                            <h2 className=" text-xl font-semibold text-gray-800 flex items-center gap-2">
                                <User className=" w-5 h-5 text-indigo-500"/> {res.username}
                            </h2>
                            <span className=" text-sm text-gray-500">
                {res.bookings.length} bookings
              </span>
                        </div>

                        <div className=" overflow-x-auto">
                            <table className=" w-full text-sm border-collapse">
                                <thead>
                                <tr className=" bg-indigo-50 text-left text-gray-700 uppercase text-xs tracking-wider">
                                    <th className=" p-3 border-b">Booking ID</th>
                                    <th className=" p-3 border-b">Restaurant</th>
                                    <th className=" p-3 border-b">Date</th>
                                    <th className=" p-3 border-b">Seats</th>
                                    <th className=" p-3 border-b"></th>
                                </tr>
                                </thead>
                                <tbody>
                                {res.bookings.map((b) => (
                                    <tr
                                        key={b.booking_id}
                                        className=" hover:bg-indigo-50 transition"
                                    >
                                        <td className=" p-3 border-b font-medium text-gray-700">
                                            {b.booking_id}
                                        </td>
                                        <td className=" p-3 border-b text-gray-600">
                                            {b.restaurant_name}
                                        </td>
                                        <td className=" p-3 border-b text-gray-600">
                                            {new Date(b.booking_date).toLocaleString()}
                                        </td>
                                        <td className=" p-3 border-b text-gray-700 font-semibold">
                                            {b.seats}
                                        </td>
                                        <td className=" p-3 border-b text-gray-700 font-semibold cursor-pointer">
                                            <Trash className=" w-4 h-4 text-red-600"
                                                   onClick={() => deleteReservation(b.booking_id)}/>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}