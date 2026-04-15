import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, Tv, Wind, Coffee, Star, Square, Users, ShieldCheck, ChevronRight, X } from 'lucide-react';
import { cn } from '../utils/cn';
import toast from 'react-hot-toast';

const Rooms = () => {
    const [filter, setFilter] = useState('All');
    const [selectedRoom, setSelectedRoom] = useState<any>(null);

    const rooms = [
        {
            id: 'deluxe-1',
            type: 'Deluxe',
            title: "Deluxe Single/Double Room",
            price: 1800,
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9ldlevJrQhVVd8Gkh2jukYIuQ9RcSUJXjrD5-JoDVugh08VjtjKF9kO_p9UUgkaFGw8UKVj6d4sb3xgeRH9ZOQR5AoMjtjoIsBgzE-3UgktmoJQWWZSD6REigOKji83WPqCp2Ag_BfC5_c2GDWpb12URM3f3HiLXQgVqhMf_HB7cQTaknZU34gCDmkvYeE-_52_TLWm5p0UlVJ5ju0O7esvh6rKLf_D0AvI2uRG_StDA7e2lrER2mauzLNkOBnTYBmqHZALJrWbU8",
            desc: "Designed for the modern professional, our Deluxe rooms blend functionality with understated luxury.",
            amenities: ["WiFi", "Smart TV", "Central AC", "Room Service"],
            size: "180 sq.ft",
            capacity: "2 Adults + 1 Child"
        },
        {
            id: 'suite-1',
            type: 'Suite',
            title: "Executive Suite",
            price: 2800,
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA2gqspaL07u5Oi8fo5ZA_DScr_zHHleNu18O9M9uyfySCLg0H1FWrLaCmbFw_Bxjzu51DEnlDbgx8D3Whktwlcl_T-xTpKMitOWvGVPDhpDPOYhxJmi9XZowZh-Vm27yBblkJUl4lQmeyrDPFCHVfBU1cgjFkzFGCj3VnxUS_8J5xFbNUls_yE2ssYxg_5GwNQPiJIkn5ClMLUPS0QtAfg8zi3EoBMdUkIUvEZ5HQtL-4kiRZ2uWZOL64MUnAt7fUqXmJ8hD5Rc7Gb",
            desc: "Our most opulent offering, featuring separate living quarters, a king-sized bed, and premium bath amenities.",
            amenities: ["Bathtub", "WiFi", "Mini Bar", "King Bed", "24/7 Security"],
            size: "180 sq.ft",
            capacity: "2 Adults + 2 Children"
        }
    ];

    const filteredRooms = filter === 'All' ? rooms : rooms.filter(r => r.type === filter);

    return (
        <div className="pt-28 pb-20">
            {/* Header */}
            <div className="bg-primary py-20 mb-20 text-center relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10 space-y-4">
                    <p className="font-raleway text-accent uppercase tracking-[0.4em] text-xs font-bold">The Stay Experience</p>
                    <h1 className="font-cinzel text-5xl md:text-7xl text-white font-bold leading-tight">
                        Rooms & <span className="text-accent italic">Suites</span>
                    </h1>
                </div>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-6">
                {/* Filters */}
                <div className="flex justify-center gap-6 mb-16">
                    {['All', 'Deluxe', 'Suite'].map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={cn(
                                "px-8 py-2 rounded-full font-cinzel text-sm uppercase tracking-widest transition-all duration-300 border",
                                filter === cat ? "bg-accent border-accent text-primary font-bold shadow-lg scale-105" : "border-primary/20 text-primary/60 hover:border-accent hover:text-accent"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 gap-20">
                    {filteredRooms.map((room) => (
                        <motion.div 
                            layout
                            key={room.id}
                            className="grid md:grid-cols-2 gap-12 items-center group"
                        >
                            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                                <img src={room.image} alt={room.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" />
                                <div className="absolute top-8 left-8 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded text-white flex flex-col items-center">
                                    <span className="text-2xl font-cinzel font-bold">₹{room.price}</span>
                                    <span className="text-[10px] uppercase tracking-widest opacity-60">Per Night</span>
                                </div>
                            </div>

                            <div className="space-y-8">
                                <div className="space-y-4">
                                    <h3 className="font-cinzel text-3xl md:text-4xl font-bold text-primary group-hover:text-accent transition-colors">
                                        {room.title}
                                    </h3>
                                    <div className="flex gap-6 text-primary/40 text-xs font-bold uppercase tracking-widest border-b border-primary/10 pb-4">
                                        <span className="flex items-center gap-2"><Square size={14} /> {room.size}</span>
                                        <span className="flex items-center gap-2"><Users size={14} /> {room.capacity}</span>
                                    </div>
                                </div>

                                <p className="text-primary/70 font-raleway text-lg leading-relaxed">{room.desc}</p>

                                <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                                    {room.amenities.map(amen => (
                                        <div key={amen} className="flex items-center gap-3 text-sm text-primary/60">
                                            <div className="w-2 h-2 rounded-full bg-accent"></div>
                                            {amen}
                                        </div>
                                    ))}
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button 
                                        onClick={() => setSelectedRoom(room)}
                                        className="btn-plum !bg-primary flex-1 py-4"
                                    >
                                        Book This Room
                                    </button>
                                    <button className="flex items-center justify-center w-16 h-16 border border-primary/20 rounded-md hover:bg-accent/10 hover:border-accent transition-all duration-300 text-accent">
                                        <Star fill="currentColor" size={24} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Booking Modal */}
            <AnimatePresence>
                {selectedRoom && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-primary/95 backdrop-blur-sm"
                            onClick={() => setSelectedRoom(null)}
                        />
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-white w-full max-w-4xl relative z-10 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-[90vh] md:h-auto overflow-y-auto"
                        >
                            {/* Form Side */}
                            <div className="p-10 flex-1 space-y-8">
                                <div className="flex justify-between items-start">
                                    <div className="space-y-1">
                                        <h4 className="font-cinzel text-accent uppercase tracking-widest text-xs font-bold">Reservation</h4>
                                        <h2 className="font-cinzel text-3xl font-bold text-primary">Stay Details</h2>
                                    </div>
                                    <button onClick={() => setSelectedRoom(null)} className="p-2 hover:bg-black/5 rounded-full transition-colors">
                                        <X size={24} className="text-primary/40" />
                                    </button>
                                </div>

                                <BookingForm roomType={selectedRoom.title} onClose={() => setSelectedRoom(null)} />
                                
                                <div className="flex items-center gap-4 p-4 bg-accent/5 rounded-lg border border-accent/20">
                                    <ShieldCheck className="text-accent" />
                                    <p className="text-xs text-primary/60 leading-tight">
                                        Your details are secure. We respect your privacy and provide 24/7 guest support.
                                    </p>
                                </div>
                            </div>

                            {/* Info Side */}
                            <div className="md:w-[350px] bg-surface p-10 space-y-8 border-l border-black/5">
                                <div className="rounded-xl overflow-hidden h-48 shadow-lg">
                                    <img src={selectedRoom.image} className="w-full h-full object-cover" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="font-cinzel text-xl font-bold">{selectedRoom.title}</h3>
                                    <div className="space-y-2 text-sm text-primary/60 border-t border-black/5 pt-4">
                                        <div className="flex justify-between">
                                            <span>Price / Night</span>
                                            <span className="text-primary font-bold">₹{selectedRoom.price}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Room Size</span>
                                            <span>{selectedRoom.size}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>GST (12%)</span>
                                            <span>₹{(selectedRoom.price * 0.12).toFixed(0)}</span>
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t-2 border-accent/20 flex justify-between items-end">
                                        <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">Total Est.</span>
                                        <span className="text-2xl font-cinzel font-bold text-accent">₹{(selectedRoom.price * 1.12).toFixed(0)}</span>
                                    </div>
                                </div>
                                
                                <div className="space-y-2 pt-4">
                                    <p className="text-[10px] uppercase tracking-widest font-bold text-accent">Policy</p>
                                    <p className="text-[10px] text-primary/40 leading-relaxed uppercase">
                                        * Check-in: 12:00 PM<br />
                                        * Check-out: 11:00 AM<br />
                                        * Free cancellation 24h before
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

const BookingForm = ({ roomType, onClose }: { roomType: string, onClose: () => void }) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("Reservation request sent! We'll call you shortly.", {
            duration: 5000,
            icon: '🏨',
        });
        onClose();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Full Name</label>
                    <input required className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none font-raleway transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Phone Number</label>
                    <input required className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none font-raleway transition-all" placeholder="+91 00000 00000" />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Email Address</label>
                    <input required type="email" className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none font-raleway transition-all" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Guests</label>
                    <input required type="number" defaultValue={2} className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none font-raleway transition-all" />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Check-In</label>
                    <input required type="date" className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none font-raleway transition-all" />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Check-Out</label>
                    <input required type="date" className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none font-raleway transition-all" />
                </div>
            </div>
            
            <div className="space-y-2">
                 <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Special Requests</label>
                 <textarea className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none font-raleway transition-all h-24" placeholder="Optional: Early arrival, allergies, extra pillow etc." />
            </div>

            <button type="submit" className="w-full btn-gold !py-5 flex items-center justify-center gap-3">
                Confirm Reservation Request
                <ChevronRight size={20} />
            </button>
        </form>
    );
}

export default Rooms;
