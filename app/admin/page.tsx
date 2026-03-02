"use client";

import { useState, useEffect } from "react";

export default function AdminPage() {
    const [events, setEvents] = useState<any[]>([]);
    const [editingId, setEditingId] = useState<string | null>(null);

    const [title, setTitle] = useState("");
    const [location, setLocation] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [image, setImage] = useState("");
    const [description, setDescription] = useState("");
    const [maxSeats, setMaxSeats] = useState(100);

    useEffect(() => {
        fetchEvents();
    }, []);

    async function fetchEvents() {
        const res = await fetch("/api/events");
        const data = await res.json();
        setEvents(data);
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        const method = editingId ? "PUT" : "POST";

        const bodyData = editingId
            ? {
                id: editingId,
                title,
                location,
                date,
                time,
                image,
                description,
                maxSeats,
            }
            : {
                title,
                location,
                date,
                time,
                image,
                description,
                maxSeats,
            };

        await fetch("/api/events", {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(bodyData),
        });

        resetForm();
        fetchEvents();
    }

    function resetForm() {
        setEditingId(null);
        setTitle("");
        setLocation("");
        setDate("");
        setTime("");
        setImage("");
        setDescription("");
        setMaxSeats(100);
    }

    async function deleteEvent(id: string) {
        await fetch("/api/events", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id }),
        });

        fetchEvents();
    }

    function startEditing(event: any) {
        setEditingId(event._id);
        setTitle(event.title);
        setLocation(event.location);
        setDate(event.date);
        setTime(event.time);
        setImage(event.image);
        setDescription(event.description);
        setMaxSeats(event.maxSeats);
    }

    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white px-6 py-16">
            <div className="max-w-4xl mx-auto space-y-12">

                <h1 className="text-4xl font-bold">
                    Admin Dashboard
                </h1>

                {/* Create / Edit Section */}
                <div className="bg-gray-900/70 p-8 rounded-2xl border border-gray-800">
                    <h2 className="text-2xl font-semibold mb-6">
                        {editingId ? "Update Event" : "Create Event"}
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <input
                            className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg"
                            placeholder="Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />

                        <input
                            className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg"
                            placeholder="Location"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            required
                        />

                        <input
                            type="date"
                            className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />

                        <input
                            type="time"
                            className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            required
                        />

                        <input
                            className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg"
                            placeholder="Image URL"
                            value={image}
                            onChange={(e) => setImage(e.target.value)}
                            required
                        />

                        <textarea
                            className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg"
                            placeholder="Description"
                            rows={4}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />

                        <input
                            type="number"
                            className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg"
                            placeholder="Maximum Seats"
                            value={maxSeats}
                            onChange={(e) => setMaxSeats(Number(e.target.value))}
                            required
                        />

                        <div className="flex gap-4">
                            <button
                                type="submit"
                                className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 rounded-lg"
                            >
                                {editingId ? "Update" : "Create"}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="bg-gray-700 px-6 py-2 rounded-lg"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>

                    </form>
                </div>

                {/* Existing Events */}
                <div className="space-y-4">
                    <h2 className="text-2xl font-semibold">
                        Existing Events
                    </h2>

                    {events.map((event) => (
                        <div
                            key={event._id}
                            className="flex justify-between items-center bg-gray-900/60 p-4 rounded-xl border border-gray-700"
                        >
                            <span>{event.title}</span>

                            <div className="flex gap-4">
                                <button
                                    onClick={() => startEditing(event)}
                                    className="bg-yellow-600 px-4 py-1 rounded"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteEvent(event._id)}
                                    className="bg-red-600 px-4 py-1 rounded"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </main>
    );
}