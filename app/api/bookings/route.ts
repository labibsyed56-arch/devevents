import { connectDB } from "@/lib/mongodb";
import Booking from "@/models/Booking";
import { NextResponse } from "next/server";
import Event from "@/models/Event";

export async function GET() {
    await connectDB();

    const bookings = await Booking.find()
        .populate("eventId")
        .sort({ _id: -1 });

    return NextResponse.json(bookings);
}


export async function POST(req: Request) {
    await connectDB();

    const { eventId, name, email, seats } = await req.json();

    const event = await Event.findById(eventId);

    if (!event) {
        return NextResponse.json(
            { error: "Event not found" },
            { status: 404 }
        );
    }

    const totalBooked = await Booking.aggregate([
        { $match: { eventId: event._id } },
        { $group: { _id: null, total: { $sum: "$seats" } } },
    ]);

    const bookedSeats = totalBooked[0]?.total || 0;

    if (bookedSeats + seats > event.maxSeats) {
        return NextResponse.json(
            { error: "Not enough seats available" },
            { status: 400 }
        );
    }

    const booking = await Booking.create({
        eventId,
        name,
        email,
        seats,
    });

    return NextResponse.json(booking);
}