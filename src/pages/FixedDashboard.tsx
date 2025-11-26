import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { MapPin, Activity, TrendingUp, AlertTriangle, LogOut, TrendingDown, Minus, CheckCircle, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function FixedDashboard() {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [animateStats, setAnimateStats] = useState(false);

    useEffect(() => {
        setAnimateStats(true);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const stats = [
        { icon: MapPin, label: 'Active Stations', value: '24', color: 'text-blue-600', bg: 'bg-blue-50' },
        { icon: Activity, label: 'Online Now', value: '22', color: 'text-green-600', bg: 'bg-green-50' },
        { icon: TrendingUp, label: 'Data Points/Hour', value: '1,440', color: 'text-purple-600', bg: 'bg-purple-50' },
        { icon: AlertTriangle, label: 'Alerts Today', value: '3', color: 'text-orange-600', bg: 'bg-orange-50' },
    ];

    const recentData = [
        { id: 1, station: 'Station Alpha', location: 'Downtown Tunis', pm25: 32.5, no2: 28.3, status: 'good', trend: 'down' },
        { id: 2, station: 'Station Beta', location: 'Industrial Zone', pm25: 78.2, no2: 45.1, status: 'moderate', trend: 'up' },
        { id: 3, station: 'Station Gamma', location: 'Residential Area', pm25: 18.9, no2: 15.6, status: 'good', trend: 'stable' },
        { id: 4, station: 'Station Delta', location: 'Port Area', pm25: 92.4, no2: 58.7, status: 'poor', trend: 'up' },
        { id: 5, station: 'Station Epsilon', location: 'City Center', pm25: 45.3, no2: 32.8, status: 'moderate', trend: 'down' },
        { id: 6, station: 'Station Zeta', location: 'Suburbs', pm25: 22.1, no2: 18.4, status: 'good', trend: 'stable' },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'good': return 'bg-green-100 text-green-700';
            case 'moderate': return 'bg-yellow-100 text-yellow-700';
            case 'poor': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getTrendIcon = (trend: string) => {
        switch (trend) {
            case 'up': return <TrendingUp className="w-4 h-4 text-red-600" />;
            case 'down': return <TrendingDown className="w-4 h-4 text-green-600" />;
            case 'stable': return <Minus className="w-4 h-4 text-gray-600" />;
            default: return null;
        }
    };

    const getPM25Color = (value: number) => {
        if (value < 30) return 'text-green-600';
        if (value < 60) return 'text-yellow-600';
        return 'text-red-600';
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm sticky top-0 z-10">
                <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <MapPin className="w-8 h-8 text-[#2E8B57]" />
                        <div>
                            <h1 className="text-2xl font-bold text-[#343A40]">Fixed Monitoring Stations</h1>
                            <p className="text-sm text-[#343A40]/60">Real-time environmental monitoring</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all hover:scale-105"
                    >
                        <LogOut className="w-4 h-4" />
                        Logout
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                {/* Stats Grid with Animation */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => (
                        <div
                            key={stat.label}
                            className={`bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 transform ${animateStats ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                                }`}
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className={`p-3 rounded-lg ${stat.bg}`}>
                                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                                </div>
                            </div>
                            <div className="text-3xl font-bold text-[#343A40] mb-1">{stat.value}</div>
                            <div className="text-sm text-[#343A40]/60">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Map Placeholder with Animation */}
                <div className="bg-white rounded-xl shadow-sm p-8 mb-8 animate-fadeIn">
                    <h2 className="text-xl font-bold text-[#343A40] mb-4 flex items-center gap-2">
                        <MapPin className="w-6 h-6 text-[#2E8B57]" />
                        Station Locations
                    </h2>
                    <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-lg h-96 flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                        <div className="text-center text-[#343A40]/60 z-10">
                            <MapPin className="w-16 h-16 mx-auto mb-4 opacity-30 animate-pulse" />
                            <p className="font-semibold">Interactive Map</p>
                            <p className="text-sm mt-2">Real-time station locations and status</p>
                        </div>
                    </div>
                </div>

                {/* Enhanced Data Table */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden animate-fadeIn">
                    <div className="p-6 border-b border-gray-200">
                        <h2 className="text-xl font-bold text-[#343A40] flex items-center gap-2">
                            <Activity className="w-6 h-6 text-[#2E8B57]" />
                            Recent Measurements
                        </h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-[#343A40]">Station</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-[#343A40]">Location</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-[#343A40]">PM2.5 (µg/m³)</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-[#343A40]">NO2 (µg/m³)</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-[#343A40]">Trend</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-[#343A40]">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentData.map((row, index) => (
                                    <tr
                                        key={row.id}
                                        className="border-b border-gray-100 hover:bg-blue-50/50 transition-all duration-200 animate-slideIn"
                                        style={{ animationDelay: `${index * 50}ms` }}
                                    >
                                        <td className="py-4 px-6">
                                            <div className="font-semibold text-[#343A40]">{row.station}</div>
                                        </td>
                                        <td className="py-4 px-6 text-sm text-[#343A40]/70">{row.location}</td>
                                        <td className={`py-4 px-6 font-bold ${getPM25Color(row.pm25)}`}>{row.pm25}</td>
                                        <td className="py-4 px-6 font-medium">{row.no2}</td>
                                        <td className="py-4 px-6">{getTrendIcon(row.trend)}</td>
                                        <td className="py-4 px-6">
                                            <span className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide ${getStatusColor(row.status)}`}>
                                                {row.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Status Summary */}
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                    <div className="bg-green-50 border border-green-200 rounded-xl p-6 animate-fadeIn">
                        <div className="flex items-center gap-3 mb-2">
                            <CheckCircle className="w-6 h-6 text-green-600" />
                            <h3 className="font-bold text-green-900">Good Quality</h3>
                        </div>
                        <p className="text-3xl font-bold text-green-700">14 Stations</p>
                        <p className="text-sm text-green-600 mt-1">Air quality is satisfactory</p>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 animate-fadeIn" style={{ animationDelay: '100ms' }}>
                        <div className="flex items-center gap-3 mb-2">
                            <AlertTriangle className="w-6 h-6 text-yellow-600" />
                            <h3 className="font-bold text-yellow-900">Moderate</h3>
                        </div>
                        <p className="text-3xl font-bold text-yellow-700">8 Stations</p>
                        <p className="text-sm text-yellow-600 mt-1">Acceptable for most people</p>
                    </div>

                    <div className="bg-red-50 border border-red-200 rounded-xl p-6 animate-fadeIn" style={{ animationDelay: '200ms' }}>
                        <div className="flex items-center gap-3 mb-2">
                            <XCircle className="w-6 h-6 text-red-600" />
                            <h3 className="font-bold text-red-900">Poor Quality</h3>
                        </div>
                        <p className="text-3xl font-bold text-red-700">2 Stations</p>
                        <p className="text-sm text-red-600 mt-1">Health effects for sensitive groups</p>
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }

        .animate-slideIn {
          animation: slideIn 0.3s ease-out forwards;
        }

        .bg-grid-pattern {
          background-image: 
            linear-gradient(0deg, transparent 24%, rgba(46, 139, 87, .05) 25%, rgba(46, 139, 87, .05) 26%, transparent 27%, transparent 74%, rgba(46, 139, 87, .05) 75%, rgba(46, 139, 87, .05) 76%, transparent 77%, transparent),
            linear-gradient(90deg, transparent 24%, rgba(46, 139, 87, .05) 25%, rgba(46, 139, 87, .05) 26%, transparent 27%, transparent 74%, rgba(46, 139, 87, .05) 75%, rgba(46, 139, 87, .05) 76%, transparent 77%, transparent);
          background-size: 50px 50px;
        }
      `}</style>
        </div>
    );
}
