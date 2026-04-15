import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingWhatsApp from './FloatingWhatsApp';
import { Toaster } from 'react-hot-toast';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen bg-light">
            <Navbar />
            <main className="flex-grow pt-0">
                {children}
            </main>
            <Footer />
            <FloatingWhatsApp />
            <Toaster 
                position="top-center"
                toastOptions={{
                    style: {
                        background: '#2C1F3E',
                        color: '#F9F7F4',
                        border: '1px solid #D4AF37',
                        fontFamily: 'Raleway, sans-serif'
                    },
                    iconTheme: {
                        primary: '#D4AF37',
                        secondary: '#2C1F3E',
                    },
                }}
            />
        </div>
    );
};

export default Layout;
