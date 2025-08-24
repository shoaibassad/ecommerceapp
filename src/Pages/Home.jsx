import React from 'react';
import { Link } from 'react-router-dom';
import Pdata from '../Data/Pdata.js';
import Card from '../Component/Card.jsx'


const Home = () => {
  const topProducts = Pdata.slice(0, 8); // show first 8 products

  return (
    <div className="p-4">
      {/* Hero Section */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">Welcome to MyShop 🛒</h1>
        <p className="text-gray-600 text-lg">
          Get the best deals on fashion, electronics, and more!
        </p>
        <Link
          to="/products"
          className="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          View All Products
        </Link>
      </div>

      {/* Product Grid */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">🔥 Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {topProducts.map((product) => (
            <Card key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
