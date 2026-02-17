import { useEffect, useState } from "react";
import axios from "axios";
import { config } from "../config/config";

interface HealthData {
    status: string;
    uptime: number;
    "time-stamp": string;
}

const Health = () => {
    const [healthData, setHealthData] = useState<HealthData | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [lastRefresh, setLastRefresh] = useState<Date>(new Date());

    const fetchHealthData = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await axios.get(
                `${config.VITE_API_SERVER_BASE_URL}health`,
            );
            setHealthData(response.data);
            setLastRefresh(new Date());
        } catch (err) {
            if (axios.isAxiosError(err)) {
                if (err.code === "ECONNABORTED") {
                    setError("Request timeout - server may be slow to respond");
                } else if (err.response?.status === 500) {
                    setError("Server internal error");
                } else if (err.code === "NETWORK_ERROR" || !err.response) {
                    setError("Network error - server may be down");
                } else {
                    setError(
                        `HTTP ${err.response?.status}: ${err.response?.statusText}`,
                    );
                }
            } else {
                setError("Unknown error occurred");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHealthData();

        // Auto-refresh every 30 seconds for development monitoring
        const interval = setInterval(fetchHealthData, 30000);

        return () => clearInterval(interval);
    }, []);

    const formatUptime = (seconds: number): string => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = Math.floor(seconds % 60);

        if (hours > 0) {
            return `${hours}h ${minutes}m ${secs}s`;
        } else if (minutes > 0) {
            return `${minutes}m ${secs}s`;
        } else {
            return `${secs}s`;
        }
    };

    const formatTimestamp = (timestamp: string): string => {
        try {
            return new Date(timestamp).toLocaleString();
        } catch {
            return "Invalid timestamp";
        }
    };

    const getStatusColor = (status: string): string => {
        switch (status.toLowerCase()) {
            case "ok":
                return "text-green-400";
            case "error":
            case "failed":
                return "text-red-400";
            case "warning":
                return "text-yellow-400";
            default:
                return "text-gray-400";
        }
    };

    const getStatusBgColor = (status: string): string => {
        switch (status.toLowerCase()) {
            case "ok":
                return "bg-green-900";
            case "error":
            case "failed":
                return "bg-red-900";
            case "warning":
                return "bg-yellow-900";
            default:
                return "bg-gray-900";
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-light mb-2">
                        Server Health Monitor
                    </h1>
                    <p className="text-gray-400">
                        Development monitoring dashboard
                    </p>
                </div>

                {/* Main Health Card */}
                <div className="bg-gray-800 rounded-lg p-6 mb-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-medium">Server Status</h2>
                        <button
                            onClick={fetchHealthData}
                            disabled={loading}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 rounded-md transition-colors"
                        >
                            {loading ? "Refreshing..." : "Refresh"}
                        </button>
                    </div>

                    {loading && !healthData && (
                        <div className="text-center py-8">
                            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                            <p className="mt-2 text-gray-400">
                                Loading health data...
                            </p>
                        </div>
                    )}

                    {error && (
                        <div className="bg-red-900 border border-red-700 rounded-md p-4 mb-4">
                            <h3 className="text-red-300 font-medium mb-1">
                                Error
                            </h3>
                            <p className="text-red-400">{error}</p>
                        </div>
                    )}

                    {healthData && (
                        <div className="space-y-4">
                            {/* Status Indicator */}
                            <div className="flex items-center space-x-3">
                                <div
                                    className={`w-3 h-3 rounded-full ${getStatusBgColor(healthData.status)}`}
                                ></div>
                                <span
                                    className={`text-lg font-medium ${getStatusColor(healthData.status)}`}
                                >
                                    {healthData.status.toUpperCase()}
                                </span>
                            </div>

                            {/* Health Metrics */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-gray-700 rounded p-4">
                                    <h3 className="text-gray-400 text-sm mb-1">
                                        Uptime
                                    </h3>
                                    <p className="text-2xl font-mono">
                                        {formatUptime(healthData.uptime)}
                                    </p>
                                </div>
                                <div className="bg-gray-700 rounded p-4">
                                    <h3 className="text-gray-400 text-sm mb-1">
                                        Server Time
                                    </h3>
                                    <p className="text-sm font-mono">
                                        {formatTimestamp(
                                            healthData["time-stamp"],
                                        )}
                                    </p>
                                </div>
                            </div>

                            {/* Raw Data (for development) */}
                            <details className="bg-gray-700 rounded p-4">
                                <summary className="cursor-pointer text-gray-400 hover:text-white">
                                    Raw Response Data
                                </summary>
                                <pre className="mt-2 text-xs text-gray-300 overflow-x-auto">
                                    {JSON.stringify(healthData, null, 2)}
                                </pre>
                            </details>
                        </div>
                    )}
                </div>

                {/* Footer Info */}
                <div className="text-center text-gray-500 text-sm">
                    <p>Last refresh: {lastRefresh.toLocaleString()}</p>
                    <p className="mt-1">Auto-refresh every 30 seconds</p>
                </div>
            </div>
        </div>
    );
};

export default Health;
