import React from 'react';
import { useState, useEffect } from 'react';
import axios from 'axios';

import SingleProduct from '../Components/SingleProduct';
import { HeaderLoggedIn, HeaderAnonymous } from '../Sections/Header.js';
import Footer from '../Sections/Footer.js';
import Avaliacoes from '../Components/Avaliacoes.js';

function Product() {

    const [user, setUser] = useState(false);


    useEffect(() => {
        isUserLoggedIn();
    }, []);

    const isUserLoggedIn = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/user/');
            if (response.data.isLogged) {
                setUser(response.data);
                console.log(response.data);
            }
        } catch (error) {
            console.error(error);
        }
    }
    
    return (
        <>
            <div title='Header' className="relative h-full w-full bg-slate-950">
                {user ? <HeaderLoggedIn /> : <HeaderAnonymous />}
            </div>
            <div title='Main' className="py-16 px-32 flex-col-1 relative h-auto w-full bg-slate-950">
                <SingleProduct />
                <Avaliacoes data={user}/>
            </div>
            <div title='Footer' className="relative h-full w-full bg-slate-950">
                <Footer />
            </div>
        </>
    );
}


export default Product;