import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const FloatingWhatsApp = () => {
    const whatsappUrl = "https://wa.me/919623330088";

    return (
        <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[100] group">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative bg-[#25D366] text-white p-4 rounded-full shadow-[0_10px_40px_rgba(37,211,102,0.4)] flex items-center justify-center cursor-pointer transition-all duration-300"
            >
                <a 
                    href={whatsappUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 group"
                >
                    <MessageCircle fill="currentColor" size={28} />
                    <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-raleway text-sm font-bold uppercase tracking-widest whitespace-nowrap">
                        Book via WhatsApp
                    </span>
                </a>
            </motion.div>
        </div>
    );
};

export default FloatingWhatsApp;
