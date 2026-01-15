import React from 'react'
import { Link } from 'react-router-dom';
const Card = ({product}) => {
  return (
  
      <motion.div className='flex flex-col p-4 bg-white text-black rounded-2xl shadow-2xl  transform hover:-translate-y-1  transition duration-300'>
        <img   className="w-full h-60 object-cover rounded-t-2xl transition-transform duration-300 hover:scale-105"
 src={product.image} alt={product.name} />
        <div className='p-4'>
          <h1 className="text-lg font-semibold text-gray-800">{product.name}</h1>
        <p className="text-sm text-gray-500 mt-1"> Rs: {product.price}</p>
        <Link className='font-semibold hover:-translate-y-0.5' to={`/product/${product.id}`}>
        view details
        </Link>
        </div>
      </motion.div>
    
  )
}

export default Card
