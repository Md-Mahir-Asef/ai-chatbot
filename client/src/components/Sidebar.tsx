import React from "react";
import { MessageSquarePlus, MessageCircle } from "lucide-react";

const Sidebar: React.FC = () => {
    const dummyChats = [
        "React hooks discussion",
        "TypeScript best practices",
        "API design patterns",
        "Database optimization",
        "CSS Grid vs Flexbox",
    ];

    return (
        <div className="w-64 bg-gray-950 border-r border-gray-800 p-4 flex flex-col">
            {/* Logo */}
            <div className="mb-8">
                <img src="/logo.png" alt="Logo" className="w-12 h-12 rounded-2xl" />
            </div>

            {/* New Chat Button */}
            <button className="flex items-center gap-3 w-full p-3 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors mb-6">
                <MessageSquarePlus size={20} />
                <span>New Chat</span>
            </button>

            {/* Your Chats Section */}
            <div className="flex-1 overflow-y-auto">
                <h3 className="text-sm font-semibold text-gray-400 mb-3">
                    Your chats
                </h3>
                <div className="space-y-2">
                    {dummyChats.map((chat, index) => (
                        <button
                            key={index}
                            className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-gray-800 transition-colors text-left"
                        >
                            <MessageCircle
                                size={16}
                                className="text-gray-400"
                            />
                            <span className="text-sm text-gray-300 truncate">
                                {chat}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
