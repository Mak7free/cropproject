import React from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-background text-slate-200 flex">
            {/* Background Ambience */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-cyan/5 rounded-full blur-[100px]" />
            </div>

            <Sidebar />

            <main className="flex-1 ml-64 p-8 relative z-10 w-full max-w-[calc(100vw-256px)]">
                <div className="max-w-7xl mx-auto space-y-12 pb-12">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
