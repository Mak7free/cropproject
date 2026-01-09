import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, TrendingUp, Activity, BarChart3, ArrowRight } from 'lucide-react';

const Home = () => {
    const cards = [
        {
            title: 'Crop Dominance',
            icon: Sprout,
            desc: 'Visualize how crop preferences have shifted over the decades.',
            link: '/dominance',
            color: 'from-accent-emerald to-teal-500',
            shadow: 'shadow-accent-emerald/20'
        },
        {
            title: 'Yield Efficiency',
            icon: Activity,
            desc: 'Compare state performance against national averages to identify leaders.',
            link: '/efficiency',
            color: 'from-primary to-violet-500',
            shadow: 'shadow-primary/20'
        },
        {
            title: 'Yield Volatility',
            icon: TrendingUp,
            desc: 'Identify the riskiest crops with high yield variance.',
            link: '/volatility',
            color: 'from-accent-rose to-orange-500',
            shadow: 'shadow-accent-rose/20'
        },
        {
            title: 'Production Trends',
            icon: BarChart3,
            desc: 'Track the massive growth in agricultural output since the Green Revolution.',
            link: '/production',
            color: 'from-accent-cyan to-blue-500',
            shadow: 'shadow-accent-cyan/20'
        }
    ];

    return (
        <div className="space-y-12 animate-fade-in">
            <div className="text-center py-16 relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

                <h1 className="relative text-6xl font-extrabold mb-6 tracking-tight">
                    <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                        Indian Agriculture
                    </span>
                    <br />
                    <span className="bg-gradient-to-r from-primary via-accent-cyan to-accent-emerald bg-clip-text text-transparent">
                        Analytics Engine
                    </span>
                </h1>
                <p className="relative text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                    Deep dive into decades of data. Explore dominance, efficiency, stability, and production across India's diverse agricultural landscape.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {cards.map((card, idx) => (
                    <Link
                        key={idx}
                        to={card.link}
                        className={`group relative bg-surface/40 backdrop-blur-md border border-slate-800/60 rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl ${card.shadow} hover:-translate-y-1 hover:border-slate-700 overflow-hidden`}
                    >
                        {/* Hover Gradient Bloom */}
                        <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-10 rounded-full blur-3xl transition-opacity duration-500 -mr-16 -mt-16`} />

                        <div className="relative z-10">
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                <card.icon className="w-7 h-7 text-white" />
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-primary-hover transition-colors">
                                {card.title}
                            </h3>

                            <p className="text-slate-400 mb-8 leading-relaxed text-base">
                                {card.desc}
                            </p>

                            <div className="flex items-center text-sm font-bold uppercase tracking-wider text-slate-500 group-hover:text-white transition-colors">
                                Explore Data <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Home;
