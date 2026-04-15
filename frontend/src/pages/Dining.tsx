import React from 'react';
import { motion } from 'framer-motion';
import { Wine, Utensils, Star, Clock, Beer, ChevronRight } from 'lucide-react';
import { cn } from '../utils/cn';

const Dining = () => {
    return (
        <div className="pt-28">
            {/* Hero Section */}
            <div className="relative h-[60vh] min-h-[500px] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkP5r-0yVqJehDKBqeWQWj_07cViIwrug9ZNSsCYepWdRYyXZw4Kl-btoDCCGLMiui7M8fcgxo5J7I_cUzkfy4VrO8n3OMouNuVicImQJqKpRldyYYhreodo2_eLr_gq3vCQhBUD6V7HJeMjidbMH1JySKoiI2we3PcCTJ2dJOei2zOxtrOfAJFpi9uSp2nfCnwnC1tN76d9j9cKVdUbCAGMMpTmrt388q4m-IVUsHb-lhW14vOEYPoAPUT-oO84BW-QM19I40P1yi" 
                        alt="Aditya Fine Dine"
                        className="w-full h-full object-cover scale-105"
                    />
                    <div className="absolute inset-0 bg-primary/80 backdrop-blur-[2px]"></div>
                </div>

                <div className="container mx-auto px-6 relative z-10 text-center space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className="font-raleway text-accent uppercase tracking-[0.5em] text-xs font-bold mb-4">Epicurean Delight</p>
                        <h1 className="font-cinzel text-5xl md:text-7xl lg:text-8xl text-white font-bold max-w-5xl mx-auto leading-tight">
                            Aditya <span className="text-accent italic">Fine Dine</span> & Bar
                        </h1>
                        <p className="text-white/60 font-raleway text-lg max-w-2xl mx-auto mt-8">
                            A culinary destination where heritage meets innovation, offering a sophisticated blend of flavors in a luxurious setting.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Restaurant Section */}
            <section className="py-24 container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-20 items-center">
                    <div className="space-y-10 order-2 md:order-1">
                        <div className="space-y-4">
                            <p className="font-raleway text-accent uppercase tracking-[0.4em] text-xs font-bold">Restaurant</p>
                            <h2 className="font-cinzel text-4xl md:text-5xl font-bold leading-tight">
                                A Symphony <br /> of Flavors
                            </h2>
                        </div>
                        
                        <p className="text-primary/70 font-raleway text-lg leading-relaxed">
                            Our master chefs curate a multi-cuisine menu that celebrates global culinary traditions while honoring the richness of Indian heritage. Every dish is a masterpiece of taste and presentation.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {[
                                { icon: <Utensils />, title: "Multi-Cuisine", desc: "Indian, Chinese, Continental" },
                                { icon: <Star />, title: "Signature Dishes", desc: "Chef's special selections" },
                                { icon: <Clock />, title: "Breakfast", desc: "Complimentary for guests" },
                                { icon: <Wine />, title: "Ambiance", desc: "Elegant candlelit setting" },
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="text-accent shrink-0">{React.cloneElement(item.icon as React.ReactElement, { size: 28 })}</div>
                                    <div>
                                        <h4 className="font-cinzel font-bold text-primary">{item.title}</h4>
                                        <p className="text-primary/40 text-xs font-raleway uppercase tracking-widest mt-1">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="btn-plum px-12 py-4 flex items-center gap-3">
                            Download Menu <ChevronRight size={18} />
                        </button>
                    </div>

                    <div className="relative order-1 md:order-2">
                        <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl skew-y-3 group hover:skew-y-0 transition-transform duration-700">
                             <img 
                                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000" 
                                alt="Fine Dining"
                                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-[2s]"
                            />
                        </div>
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl -z-10"></div>
                    </div>
                </div>
            </section>

            {/* Bar Section */}
            <section className="bg-primary py-24 border-y border-white/5 relative overflow-hidden">
                <div className="container mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
                    <div className="aspect-video md:aspect-square bg-white/5 rounded-2xl overflow-hidden relative shadow-inner group">
                        <img 
                            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000" 
                            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-1000 grayscale group-hover:grayscale-0"
                            alt="Bar"
                        />
                        <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                             <div className="space-y-4">
                                <Beer size={64} className="text-accent mx-auto mb-6" />
                                <h3 className="font-cinzel text-3xl font-bold text-white">The Indigo Lounge</h3>
                                <p className="text-white/40 text-sm font-raleway uppercase tracking-[0.3em]">Signature Cocktails & Spirits</p>
                             </div>
                        </div>
                    </div>

                    <div className="space-y-10 text-white">
                        <div className="space-y-4">
                            <p className="font-raleway text-accent uppercase tracking-[0.4em] text-xs font-bold">Bar & Lounge</p>
                            <h2 className="font-cinzel text-4xl md:text-5xl font-bold leading-tight">
                                Crafted Spirits <br /> & Global Wines
                            </h2>
                        </div>
                        
                        <p className="text-white/60 font-raleway text-lg leading-relaxed">
                            Unwind in our sophisticated bar and lounge. Whether you prefer a classic cocktail, a curated single malt, or a fine wine from our cellar, our mixologists craft the perfect pour for your mood.
                        </p>

                        <div className="space-y-6 pt-6">
                            <div className="flex justify-between items-end border-b border-white/10 pb-4 group cursor-pointer hover:border-accent transition-colors">
                                <span className="font-cinzel text-xl group-hover:text-accent transition-colors">Craft Cocktails</span>
                                <span className="text-accent font-bold">Menu</span>
                            </div>
                            <div className="flex justify-between items-end border-b border-white/10 pb-4 group cursor-pointer hover:border-accent transition-colors">
                                <span className="font-cinzel text-xl group-hover:text-accent transition-colors">Premium Malts</span>
                                <span className="text-accent font-bold">Library</span>
                            </div>
                            <div className="flex justify-between items-end border-b border-white/10 pb-4 group cursor-pointer hover:border-accent transition-colors">
                                <span className="font-cinzel text-xl group-hover:text-accent transition-colors">Wine Cellar</span>
                                <span className="text-accent font-bold">Vintages</span>
                            </div>
                        </div>

                        <button className="btn-gold !w-full md:!w-auto mt-8">Secure Table Reservation</button>
                    </div>
                </div>
            </section>

            {/* Banquet Section Preview */}
            <section className="py-24 bg-light overflow-hidden">
                <div className="container mx-auto px-6 text-center space-y-12">
                     <div className="space-y-4">
                        <p className="font-raleway text-accent uppercase tracking-[0.4em] text-xs font-bold">Events</p>
                        <h2 className="font-cinzel text-4xl md:text-6xl font-bold">Grand Banquet Hall</h2>
                    </div>
                    <p className="text-primary/70 font-raleway text-lg max-w-2xl mx-auto">
                        Host your weddings, corporate meetings, and social gatherings in our expansive, pillar-less banquet hall.
                    </p>
                    <div className="flex flex-col md:flex-row gap-6 justify-center">
                        <div className="px-10 py-4 bg-surface rounded-xl border border-primary/10 flex items-center gap-4">
                            <span className="font-cinzel text-2xl font-bold text-accent">200+</span>
                            <span className="text-[10px] uppercase tracking-widest font-bold opacity-60 text-left">Guest Capacity</span>
                        </div>
                        <div className="px-10 py-4 bg-surface rounded-xl border border-primary/10 flex items-center gap-4">
                            <span className="font-cinzel text-2xl font-bold text-accent">Full</span>
                            <span className="text-[10px] uppercase tracking-widest font-bold opacity-60 text-left">AV Support</span>
                        </div>
                        <div className="px-10 py-4 bg-surface rounded-xl border border-primary/10 flex items-center gap-4">
                            <span className="font-cinzel text-2xl font-bold text-accent">Yes</span>
                            <span className="text-[10px] uppercase tracking-widest font-bold opacity-60 text-left">Valet Parking</span>
                        </div>
                    </div>
                    <button className="btn-gold px-12 py-4 text-xs font-bold mt-8 uppercase tracking-widest">
                        Enquire for Banquet
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Dining;
