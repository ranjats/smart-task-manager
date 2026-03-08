import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Trash2, Edit, Check, X } from 'lucide-react';

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState('ALL'); // ALL, PENDING, COMPLETED
    const [showModal, setShowModal] = useState(false);
    const [currentTask, setCurrentTask] = useState({ title: '', description: '', priority: 'MEDIUM', dueDate: '' });
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        fetchTasks();
    }, [filter]);

    const fetchTasks = async () => {
        try {
            let url = '/tasks';
            if (filter !== 'ALL') {
                url += `?status=${filter}`;
            }
            const response = await api.get(url);
            setTasks(response.data);
        } catch (error) {
            console.error("Failed to fetch tasks", error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure?")) {
            await api.delete(`/tasks/${id}`);
            fetchTasks();
        }
    };

    const handleToggleStatus = async (task) => {
        const newStatus = task.status === 'PENDING' ? 'COMPLETED' : 'PENDING';
        await api.put(`/tasks/${task.id}`, { ...task, status: newStatus });
        fetchTasks();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await api.put(`/tasks/${currentTask.id}`, currentTask);
            } else {
                await api.post('/tasks', currentTask);
            }
            setShowModal(false);
            fetchTasks();
            resetForm();
        } catch (error) {
            console.error("Failed to save task", error);
        }
    };

    const openEditModal = (task) => {
        setCurrentTask(task);
        setIsEditing(true);
        setShowModal(true);
    };

    const resetForm = () => {
        setCurrentTask({ title: '', description: '', priority: 'MEDIUM', dueDate: '' });
        setIsEditing(false);
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'HIGH': return 'bg-red-100 text-red-800';
            case 'MEDIUM': return 'bg-yellow-100 text-yellow-800';
            case 'LOW': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">My Tasks</h1>
                <button
                    onClick={() => { resetForm(); setShowModal(true); }}
                    className="bg-blue-600 text-white px-4 py-2 rounded flex items-center space-x-2 hover:bg-blue-700 transition"
                >
                    <Plus size={20} />
                    <span>Add Task</span>
                </button>
            </div>

            <div className="mb-6 flex space-x-2">
                {['ALL', 'PENDING', 'COMPLETED'].map(status => (
                    <button
                        key={status}
                        onClick={() => setFilter(status)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition ${filter === status ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                    >
                        {status}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 gap-4">
                {tasks.map(task => (
                    <div key={task.id} className={`bg-white p-4 rounded-lg shadow border-l-4 ${task.status === 'COMPLETED' ? 'border-green-500 opacity-70' : 'border-blue-500'}`}>
                        <div className="flex justify-between items-start">
                            <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-1">
                                    <h3 className={`font-semibold text-lg ${task.status === 'COMPLETED' ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                                        {task.title}
                                    </h3>
                                    <span className={`text-xs px-2 py-1 rounded font-bold ${getPriorityColor(task.priority)}`}>
                                        {task.priority}
                                    </span>
                                </div>
                                <p className="text-gray-600 text-sm mb-2">{task.description}</p>
                                <div className="text-xs text-gray-400">Due: {task.dueDate || 'No Date'}</div>
                            </div>

                            <div className="flex items-center space-x-2 ml-4">
                                <button
                                    onClick={() => handleToggleStatus(task)}
                                    className={`p-2 rounded-full ${task.status === 'COMPLETED' ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200' : 'bg-green-100 text-green-600 hover:bg-green-200'}`}
                                    title={task.status === 'COMPLETED' ? "Mark Pending" : "Mark Complete"}
                                >
                                    {task.status === 'COMPLETED' ? <X size={18} /> : <Check size={18} />}
                                </button>
                                <button
                                    onClick={() => openEditModal(task)}
                                    className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200"
                                >
                                    <Edit size={18} />
                                </button>
                                <button
                                    onClick={() => handleDelete(task.id)}
                                    className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                {tasks.length === 0 && <p className="text-gray-500 text-center py-8">No tasks found.</p>}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
                        <h2 className="text-2xl font-bold mb-4 text-gray-800">{isEditing ? 'Edit Task' : 'New Task'}</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="block text-gray-700 mb-1 text-sm font-medium">Title</label>
                                <input
                                    type="text"
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={currentTask.title}
                                    onChange={(e) => setCurrentTask({ ...currentTask, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700 mb-1 text-sm font-medium">Description</label>
                                <textarea
                                    className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                                    rows="3"
                                    value={currentTask.description}
                                    onChange={(e) => setCurrentTask({ ...currentTask, description: e.target.value })}
                                ></textarea>
                            </div>
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div>
                                    <label className="block text-gray-700 mb-1 text-sm font-medium">Priority</label>
                                    <select
                                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                                        value={currentTask.priority}
                                        onChange={(e) => setCurrentTask({ ...currentTask, priority: e.target.value })}
                                    >
                                        <option value="LOW">Low</option>
                                        <option value="MEDIUM">Medium</option>
                                        <option value="HIGH">High</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-1 text-sm font-medium">Due Date</label>
                                    <input
                                        type="date"
                                        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                                        value={currentTask.dueDate}
                                        onChange={(e) => setCurrentTask({ ...currentTask, dueDate: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                                >
                                    Save Task
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Tasks;
