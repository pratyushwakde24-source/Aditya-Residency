import React from 'react';
import { motion } from 'framer-motion';
import { Users, Shield, Clock, MapPin, ChevronRight, MessageSquare, Star, Wind } from 'lucide-react';
import { cn } from '../utils/cn';
import toast from 'react-hot-toast';

const Banquet = () => {
    return (
        <div className="pt-28">
            {/* Banquet Hero */}
            <div className="bg-primary/5 py-24 relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <p className="font-raleway text-accent uppercase tracking-[0.4em] text-xs font-bold">Event Excellence</p>
                            <h1 className="font-cinzel text-5xl md:text-7xl font-bold leading-tight">
                                Majestic <br /> <span className="text-accent italic">Banquet Hall</span>
                            </h1>
                        </div>
                        <p className="text-primary/70 font-raleway text-lg leading-relaxed">
                            A seamless fusion of space, sophistication, and service. Our pillar-less banquet hall is the perfect canvas for your milestone celebrations and high-stakes corporate gatherings.
                        </p>
                        <div className="flex flex-wrap gap-8 py-6">
                            {[
                                { title: "200+", label: "Seats" },
                                { title: "Pillar-less", label: "Design" },
                                { title: "4.5★", label: "Rating" },
                                { title: "Full", label: "AV Setup" },
                            ].map((item, i) => (
                                <div key={i} className="flex flex-col">
                                    <span className="text-2xl font-cinzel text-accent font-bold">{item.title}</span>
                                    <span className="text-[10px] uppercase tracking-widest text-primary/40 font-bold">{item.label}</span>
                                </div>
                            ))}
                        </div>
                        <button className="btn-gold">Enquire for Event</button>
                    </div>

                    <div className="relative group">
                        <div className="aspect-square bg-white rounded-3xl overflow-hidden shadow-2xl skew-x-2 group-hover:skew-x-0 transition-all duration-700">
                             <img 
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcoeOwuj_aQO5VKegFb-pC7s_Crb1RBbrbjsSXq1hZ74dXwLw7cpExhOQCdzelBkgSid_onBMm__LEGKcRo0ZSU8hbogW7lCC0U_RTqTtL62Qig4AdBYIKWJ2fqFDpeQbimVBHc7WMCKdOdec_HbJit6QydcDfIGsJV_Hil5hGnw8pc4j7eBR4-aoRiUEZ3qUxh53teiOqeek5wZMqBix52lA-mLUY-gescCM-9QP7f33TvIMjem6_W1N76D-BRPJO8_1isi6yy3y-" 
                                alt="Banquet Hall"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                            />
                        </div>
                        <div className="absolute inset-0 border-2 border-accent/20 rounded-3xl -translate-x-6 translate-y-6 -z-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700"></div>
                    </div>
                </div>
            </div>

            {/* Event Types Grid */}
            <section className="py-24 container mx-auto px-6">
                 <div className="text-center mb-16 space-y-4">
                    <p className="font-raleway text-accent uppercase tracking-[0.4em] text-xs font-bold">Versatile Space</p>
                    <h2 className="font-cinzel text-4xl font-bold">Ideal for Every Occasion</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                     {[
                        { title: "Weddings", desc: "Celebrate your love in an opulent setting designed for grand arrivals and memorable vows.", icon: <Star /> },
                        { title: "Corporate", desc: "High-speed WiFi, modern AV setup, and tailored catering for your meetings and seminars.", icon: <Shield /> },
                        { title: "Parties", desc: "Birthdays, anniversaries, and social mixers come alive with our gourmet menu and sound system.", icon: <Users /> },
                        { title: "Seminars", desc: "Spacious seating arrangements and crystal-clear acoustics for engaging presentations.", icon: <MessageSquare /> },
                     ].map((type, i) => (
                        <div key={i} className="bg-surface p-10 rounded-2xl border border-black/5 hover:border-accent/40 shadow-sm hover:shadow-xl transition-all duration-300 group">
                            <div className="text-accent mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">{React.cloneElement(type.icon as React.ReactElement, { size: 36 })}</div>
                            <h3 className="font-cinzel text-xl font-bold text-primary mb-4">{type.title}</h3>
                            <p className="text-primary/60 text-sm leading-relaxed font-raleway">{type.desc}</p>
                        </div>
                     ))}
                </div>
            </section>

            {/* Booking Form Section */}
            <section className="py-24 bg-primary relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-20 items-center">
                    <div className="space-y-8 text-white">
                        <div className="space-y-4">
                            <p className="font-raleway text-accent uppercase tracking-[0.4em] text-xs font-bold font-bold">Enquiry</p>
                            <h2 className="font-cinzel text-4xl md:text-5xl font-bold leading-tight italic">
                                Plan Your Next <br /> Success with Us
                            </h2>
                        </div>
                        <p className="text-white/60 font-raleway text-lg leading-relaxed font-raleway">
                            Tell us about your event and our dedicated planning team will get back to you with a customized proposal within 24 hours.
                        </p>
                        <div className="space-y-6 pt-6 font-raleway">
                            <div className="flex items-center gap-6">
                                <div className="p-3 bg-accent/20 rounded-full text-accent h-fit">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-1">Response Time</h4>
                                    <p className="text-white/40 text-sm">Within 12-24 Business Hours</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="p-3 bg-accent/20 rounded-full text-accent h-fit">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-1">Site Visit</h4>
                                    <p className="text-white/40 text-sm">Everyday 11 AM - 8 PM</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-12 rounded-3xl shadow-2xl relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 -z-10"></div>
                        <BanquetEnquiryForm />
                    </div>
                </div>

                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 -z-0"></div>
            </section>
        </div>
    );
};

const BanquetEnquiryForm = () => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("Enquiry sent! Our events team will reach out shortly.", {
            duration: 5000,
            icon: '🎊',
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Full Name</label>
                        <input required className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none font-raleway transition-all" placeholder="Johnathan Doe" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Phone Number</label>
                        <input required className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none font-raleway transition-all" placeholder="+91 00000 00000" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Event Type</label>
                    <select required className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none font-raleway transition-all appearance-none">
                        <option>Wedding Celebration</option>
                        <option>Corporate Seminar</option>
                        <option>Birthday / Anniversary</option>
                        <option>Exhibition / Fair</option>
                        <option>Social Meetup</option>
                    </select>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Event Date</label>
                        <input required type="date" className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none font-raleway transition-all" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Expected Guests</label>
                        <input required type="number" placeholder="e.g. 150" className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none font-raleway transition-all" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Additional Requirements</label>
                    <textarea className="w-full bg-surface p-4 rounded border-b border-primary/10 focus:border-accent outline-none font-raleway transition-all h-24" placeholder="Mention AV setup, specific cuisine, floral etc." />
                </div>
            </div>

            <button type="submit" className="w-full btn-gold !py-5 flex items-center justify-center gap-3">
                Send Enquiry Details
                <ChevronRight size={18} />
            </button>
        </form>
    );
};

export default Banquet;
