import React, { useState, useRef } from "react";
import axios from "axios";

const LoginModal = () => {
    const URL_OPTIONS = "http://127.0.0.1:8000/api/user/login/";
    const [showModal, setShowModal] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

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

    const handleLogin = async () => {
        try {
            // Make a POST request to the django rest api
            const formData = new FormData();
            formData.append("username", username);
            formData.append("password", password);
            const response = await axios({
                method: "post",
                url: URL_OPTIONS,
                data: formData,
            });
            console.log(response);
        } catch (error) {
            console.error(error);
        }
    };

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
                Login
            </button>
            {showModal && (
                <div className="absolute top-36 left-1/2 -translate-x-1/2 z-50 rounded-xl w-96 h-96 content-center shadow-2xl border border-gray-800 bg-gradient-to-r from-black to-gray-950 p-4">
                    <div className="flex flex-col items-center content-between w-full h-full">
                        <button onClick={() => setShowModal(false)} className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-4 rounded-md ml-auto mb-auto"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                        </button>
                        <h2 className="text-center text-2xl font-medium text-gray-50 sm:text-4xl py-8 items-center">Login</h2>
                        <form className="flex flex-col items-center space-y-4 pb-16">
                            <input
                                type="text"
                                id="username"
                                name="username"
                                placeholder="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1"
                            />
                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1"
                            />
                            <button onClick={handleLogin} className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-4 rounded-md">Login</button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

export default LoginModal;
