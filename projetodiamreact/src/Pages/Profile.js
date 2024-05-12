import React, { useState, useEffect } from "react";
import axios from "axios";
import { HeaderLoggedIn, HeaderAnonymous } from "../Sections/Header";
import Footer from "../Sections/Footer";
import UserUpdate from "../Sections/UserUpdate";

function Profile() {

    const [isLogged, setIsLogged] = useState(false);
    const [user, setUser] = useState({});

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

    useEffect(() => {
        getUserData();
    }, []);


    return (
        <>
            <div title='Header' className="relative h-full w-full bg-slate-950">
                {isLogged ? <HeaderLoggedIn /> : <HeaderAnonymous />}
            </div>
            <div title='Main' className="py-16 px-8 flex relative h-auto w-full bg-slate-950 justify-center">
                <div className="flex flex-col items-center justify-center">
                    <h1 className="text-4xl font-bold text-white py-8">Perfil</h1>
                    <UserUpdate />
                </div>
            </div>
            <div title='Footer' className="relative h-full w-full bg-slate-950">
                <Footer />
            </div>
        </>);
}

export default Profile;