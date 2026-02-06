import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white shadow">
      {/* Left image */}
      <div className="flex items-center gap-3">
        <img src="/app.jpg" className="w-10 h-10 rounded-full" />
        <span className="text-xl font-bold">E-Shop</span>
      </div>

      {/* Right buttons */}
      <div className="flex gap-6">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        <Link href="/products" className="hover:text-blue-600">Products</Link>
         <Link href="/cart" className="bg-blue-600 text-white px-4 py-1 rounded">
          Cart
        </Link>
      </div>
    </nav>
  );
}
