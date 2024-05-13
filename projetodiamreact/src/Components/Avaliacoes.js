import React, { useRef, useState } from 'react';
import axios from 'axios';
import SingleProductDetails from './SingleProductDetails';
import { useEffect } from 'react';
import ProductCard from './ProductCard';

const SingleProduct = ({ data }) => {

    const divRef = useRef(null);
    const [isFocused, setIsFocused] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);
    const [productId, setProductId] = useState('');
    const [avaliacoes, setAvaliacoes] = useState([]);
    const [userComment, setUserComment] = useState([]);

    const URL_OPTIONS = "http://localhost:8000/api/avaliation/" + String(productId) + "/";
    const URL_DELETE = "http://localhost:8000/api/avaliatio/delete/" + String(productId) + "/";

    const getProductIdFromUrl = () => {
        const url = window.location.href;
        const id = url.substring(url.lastIndexOf('/') + 1);
        setProductId(id);
    };

    const handleMouseMove = (e) => {
        if (!divRef.current || isFocused) return;

        const div = divRef.current;
        const rect = div.getBoundingClientRect();

        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    const handleFocus = () => {
        setIsFocused(true);
        setOpacity(1);
    };

    const handleBlur = () => {
        setIsFocused(false);
        setOpacity(0);
    };

    const handleMouseEnter = () => {
        setOpacity(1);
    };

    const handleMouseLeave = () => {
        setOpacity(0);
    };

    const getAvaliations = async () => {
        try {
            axios.get(URL_OPTIONS).then((response) => {
                setAvaliacoes(response.data.avaliacoes);
                setUserComment(response.data.users);
            }).catch((error) => {
                console.error(error);
            });
        } catch (error) {
            console.error(error);
        }
    };

    const deleteAvaliacao = async () => {
        try {
            axios.delete(URL_DELETE).then(() => {
                window.location.href = '/';
            }).catch((error) => {
                console.error(error);
            });
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        getProductIdFromUrl();
        getAvaliations();
    }, [productId]);

    return (
        <div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className='relative flex h-auto w-full items-center justify-center overflow-hidden rounded-xl border border-gray-800 bg-gradient-to-r from-black to-gray-950 px-4 py-4 shadow-2xl hover:cursor-pointer my-4'
        >
            <div
                className='pointer-events-none absolute -inset-px opacity-0 transition duration-300 py-4 px-4'
                style={{
                    opacity,
                    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,182,255,.1), transparent 40%)`,
                }}
            />
            <div className='flex flex-col w-full py-4'>
                <div className='flex flex-row justify-between pb-8'>
                <h2 className='text-white text-2xl'>Avaliação média</h2>
                <div className='flex flex-row'>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#FFBF00" class="w-6 h-6">
                        <path fill-rule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clip-rule="evenodd" />
                    </svg>
                    <h2 className='text-white'>{avaliacoes.reduce((acc, curr) => acc + curr.estrelas, 0) / avaliacoes.length}</h2>    
                </div>
                </div>
                {avaliacoes.map((avaliacao) => (
                    <div className='flex flex-col w-full justify-between py-4' key={avaliacao.id}>
                        <div className='flex flex-row justify-between'>
                            <h2 className='text-white'>{userComment.find(element => element.id === avaliacao.utilizador)?.username}</h2>
                            <div className='flex flex-row'>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#FFBF00" class="w-6 h-6">
                                <path fill-rule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clip-rule="evenodd" />
                            </svg>
                            <h2 className='text-white'>{avaliacao.estrelas}</h2>
                            </div>
                        </div>
                        <p className='text-white'>{avaliacao.comentario}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SingleProduct;
