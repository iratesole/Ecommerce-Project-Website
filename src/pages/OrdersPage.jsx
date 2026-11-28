import './OrdersPage.css';
import { Header } from '../components/Header';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { OrderGrid } from './OrderGrid';
import Footer from '../components/footer';

export function OrdersPage({ cart }) {
    const [orders, setOrders]  = useState([]);

            const fetchOrdersData = async () => {
            const response = await axios.get('/api/orders?expand=products');
            setOrders(response.data);
            }

    useEffect(() => {
        fetchOrdersData();
    }, [])

    return (
        <>
            <title>Orders</title>

            <link rel="icon" type="image/svg+xml" href="orders-favicon.png" />
            <Header cart={cart} />
            <div className="orders-page">
                <div className="page-title">Your Orders</div>
                <OrderGrid orders={orders} />
            </div>
            <Footer/>
        </>
    );
}