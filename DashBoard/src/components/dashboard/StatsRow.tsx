import { ArrowUp, ArrowDown, ChevronRight, Star } from 'lucide-react';

export default function StatsRow() {
    return (
        <div className="flex flex-col gap-6">
            {/* Top Cards Section */}
            <div className="grid grid-cols-12 gap-4">
                {/* Revenue Card (Widest) */}
                <div className="col-span-5 bg-white rounded-2xl p-6 shadow-sm flex flex-col justify-between relative overflow-hidden">
                    <div>
                        <h3 className="text-gray-500 font-medium mb-1">Revenue</h3>
                        <div className="flex items-baseline gap-2">
                            <span className="text-4xl font-bold text-gray-900">$528,976</span>
                            <span className="text-2xl font-bold text-gray-300">.82</span>
                            <div className="flex gap-2 ml-2">
                                <span className="bg-pink-500 text-white text-xs px-2 py-0.5 rounded flex items-center gap-1">
                                    <ArrowUp size={10} /> 7.9%
                                </span>
                                <span className="bg-pink-500 text-white text-xs px-2 py-0.5 rounded shadow-pink-200 shadow-lg">
                                    $27,335.00
                                </span>
                            </div>
                        </div>
                        <div className="mt-4 text-xs text-gray-400 font-medium flex items-center gap-1">
                            vs prev. $501,641.73 <span className="text-gray-300">Jun 1 - Aug 31, 2023</span> <ChevronRight size={12} />
                        </div>
                    </div>
                </div>

                {/* Top Sales */}
                <div className="col-span-2 bg-white rounded-2xl p-5 shadow-sm flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <h3 className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Top sales</h3>
                    </div>
                    <div>
                        <div className="text-3xl font-bold text-gray-900 mb-2">72</div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <img src="https://i.pravatar.cc/100?u=mikasa" alt="Mikasa" className="w-6 h-6 rounded-full" />
                                <span className="text-sm font-medium text-gray-700">Mikasa</span>
                            </div>
                            <ChevronRight size={14} className="text-gray-400" />
                        </div>
                    </div>
                </div>

                {/* Best Deal (Dark) */}
                <div className="col-span-2 bg-gray-900 rounded-2xl p-5 shadow-sm flex flex-col justify-between text-white relative">
                    <div className="flex justify-between items-start">
                        <h3 className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Best deal</h3>
                        <Star size={14} className="text-gray-500 fill-gray-500" />
                    </div>
                    <div>
                        <div className="text-xl font-bold mb-2">$42,300</div>
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-400">Rolf Inc.</span>
                            <div className="bg-white/10 p-1 rounded hover:bg-white/20 cursor-pointer">
                                <ChevronRight size={14} className="text-white" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Small Metrics Cards */}
                <div className="col-span-3 grid grid-cols-3 gap-3">
                    {/* Deals */}
                    <div className="bg-white rounded-2xl p-3 flex flex-col items-center justify-center gap-1 shadow-sm">
                        <span className="text-xs text-gray-400">Deals</span>
                        <span className="bg-gray-100 rounded-full px-2 py-0.5 text-xs font-bold text-gray-600">256</span>
                        <span className="text-[10px] text-gray-400 flex items-center gap-0.5"><ArrowDown size={8} /> 5</span>
                    </div>
                    {/* Value */}
                    <div className="bg-white rounded-2xl p-3 flex flex-col items-center justify-center gap-1 shadow-sm border border-red-100">
                        <span className="text-xs text-red-500 font-medium">Value</span>
                        <span className="bg-red-500 rounded-full px-2 py-0.5 text-xs font-bold text-white shadow-md shadow-red-200">528k</span>
                        <span className="text-[10px] text-gray-600 flex items-center gap-0.5"><ArrowUp size={8} /> 7.9%</span>
                    </div>
                    {/* Win rate */}
                    <div className="bg-white rounded-2xl p-3 flex flex-col items-center justify-center gap-1 shadow-sm">
                        <span className="text-xs text-gray-400">Win rate</span>
                        <span className="bg-gray-100 rounded-full px-2 py-0.5 text-xs font-bold text-gray-600">44%</span>
                        <span className="text-[10px] text-gray-600 flex items-center gap-0.5"><ArrowUp size={8} /> 1.2%</span>
                    </div>
                </div>
            </div>

            {/* Lower Metrics Bar (Avatars + Stats) */}
            <div className="bg-white rounded-full px-6 py-3 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-8 text-sm">
                    <div className="flex items-center gap-3">
                        <img src="https://i.pravatar.cc/100?u=armin" className="w-8 h-8 rounded-full grayscale hover:grayscale-0 transition-all cursor-pointer" />
                        <span className="font-bold text-gray-700">$209,633</span>
                        <span className="text-gray-400 text-xs text-right ml-4">39.63%</span>
                    </div>
                    <div className="flex items-center gap-3 border-l pl-8">
                        <img src="https://i.pravatar.cc/100?u=mikasa" className="w-8 h-8 rounded-full grayscale hover:grayscale-0 transition-all cursor-pointer" />
                        <span className="font-bold text-gray-700">$156,841</span>
                        <span className="text-gray-400 text-xs text-right ml-4">29.65%</span>
                    </div>
                    <div className="flex items-center gap-3 border-l pl-8">
                        <img src="https://i.pravatar.cc/100?u=eren" className="w-8 h-8 rounded-full grayscale hover:grayscale-0 transition-all cursor-pointer" />
                        <span className="font-bold text-gray-700">$117,115</span>
                        <span className="text-gray-400 text-xs text-right ml-4">22.14%</span>
                    </div>
                    <div className="flex items-center gap-3 border-l pl-8">
                        <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold">C</div>
                        <span className="font-bold text-gray-700">$45,386</span>
                        <span className="text-gray-400 text-xs text-right ml-4">8.58%</span>
                    </div>
                </div>
                <button className="bg-black text-white text-xs font-medium px-4 py-2 rounded-full hover:bg-gray-800 transition-colors">
                    Details
                </button>
            </div>
        </div>
    )
}
