import React, { useRef, useState } from 'react';
import axios from 'axios';
import ProductDetails from '../Components/ProductDetails';


const ProductCard = ({ data }) => {
    const URL_OPTIONS = "http://127.0.0.1:8000/api/product/clicked/";
    const divRef = useRef(null);
    const [isFocused, setIsFocused] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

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

    const handleClick = async (e) => {
        // Atualizar variável global pra atualizar a página para Producto
    };

    return (
        <div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
            className='relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-gray-800 bg-gradient-to-r from-black to-gray-950 px-4 py-4 shadow-2xl hover:cursor-pointer'
        >
            <div
                className='pointer-events-none absolute -inset-px opacity-0 transition duration-300 py-4 px-4'
                style={{
                    opacity,
                    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,182,255,.1), transparent 40%)`,
                }}
            />
            <div className='flex flex-row-1 w-full justify-between py-4'>
                <ProductDetails />
                <img src='https://via.placeholder.com/200' alt='Product' className='w-72 h-auto object-cover rounded-md' />
            </div>
        </div>
    );
};

export default ProductCard;
