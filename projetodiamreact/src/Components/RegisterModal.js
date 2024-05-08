import React, { useState } from "react";
import axios from "axios";

const RegisterModal = () => {
    const URL_OPTIONS = "http://localhost:8000/api/user/register/";
    const [showModal, setShowModal] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [birthdate, setBirthdate] = useState("");


    const handleRegister = async () => {
        try {
            let formData = new FormData();
            formData.append("username", username);
            
            formData.append("email", email);
            formData.append("password", password);
            formData.append("birthdate", birthdate);

            const response = await axios.post(URL_OPTIONS, formData);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <>
            <button className='transition-background whitespace-nowrap inline-flex h-10 items-center justify-center rounded-md border border-gray-800 bg-gradient-to-r from-gray-100 via-[#c7d2fe] to-[#8678f9] bg-[length:200%_200%] bg-[0%_0%] px-6 font-medium text-gray-950 duration-500 hover:bg-[100%_200%] focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:ring-offset-gray-50' onClick={() => {if (!showModal) setShowModal(true); else setShowModal(false);}}>
                Sign Up
            </button>
            {showModal && (
                <div className="fixed top-36 left-1/2 -translate-x-1/2 z-50 rounded-xl w-96 h-96 content-center shadow-2xl border border-gray-800 bg-gradient-to-r from-black to-gray-950 p-4">
                    <div className="flex flex-col items-center content-between w-full h-full">
                        <button onClick={() => setShowModal(false)} className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-4 rounded-md ml-auto mb-auto"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                        </button>
                        <h2 className="text-center text-2xl font-medium text-gray-50 sm:text-4xl py-8 items-center">Sign Up</h2>
                        <form className="flex flex-col items-center space-y-4 pb-16">
                            <div className="flex flex-row items-center pb-2">
                                <input
                                    type="text"
                                    id="username"
                                    name="username"
                                    placeholder="Username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1 w-1/2 mx-1"
                                />
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1 w-1/2 mx-1"
                                />
                            </div>
                            <div className="flex flex-row items-center pb-2">
                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1 w-1/2 mx-1"
                            />
                            <input
                                type="date"
                                id="birthdate"
                                name="birthdate"
                                placeholder="Birthdate"
                                value={birthdate}
                                onChange={(e) => setBirthdate(e.target.value)}
                                className="bg-gray-700 border-gray-600 text-gray-400 focus:ring-blue-500 focus:border-blue-500 rounded-md mx-1 px-2 py-1 w-1/2 text"
                            />
                            </div>
                            <button onClick={handleRegister} className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-4 rounded-md">Create Account</button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

export default RegisterModal;
