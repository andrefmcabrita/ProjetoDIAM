import React, { useRef, useState } from 'react';
import axios from 'axios';
import SingleProductDetails from '../Components/SingleProductDetails';
import { useEffect } from 'react';

const SingleProduct = ({ data }) => {

    const divRef = useRef(null);
    const [productData, setProductData] = useState({});
    const [isFocused, setIsFocused] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);
    const [productId, setProductId] = useState('');
    
    const URL_OPTIONS = "http://localhost:8000/api/products/" + String(productId) + "/"; // data não funfa, mete o url sem id (ex:. "http://localhost:8000/api/products//")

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

    const getProductData = async () => {
        try {
            axios.get(URL_OPTIONS).then((response) => {
                setProductData(response.data);
            }).catch((error) => {
                console.error(error);
            });
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        getProductIdFromUrl();
        getProductData();
    }, [productId]);

    return (
        <div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className='relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border border-gray-800 bg-gradient-to-r from-black to-gray-950 px-4 py-4 shadow-2xl hover:cursor-pointer my-4'
        >
            <div
                className='pointer-events-none absolute -inset-px opacity-0 transition duration-300 py-4 px-4'
                style={{
                    opacity,
                    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,182,255,.1), transparent 40%)`,
                }}
            />
            <div className='flex flex-row-1 w-full justify-between py-4'>
                <SingleProductDetails data={productData} />
                <img src='https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTEyL3JtNjA3LTNkYmQtc2NlbmUwNC1hLW1vY2t1cF8zLmpwZw.jpg' alt='Product' className='w-72 h-auto object-cover rounded-md' />
            </div>
        </div>
    );
};

export default SingleProduct;
