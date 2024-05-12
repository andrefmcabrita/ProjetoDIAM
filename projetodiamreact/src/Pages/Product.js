import React from 'react';
import { useState, useEffect } from 'react';
import axios from 'axios';

import SingleProduct from '../Components/SingleProduct';
import { HeaderLoggedIn, HeaderAnonymous } from '../Sections/Header.js';
import Footer from '../Sections/Footer.js';

function Product() {

    const [isLogged, setIsLogged] = useState(false);


    useEffect(() => {
        isUserLoggedIn();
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
    
    return (
        <>
            <div title='Header' className="relative h-full w-full bg-slate-950">
                {isLogged ? <HeaderLoggedIn /> : <HeaderAnonymous />}
            </div>
            <div title='Main' className="py-16 px-8 flex relative h-auto w-full bg-slate-950 justify-center">
                <SingleProduct />
            </div>
            <div title='Footer' className="relative h-full w-full bg-slate-950">
                <Footer />
            </div>
        </>
    );
}


export default Product;