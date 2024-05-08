import React from 'react';
import LoginModal from '../Components/LoginModal';
import RegisterModal from '../Components/RegisterModal';
import SearchBar from '../Components/SearchBar';

const Header = () => {
    return (
        <header className="py-2 pt-6">
            <nav className="z-50 top-0 fixed container mx-auto flex justify-around items-center bg-slate-950 h-100 py-3">
                <h1 className="text-white text-2xl font-bold">Market</h1>
                <div className="flex items-center justify-between space-x-3 w-1/3">
                    <SearchBar />
                    <div className="flex items-center space-x-2">
                    <LoginModal />
                    <RegisterModal />
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;