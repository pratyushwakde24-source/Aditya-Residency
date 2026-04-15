import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, Share2, Smartphone, ShieldCheck } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-primary text-[#d0c5af] pt-20 pb-10 border-t border-accent/20">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center gap-3">
                            <div className="w-10 h-10 border border-accent rounded-full flex items-center justify-center">
                                <span className="font-cinzel text-accent font-bold text-xl">A</span>
                            </div>
                            <span className="font-cinzel text-accent text-2xl font-bold tracking-widest">
                                ADITYA
                            </span>
                        </Link>
                        <p className="font-raleway text-sm leading-relaxed opacity-80 max-w-xs">
                            Established in 2015, Aditya Residency is Vasai's premier 3-star luxury hotel, offering refined comfort and heritage hospitality.
                        </p>
                        <div className="flex gap-4">
                            {[Globe, Share2, Smartphone].map((Icon, idx) => (
                                <a key={idx} href="#" className="w-10 h-10 border border-accent/30 rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-cinzel text-white text-lg font-bold mb-8 uppercase tracking-widest border-l-2 border-accent pl-4">
                            Navigation
                        </h4>
                        <ul className="space-y-4 font-raleway text-sm">
                            {[
                                { name: 'Home', path: '/' },
                                { name: 'Rooms & Suites', path: '/rooms' },
                                { name: 'Aditya Fine Dine', path: '/dining' },
                                { name: 'Banquet Hall', path: '/banquet' },
                                { name: 'Contact Us', path: '/contact' },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className="hover:text-accent transition-colors flex items-center gap-2 group">
                                        <span className="w-0 h-px bg-accent group-hover:w-4 transition-all duration-300"></span>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-cinzel text-white text-lg font-bold mb-8 uppercase tracking-widest border-l-2 border-accent pl-4">
                            Contact Info
                        </h4>
                        <ul className="space-y-6 font-raleway text-sm">
                            <li className="flex gap-4 items-start">
                                <MapPin size={24} className="text-accent shrink-0" />
                                <span className="leading-relaxed">
                                    Opp. Railway Station, Platform No. 7, Ramdas Nagar, Vasai East, Maharashtra – 401208
                                </span>
                            </li>
                            <li className="flex gap-4 items-center">
                                <Phone size={20} className="text-accent shrink-0" />
                                <a href="tel:+919623330088" className="hover:text-accent">+91 96233 30088</a>
                            </li>
                            <li className="flex gap-4 items-center">
                                <Mail size={20} className="text-accent shrink-0" />
                                <a href="mailto:stay@adityaresidency.co.in" className="hover:text-accent">stay@adityaresidency.co.in</a>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-cinzel text-white text-lg font-bold mb-8 uppercase tracking-widest border-l-2 border-accent pl-4">
                            Stay In Touch
                        </h4>
                        <p className="text-sm mb-6 opacity-80">Subscribe to receive special offers and updates.</p>
                        <form className="flex flex-col gap-3">
                            <input 
                                type="email" 
                                placeholder="Your Email" 
                                className="bg-surface/10 border border-white/10 p-3 rounded text-sm focus:outline-none focus:border-accent transition-colors"
                            />
                            <button className="btn-gold !py-2 !text-xs !rounded">Subscribe</button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase font-bold tracking-widest text-[#d0c5af]/50 text-center">
                    <p>© {currentYear} Aditya Residency. All Rights Reserved.</p>
                    <div className="flex gap-8 items-center">
                        <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
                        <div className="flex items-center gap-2 text-accent">
                            <ShieldCheck size={14} />
                            <span>COVID-19 Safe Property</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
