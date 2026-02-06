// ================== src/app/products/page.tsx ==================
import Link from "next/link";

const products = [
  { id: 1, name: "Laptop", price: 1200, image: "/laptop.jpg" },
  { id: 2, name: "Headphones", price: 200, image: "/headphones.jpg" },
  { id: 3, name: "Mobile Phone", price: 800, image: "/mobile.jpg" },
];

export default function ProductsPage() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Products</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white p-6 rounded-xl shadow">
            <img src={p.image} alt={p.name} className="mb-4 rounded" />
            <h3 className="font-semibold text-lg">{p.name}</h3>
            <p className="text-gray-600">${p.price}</p>
            <Link
              href={`/products/${p.id}`}
              className="text-blue-600 mt-2 inline-block"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}