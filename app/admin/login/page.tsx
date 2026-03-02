"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();

        const res = await fetch("/api/admin/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ username, password }),
        });

        if (res.ok) {
            router.push("/admin");
        } else {
            alert("Invalid credentials");
        }
    }

    return (
        <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white">
            <form
                onSubmit={handleLogin}
                className="bg-gray-900/70 backdrop-blur-md p-8 rounded-2xl border border-gray-800 space-y-4 w-80"
            >
                <h1 className="text-2xl font-bold text-center">
                    Admin Login
                </h1>

                <input
                    className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg"
                    placeholder="Username"
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 py-3 rounded-lg font-semibold">
                    Login
                </button>
            </form>
        </main>
    );
}