import './CheckoutHeader.css';
import './CheckoutPage.css';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { CheckoutHeader } from './CheckoutHeader';
import { CheckoutOrderSummary } from './CheckoutOrderSummary';
import { PaymentSummary } from './PaymentSummary';
import Footer from '../../components/footer';

export function CheckOutPage({ cart, loadCart }) {
    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummary, setPaymentSummary] = useState([]);

    useEffect(() => {
        const fetchCheckoutData = async () => {
            const response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime');
            setDeliveryOptions(response.data);
        };

        fetchCheckoutData();
    }, []);

    useEffect(() => {
        const paymentSummaryReload = async () => {
            const response = await axios.get('/api/payment-summary');
            setPaymentSummary(response.data);
        };

        paymentSummaryReload();
    }, [cart]);

    return (
        <>
            <title>Checkout</title>
            <link rel="icon" type="image/svg+xml" href="checkout-favicon.png" />
            <CheckoutHeader cart={cart} />
            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <CheckoutOrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart} />
                    <PaymentSummary paymentSummary={paymentSummary} loadcart={loadCart}/>
                </div>
            </div>
            <Footer/>
        </>
    )
}