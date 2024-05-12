import React from 'react';
import { useState, useEffect } from 'react';
import axios from 'axios';

import ProductSubmitSell from '../Components/ProductSubmitSell.js';
import { HeaderLoggedIn, HeaderAnonymous } from '../Sections/Header.js';
import Footer from '../Sections/Footer.js';

function Product() {

    const [isLogged, setIsLogged] = useState(false);
    const [productId, setProductId] = useState('');
    const [user, setUser] = useState({});

    const getProductIdFromUrl = () => {
        const url = window.location.href;
        const id = url.substring(url.lastIndexOf('/') + 1);
        setProductId(id);
    };

    useEffect(() => {
        getProductIdFromUrl();
    }, []);

    const isUserLoggedIn = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/user/');
            if (response.data.isLogged) {
                setIsLogged(true);
            }
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        isUserLoggedIn();
    }, []);

    

    return (
        <>
            <div title='Header' className="relative h-full w-full bg-slate-950">
                {isLogged ? <HeaderLoggedIn /> : <HeaderAnonymous />}
            </div>
            <div title='Main' className="py-16 px-8 flex relative h-auto w-full bg-slate-950 justify-center">
                <ProductSubmitSell data={user} />
            </div>
            <div title='Footer' className="relative h-full w-full bg-slate-950">
                <Footer />
            </div>
        </>
    );
}


export default Product;