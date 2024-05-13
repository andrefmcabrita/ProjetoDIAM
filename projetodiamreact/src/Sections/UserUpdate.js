import React, { useRef, useState } from 'react';
import axios from 'axios';
import UserUpdateDetails from '../Components/UserUpdateDetails';
import { useEffect } from 'react';


const UserUpdate = ({ data }) => {
    const divRef = useRef(null);
    const [isFocused, setIsFocused] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const [productId, setProductId] = useState('');
    const [userData, setUserData] = useState({});
    const URL_OPTIONS = "http://localhost:8000/api/user/details/";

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

    const getUserData = async () => {
        try {
            axios.get(URL_OPTIONS).then((response) => {
                setUserData(response.data);
            }).catch((error) => {
                console.error(error);
            });
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        getProductIdFromUrl();
        getUserData();
    }, []);

    return (
        <div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className='relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-gray-800 bg-gradient-to-r from-black to-gray-950 px-4 py-4 shadow-2xl'
        >
            <div
                className='pointer-events-none absolute -inset-px opacity-0 transition duration-300 py-4 px-4'
                style={{
                    opacity,
                    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,182,255,.1), transparent 40%)`,
                }}
            />
            <div className='flex flex-row-1 w-full justify-between py-4'>
                <UserUpdateDetails data={userData} />
            </div>
        </div>
    );
};

export default UserUpdate;
