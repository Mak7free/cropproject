import React from 'react';

const ChartContainer = ({ title, description, children, className = "" }) => {
    return (
        <div className={`group bg-surface/40 backdrop-blur-md border border-slate-800/60 rounded-2xl p-6 shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 hover:border-primary/20 ${className}`}>
            <div className="mb-8 flex flex-col gap-1">
                <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-3">
                    <div className="w-1 h-6 bg-gradient-to-b from-primary to-accent-cyan rounded-full" />
                    {title}
                </h2>
                {description && (
                    <p className="text-sm text-slate-400 pl-4 border-l border-slate-700/50 opacity-80 group-hover:opacity-100 transition-opacity">
                        {description}
                    </p>
                )}
            </div>
            <div className="w-full relative min-h-[400px] rounded-xl overflow-hidden bg-surface/50 border border-slate-800/80 p-1">
                {children}
            </div>
        </div>
    );
};

export default ChartContainer;
