"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function CheckoutPage() {

    const searchParams = useSearchParams();

    const price = searchParams.get("price");

    const name = searchParams.get("name");

    const [email, setEmail] = useState("");

    const handlePayment = async () => {

        const response = await fetch(
            "/api/paystack/initialize",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    email,
                    amount: Number(price) * 100,
                }),
            }
        );

        const data = await response.json();

        window.location.href =
            data.data.authorization_url;
    };

    return (
        <main className="min-h-screen flex justify-center items-center bg-gray-100">

            <div className="bg-white p-10 rounded-3xl shadow-2xl w-[500px]">

                <h1 className="text-4xl text-black font-bold mb-3">
                    Checkout
                </h1>

                <h2 className="text-2xl text-gray-400 font-semibold mb-2">
                    {name}
                </h2>

                <p className="text-green-600 text-2xl font-bold mb-6">
                    ₦{Number(price).toLocaleString()}
                </p>

                <input
                    type="email"
                    placeholder="Enter email"
                    className="w-full text-black border p-4 rounded-xl mb-6"
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />

                <button
                    onClick={handlePayment}
                    className="w-full bg-green-600 text-white py-4 rounded-xl text-xl"
                >
                    Pay ₦{Number(price).toLocaleString()}
                </button>

            </div>

        </main>
    );
}