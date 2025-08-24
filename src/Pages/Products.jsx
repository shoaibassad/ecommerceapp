import React from 'react';
import Pdata from '../Data/Pdata.js';
import Card from '../Component/Card.jsx';

const Products = () => {
  return (
    <div className="container mx-auto px-4 py-8 bg-gray-500 p-5
    ">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">These are our overall products</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Pdata.map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;
