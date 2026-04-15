import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, ChevronRight, Globe, Share2, Smartphone, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

const Contact = () => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast.promise(
            new Promise((resolve) => setTimeout(resolve, 1500)),
            {
                loading: 'Sending message...',
                success: 'Message delivered! We will contact you shortly.',
                error: 'Could not send message.',
            }
        );
    };

    return (
        <div className="pt-28">
            {/* Contact Hero */}
            <section className="py-24 bg-primary text-white overflow-hidden relative">
                <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <p className="font-raleway text-accent uppercase tracking-[0.4em] text-xs font-bold mb-6">Get in Touch</p>
                        <h1 className="font-cinzel text-5xl md:text-7xl font-bold leading-tight mb-8">
                            We're Here <br /> <span className="text-accent italic">For You</span>
                        </h1>
                        <p className="text-white/60 font-raleway text-lg leading-relaxed max-w-lg mb-12">
                            Whether you're booking a stay, planning an event, or just have a few questions, our team is available 24/7 to assist you with refined hospitality.
                        </p>

                        <div className="grid grid-cols-1 gap-8">
                            {[
                                { icon: <Phone />, label: "Phone", val: "+91 96233 30088", sub: "24 Hours Assistant" },
                                { icon: <Mail />, label: "Email", val: "stay@adityaresidency.co.in", sub: "General Inquiries" },
                                { icon: <MapPin />, label: "Address", val: "Vasai East, MH 401208", sub: "Opp. Railway Station" },
                            ].map((item, i) => (
                                <div key={i} className="flex gap-6 group cursor-pointer">
                                    <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-300">
                                        {React.cloneElement(item.icon as React.ReactElement, { size: 24 })}
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] uppercase tracking-widest font-bold text-accent">{item.label}</p>
                                        <h4 className="font-cinzel text-xl font-bold group-hover:text-accent transition-colors">{item.val}</h4>
                                        <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest">{item.sub}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white p-12 rounded-3xl shadow-2xl relative"
                    >
                        <h3 className="font-cinzel text-3xl font-bold text-primary mb-2">Send a Message</h3>
                        <p className="text-primary/40 font-raleway text-sm mb-10 uppercase tracking-widest font-bold">Expect a reply within 4 hours</p>
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Full Name</label>
                                    <input required className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none text-primary font-raleway transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Email</label>
                                    <input required type="email" className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none text-primary font-raleway transition-all" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Phone Number</label>
                                <input required className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none text-primary font-raleway transition-all" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">How can we help?</label>
                                <textarea required className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none text-primary font-raleway transition-all h-32 resize-none" />
                            </div>
                            <button className="w-full btn-gold !py-5 flex items-center justify-center gap-3">
                                <Send size={18} /> Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>
                
                {/* Decorative Blur */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
            </section>

            {/* Map & Socials */}
            <section className="py-24">
                <div className="container mx-auto px-6 grid md:grid-cols-3 gap-12">
                    <div className="md:col-span-2 rounded-3xl overflow-hidden shadow-2xl h-[500px] border border-black/5">
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3763.54142646633!2d72.8338903149028!3d19.388836086910604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7a96053333333%3A0x3333333333333333!2sAditya%20Residency!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            loading="lazy"
                        ></iframe>
                    </div>

                    <div className="space-y-10">
                        <div className="bg-primary p-12 rounded-3xl text-white space-y-8">
                            <h3 className="font-cinzel text-2xl font-bold border-b border-white/10 pb-6 uppercase tracking-widest italic">Operating <br /> Hours</h3>
                            <div className="space-y-4 font-raleway">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="opacity-60">Hotel Desk</span>
                                    <span className="text-accent font-bold">24 Hours / 7 Days</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="opacity-60">Check-In</span>
                                    <span className="text-accent font-bold">12:00 PM onwards</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="opacity-60">Check-Out</span>
                                    <span className="text-accent font-bold">Until 11:00 AM</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="opacity-60">Fine Dine</span>
                                    <span className="text-accent font-bold">11:00 AM - 11:00 PM</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-12 bg-surface rounded-3xl space-y-8 border border-black/5">
                             <h3 className="font-cinzel text-xl font-bold uppercase tracking-widest text-primary">Connect With Us</h3>
                             <div className="flex gap-4">
                                {[
                                    { icon: <Globe />, href: "http://adityaresidency.co.in" },
                                    { icon: <Share2 />, href: "#" },
                                    { icon: <Smartphone />, href: "#" },
                                    { icon: <ShieldCheck />, href: "#" },
                                ].map((item, i) => (
                                    <a 
                                        key={i} 
                                        href={item.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="w-14 h-14 bg-white border border-black/5 rounded-2xl flex items-center justify-center text-primary hover:bg-accent hover:text-primary transition-all duration-300 shadow-sm"
                                    >
                                        {React.cloneElement(item.icon as React.ReactElement, { size: 20 })}
                                    </a>
                                ))}
                             </div>
                             <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-primary/40 leading-relaxed">
                                Share your experience with #AdityaResidency and get featured on our page.
                             </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
