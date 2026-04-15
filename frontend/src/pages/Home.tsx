import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Users, ChevronRight, Star, Wifi, Tv, Coffee, Wind, Shield, Clock, Car, ChevronDown, Phone } from 'lucide-react';
import { cn } from '../utils/cn';

const Home = () => {
    return (
        <div className="overflow-x-hidden">
            <Hero />
            <BookingBar />
            <RoomsSection />
            <AmenitiesGrid />
            <DiningBanquetSection />
            <LocationSection />
            <ReviewsSection />
            <CTASection />
        </div>
    );
};

const Hero = () => (
    <div className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
            <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDofwwwXDvQJttUegNptR6JwPrKT0rNH75XSFENzUd65XCmQojNynfn2jusXpWwBC2agNwGS0FkFpKOBZm8xq4KyAX1J9CRLAW9II7-2gaFpOvjGkCyfUX2YiGX8_8Am3QbKndpUKjik8PMXgXjStwSAa1-6EWXxMd75YWA9XN9tz9jiNrFEkZZGrLsygSvXN17sKDiwedFEXv6bDveTUJM055_tnu219Zf6EpHKmCxOgFXbsNwHExMU28FNXzztbybPFp0Tj9Gv6uT" 
                alt="Aditya Residency Luxury"
                className="w-full h-full object-cover scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/70 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                className="text-white space-y-8"
            >
                <div className="flex items-center gap-4 mb-2">
                    <div className="w-12 h-px bg-accent"></div>
                    <span className="font-raleway text-accent uppercase tracking-[0.4em] text-[10px] font-bold">
                        Since 2015 · Vasai's Heritage
                    </span>
                </div>
                
                <h1 className="font-cinzel text-4xl md:text-6xl lg:text-7xl leading-[1.1] font-bold">
                    Vasai's Premier <br />
                    <span className="text-accent italic font-normal block mt-2 text-3xl md:text-5xl lg:text-6xl">Luxury Residency</span>
                </h1>

                <div className="flex gap-12 py-6 border-b border-white/10 max-w-lg">
                    <div className="space-y-1">
                        <span className="text-3xl font-cinzel text-accent block">20</span>
                        <span className="text-[10px] uppercase tracking-widest text-white/60">Deluxe Rooms</span>
                    </div>
                    <div className="space-y-1">
                        <span className="text-3xl font-cinzel text-accent block">4.2★</span>
                        <span className="text-[10px] uppercase tracking-widest text-white/60">Google Rating</span>
                    </div>
                    <div className="space-y-1">
                        <span className="text-3xl font-cinzel text-accent block">5m</span>
                        <span className="text-[10px] uppercase tracking-widest text-white/60">From Station</span>
                    </div>
                </div>

                <div className="flex flex-wrap gap-6 pt-4">
                    <Link to="/rooms" className="btn-gold group flex items-center gap-3">
                        Explore Collection
                        <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link to="/contact">
                        <button className="px-8 py-3 border border-white/20 hover:border-accent hover:text-accent transition-all duration-300 rounded uppercase tracking-widest font-bold text-sm">
                            Contact Us
                        </button>
                    </Link>
                </div>
            </motion.div>

            {/* Floating Rate Card */}
            <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="hidden md:block lg:ml-auto"
            >
                <div className="bg-primary/20 backdrop-blur-2xl p-10 rounded-2xl border border-white/10 shadow-2xl space-y-8 max-w-sm ml-auto">
                    <h3 className="font-cinzel text-xl text-white border-b border-white/10 pb-4">
                        Featured Availability
                    </h3>
                    
                    <div className="space-y-8">
                        <div className="flex justify-between items-end group cursor-pointer hover:translate-x-1 transition-transform">
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-accent mb-2 font-bold">Deluxe Room</p>
                                <p className="text-3xl font-cinzel text-white">₹1,800 <span className="text-xs font-raleway text-white/40 italic">/ night</span></p>
                            </div>
                            <ChevronRight size={24} className="text-accent" />
                        </div>
                        
                        <div className="flex justify-between items-end group cursor-pointer hover:translate-x-1 transition-transform">
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-accent mb-2 font-bold">Suite Room</p>
                                <p className="text-3xl font-cinzel text-white">₹2,800 <span className="text-xs font-raleway text-white/40 italic">/ night</span></p>
                            </div>
                            <ChevronRight size={24} className="text-accent" />
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    </div>
);

const BookingBar = () => (
    <div id="booking" className="container mx-auto px-6 relative z-30 -mt-16">
        <div className="bg-primary rounded-xl shadow-[0_25px_60px_rgba(0,0,0,0.5)] border border-accent/20 p-8 grid grid-cols-1 md:grid-cols-5 gap-8 items-end">
            <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest text-accent/60 font-bold flex items-center gap-2">
                    <Calendar size={12} /> Check-In / Out
                </label>
                <div className="relative">
                    <input type="date" className="w-full bg-surface/5 border-b-2 border-accent/20 focus:border-accent p-3 text-white outline-none rounded-t transition-all font-raleway" />
                </div>
            </div>
            
            <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest text-accent font-bold flex items-center gap-2">
                    <Calendar size={12} /> Check-Out
                </label>
                <div className="relative">
                    <input type="date" className="w-full bg-surface/5 border-b-2 border-accent/20 focus:border-accent p-3 text-white outline-none rounded-t transition-all font-raleway" />
                </div>
            </div>
            
            <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest text-accent/60 font-bold flex items-center gap-2">
                    <Wind size={12} /> Room Type
                </label>
                <select className="w-full bg-surface/5 border-b-2 border-accent/20 focus:border-accent p-3 text-white/90 outline-none rounded-t transition-all font-raleway appearance-none cursor-pointer">
                    <option className="bg-primary">Deluxe Room</option>
                    <option className="bg-primary">Suite Room</option>
                    <option className="bg-primary">Banquet Enquiry</option>
                </select>
            </div>
            
            <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest text-accent font-bold flex items-center gap-2">
                    <Users size={12} /> Guests
                </label>
                <input type="number" placeholder="2 Adults" className="w-full bg-surface/5 border-b-2 border-accent/20 focus:border-accent p-3 text-white outline-none rounded-t transition-all font-raleway" />
            </div>
            
            <Link to="/rooms" className="w-full">
                <button className="btn-gold !w-full !rounded-md shadow-xl py-4 text-xs tracking-[0.2em]">
                    Check Availability
                </button>
            </Link>
        </div>
    </div>
);

const RoomsSection = () => {
    const rooms = [
        {
            title: "Deluxe Room",
            price: "1,800",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9ldlevJrQhVVd8Gkh2jukYIuQ9RcSUJXjrD5-JoDVugh08VjtjKF9kO_p9UUgkaFGw8UKVj6d4sb3xgeRH9ZOQR5AoMjtjoIsBgzE-3UgktmoJQWWZSD6REigOKji83WPqCp2Ag_BfC5_c2GDWpb12URM3f3HiLXQgVqhMf_HB7cQTaknZU34gCDmkvYeE-_52_TLWm5p0UlVJ5ju0O7esvh6rKLf_D0AvI2uRG_StDA7e2lrER2mauzLNkOBnTYBmqHZALJrWbU8",
            desc: "Elegant minimalist design featuring premium queen-size bedding and city views.",
            amenities: [<Wifi />, <Tv />, <Wind />],
            size: "180 sq.ft"
        },
        {
            title: "Suite Room",
            price: "2,800",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA2gqspaL07u5Oi8fo5ZA_DScr_zHHleNu18O9M9uyfySCLg0H1FWrLaCmbFw_Bxjzu51DEnlDbgx8D3Whktwlcl_T-xTpKMitOWvGVPDhpDPOYhxJmi9XZowZh-Vm27yBblkJUl4lQmeyrDPFCHVfBU1cgjFkzFGCj3VnxUS_8J5xFbNUls_yE2ssYxg_5GwNQPiJIkn5ClMLUPS0QtAfg8zi3EoBMdUkIUvEZ5HQtL-4kiRZ2uWZOL64MUnAt7fUqXmJ8hD5Rc7Gb",
            desc: "Our premium experience featuring a standalone bathtub, separate living area, and king bedding.",
            amenities: [<Coffee />, <Wind />, <Star />],
            size: "180 sq.ft",
            featured: true
        },
        {
            title: "Banquet Hall",
            price: "On Request",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcoeOwuj_aQO5VKegFb-pC7s_Crb1RBbrbjsSXq1hZ74dXwLw7cpExhOQCdzelBkgSid_onBMm__LEGKcRo0ZSU8hbogW7lCC0U_RTqTtL62Qig4AdBYIKWJ2fqFDpeQbimVBHc7WMCKdOdec_HbJit6QydcDfIGsJV_Hil5hGnw8pc4j7eBR4-aoRiUEZ3qUxh53teiOqeek5wZMqBix52lA-mLUY-gescCM-9QP7f33TvIMjem6_W1N76D-BRPJO8_1isi6yy3y-",
            desc: "Spacious hall perfect for corporate events, weddings, and grand celebrations.",
            amenities: [<Users />, <Shield />, <Clock />],
            size: "Grand Space"
        }
    ];

    return (
        <section id="rooms" className="py-24 container mx-auto px-6">
            <div className="text-center mb-16 space-y-4">
                <p className="font-raleway text-accent uppercase tracking-[0.4em] text-xs font-bold">The Collection</p>
                <h2 className="font-cinzel text-4xl md:text-5xl font-bold">Curated Accommodations</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {rooms.map((room, idx) => (
                    <div key={idx} className={cn(
                        "group bg-surface rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-black/5",
                        room.featured && "md:-mt-4 border-accent/20 ring-1 ring-accent/10 shadow-xl"
                    )}>
                        <div className="relative h-[400px] overflow-hidden">
                            <img src={room.image} alt={room.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute top-6 left-6 bg-primary text-accent px-4 py-1 text-[10px] uppercase tracking-widest font-bold rounded-full border border-accent/20">
                                {room.size}
                            </div>
                            <div className="absolute bottom-6 right-6 bg-accent text-primary px-5 py-2 font-cinzel font-bold text-lg shadow-xl">
                                ₹{room.price}
                            </div>
                        </div>
                        <div className="p-8 space-y-6">
                            <h3 className="font-cinzel text-2xl font-bold group-hover:text-accent transition-colors">{room.title}</h3>
                            <p className="text-primary/70 text-sm leading-relaxed font-raleway">
                                {room.desc}
                            </p>
                            <div className="flex gap-4 border-t border-black/5 pt-6">
                                {room.amenities.map((item, i) => (
                                    <div key={i} className="text-accent/60">
                                        {React.cloneElement(item as React.ReactElement, { size: 18 })}
                                    </div>
                                ))}
                            </div>
                            <Link to="/rooms" className="w-full">
                                <button className="w-full py-4 border border-primary/10 hover:border-accent hover:bg-accent hover:text-primary transition-all duration-300 uppercase tracking-[0.2em] font-bold text-[10px] mt-4">
                                    Book This Room
                                </button>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

const AmenitiesGrid = () => {
    const amenities = [
        { icon: <Wifi />, name: "High Speed WiFi" },
        { icon: <Wind />, name: "Central AC" },
        { icon: <Tv />, name: "Smart TV" },
        { icon: <Coffee />, name: "Aditya Fine Dine" },
        { icon: <Shield />, name: "24/7 Security" },
        { icon: <Clock />, name: "Room Service" },
        { icon: <Car />, name: "Free Parking" },
        { icon: <Users />, name: "Couple Friendly" },
    ];

    return (
        <section className="bg-primary py-24 border-y border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
                    <div className="space-y-4">
                        <p className="font-raleway text-accent uppercase tracking-[0.4em] text-xs font-bold">Refined Comforts</p>
                        <h2 className="font-cinzel text-3xl md:text-5xl text-white font-bold leading-tight">
                            Designed for the <br /> Modern Traveler
                        </h2>
                    </div>
                    <Link to="/rooms">
                        <button 
                            onClick={() => document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' })}
                            className="btn-gold"
                        >
                            Enquire for Event
                        </button>
                    </Link>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
                    {amenities.map((item, idx) => (
                        <div key={idx} className="bg-primary p-12 flex flex-col items-center justify-center text-center gap-6 group hover:bg-accent/5 transition-all duration-500">
                            <div className="text-accent group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                                {React.cloneElement(item.icon as React.ReactElement, { size: 36 })}
                            </div>
                            <span className="text-white font-raleway text-sm uppercase tracking-widest font-bold opacity-70 group-hover:opacity-100">
                                {item.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const DiningBanquetSection = () => (
    <section id="dining" className="py-24 bg-surface relative overflow-hidden">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
            <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative z-10">
                    <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkP5r-0yVqJehDKBqeWQWj_07cViIwrug9ZNSsCYepWdRYyXZw4Kl-btoDCCGLMiui7M8fcgxo5J7I_cUzkfy4VrO8n3OMouNuVicImQJqKpRldyYYhreodo2_eLr_gq3vCQhBUD6V7HJeMjidbMH1JySKoiI2we3PcCTJ2dJOei2zOxtrOfAJFpi9uSp2nfCnwnC1tN76d9j9cKVdUbCAGMMpTmrt388q4m-IVUsHb-lhW14vOEYPoAPUT-oO84BW-QM19I40P1yi" 
                        alt="Aditya Fine Dine"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="absolute -bottom-10 -right-10 w-64 bg-white p-8 rounded-xl shadow-2xl border border-black/5 hidden lg:block z-20">
                    <h4 className="font-cinzel text-accent font-bold mb-2">Signature Dining</h4>
                    <p className="text-xs text-primary/60 font-raleway leading-relaxed">
                        Expericnce global flavors crafted with local passion. Daily 11 AM - 11 PM.
                    </p>
                </div>
                <div className="absolute -top-10 -left-10 w-40 h-40 border-2 border-accent/20 rounded-full z-0 animate-pulse"></div>
            </div>

            <div className="space-y-10">
                <div className="space-y-4">
                    <p className="font-raleway text-accent uppercase tracking-[0.4em] text-xs font-bold">Taste of Eminence</p>
                    <h2 className="font-cinzel text-4xl md:text-6xl font-bold leading-tight">
                        Epicurean Mastery <br /> & Grand Events
                    </h2>
                </div>
                
                <p className="text-primary/70 font-raleway text-lg leading-relaxed max-w-lg">
                    Aditya Fine Dine & Bar offers a sophisticated culinary journey, while our majestic Banquet Hall serves as the perfect backdrop for your most cherished memories.
                </p>

                <div className="grid grid-cols-2 gap-10 pt-6">
                    <div className="space-y-2">
                        <span className="text-[10px] uppercase tracking-widest text-accent font-bold">Fine Dining Bar</span>
                        <p className="font-cinzel text-xl font-bold">Daily 11 AM - 11 PM</p>
                    </div>
                    <div className="space-y-2">
                        <span className="text-[10px] uppercase tracking-widest text-accent font-bold">Banquet Hall</span>
                        <p className="font-cinzel text-xl font-bold">200+ Guest Capacity</p>
                    </div>
                </div>

                <div className="flex gap-4 pt-6">
                    <Link to="/dining">
                        <button className="btn-plum px-10">Explore Menu</button>
                    </Link>
                    <Link to="/banquet">
                        <button className="px-10 py-3 border border-primary/10 hover:border-accent hover:text-accent transition-all duration-300 rounded uppercase tracking-widest font-bold text-xs">
                            Book Event
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    </section>
);

const LocationSection = () => (
    <section id="location" className="py-24 bg-white">
        <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-5 gap-16 items-center">
                <div className="md:col-span-2 space-y-10">
                    <div className="space-y-4">
                        <p className="font-raleway text-accent uppercase tracking-[0.4em] text-xs font-bold">Prime Location</p>
                        <h2 className="font-cinzel text-4xl md:text-5xl font-bold">In the Heart of <br /> Vasai East</h2>
                    </div>
                    
                    <div className="space-y-8 font-raleway">
                        <div className="flex gap-6">
                            <div className="p-3 bg-accent/10 rounded-full text-accent h-fit">
                                <Star fill="currentColor" size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-primary uppercase text-xs tracking-widest mb-1">Address</h4>
                                <p className="text-primary/60 text-sm">Opp. Platform No. 7, Station Rd, Vasai East, MH 401208</p>
                            </div>
                        </div>
                        <div className="flex gap-6">
                            <div className="p-3 bg-accent/10 rounded-full text-accent h-fit">
                                <Clock size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-primary uppercase text-xs tracking-widest mb-1">Proximity</h4>
                                <p className="text-primary/60 text-sm">5 Min Walk from Vasai East Railway Station</p>
                            </div>
                        </div>
                    </div>

                    <a 
                        href="https://www.google.com/maps/search/?api=1&query=Aditya+Residency+Vasai+East" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block"
                    >
                        <button className="btn-plum !bg-[#1A1226]">Open in Google Maps</button>
                    </a>
                </div>

                <div className="md:col-span-3 aspect-video md:aspect-[16/10] bg-surface rounded-2xl overflow-hidden shadow-2xl relative group border border-black/5">
                    <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCO83XZZSzjkaFuGQQK1XJSj3mmqlMBX_EtfmOajtDJDT2v1TI7O80aed92VAti99Z4PA_lpx9EPujFIpeljSkomzoBAaufQQmDskpnC6pVR6Wwc7VlR6Fx0u-BAkcBMbfIg-w--ZzFgyEJ_gvE6vFF7gPmm6LDb6BI5HGt5q9cUWqppMkBPfEwiTv0sLbTuWsbqZ4vC0Tbb0uueQWjBm-Gwmz6Dkt9t-aH9-xmCPTVPgFTj7Zqf1LHhMs0xTvvvAZPzi9h3Yw4q0-r" 
                        alt="Location Map"
                        className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-[2s]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-accent p-4 rounded-full shadow-[0_0_50px_rgba(212,175,55,0.6)] animate-bounce">
                             <Star fill="white" className="text-white w-full h-full" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const ReviewsSection = () => {
    const reviews = [
        { name: "Rohan Mehta", stars: 5, text: "Best luxury stay in Vasai East. The rooms are surprisingly premium for the price. Excellent service at the desk." },
        { name: "Sneha Gupta", stars: 5, text: "Extremely convenient location right next to the station. The Aditya Fine Dine restaurant is a must-visit!" },
        { name: "Aniket Desai", stars: 4, text: "The Suite Room with the bathtub is just spectacular. Perfect for a staycation near Mumbai." }
    ];

    return (
        <section className="py-24 bg-primary overflow-hidden relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16 space-y-4">
                    <p className="font-raleway text-accent uppercase tracking-[0.4em] text-xs font-bold">What Guests Say</p>
                    <h2 className="font-cinzel text-4xl text-white font-bold opacity-90 italic">The Guest Experience</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                    {reviews.map((rev, idx) => (
                        <div key={idx} className="bg-white/5 backdrop-blur-md p-10 rounded-xl border border-white/5 hover:border-accent/30 transition-all duration-300">
                             <div className="flex gap-1 text-accent mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill={i < rev.stars ? "currentColor" : "none"} strokeWidth={1} />
                                ))}
                            </div>
                            <p className="text-white/70 italic text-lg font-raleway leading-relaxed mb-8">"{rev.text}"</p>
                            <span className="font-cinzel text-white text-sm uppercase tracking-widest font-bold">— {rev.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const CTASection = () => (
    <section className="py-24 bg-light">
        <div className="container mx-auto px-6">
            <div className="bg-primary p-16 md:p-24 rounded-3xl text-center space-y-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
                
                <h2 className="font-cinzel text-4xl md:text-7xl text-white font-bold max-w-4xl mx-auto leading-tight relative z-10">
                    Experience Luxury <br /> in Vasai East
                </h2>
                <p className="text-white/60 font-raleway text-lg max-w-xl mx-auto relative z-10">
                    Whether for business or leisure, Aditya Residency offers the perfect blend of comfort, elegance, and service.
                </p>
                <div className="flex flex-col md:flex-row gap-8 justify-center items-center relative z-10">
                    <Link to="/rooms">
                        <button className="btn-gold !w-full md:!w-auto mt-8">Book Your Stay Now</button>
                    </Link>
                    <a href="tel:+919623330088" className="flex items-center gap-4 text-white hover:text-accent transition-colors cursor-pointer">
                        <Phone size={24} className="text-accent" />
                        <span className="font-cinzel text-xl font-bold tracking-widest">+91 96233 30088</span>
                    </a>
                </div>
            </div>
        </div>
    </section>
);

export default Home;
