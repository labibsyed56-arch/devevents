import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import Event from "@/models/Event";
import BookingForm from "./BookingForm";
import Booking from "@/models/Booking";
export default async function EventPage({
                                            params,
                                        }: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    await connectDB();

    const event = await Event.findById(id);

    if (!event) return notFound();
    const bookings = await Booking.aggregate([
        { $match: { eventId: event._id } },
        { $group: { _id: null, total: { $sum: "$seats" } } },
    ]);

    const bookedSeats = bookings[0]?.total || 0;
    const remainingSeats = event.maxSeats - bookedSeats;
    return (
        <main className="relative min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white px-6 py-16 overflow-hidden">

            {/* Subtle Glow Background */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),transparent_60%)]"></div>

            <div className="max-w-5xl mx-auto">

                {/* Hero Image */}
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-800">
                    <img
                        src={event.image}
                        className="w-full h-[400px] object-cover"
                    />
                </div>

                {/* Event Info */}
                <div className="mt-10 space-y-4">
                    <h1 className="text-5xl font-bold tracking-tight">
                        {event.title}
                    </h1>

                    <div className="flex gap-6 text-gray-400 text-lg">
                        <span>📍 {event.location}</span>
                        <span>📅 {event.date}</span>
                        <span>⏰ {event.time}</span>
                    </div>

                    <p className="mt-6 text-lg text-gray-300 leading-relaxed max-w-3xl">
                        {event.description}
                    </p>
                    <p className="mt-4 text-lg text-green-400">
                        {remainingSeats} seats remaining
                    </p>

                </div>

                {/* Booking Section */}
                {remainingSeats > 0 ? (
                    <BookingForm eventId={event._id.toString()} />
                ) : (
                    <div className="mt-10 p-6 bg-red-900/40 border border-red-600 rounded-xl text-red-400">
                        This event is sold out.
                    </div>
                )}
            </div>
        </main>
    );
}