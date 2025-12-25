import {
    LayoutDashboard, Star, Clock, Target, Settings, MessageSquare,
    ChevronDown, ChevronRight, Hash, Command
} from 'lucide-react';

export default function Sidebar() {
    return (
        <aside className="w-64 flex flex-col h-full bg-[#FAFAFA] rounded-l-3xl py-6 px-4 text-sm font-medium text-gray-600">
            {/* Logo & Dropdown */}
            <div className="flex items-center gap-2 mb-8 px-2">
                <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center">
                    <Command size={16} />
                </div>
                <span className="text-gray-900 font-semibold">Codename.com</span>
                <ChevronDown size={16} className="text-gray-400" />
            </div>

            <div className="flex-1 overflow-y-auto space-y-6">
                {/* Section 1 */}
                <div className="space-y-1">
                    <div className="flex items-center gap-3 px-2 py-1.5 hover:bg-gray-100 rounded-lg cursor-pointer">
                        <Star size={18} />
                        <span>Starred</span>
                    </div>
                    <div className="flex items-center gap-3 px-2 py-1.5 hover:bg-gray-100 rounded-lg cursor-pointer">
                        <Clock size={18} />
                        <span>Recent</span>
                    </div>
                    <div className="flex items-center gap-3 px-2 py-1.5 hover:bg-gray-100 rounded-lg cursor-pointer">
                        <div className="w-4 h-4 rounded-full border-2 border-gray-400"></div>
                        {/* Sales list icon proxy */}
                        <span>Sales list</span>
                    </div>
                    <div className="flex items-center gap-3 px-2 py-1.5 hover:bg-gray-100 rounded-lg cursor-pointer">
                        <Target size={18} />
                        <span>Goals</span>
                    </div>
                    <div className="flex items-center gap-3 px-2 py-1.5 bg-white shadow-sm rounded-lg text-gray-900 cursor-pointer">
                        <LayoutDashboard size={18} className="text-pink-500" />
                        <span>Dashboard</span>
                    </div>
                </div>

                {/* Section 2: Folders */}
                <div className="space-y-1">
                    <div className="flex items-center gap-2 px-2 py-1.5 text-gray-400 text-xs uppercase font-bold tracking-wider">
                        Folder
                    </div>
                    {/* Recursive style items */}
                    <div className="pl-2 space-y-1 border-l border-gray-200 ml-2">
                        <div className="flex items-center justify-between px-2 py-1.5 hover:bg-gray-100 rounded-lg cursor-pointer">
                            <span>Codename</span>
                        </div>

                        {/* Shared with me - Expanded */}
                        <div>
                            <div className="flex items-center justify-between px-2 py-1.5 hover:bg-gray-100 rounded-lg cursor-pointer">
                                <div className="flex items-center gap-2">
                                    <ChevronDown size={14} />
                                    <span>Shared with me</span>
                                </div>
                            </div>
                            <div className="pl-4 space-y-1 mt-1">
                                <div className="flex items-center justify-between px-2 py-1.5 hover:bg-gray-100 rounded-lg cursor-pointer">
                                    <span>Cargo2go</span>
                                </div>
                                <div className="flex items-center justify-between px-2 py-1.5 bg-white rounded-lg shadow-sm cursor-pointer text-gray-900">
                                    <span>Cloudz3r</span>
                                    <span className="bg-pink-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">2</span>
                                </div>
                                <div className="flex items-center justify-between px-2 py-1.5 hover:bg-gray-100 rounded-lg cursor-pointer">
                                    <span>Idioma</span>
                                </div>
                                <div className="flex items-center justify-between px-2 py-1.5 hover:bg-gray-100 rounded-lg cursor-pointer">
                                    <span>Syllables</span>
                                </div>
                                <div className="flex items-center justify-between px-2 py-1.5 hover:bg-gray-100 rounded-lg cursor-pointer">
                                    <span>x-0b</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section 3: Reports */}
                <div className="space-y-1">
                    <div className="flex items-center justify-between px-2 py-1.5 text-gray-900 font-semibold cursor-pointer">
                        <span>Reports</span>
                        <ChevronRight size={16} />
                    </div>
                    <div className="pl-2 border-l border-gray-200 ml-2 space-y-1">
                        <div className="flex items-center justify-between px-2 py-1.5 hover:bg-gray-100 rounded-lg cursor-pointer">
                            <span>Share with me</span>
                            <ChevronRight size={14} />
                        </div>
                        {/* My reports - Expanded */}
                        <div>
                            <div className="flex items-center justify-between px-2 py-1.5 hover:bg-gray-100 rounded-lg cursor-pointer">
                                <span>My reports</span>
                                <ChevronDown size={14} />
                            </div>
                            <div className="pl-4 space-y-1 mt-1">
                                <div className="px-2 py-1.5 hover:bg-gray-100 rounded-lg cursor-pointer">Emails received</div>
                                <div className="px-2 py-1.5 hover:bg-gray-100 rounded-lg cursor-pointer">Deal duration</div>
                                <div className="px-2 py-1.5 hover:bg-gray-100 rounded-lg cursor-pointer text-red-500">New report</div>
                                <div className="flex items-center justify-between px-2 py-1.5 hover:bg-gray-100 rounded-lg cursor-pointer">
                                    <span>Analytics</span>
                                    <span className="bg-pink-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">7</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="px-2 py-1.5 flex items-center gap-2 hover:bg-gray-100 rounded-lg cursor-pointer text-gray-500">
                    <Hash size={16} />
                    <span>Manage folders</span>
                </div>
            </div>

            {/* Footer */}
            <div className="space-y-2 mt-auto">
                <div className="flex items-center gap-3 px-2 py-2 hover:bg-gray-100 rounded-lg cursor-pointer">
                    <MessageSquare size={20} />
                    <div className="w-2 h-2 bg-red-500 rounded-full absolute ml-3 mb-3 border-2 border-white"></div>
                </div>
                <div className="flex items-center gap-3 px-2 py-2 hover:bg-gray-100 rounded-lg cursor-pointer">
                    <Settings size={20} />
                </div>
            </div>
        </aside>
    )
}
