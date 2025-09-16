import React from 'react';
import { useCart } from '../lib/cart'; // Assuming you have a cart context or hook
import Link from 'next/link';

const Cart = () => {
    const { cartItems, total, removeFromCart } = useCart();

    return (
        <div className="cart-container">
            <h1>Your Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <p>Your cart is empty. <Link href="/">Go back to shopping.</Link></p>
            ) : (
                <div>
                    <ul>
                        {cartItems.map(item => (
                            <li key={item.id}>
                                <div className="cart-item">
                                    <h2>{item.name}</h2>
                                    <p>Price: ${item.price}</p>
                                    <button onClick={() => removeFromCart(item.id)}>Remove</button>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <h2>Total: ${total}</h2>
                    <Link href="/checkout">
                        <button className="checkout-button">Proceed to Checkout</button>
                    </Link>
                </div>
            )}
        </div>
    );
};

export default Cart;