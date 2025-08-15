import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '10px',
      width: '200px',
      borderRadius: '8px'
    }}>
      <img
  src={`/images/${product.image}`} // e.g. product.image = "nike-air-max-90.webp"
  alt={product.name}
  style={{ width: '200px', height: 'auto' }}
/>
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <Link to={`/product/${product._id}`}>
        <button style={{ padding: '5px 10px' }}>View</button>
      </Link>
    </div>
  );
};

export default ProductCard;
