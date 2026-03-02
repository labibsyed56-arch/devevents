async function getBookings() {
    const res = await fetch("http://localhost:3000/api/bookings", {
        cache: "no-store",
    });

    return res.json();
}

export default async function BookingsPage() {
    const bookings = await getBookings();

    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white px-6 py-16">
            <div className="max-w-5xl mx-auto">

                <h1 className="text-4xl font-bold mb-12">
                    All Bookings
                </h1>

                <div className="space-y-6">
                    {bookings.map((booking: any) => (
                        <div
                            key={booking._id}
                            className="bg-gray-900/70 backdrop-blur-md p-6 rounded-xl border border-gray-800"
                        >
                            <h2 className="text-xl font-semibold text-purple-400">
                                {booking.eventId?.title}
                            </h2>

                            <p className="text-gray-300 mt-2">
                                Name: {booking.name}
                            </p>

                            <p className="text-gray-400">
                                Email: {booking.email}
                            </p>

                            <p className="text-gray-500">
                                Seats: {booking.seats}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </main>
    );
}