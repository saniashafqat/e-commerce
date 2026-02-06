'use client';

import { useState, useEffect } from 'react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('cart');
    if (stored) setCart(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const increment = (id: number) => {
    setCart(cart.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  };

  const decrement = (id: number) => {
    setCart(cart.map(item => item.id === id ? { ...item, quantity: Math.max(item.quantity - 1, 1) } : item));
  };

  const removeItem = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0) 
    return <p className="text-gray-600 text-center mt-20 text-4xl">Your cart is empty.</p>;

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="w-full max-w-4xl">
        <h2 className="text-3xl font-bold mb-6 text-center">Your Cart</h2>
        
        <div className="space-y-4">
          {cart.map(item => (
            <div key={item.id} className="flex items-center justify-between bg-white p-4 rounded-xl shadow">
              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded" />
              <div className="flex-1 ml-4">
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <p className="text-gray-600">${item.price}</p>
                <div className="flex items-center gap-2 mt-2">
                  <button onClick={() => decrement(item.id)} className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300">-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increment(item.id)} className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300">+</button>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <p className="font-semibold">${item.price * item.quantity}</p>
                <button onClick={() => removeItem(item.id)} className="text-red-600 hover:text-red-800 font-medium">Remove</button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center mt-6 bg-white p-4 rounded-xl shadow">
          <h3 className="text-xl font-bold">Total:</h3>
          <p className="text-xl font-semibold">${total}</p>
        </div>

        <button className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition">
          Proceed to Checkout
        </button>
        <div className="mt-8 bg-yellow-50 p-6 rounded-xl shadow text-center">
          <h4 className="font-bold text-xl mb-2">Free Shipping Offer!</h4>
          <p className="text-gray-700 mb-4">Get free shipping on orders over $500.</p>
          <img src="/shipping.png" alt="Free Shipping" className="mx-auto w-32 h-32 object-contain" />
        </div>
      </div>
    </div>
  );
}
