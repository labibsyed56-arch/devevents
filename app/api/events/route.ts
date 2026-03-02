import { connectDB } from "@/lib/mongodb";
import Event from "@/models/Event";
import { NextResponse } from "next/server";

export async function GET() {
    await connectDB();
    const events = await Event.find().sort({ _id: -1 });
    return NextResponse.json(events);
}

export async function POST(req: Request) {
    await connectDB();

    const body = await req.json();

    const event = await Event.create(body);

    return NextResponse.json(event);
}

export async function DELETE(req: Request) {
    await connectDB();

    const { id } = await req.json();

    await Event.findByIdAndDelete(id);

    return NextResponse.json({ success: true });
}

export async function PUT(req: Request) {
    await connectDB();

    const { id, ...updates } = await req.json();

    const updatedEvent = await Event.findByIdAndUpdate(
        id,
        updates,
        { new: true }
    );

    return NextResponse.json(updatedEvent);
}