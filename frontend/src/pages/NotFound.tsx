import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronLeft } from 'lucide-react';

const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-primary overflow-hidden relative">
            {/* Background Decorative */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="text-center relative z-10 space-y-10">
                <div className="relative inline-block">
                    <h1 className="font-cinzel text-[180px] md:text-[240px] font-bold text-white/5 leading-none">404</h1>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-cinzel text-5xl md:text-7xl font-bold text-accent tracking-[1em] mr-[-1em]">LOST</span>
                    </div>
                </div>

                <div className="space-y-4">
                    <h2 className="font-cinzel text-3xl md:text-4xl text-white font-bold uppercase tracking-widest">Page Not Found</h2>
                    <p className="text-white/40 font-raleway text-lg max-w-md mx-auto">
                        The elegance you seek exists, but not at this location. Allow us to guide you back to our sanctuary.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-6 justify-center pt-8">
                    <Link to="/" className="btn-gold flex items-center justify-center gap-3">
                        <Home size={18} /> Return to Home
                    </Link>
                    <button 
                        onClick={() => window.history.back()}
                        className="px-10 py-4 border border-white/20 hover:border-accent text-white hover:text-accent font-bold uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-3"
                    >
                        <ChevronLeft size={18} /> Go Back
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
