import React from 'react';

const PaymentButtons: React.FC = () => {
    const handlePayPalPayment = () => {
        // Logic for PayPal payment
    };

    const handleCreditCardPayment = () => {
        // Logic for credit card payment
    };

    const handleGooglePayPayment = () => {
        // Logic for Google Pay payment
    };

    return (
        <div className="payment-buttons">
            <button onClick={handlePayPalPayment} className="paypal-button">
                Pay with PayPal
            </button>
            <button onClick={handleCreditCardPayment} className="credit-card-button">
                Pay with Credit Card
            </button>
            <button onClick={handleGooglePayPayment} className="google-pay-button">
                Pay with Google Pay
            </button>
        </div>
    );
};

export default PaymentButtons;