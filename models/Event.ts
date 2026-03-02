import mongoose, { Schema } from "mongoose";

const EventSchema = new Schema({
    title: String,
    location: String,
    date: String,
    time: String,
    image: String,
    description: String,
    maxSeats: {
        type: Number,
        default: 100,
    },
});

export default mongoose.models.Event ||
mongoose.model("Event", EventSchema);