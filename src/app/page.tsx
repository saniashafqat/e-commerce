import Link from "next/link";

export default function Home() {
  return (
    <div className="grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h1 className="text-5xl font-extrabold mb-4">
          Simple E-Commerce Website
        </h1>
        <p className="text-gray-600 mb-6">
        Welcome to E-Shop, your one-stop online store for the latest electronics and gadgets.
         We are committed to providing high-quality products at competitive prices,
          with a seamless and user-friendly shopping experience. Our platform makes it easy 
          for you to browse, compare, and purchase your favorite items from the comfort of your home.
           At E-Shop, customer satisfaction is our top priority — from secure checkout to fast delivery,
            we strive to make every shopping experience enjoyable and hassle-free. 
            Explore our wide range of products and discover why we are the preferred choice
             for tech enthusiasts everywhere.
        </p>
        <Link
          href="/products"
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          Shop Now
        </Link>
      </div>

      <img src="/download.png" className="rounded-5xl shadow" />
    </div>
  );
}
