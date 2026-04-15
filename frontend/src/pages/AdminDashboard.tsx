import React, { useState } from 'react';
import { LayoutDashboard, Users, Calendar, MessageSquare, Settings, LogOut, Search, Filter, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { cn } from '../utils/cn';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('Overview');

    return (
        <div className="min-h-screen bg-[#F0EDE6] flex overflow-hidden pt-20">
            {/* Sidebar */}
            <aside className="w-64 bg-primary text-white p-8 flex flex-col gap-10 border-r border-accent/20 z-40 fixed top-20 bottom-0">
                <div className="space-y-4">
                    <p className="text-[10px] uppercase font-bold tracking-[0.3em] text-accent opacity-60">Management Console</p>
                    <nav className="flex flex-col gap-2">
                        {[
                            { name: 'Overview', icon: <LayoutDashboard size={20} /> },
                            { name: 'Room Bookings', icon: <Calendar size={20} /> },
                            { name: 'Banquet Enquiries', icon: <Star size={20} /> },
                            { name: 'Contact Messages', icon: <MessageSquare size={20} /> },
                        ].map((item) => (
                            <button
                                key={item.name}
                                onClick={() => setActiveTab(item.name)}
                                className={cn(
                                    "flex items-center gap-4 p-4 rounded-xl text-sm font-bold uppercase tracking-widest transition-all duration-300",
                                    activeTab === item.name ? "bg-accent text-primary shadow-xl scale-105" : "text-white/40 hover:text-white"
                                )}
                            >
                                {item.icon}
                                {item.name}
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="mt-auto space-y-4">
                    <button className="flex items-center gap-4 p-4 rounded-xl text-sm font-bold uppercase tracking-widest text-white/40 hover:text-white transition-all w-full text-left">
                        <Settings size={20} /> Settings
                    </button>
                    <button className="flex items-center gap-4 p-4 rounded-xl text-sm font-bold uppercase tracking-widest text-[#FF4B4B] hover:bg-[#FF4B4B]/10 transition-all w-full text-left">
                        <LogOut size={20} /> Log Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-12 ml-64 overflow-y-auto">
                <header className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="font-cinzel text-3xl font-bold text-primary">{activeTab}</h1>
                        <p className="text-primary/40 text-xs font-bold uppercase tracking-widest mt-1">Status: Operational · 24v 1.2.0</p>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/20" />
                            <input className="bg-white border border-black/5 p-4 pl-12 rounded-xl text-sm w-64 focus:outline-none focus:ring-1 focus:ring-accent transition-all" placeholder="Search entries..." />
                        </div>
                        <div className="w-12 h-12 bg-white border border-black/5 rounded-full flex items-center justify-center text-primary/40 cursor-pointer hover:text-accent transition-colors">
                            <Filter size={20} />
                        </div>
                    </div>
                </header>

                <OverviewContent />
            </main>
        </div>
    );
};

const OverviewContent = () => (
    <div className="space-y-12 animate-in fade-in duration-700">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
                { label: 'Total Bookings', val: '1,280', delta: '+12% this month', icon: <Calendar size={28} /> },
                { label: 'Pending Confirmations', val: '42', delta: 'Requires immediate action', icon: <Clock size={28} /> },
                { label: 'Banquet Enquiries', val: '18', delta: '+5 since yesterday', icon: <Star size={28} /> },
                { label: 'Revenue (Monthly)', val: '₹4.2L', delta: '+8% vs last month', icon: <Users size={28} /> },
            ].map((stat, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-black/5 group hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                    <div className="text-accent mb-6 group-hover:scale-110 transition-transform">{React.cloneElement(stat.icon as React.ReactElement<any>, { size: 28 })}</div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-primary/40 mb-2">{stat.label}</p>
                    <h3 className="font-cinzel text-3xl font-bold text-primary mb-2">{stat.val}</h3>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-[#25D366]">{stat.delta}</p>
                </div>
            ))}
        </div>

        {/* Recent Activity Table */}
        <div className="bg-white rounded-3xl border border-black/5 overflow-hidden shadow-sm">
            <div className="p-8 flex justify-between items-center border-b border-black/5 bg-surface/50">
                <h3 className="font-cinzel text-xl font-bold text-primary">Recent Room Bookings</h3>
                <button className="text-accent text-xs font-bold uppercase tracking-widest border border-accent/20 px-4 py-2 rounded hover:bg-accent hover:text-primary transition-all">Export Report</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left font-raleway">
                    <thead>
                        <tr className="bg-surface/30">
                            {['Name', 'Room Type', 'Check-In', 'Guests', 'Status', 'Actions'].map((h) => (
                                <th key={h} className="p-6 text-[10px] uppercase font-bold tracking-widest text-primary/40">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5">
                        {[
                            { name: 'Rohan Mehta', room: 'Suite', date: '2024-04-12', guests: 2, status: 'Confirmed' },
                            { name: 'Sneha Gupta', room: 'Deluxe', date: '2024-04-14', guests: 1, status: 'Pending' },
                            { name: 'Aniket Desai', room: 'Suite', date: '2024-04-15', guests: 2, status: 'Confirmed' },
                            { name: 'Priya Sharma', room: 'Deluxe', date: '2024-04-18', guests: 3, status: 'Cancelled' },
                        ].map((row, i) => (
                            <tr key={i} className="hover:bg-accent/5 transition-all">
                                <td className="p-6">
                                    <div className="flex flex-col">
                                        <span className="font-bold text-primary">{row.name}</span>
                                        <span className="text-[10px] text-primary/40">+91 91234 56789</span>
                                    </div>
                                </td>
                                <td className="p-6 text-sm font-bold text-primary/60">{row.room}</td>
                                <td className="p-6 text-sm text-primary/60">{row.date}</td>
                                <td className="p-6 text-sm text-primary/60">{row.guests}</td>
                                <td className="p-6">
                                    <span className={cn(
                                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm",
                                        row.status === 'Confirmed' ? "bg-[#25D366]/10 text-[#25D366]" :
                                        row.status === 'Pending' ? "bg-accent/10 text-accent" :
                                        "bg-[#FF4B4B]/10 text-[#FF4B4B]"
                                    )}>
                                        {row.status}
                                    </span>
                                </td>
                                <td className="p-6">
                                    <div className="flex gap-4">
                                        <button className="text-primary/20 hover:text-[#25D366] transition-colors"><CheckCircle size={18} /></button>
                                        <button className="text-primary/20 hover:text-[#FF4B4B] transition-colors"><XCircle size={18} /></button>
                                        <button className="text-primary/20 hover:text-[#FF4B4B] transition-colors"><Trash2 size={18} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
);

const Clock = ({ size = 24 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 8V12L15 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const Star = ({ size = 24 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export default AdminDashboard;
