import "./globals.css";
import Link from "next/link";

export const metadata = {
    title: "DEV Events",
    description: "Tech events from around the world",
};

function Navbar() {
    return (
        <nav className="w-full border-b border-gray-800 bg-black/70 backdrop-blur-md fixed top-0 left-0 z-50">
            <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4 text-white">

                {/* Logo Section */}
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-2xl">⚡</span>
                    <span className="text-xl font-bold tracking-wide">
            DEV<span className="text-purple-500">EVENTS</span>
          </span>
                </Link>

                {/* Navigation Links */}
                <div className="flex items-center gap-8 text-gray-300">
                    <Link
                        href="/"
                        className="hover:text-purple-400 transition"
                    >
                        Home
                    </Link>

                    <Link
                        href="/admin"
                        className="hover:text-purple-400 transition"
                    >
                        Create Events
                    </Link>
                </div>

            </div>
        </nav>
    );
}

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
        <body className="bg-black">
        <Navbar />

        {/* Push content down so it doesn’t hide behind fixed navbar */}
        <div className="pt-20">
            {children}
        </div>
        </body>
        </html>
    );
}