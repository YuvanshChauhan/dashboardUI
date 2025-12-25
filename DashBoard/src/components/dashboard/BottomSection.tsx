import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { Tooltip, ResponsiveContainer, BarChart, Bar, LineChart, Line, CartesianGrid, XAxis } from 'recharts';

const platformData = [
    { name: 'Sep', value: 4000 },
    { name: 'Week 2', value: 6801 }, // Labelled $6,801
    { name: 'Week 3', value: 5000 },
    { name: 'Oct', value: 8000 },
    { name: 'Week 5', value: 11035 }, // Labelled $11,035
    { name: 'Nov', value: 9288 }, // Labelled $9,288
    { name: 'Week 7', value: 7000 },
];

const salesData = [
    { name: 'w1', value: 4000, value2: 2400 },
    { name: 'w2', value: 3000, value2: 1398 },
    { name: 'w3', value: 2000, value2: 9800 },
    { name: 'w4', value: 2780, value2: 3908 },
    { name: 'w5', value: 1890, value2: 4800 },
    { name: 'w6', value: 2390, value2: 3800 },
    { name: 'w7', value: 3490, value2: 4300 },
    { name: 'w8', value: 4000, value2: 2400 },
    { name: 'w9', value: 3000, value2: 1398 },
    { name: 'w10', value: 2000, value2: 9800 },
    { name: 'w11', value: 2780, value2: 3908 },
];

export default function BottomSection() {
    return (
        <div className="grid grid-cols-12 gap-6 h-80">
            {/* Left: Platform Value (Complex Card) */}
            <div className="col-span-7 bg-white rounded-2xl p-5 shadow-sm flex flex-col">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-500 flex items-center justify-center font-bold text-xs">Dr</div>
                        <div>
                            <h3 className="text-xs text-gray-400 font-medium">Platform value</h3>
                            <div className="flex items-center gap-1 font-semibold text-gray-900 cursor-pointer">
                                Dribbble <ChevronDown size={14} />
                            </div>
                        </div>
                    </div>
                    <div className="flex bg-gray-100 rounded-full p-1 text-xs font-medium text-gray-500">
                        <button className="bg-black text-white px-3 py-1 rounded-full shadow-sm">Revenue</button>
                        <button className="px-3 py-1 hover:text-gray-900">Leads</button>
                        <button className="px-3 py-1 hover:text-gray-900">W/L</button>
                    </div>
                </div>

                <div className="flex flex-1 gap-4">
                    {/* Left Stats Red Panel */}
                    <div className="w-40 bg-[#E91E63] rounded-2xl p-4 text-white flex flex-col justify-between relative overflow-hidden">
                        <div className="relative z-10 space-y-4">
                            <div>
                                <div className="text-[10px] opacity-80 mb-1">Revenue</div>
                                <div className="text-lg font-bold">$18,552</div>
                            </div>
                            <div>
                                <div className="text-[10px] opacity-80 mb-1">Leads</div>
                                <div className="text-lg font-bold flex items-end gap-1">373 <span className="text-[10px] opacity-60 font-medium">97/276</span></div>
                            </div>
                            <div>
                                <div className="text-[10px] opacity-80 mb-1">Win/lose</div>
                                <div className="text-lg font-bold flex items-end gap-1">16% <span className="text-[10px] opacity-60 font-medium">51/318</span></div>
                            </div>
                        </div>
                        {/* Decorative circle */}
                        <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-white opacity-10 rounded-full"></div>
                        <div className="absolute text-[10px] origin-bottom-left -rotate-90 bottom-20 -left-6 opacity-30 font-bold tracking-widest uppercase">
                            Average monthly
                        </div>
                    </div>

                    {/* Chart Area */}
                    <div className="flex-1 relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={platformData} barSize={30}>
                                <defs>
                                    {/* Gradient or pattern */}
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9ca3af' }} />
                                <Tooltip
                                    content={({ active, payload }) => {
                                        if (active && payload && payload.length) {
                                            return (
                                                <div className="bg-[#E91E63] text-white text-xs px-2 py-1 rounded shadow-md relative">
                                                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#E91E63]"></div>
                                                    ${payload[0].value.toLocaleString()}
                                                </div>
                                            );
                                        }
                                        return null;
                                    }}
                                    cursor={{ fill: 'transparent' }}
                                />
                                <Bar dataKey="value" fill="#E5E7EB" radius={[4, 4, 4, 4]} />
                            </BarChart>
                        </ResponsiveContainer>

                        {/* Hardcoded Annotation styling approximation */}
                        <div className="absolute top-[20%] left-[25%] bg-[#E91E63] text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                            $6,801
                        </div>
                        <div className="absolute top-[5%] left-[55%] bg-[#E91E63] text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                            $11,035
                        </div>
                        <div className="absolute top-[15%] left-[70%] bg-[#E91E63] text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                            $9,288
                        </div>

                        {/* Avatars at bottom */}
                        <div className="absolute bottom-0 flex justify-around w-full px-4 mb-2 pointer-events-none">
                            <img src="https://i.pravatar.cc/100?u=armin" className="w-5 h-5 rounded-full border border-white" />
                            <img src="https://i.pravatar.cc/100?u=mikasa" className="w-5 h-5 rounded-full border border-white" />
                            <img src="https://i.pravatar.cc/100?u=eren" className="w-5 h-5 rounded-full border border-white" />
                            <div className="w-5 h-5 rounded-full bg-black text-white text-[8px] flex items-center justify-center border border-white">C</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: Sales Dynamic */}
            <div className="col-span-5 bg-white rounded-2xl p-5 shadow-sm flex flex-col">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-bold text-gray-900">Sales dynamic</h3>
                    <ArrowUpRight size={16} className="text-gray-400" />
                </div>

                <div className="flex-1 -ml-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={salesData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 8, fill: '#d1d5db' }} />
                            {/* <YAxis hide /> */}
                            <Tooltip />
                            <Line type="monotone" dataKey="value" stroke="#F43F5E" strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="value2" stroke="#FBBF24" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="flex items-center gap-4 mt-2 pt-4 border-t border-gray-50">
                    <img src="https://i.pravatar.cc/100?u=eren" className="w-8 h-8 rounded-full" />
                    <div className="flex-1">
                        <div className="text-xs font-medium text-gray-500">Eren Y.</div>
                        <div className="text-sm font-bold text-gray-900">$117,115</div>
                    </div>
                    <div className="flex gap-2">
                        <span className="bg-gray-900 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">22</span>
                        <span className="bg-gray-100 text-gray-600 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">84</span>
                    </div>
                    <div className="text-xs font-medium text-gray-500">0.79</div>
                    <div className="text-xs font-medium text-gray-900">32%</div>

                    <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-full px-2 py-0.5 text-[10px] font-bold shadow-sm">
                        <div className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center">7</div>
                        15
                    </div>
                </div>
            </div>
        </div>
    )
}
