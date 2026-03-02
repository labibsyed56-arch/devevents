import mongoose, { Schema } from "mongoose";

const BookingSchema = new Schema({
    eventId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    seats: {
        type: Number,
        default: 1,
    },
});

export default mongoose.models.Booking ||
mongoose.model("Booking", BookingSchema);