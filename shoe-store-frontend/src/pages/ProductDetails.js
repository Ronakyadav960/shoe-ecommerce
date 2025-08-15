import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import products from '../data/products';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const product = products.find((p) => p._id === id);
  if (!product) return <p>Product not found</p>;

  return (
    <div style={{ padding: '20px' }}>
      <img src={product.image} alt={product.name} style={{ width: '300px' }} />
      <h1>{product.name}</h1>
      <p>Brand: {product.brand}</p>
      <p>Price: ₹{product.price}</p>
      <p>Size: {product.size}</p>
      <button onClick={() => addToCart(product)} style={{ padding: '10px 20px' }}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductDetails;
