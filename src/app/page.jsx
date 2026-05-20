import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-gray-100 p-10">
        <h1 className="text-5xl text-black font-bold text-center mb-12">
          Modern Store
        </h1>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </main>
    </>
  );
}
