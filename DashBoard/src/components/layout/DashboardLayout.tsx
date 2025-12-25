import React from 'react';
import Sidebar from '../Sidebar';
import Header from '../Header';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-[90vh] w-[95vw] max-w-[1600px] bg-[#FAFAFA] rounded-3xl shadow-2xl overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 overflow-y-auto px-8 pb-8">
                    {children}
                </main>
            </div>
        </div>
    )
}
