import React from "react";
import { useState, useRef, useEffect } from "react";
import axios from "axios";

const AvaliacaoModal = () => {

    const URL_AVALIACAO = "http://localhost:8000/api/avaliacao/create/";
    const [rating, setRating] = useState('');
    const [comment, setComment] = useState('');
    const [showModal, setShowModal] = useState(false);
    const divRef = useRef(null);
    const [isFocused, setIsFocused] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);
    const [user, setUser] = useState('');
    const [productId, setProductId] = useState('');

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

    useEffect(() => {
        isUserLoggedIn();
        getProductIdFromUrl();
    }, []);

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

    const getProductIdFromUrl = () => {
        const url = window.location.href;
        const id = url.substring(url.lastIndexOf('/') + 1);
        setProductId(id);
    };

    const handleAvaliacao = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('produtoId', productId);
        formData.append("userId", user.id);
        formData.append("rating", rating);
        formData.append("comment", comment);
        console.log(productId, user.id, rating, comment);
        try {
            axios.post(URL_AVALIACAO, formData).then(() => {
                window.location.reload();
            }).catch((error) => {
                console.error(error);
            });
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <>
            <button
                ref={divRef}
                onClick={() => { if (!showModal) setShowModal(true); else setShowModal(false); }}
                onMouseMove={handleMouseMove}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className='relative inline-flex h-10 items-center justify-center overflow-hidden rounded-md border border-gray-800 bg-gradient-to-r from-gray-900 to-gray-950 px-6 font-medium text-gray-300 shadow-2xl transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:ring-offset-gray-50'
            >
                <div
                    className='pointer-events-none absolute -inset-px opacity-0 transition duration-300'
                    style={{
                        opacity,
                        background: `radial-gradient(300px circle at ${position.x}px ${position.y}px, rgba(255,255,255,.1), #0000000f)`,
                    }}
                />
                Avaliar
            </button>
            {showModal && (
                <div className="fixed top-36 left-1/2 -translate-x-1/2 z-50 rounded-xl w-96 h-96 content-center shadow-2xl border border-gray-800 bg-gradient-to-r from-black to-gray-950 p-4">
                    <div className="flex flex-col items-center content-between w-full h-full">
                        <button onClick={() => setShowModal(false)} className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-4 rounded-md ml-auto mb-auto"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                        </button>
                        <h2 className="text-center text-2xl font-medium text-gray-50 sm:text-4xl py-8 items-center">Avaliação</h2>
                        <form className="flex flex-col items-center w-full" action="">
                            <div className="flex flex-col w-full">
                                <label htmlFor="rating" className="text-gray-300">Rating</label>
                                <input max="5" min="0" type="number" id="rating" name="rating" className="bg-gray-800 text-gray-300 border border-gray-800 rounded-md w-full p-2" onChange={(e) => setRating(e.target.value)} />
                            </div>
                            <div className="flex flex-col w-full">
                                <label htmlFor="comment" className="text-gray-300">Comentário</label>
                                <input type="text" id="comment" name="comment" className="bg-gray-800 text-gray-300 border border-gray-800 rounded-md w-full p-2" onChange={(e) => setComment(e.target.value)} />
                            </div>
                            <button onClick={handleAvaliacao} type="submit" className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-4 rounded-md mt-4">Avaliar</button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

export default AvaliacaoModal;