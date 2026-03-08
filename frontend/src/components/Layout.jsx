import React, { useContext } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, CheckSquare, LogOut, Menu } from 'lucide-react';

const Layout = () => {
    const { logout, user } = useContext(AuthContext);
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? 'bg-gray-700' : '';

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <div className="w-64 bg-gray-900 text-white flex flex-col">
                <div className="p-4 text-xl font-bold flex items-center space-x-2 border-b border-gray-800">
                    <Menu />
                    <span>Task Manager</span>
                </div>

                <div className="flex-1 py-4">
                    <nav>
                        <Link to="/" className={`flex items-center space-x-3 px-6 py-3 hover:bg-gray-800 transition ${isActive('/')}`}>
                            <LayoutDashboard size={20} />
                            <span>Dashboard</span>
                        </Link>
                        <Link to="/tasks" className={`flex items-center space-x-3 px-6 py-3 hover:bg-gray-800 transition ${isActive('/tasks')}`}>
                            <CheckSquare size={20} />
                            <span>Tasks</span>
                        </Link>
                    </nav>
                </div>

                <div className="p-4 border-t border-gray-800">
                    <div className="flex items-center space-x-3 mb-4 px-2">
                        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">
                            {user?.username?.charAt(0).toUpperCase()}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium truncate">{user?.username}</p>
                            <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={logout}
                        className="flex items-center space-x-2 w-full px-2 py-2 text-red-400 hover:bg-gray-800 rounded transition"
                    >
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto">
                <div className="p-8">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default Layout;
