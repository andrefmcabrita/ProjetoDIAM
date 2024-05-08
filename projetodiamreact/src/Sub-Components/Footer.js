import React from 'react';

const Footer = () => {
    return (
        <footer className="text-white py-4 pt-16">
            <div className="container mx-auto flex justify-center items-end">
                <p className="text-sm">
                    &copy; {new Date().getFullYear()} Market
                </p>
            </div>
        </footer>
    );
};

export default Footer;