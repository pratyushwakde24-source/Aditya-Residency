import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminLogin = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const promise = new Promise((resolve) => setTimeout(resolve, 1500));
        
        toast.promise(promise, {
            loading: 'Authenticating...',
            success: 'Access Granted!',
            error: 'Invalid Credentials',
        });

        await promise;
        setLoading(false);
        navigate('/admin/dashboard');
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-light">
            <div className="absolute inset-0 bg-primary/95 -z-10"></div>
            
            <div className="w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl relative">
                <div className="absolute top-0 right-0 w-40 h-40 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                
                <div className="p-12 space-y-10">
                    <div className="text-center space-y-4">
                        <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-6">
                            <ShieldCheck size={32} />
                        </div>
                        <h1 className="font-cinzel text-3xl font-bold tracking-widest text-primary">Master Access</h1>
                        <p className="font-raleway text-primary/40 text-xs font-bold uppercase tracking-widest">Aditya Residency Management</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                             <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Username</label>
                             <div className="relative">
                                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/20" />
                                <input required className="w-full bg-surface p-4 pl-12 rounded border-b border-primary/10 focus:border-accent outline-none text-primary font-raleway transition-all" placeholder="admin" />
                             </div>
                        </div>

                        <div className="space-y-2">
                             <label className="text-[10px] uppercase tracking-widest font-bold text-primary/40">Password</label>
                             <div className="relative">
                                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/20" />
                                <input 
                                    required 
                                    type={showPassword ? "text" : "password"} 
                                    className="w-full bg-surface p-4 pl-12 rounded border-b border-primary/10 focus:border-accent outline-none text-primary font-raleway transition-all" 
                                    placeholder="••••••••"
                                />
                                <button 
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-primary/20 hover:text-accent transition-colors"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                             </div>
                        </div>

                        <button 
                            disabled={loading}
                            type="submit" 
                            className="w-full btn-gold !py-5 flex items-center justify-center gap-3 disabled:opacity-50"
                        >
                            {loading ? "Authenticating..." : (
                                <>Secure Log In <ChevronRight size={18} /></>
                            )}
                        </button>
                    </form>

                    <div className="pt-10 flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-primary/20">
                         <button className="hover:text-accent transition-all duration-300">Forgot Password?</button>
                         <span>Encrypted Access</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ChevronRight = ({ size }: { size: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export default AdminLogin;
