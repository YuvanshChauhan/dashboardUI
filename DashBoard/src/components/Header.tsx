import { Search, Menu, Plus } from 'lucide-react';

export default function Header() {
    return (
        <header className="flex items-center justify-between px-8 py-5 bg-[#FAFAFA] rounded-tr-3xl">
            {/* Search Bar */}
            <div className="flex-1 max-w-md">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder='Try searching "insights"'
                        className="w-full pl-10 pr-4 py-2.5 bg-white border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-gray-200 shadow-sm text-gray-600 placeholder-gray-400"
                    />
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-white p-1 pr-3 rounded-full shadow-sm">
                    <button className="p-1.5 hover:bg-gray-100 rounded-full">
                        <Menu size={20} className="text-gray-600" />
                    </button>
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-yellow-400 to-pink-500"></div>
                </div>
                <button className="w-10 h-10 bg-[#E91E63] text-white rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors shadow-md">
                    <Plus size={24} />
                </button>
            </div>
        </header>
    )
}
