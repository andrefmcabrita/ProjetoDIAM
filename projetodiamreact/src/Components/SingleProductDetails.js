import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import AvaliacaoModal from "./AvaliacaoModal";

function SingleProductDetails(data) {
    
    const [user, setUser] = useState('');
    const [seller , setSeller] = useState('');
    const URL_DELETE = "http://localhost:8000/api/products/delete/" + String(data.data.id) + "/";
    const URL_GET_SELLER = "http://localhost:8000/api/user/" + String(data.data.vendedor) + "/";
    
    const isUserLoggedIn = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/user/');
            if (response.data.isLogged) {
                setUser(response.data.data);
            }
        } catch (error) {
            console.error(error);
        }
    }

    const getSeller = async () => {
        try {
            const response = await axios.get(URL_GET_SELLER).then((response) => {
                setSeller(response.data);
            }).catch((error) => {
                console.error(error);
            });
        }
        catch (error) {
            console.error(error);
        }
    }
    
    useEffect(() => {
        isUserLoggedIn();
        getSeller();
    }, [data.data.vendedor]);

    const handleDelete = async () => {
        try {
            axios.delete(URL_DELETE).then(() => {
                window.location.href = '/';
            }).catch((error) => {
                console.error(error);
            });
        } catch (error) {
            console.error(error);
        }
    };

    const handleUpdate = () => {
        window.location.href = '/updateproduct/' + data.data.id;
        <Link to={'/updateproduct/' + data.data.id} />;
    };

    const handleAddToCart = () => {
        if (localStorage.getItem('carrinho') === null) {
            localStorage.setItem('carrinho', JSON.stringify([data.data.id]));
        } else {
            let carro = JSON.parse(localStorage.getItem('carrinho'));
            for (let i = 0; i < carro.length; i++) {
                if (carro[i] === data.data.id) {
                    return;
                }
            }
            carro.push(data.data.id);
            localStorage.setItem('carrinho', JSON.stringify(carro));
        }
    };

    return (
        <>
            <div className="w-1/2 flex flex-col justify-left">
                <div>
                    <div className="text-left pt-0 px-2 flex flex-row justify-between">
                        <p className="text-2xl font-bold text-gray-50 sm:text-2xl py-2">{data.data.nome}</p>
                        <p className="text-2xl font-medium text-gray-50 sm:text-1xl py-2">{data.data.preco}€</p>
                    </div>
                    <div className=" pb-8 px-2">
                        <p className="text-xs font-medium text-gray-50 sm:text-xs py-2">{data.data.categoria}</p>
                        <p className="font-medium text-base text-gray-50 sm:text-sm py-2">{data.data.descricao}</p>
                    </div>
                    <div className="flex flex-row text-center items-center py-2">
                        <p className="text-2xl font-semibold text-gray-50 sm:text-1xl py-2 mx-2">Sold by:</p>
                        <p className="text-2xl font-medium text-gray-50 sm:text-1xl py-2">{seller.username}</p>
                    </div>
                </div>
                <div className="flex flex-row text-center py-2">
                    {user.id !== data.data.vendedor && (
                        <div className="mr-4">
                        <button onClick={handleAddToCart} className='transition-background whitespace-nowrap inline-flex h-10 items-center justify-center rounded-md border border-gray-800 bg-gradient-to-r from-gray-100 via-[#c7d2fe] to-[#8678f9] bg-[length:200%_200%] bg-[0%_0%] px-6 font-medium text-gray-950 duration-500 hover:bg-[100%_200%] focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:ring-offset-gray-50 mr-4'>Add to Cart</button>
                        <AvaliacaoModal/>
                        </div>
                    )}
                    {user.id === data.data.vendedor && (
                        <>
                            <div>
                                <button onClick={handleDelete} className='transition-background mr-4 whitespace-nowrap inline-flex h-10 items-center justify-center rounded-md border border-gray-800 bg-red-500 px-6 font-medium text-gray-950 duration-500 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:ring-offset-gray-50'>Delete</button>
                                <button onClick={handleUpdate} className='transition-background whitespace-nowrap inline-flex h-10 items-center justify-center rounded-md border border-gray-800 bg-blue-500 px-6 font-medium text-gray-950 duration-500 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:ring-offset-gray-50'>Update</button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}

export default SingleProductDetails;