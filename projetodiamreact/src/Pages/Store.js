import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from '../Components/ProductCard';
import NewProductCard from '../Components/NewProductCard';
import { HeaderLoggedIn, HeaderAnonymous } from "../Sections/Header";
import Footer from "../Sections/Footer";


function Store() {

    const [isLogged, setIsLogged] = useState(false);
    const [user, setUser] = useState({});
    const [products, setProducts] = useState([]);

    const isUserLoggedIn = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/user/');
            if (response.data.isLogged) {
                setIsLogged(true);
            } else {
                window.location.href = 'http://localhost:3000/';
            }
        } catch (error) {
            console.error(error);
            window.location.href = 'http://localhost:3000/';
        }
    }

    useEffect(() => {
        isUserLoggedIn();
    }, []);

    const getUserData = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/user/details/');
            setUser(response.data);
        }
        catch (error) {
            console.error(error);
        }
    }

    const getUserProducts = async () => {
        try {
            const response = await axios.get('http://localhost:8000/api/user/products/');
            setProducts(response.data);
        }
        catch (error) {
            console.error(error);
        }
    }


    useEffect(() => {
        getUserData();
        getUserProducts();
    }, []);

    console.log(products);

    return (
        <>
            <div title='Header' className="relative h-full w-full bg-slate-950">
                {isLogged ? <HeaderLoggedIn /> : <HeaderAnonymous />}
            </div>
            <div title='Main' className="py-16 px-8 flex relative h-auto w-full bg-slate-950 justify-center">
                <div className="flex flex-col items-center justify-center">
                    <h1 className="text-4xl font-bold text-white">Loja</h1>
                    <div className="grid grid-cols-6 gap-4 mx-32 py-12">
                        {products.map((product) => (
                            <>
                                <ProductCard data={product} />
                            </>
                        ))}
                        <NewProductCard />
                    </div>
                </div>
            </div>
            <div title='Footer' className="relative h-full w-full bg-slate-950">
                <Footer />
            </div>
        </>);
}

export default Store;