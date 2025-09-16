import React from 'react';
import CheckoutForm from '../components/CheckoutForm';
import PaymentButtons from '../components/PaymentButtons';

const CheckoutPage = () => {
    return (
        <div className="checkout-container">
            <h1>Checkout</h1>
            <CheckoutForm />
            <PaymentButtons />
        </div>
    );
};

export default CheckoutPage;