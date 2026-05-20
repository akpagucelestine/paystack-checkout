"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SuccessPage() {

    const [status, setStatus] =
        useState("Verifying payment...");

    const [paymentSuccess, setPaymentSuccess] =
        useState(false);

    const router = useRouter();

    useEffect(() => {

        const verifyPayment = async () => {

            const params =
                new URLSearchParams(
                    window.location.search
                );

            const reference =
                params.get("reference");

            const response = await fetch(
                `/api/paystack/verify?reference=${reference}`
            );

            const data = await response.json();

            if (
                data.data.status === "success"
            ) {

                setStatus(
                   "Payment successful"
                );

                setPaymentSuccess(true);

            } else {

                setStatus(
                    "Payment verification failed"
                );
            }
        };

        verifyPayment();

    }, []);

    return (
        <main className="min-h-screen flex justify-center items-center bg-gray-100">

            <div className="bg-white p-10 rounded-3xl shadow-2xl text-center w-[500px]">

                <h1 className="text-4xl text-gray-400 font-bold mb-8">
                    {status}
                </h1>

                {paymentSuccess && (

                    <button
                        onClick={() => router.push("/")}
                        className="bg-black text-white px-8 py-4 rounded-2xl text-lg hover:bg-gray-800 transition"
                    >
                        Back To Products
                    </button>

                )}

            </div>

        </main>
    );
}