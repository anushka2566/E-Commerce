import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-price">${product.price}</p>
        <div className="product-actions">
          <Link to={`/product/${product._id}`} className="btn-view">View</Link>
          <button onClick={() => addToCart(product)} className="btn-add">Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
