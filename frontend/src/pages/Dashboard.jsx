import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { List, CheckCircle, Clock, TrendingUp, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState({ totalTasks: 0, completedTasks: 0, pendingTasks: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await api.get('/tasks/dashboard');
            setStats(response.data);
        } catch (error) {
            console.error("Failed to fetch stats", error);
        } finally {
            setLoading(false);
        }
    };

    const StatCard = ({ title, count, icon: Icon, color, gradient }) => (
        <div className={`relative overflow-hidden rounded-2xl p-6 shadow-lg text-white ${gradient} transform transition-all hover:scale-105 hover:shadow-2xl`}>
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-2xl"></div>
            <div className="flex items-center justify-between z-10 relative">
                <div>
                    <p className="text-sm font-medium opacity-90 mb-1">{title}</p>
                    <h3 className="text-4xl font-bold">{count}</h3>
                </div>
                <div className={`p-3 rounded-xl bg-white/20 backdrop-blur-sm`}>
                    <Icon size={28} className="text-white" />
                </div>
            </div>
            <div className="mt-4 flex items-center text-xs opacity-75 font-medium">
                <TrendingUp size={14} className="mr-1" />
                <span>Updated just now</span>
            </div>
        </div>
    );

    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600">
                        Welcome back, {user?.username || 'User'}!
                    </h1>
                    <p className="text-gray-500 mt-2 text-lg">Here's what's happening with your tasks today.</p>
                </div>
                <Link
                    to="/tasks"
                    className="inline-flex items-center justify-center px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-black transition-all shadow-lg hover:shadow-gray-400/50 font-medium"
                >
                    <Plus size={20} className="mr-2" />
                    Create New Task
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    title="Total Tasks"
                    count={stats.totalTasks}
                    icon={List}
                    gradient="bg-gradient-to-br from-blue-500 to-blue-600"
                />
                <StatCard
                    title="Completed"
                    count={stats.completedTasks}
                    icon={CheckCircle}
                    gradient="bg-gradient-to-br from-emerald-500 to-emerald-600"
                />
                <StatCard
                    title="Pending"
                    count={stats.pendingTasks}
                    icon={Clock}
                    gradient="bg-gradient-to-br from-indigo-500 to-purple-600"
                />
            </div>

            {/* Content Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Quick Tips / Placeholder */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Productivity Tips</h2>
                    <ul className="space-y-4">
                        <li className="flex items-start p-4 bg-blue-50 rounded-2xl">
                            <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-blue-500 text-white rounded-full font-bold text-sm mr-4">1</span>
                            <span className="text-gray-600">Break down large tasks into smaller, manageable sub-tasks to avoid feeling overwhelmed.</span>
                        </li>
                        <li className="flex items-start p-4 bg-purple-50 rounded-2xl">
                            <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-purple-500 text-white rounded-full font-bold text-sm mr-4">2</span>
                            <span className="text-gray-600">Prioritize your tasks using the High, Medium, and Low tags to focus on what matters most.</span>
                        </li>
                    </ul>
                </div>

                {/* Status Overview Placeholder */}
                <div className="bg-gray-900 p-8 rounded-3xl shadow-lg text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-gray-800 rounded-full blur-3xl opacity-50"></div>
                    <h2 className="text-2xl font-bold mb-6 relative z-10">Task Overview</h2>
                    <div className="space-y-6 relative z-10">
                        <div>
                            <div className="flex justify-between mb-2 text-sm font-medium text-gray-400">
                                <span>Completion Rate</span>
                                <span>
                                    {stats.totalTasks > 0 ? Math.round((stats.completedTasks / stats.totalTasks) * 100) : 0}%
                                </span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-3">
                                <div
                                    className="bg-emerald-500 h-3 rounded-full transition-all duration-1000 ease-out"
                                    style={{ width: `${stats.totalTasks > 0 ? (stats.completedTasks / stats.totalTasks) * 100 : 0}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-8">
                            <div className="bg-gray-800 p-4 rounded-xl">
                                <p className="text-gray-400 text-xs uppercase tracking-wider">Active</p>
                                <p className="text-2xl font-bold mt-1 text-white">{stats.pendingTasks}</p>
                            </div>
                            <div className="bg-gray-800 p-4 rounded-xl">
                                <p className="text-gray-400 text-xs uppercase tracking-wider">Done</p>
                                <p className="text-2xl font-bold mt-1 text-emerald-400">{stats.completedTasks}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
