import axios from 'axios';
import { useEffect, useState } from 'react';
import { Header } from '../../components/Header';
import './HomePage.css'
import { ProductsGrid } from './ProductsGrid';
import { useSearchParams } from 'react-router';
import Footer from '../../components/footer';

export function HomePage({ cart, loadCart}) {
    const [products, setProducts] = useState([]);
    const [searchParams] = useSearchParams();
    const search = searchParams.get('search')

            const getProductsData = async () => {
            const urlPath = search ? `/api/products?search=${search}` : '/api/products';
            const response = await axios.get(urlPath);
            setProducts(response.data);
        };

    useEffect(() => {
        getProductsData();
    }, [search]);

    return (
        <>
            <Header cart={cart} />
            <title>Ecommerce Project</title>
            <link rel="icon" type="image/svg+xml" href="home-favicon.png" />
            <div className="home-page">
                <ProductsGrid products={products} loadCart={loadCart}/>
            </div>
            <Footer/>
        </>
    );
}
