import React from "react";
import { User, Settings } from "lucide-react";

const Header: React.FC = () => {
    return (
        <header className="h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-6">
            <div className="flex items-center gap-4">
                <h2 className="text-xl font-semibold">AI Chatbot</h2>
            </div>

            {/* Profile Section */}
            <div className="flex items-center gap-4">
                <button className="p-2 rounded-lg hover:bg-gray-800 transition-colors">
                    <Settings size={20} className="text-gray-400" />
                </button>
                <button className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-800 transition-colors">
                    <User size={20} className="text-gray-400" />
                </button>
            </div>
        </header>
    );
};

export default Header;
