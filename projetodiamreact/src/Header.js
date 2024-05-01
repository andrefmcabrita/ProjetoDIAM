import React from 'react';
import LoginBtn from './Components/LoginBtn';
import SearchBar from './Components/SearchBar';
import SignUpBtn from './Components/SignUpBtn';

const Header = () => {
    return (
        <header className="py-2 pt-6">
            <div className="container mx-auto flex justify-between items-center">
                <h1 className="text-white text-2xl font-bold">Market</h1>
                <div className="flex items-center justify-between space-x-2 w-1/3">
                    <SearchBar />
                    <div className="flex items-center space-x-2">
                    <LoginBtn />
                    <SignUpBtn />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;