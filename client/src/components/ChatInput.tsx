import React, { useState } from "react";
import { Mic, Send } from "lucide-react";

const ChatInput: React.FC = () => {
    const [inputValue, setInputValue] = useState("");

    const handleSend = () => {
        if (inputValue.trim()) {
            console.log("Message sent:", inputValue);
            setInputValue("");
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="relative">
            <div className="flex items-center bg-gray-800 rounded-lg border border-gray-700 focus-within:border-gray-600 transition-colors">
                <button className="p-3 text-gray-400 hover:text-white transition-colors">
                    <Mic size={20} />
                </button>

                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask anything"
                    className="flex-1 bg-transparent px-2 py-3 text-white placeholder-gray-400 outline-none"
                />

                <button
                    onClick={handleSend}
                    className="p-3 text-gray-400 hover:text-white transition-colors disabled:opacity-50"
                    disabled={!inputValue.trim()}
                >
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
};

export default ChatInput;
