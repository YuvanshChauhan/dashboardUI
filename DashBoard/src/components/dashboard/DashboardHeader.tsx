import { Plus, Share2, Download, Upload, ToggleRight, Calendar } from 'lucide-react';

export default function DashboardHeader() {
    return (
        <div className="flex flex-col gap-6">
            {/* Top Controls */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50">
                        <Plus size={16} />
                    </button>
                    <div className="flex -space-x-2">
                        <img src="https://i.pravatar.cc/100?u=armin" alt="Armin" className="w-8 h-8 rounded-full border-2 border-white" />
                        <div className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium border-2 border-white z-10">Armin A.</div>
                    </div>
                    <div className="flex -space-x-2">
                        <img src="https://i.pravatar.cc/100?u=eren" alt="Eren" className="w-8 h-8 rounded-full border-2 border-white" />
                        <div className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium border-2 border-white z-10">Eren Y.</div>
                    </div>
                    <div className="flex -space-x-2">
                        <img src="https://i.pravatar.cc/100?u=mikasa" alt="Mikasa" className="w-8 h-8 rounded-full border-2 border-white" />
                        <div className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium border-2 border-white z-10">Mikasa A.</div>
                    </div>
                    <button className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold border-2 border-white">
                        C
                    </button>
                </div>

                <div className="flex items-center gap-3">
                    <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50">
                        <Share2 size={16} />
                    </button>
                    <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50">
                        <Download size={16} />
                    </button>
                    <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50">
                        <Upload size={16} />
                    </button>
                </div>
            </div>

            {/* Title and Timeframe */}
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-300">New report</h1> {/* "New report" is generic text, maybe "Revenue" is the title? Image says "New report" clearly */}

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                        <ToggleRight size={24} className="text-gray-900" /> {/* Should be a styled switch */}
                        <span>Timeframe</span>
                    </div>
                    <div className="bg-gray-100 px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium text-gray-600">
                        <span>Sep 1 – Nov 30, 2023</span>
                        <Calendar size={16} />
                    </div>
                </div>
            </div>
        </div>
    )
}
