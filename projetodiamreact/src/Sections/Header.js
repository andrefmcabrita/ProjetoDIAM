import React from 'react';
import { Link } from 'react-router-dom';
import LoginModal from '../Components/LoginModal';
import RegisterModal from '../Components/RegisterModal';
import SearchBar from '../Components/SearchBar';
import DropDown from '../Components/DropDown';


const HeaderAnonymous = () => {

    return (
        <header className="py-2 pt-6">
            <div className="z-50 right-0 left-0 top-0 fixed container mx-auto flex justify-around items-center bg-slate-950 h-100 py-3 w-full">
                <Link to="/"><h1 className="text-white text-2xl font-bold">Market</h1></Link>
                <div className="flex items-center justify-between space-x-3">
                    <SearchBar />
                    <div className="flex items-center space-x-2">
                        <LoginModal />
                        <RegisterModal />
                    </div>
                </div>
            </div>
        </header>
    );
};

const HeaderLoggedIn = () => {

    return (
        <header className="py-2 pt-6">
            <div className="z-50 left-0 right-0 top-0 fixed container mx-auto flex justify-around items-center bg-slate-950 h-100 py-3 w-full">
                <Link to="/"><h1 className="text-white text-2xl font-bold">Market</h1></Link>
                <div className="flex items-center justify-between space-x-4">
                    <SearchBar />
                    <Link to="/cart" className="w-10 h-10">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#ffffff">
                            <path d="M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 0 0-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 0 0 0-1.5H5.378A2.25 2.25 0 0 1 7.5 15h11.218a.75.75 0 0 0 .674-.421 60.358 60.358 0 0 0 2.96-7.228.75.75 0 0 0-.525-.965A60.864 60.864 0 0 0 5.68 4.509l-.232-.867A1.875 1.875 0 0 0 3.636 2.25H2.25ZM3.75 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" />
                        </svg>
                    </Link>
                    <DropDown />
                </div>
            </div>
        </header >
    );
};

export { HeaderLoggedIn, HeaderAnonymous };