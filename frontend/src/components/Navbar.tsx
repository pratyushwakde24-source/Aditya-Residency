import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ShoppingCart } from 'lucide-react';
import { cn } from '../utils/cn';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Rooms', path: '/rooms' },
        { name: 'Dining', path: '/dining' },
        { name: 'Banquet', path: '/banquet' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav 
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-500",
                scrolled 
                ? "bg-primary/95 backdrop-blur-md py-4 shadow-xl border-b border-accent/20" 
                : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo Section */}
                <Link to="/" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 border-2 border-accent rounded-full flex items-center justify-center bg-primary group-hover:bg-accent transition-all duration-300 shadow-lg shadow-accent/10">
                        <span className="font-cinzel text-accent group-hover:text-primary font-bold text-2xl">A</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-cinzel text-accent text-xl md:text-2xl font-bold tracking-[0.3em] leading-none mb-1">
                            ADITYA
                        </span>
                        <span className="font-raleway text-white/50 text-[8px] uppercase tracking-[0.5em] font-bold leading-none">
                            Residency
                        </span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center gap-12">
                    <div className="flex gap-10">
                        {navLinks.map((link) => (
                            <Link 
                                key={link.name}
                                to={link.path}
                                className={cn(
                                    "font-raleway text-sm uppercase tracking-widest transition-all duration-300 relative group",
                                    location.pathname === link.path ? "text-accent" : "text-white/80 hover:text-accent"
                                )}
                            >
                                {link.name}
                                <span className={cn(
                                    "absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full",
                                    location.pathname === link.path && "w-full"
                                )}></span>
                            </Link>
                        ))}
                    </div>

                    <div className="h-8 w-[1px] bg-white/20 mx-2"></div>

                    <div className="flex items-center gap-6">
                        <a href="tel:+919623330088" className="flex items-center gap-2 text-white/90 hover:text-accent transition-colors">
                            <Phone size={18} className="text-accent" />
                            <span className="text-sm font-raleway">+91 96233 30088</span>
                        </a>
                        <Link to="/rooms" className="btn-gold !px-6 !py-2 text-xs">
                            Book Now
                        </Link>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <div className="lg:hidden flex items-center gap-4">
                     <a href="tel:+919623330088" className="text-accent">
                        <Phone size={24} />
                    </a>
                    <button 
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-white"
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Sidebar */}
            <div 
                className={cn(
                    "fixed inset-0 bg-primary/98 z-[60] flex flex-col items-center justify-center transition-all duration-500 lg:hidden",
                    isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none -translate-y-10"
                )}
            >
                <button 
                    onClick={() => setIsOpen(false)}
                    className="absolute top-8 right-8 text-accent p-2"
                >
                    <X size={32} />
                </button>

                <div className="flex flex-col items-center gap-8">
                    {navLinks.map((link) => (
                        <Link 
                            key={link.name}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={cn(
                                "font-cinzel text-2xl tracking-widest uppercase transition-all",
                                location.pathname === link.path ? "text-accent scale-110" : "text-white/60 hover:text-accent hover:scale-105"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link 
                        to="/rooms" 
                        onClick={() => setIsOpen(false)}
                        className="btn-gold mt-6"
                    >
                        Book Now
                    </Link>
                </div>

                <div className="absolute bottom-12 flex flex-col items-center gap-4">
                    <p className="text-white/40 uppercase tracking-widest text-xs">Contact Us</p>
                    <a href="tel:+919623330088" className="text-accent font-raleway text-lg font-bold">
                        +91 96233 30088
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
