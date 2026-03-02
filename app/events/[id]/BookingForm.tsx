"use client";

import { useState } from "react";

export default function BookingForm({ eventId }: { eventId: string }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [seats, setSeats] = useState(1);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/bookings", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    eventId,
                    name,
                    email,
                    seats,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.error || "Booking failed");
                setLoading(false);
                return;
            }

            alert("Booking successful!");
            setName("");
            setEmail("");
            setSeats(1);
        } catch (error) {
            alert("Network error.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="mt-12 space-y-6 bg-gray-900/70 backdrop-blur-md p-8 rounded-2xl border border-gray-700 shadow-xl"
        >
            <h2 className="text-2xl font-semibold mb-4">
                Reserve Your Spot
            </h2>

            <div>
                <label className="block text-sm text-gray-300 mb-2">
                    Full Name
                </label>
                <input
                    className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>

            <div>
                <label className="block text-sm text-gray-300 mb-2">
                    Email Address
                </label>
                <input
                    type="email"
                    className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>

            <div>
                <label className="block text-sm text-gray-300 mb-2">
                    Number of Seats
                </label>
                <input
                    type="number"
                    min="1"
                    className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={seats}
                    onChange={(e) => setSeats(Number(e.target.value))}
                />
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
            >
                {loading ? "Processing..." : "Book Now"}
            </button>
        </form>
    );
}