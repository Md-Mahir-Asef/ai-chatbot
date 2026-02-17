import Header from "../components/Header";
import ChatInput from "../components/ChatInput";
import Sidebar from "../components/Sidebar";
import axios from "axios";
import { useEffect } from "react";
import { config } from "../config/config";

const HomePage = () => {
    useEffect(() => {
        const loadData = async () => {
            const res = await axios.get(`${config.VITE_API_SERVER_BASE_URL}`);
            console.log(res.data);
        };
        loadData();
    }, []);
    return (
        <div className="flex h-screen bg-gray-900 text-white">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <Header />
                <main className="flex-1 flex flex-col items-center justify-center p-8">
                    <h1 className="text-4xl font-light mb-8 text-gray-300">
                        Ready when you are.
                    </h1>
                    <div className="w-full max-w-3xl">
                        <ChatInput />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default HomePage;
