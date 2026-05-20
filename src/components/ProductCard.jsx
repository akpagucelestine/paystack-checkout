"use client";

import { useRouter } from "next/navigation";



export default function ProductCard({ product }) {
    const router = useRouter();
    return (
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 transition duration-300">
            <img
                src={product.image}
                alt={product.name}
                className="h-72 w-full object-cover"
            />

            <div className="p-5">
                <h2 className="text-2xl text-black font-bold">{product.name}</h2>

                <p className="text-green-600 font-semibold text-xl mt-2">
                    ₦{product.price.toLocaleString()}
                </p>

                <button
                    onClick={() =>
                        router.push(
                            `/checkout?price=${product.price}&name=${product.name}`
                        )
                    }
                    className="mt-5 w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition"
                >
                    Add To Cart
                </button>
            </div>
        </div>
    );
}