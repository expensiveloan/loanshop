import React from 'react';

interface ProductCardProps {
    id: string;
    title: string;
    price: number;
    imageUrl: string;
    onAddToCart: (id: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ id, title, price, imageUrl, onAddToCart }) => {
    return (
        <div className="product-card">
            <img src={imageUrl} alt={title} className="product-image" />
            <h2 className="product-title">{title}</h2>
            <p className="product-price">${price.toFixed(2)}</p>
            <button className="add-to-cart-button" onClick={() => onAddToCart(id)}>
                Add to Cart
            </button>
        </div>
    );
};

export default ProductCard;