import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';


const ProductCard = ({ data }) => {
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

    const handleRemoveProductfromCart = () => {
        try {
            let carro = JSON.parse(localStorage.getItem('carrinho'));
            for (let i = 0; i < carro.length; i++) {
                if (carro[i] === data.id) {
                    carro.splice(i, 1);
                    localStorage.setItem('carrinho', JSON.stringify(carro));
                    window.location.reload();
                }
            }
        } catch (error) {
            console.error(error);
        }
    };
    
    return (
        <div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className='relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-gray-800 bg-gradient-to-r from-black to-gray-950 px-4 py-4 shadow-2xl hover:cursor-pointer'
        >
            <Link to={{pathname: `/product/${data.id}`, state: data}} className='w-full h-full'>
                <div
                    className='pointer-events-none absolute -inset-px opacity-0 transition duration-300'
                    style={{
                        opacity,
                        background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,182,255,.1), transparent 40%)`,
                    }}
                />
                <div className='flex-col-1 w-full'>
                    <img src='https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTEyL3JtNjA3LTNkYmQtc2NlbmUwNC1hLW1vY2t1cF8zLmpwZw.jpg' alt='Product' className='w-full h-full object-cover rounded-md' />
                    <p className="text-2xl font-semibold text-white text-center pt-2">{data.nome}</p>
                </div>
            </Link>
            <button onClick={handleRemoveProductfromCart} className='absolute top-2 right-2 bg-red-500 rounded-full h-4 w-4 flex items-center justify-center'>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
    );
};

export default ProductCard;
