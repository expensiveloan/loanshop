import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../lib/products'; // Assuming a custom hook to fetch products

const HomePage = () => {
    const products = useProducts(); // Fetch products from a custom hook or API

    return (
        <div>
            <Header />
            <main className="container">
                <h1>Welcome to Loan Shop</h1>
                <h2>Featured Products</h2>
                <div className="product-grid">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;