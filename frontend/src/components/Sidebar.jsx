import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    TrendingUp,
    Activity,
    BarChart3,
    Sprout
} from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/dominance', icon: Sprout, label: 'Crop Dominance' },
        { path: '/efficiency', icon: Activity, label: 'Yield Efficiency' },
        { path: '/volatility', icon: TrendingUp, label: 'Yield Volatility' },
        { path: '/production', icon: BarChart3, label: 'Production Trends' },
    ];

    return (
        <div className="fixed left-0 top-0 h-full w-64 p-4 z-50">
            <div className="h-full bg-surface/80 backdrop-blur-xl border border-slate-800/50 rounded-2xl flex flex-col shadow-2xl">
                <div className="p-6">
                    <div className="flex items-center gap-3 px-2">
                        <div className="p-2 bg-gradient-to-br from-primary to-accent-cyan rounded-lg shadow-lg shadow-primary/20">
                            <Sprout className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-white tracking-tight leading-none">CropInsight</h1>
                            <span className="text-xs text-slate-500 font-medium">Analytics Engine</span>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-2 py-4">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden ${isActive
                                    ? 'bg-primary/10 text-primary shadow-lg shadow-primary/5'
                                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    {isActive && (
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-full" />
                                    )}
                                    <item.icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                                    <span className="font-medium tracking-wide text-sm">{item.label}</span>
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-6 border-t border-slate-800/50">
                    <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800/50">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-xs font-semibold text-emerald-500">System Online</span>
                        </div>
                        <p className="text-[10px] text-slate-500 leading-relaxed">
                            Connected to PostgreSQL<br />
                            v1.2.0 • Build 2026
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
