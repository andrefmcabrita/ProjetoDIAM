import React from 'react';
import LoginModal from '../Components/LoginModal';
import RegisterModal from '../Components/RegisterModal';
import SearchBar from '../Components/SearchBar';

const Header = () => {
    return (
        <header className="py-2 pt-6">
            <div className="container mx-auto flex justify-around items-center">
                <h1 className="text-white text-2xl font-bold">Market</h1>
                <div className="flex items-center justify-between space-x-2 w-1/3">
                    <SearchBar />
                    <DropDown />
                    <div className="flex items-center space-x-2">
                    <LoginModal />
                    <RegisterModal />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;