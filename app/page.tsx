import Link from "next/link";

import { headers } from "next/headers";

async function getEvents() {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    if (!baseUrl) {
        throw new Error("Base URL not defined");
    }

    const res = await fetch(`${baseUrl}/api/events`, {
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error("Failed to fetch events");
    }

    return res.json();
}

export default async function Home() {
    const events = await getEvents();

    return (
        <main className="relative min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white px-6 py-20 overflow-hidden">

            {/* Background Glow */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.25),transparent_60%)]"></div>

            <div className="max-w-6xl mx-auto">

                {/* Hero Section */}
                <section className="text-center mb-24">
                    <h1 className="text-6xl md:text-7xl font-bold leading-tight tracking-tight">
                        THE HUB FOR EVERY DEV
                    </h1>

                    <h2 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text mt-2">
                        YOU CAN’T MISS
                    </h2>

                    <p className="text-gray-400 text-lg mt-8 max-w-2xl mx-auto">
                        Discover hackathons, conferences and meetups happening
                        across the globe. One platform. All events.
                    </p>
                </section>

                {/* Events Section */}
                <section>
                    <h3 className="text-3xl font-semibold mb-12 text-center">
                        Featured Events
                    </h3>

                    <div className="grid md:grid-cols-3 gap-10">
                        {events.map((event: any) => (
                            <Link key={event._id} href={`/events/${event._id}`}>
                                <div className="group bg-gray-900/70 backdrop-blur-md rounded-2xl overflow-hidden border border-gray-800 hover:border-purple-500 transition duration-300 hover:scale-[1.02] shadow-xl cursor-pointer">

                                    <img
                                        src={event.image}
                                        className="h-56 w-full object-cover group-hover:opacity-90 transition"
                                    />

                                    <div className="p-6 space-y-2">
                                        <h4 className="text-xl font-semibold group-hover:text-purple-400 transition">
                                            {event.title}
                                        </h4>

                                        <p className="text-gray-400 text-sm">
                                            📍 {event.location}
                                        </p>

                                        <p className="text-gray-500 text-sm">
                                            📅 {event.date} • ⏰ {event.time}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>

            </div>
        </main>
    );
}