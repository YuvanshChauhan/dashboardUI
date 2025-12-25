import { Filter, ChevronDown, Trophy, Zap, ThumbsUp } from 'lucide-react';

export default function MiddleStats() {
    return (
        <div className="grid grid-cols-12 gap-6">
            {/* Left: Platform List */}
            <div className="col-span-3 bg-[#F9FAFB] rounded-2xl p-5 flex flex-col gap-4">
                <div className="flex justify-between items-center text-gray-500 mb-2">
                    <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg shadow-sm cursor-pointer border border-gray-100">
                        <Filter size={14} />
                        <span className="text-xs font-medium">Filters</span>
                    </div>
                    <Filter size={14} />
                </div>

                <div className="space-y-4">
                    {/* Dribbble */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-500 flex items-center justify-center font-bold text-xs">Dr</div>
                            <span className="text-sm font-medium text-gray-600">Dribbble</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-gray-900">$227,459</span>
                            <span className="text-xs font-semibold bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded">43%</span>
                        </div>
                    </div>
                    {/* Instagram */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center font-bold text-xs">Ig</div>
                            <span className="text-sm font-medium text-gray-600">Instagram</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-gray-900">$142,823</span>
                            <span className="text-xs font-semibold bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded">27%</span>
                        </div>
                    </div>
                    {/* Behance */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center font-bold text-xs">Be</div>
                            <span className="text-sm font-medium text-gray-600">Behance</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-gray-900">$89,935</span>
                            <span className="text-xs font-semibold bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded">11%</span>
                        </div>
                    </div>
                    {/* Google */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-green-100 text-green-500 flex items-center justify-center font-bold text-xs">G</div>
                            <span className="text-sm font-medium text-gray-600">Google</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-gray-900">$37,028</span>
                            <span className="text-xs font-semibold bg-white border border-gray-200 text-gray-600 px-1.5 py-0.5 rounded">7%</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Middle: Custom Chart */}
            <div className="col-span-4 bg-[#F9FAFB] rounded-2xl p-5 relative">
                <div className="flex justify-end mb-4">
                    <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg shadow-sm cursor-pointer border border-gray-100 text-gray-500">
                        <span className="text-xs font-medium">Filters</span>
                        <Filter size={14} />
                    </div>
                </div>

                <div className="flex items-end justify-between h-32 px-2 pb-2">
                    {/* Bar 1 */}
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center font-bold text-xs shadow-sm">Be</div>
                        <div className="w-12 bg-white rounded-t-xl h-24 relative shadow-sm"></div>
                    </div>
                    {/* Bar 2 */}
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center font-bold text-xs shadow-sm">Ig</div>
                        {/* Floating icons inside or above? Design shows google icon floating in middle */}
                        <div className="w-12 bg-white rounded-t-xl h-12 relative shadow-sm"></div>
                    </div>
                    {/* Bar 3 */}
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-green-100 text-green-500 flex items-center justify-center font-bold text-xs shadow-sm z-10 -mb-4">G</div>
                        <div className="w-12 bg-white rounded-t-xl h-20 relative shadow-sm"></div>
                    </div>
                    {/* Bar 4 */}
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-12 bg-white rounded-t-xl h-28 relative shadow-sm flex items-end justify-center p-2">
                            <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-500 flex items-center justify-center font-bold text-xs">Dr</div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-4">
                    <div className="text-xs font-medium text-gray-500">Deals amount <br /> by referrer category</div>
                    <ChevronDown size={14} className="text-gray-400" />
                </div>
            </div>

            {/* Right: Employee Table */}
            <div className="col-span-5 bg-white rounded-2xl p-5 shadow-sm">
                <div className="grid grid-cols-5 text-xs text-gray-400 font-medium mb-4 text-center">
                    <div className="col-span-2 text-left pl-2">Sales</div>
                    <div>Revenue</div>
                    <div>Leads</div>
                    <div>KPI</div>
                    <div>W/L</div>
                </div>

                <div className="space-y-4">
                    {/* Row 1 */}
                    <div className="grid grid-cols-5 items-center text-sm">
                        <div className="col-span-2 flex items-center gap-2">
                            <img src="https://i.pravatar.cc/100?u=armin" className="w-8 h-8 rounded-full" />
                            <span className="font-medium text-gray-700">Armin A.</span>
                        </div>
                        <div className="text-center font-semibold text-gray-900">$209,633</div>
                        <div className="flex justify-center"><span className="bg-black text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">41</span></div>
                        <div className="text-center text-gray-600">118</div>
                        <div className="text-center text-gray-600">0.84</div>
                    </div>
                    {/* Row 2 */}
                    <div className="grid grid-cols-5 items-center text-sm">
                        <div className="col-span-2 flex items-center gap-2">
                            <img src="https://i.pravatar.cc/100?u=mikasa" className="w-8 h-8 rounded-full" />
                            <span className="font-medium text-gray-700">Mikasa A.</span>
                        </div>
                        <div className="text-center font-semibold text-gray-900">$156,841</div>
                        <div className="flex justify-center"><span className="bg-black text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">54</span></div>
                        <div className="text-center text-gray-600">103</div>
                        <div className="text-center text-gray-600">0.89</div>
                    </div>
                </div>

                <div className="flex gap-2 mt-6 overflow-x-auto pb-2">
                    <span className="flex items-center gap-1 bg-gray-50 text-gray-600 text-[10px] font-bold px-3 py-1.5 rounded-full whitespace-nowrap">
                        Top sales <Trophy size={10} className="text-yellow-500 fill-yellow-500" />
                    </span>
                    <span className="flex items-center gap-1 bg-gray-50 text-gray-600 text-[10px] font-bold px-3 py-1.5 rounded-full whitespace-nowrap">
                        Sales streak <Zap size={10} className="text-orange-500 fill-orange-500" />
                    </span>
                    <span className="flex items-center gap-1 bg-gray-50 text-gray-600 text-[10px] font-bold px-3 py-1.5 rounded-full whitespace-nowrap">
                        Top review <ThumbsUp size={10} className="text-yellow-500 fill-yellow-500" />
                    </span>
                </div>
            </div>
        </div>
    )
}
