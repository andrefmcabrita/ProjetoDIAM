import React from 'react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { HeaderLoggedIn, HeaderAnonymous } from '../Sections/Header.js';
import Footer from '../Sections/Footer.js';
import ProductUpdate from '../Components/ProductUpdate.js';

function UpdateProduct() {

    const [isLogged, setIsLogged] = useState(false);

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
                <ProductUpdate />
            </div>
            <div title='Footer' className="relative h-full w-full bg-slate-950">
                <Footer />
            </div>
        </>
    );
}


export default UpdateProduct;