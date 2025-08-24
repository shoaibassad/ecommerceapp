import React from 'react'
import { useParams } from 'react-router-dom'
import Pdata from '../Data/Pdata.js';
const Productdetails = () => {
  const {id} = useParams();
  const product = Pdata.find((item)=>item.id.toString()=== id);
  if(!product){
    return <div className="text-center mt-10 text-red-500">
      product not found
    </div>
  }
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-6">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-[400px] object-cover rounded-lg shadow-md"
        />
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h2>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-xl font-semibold text-blue-600 mb-4">Rs. {product.price}</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default Productdetails
