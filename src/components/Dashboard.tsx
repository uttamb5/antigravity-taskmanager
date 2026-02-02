import React, { useState } from 'react';
import { useTaskStore } from '../store/useTaskStore';
import { cn } from '../lib/utils';

export const Dashboard: React.FC = () => {
    const { tasks, addTask, toggleTask, removeTask, logout } = useTaskStore();
    const [newTaskText, setNewTaskText] = useState('');

    const handleAddTask = () => {
        if (newTaskText.trim()) {
            addTask(newTaskText);
            setNewTaskText('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleAddTask();
        }
    };

    const handleLogout = () => {
        logout();
    };

    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden font-display bg-background-light dark:bg-background-dark">
            <div className="layout-container flex h-full grow flex-col">
                {/* Top Navigation Bar */}
                <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#dce2e5] dark:border-gray-700 px-10 py-3 bg-white dark:bg-background-dark">
                    <div className="flex items-center gap-4 text-[#111518] dark:text-white">
                        <div className="size-6 text-primary">
                            <span className="material-symbols-outlined text-3xl">check_circle</span>
                        </div>
                        <h2 className="text-[#111518] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Task Manager</h2>
                    </div>
                    <div className="flex flex-1 justify-end gap-8 items-center">
                        <nav className="flex gap-6 mr-4 hidden md:flex"> {/* Added hidden md:flex for responsiveness if needed, but keeping original classes mostly */}
                            <a className="text-sm font-medium text-primary" href="#">Dashboard</a>
                            <a className="text-sm font-medium text-[#637c88] hover:text-primary transition-colors" href="#">Calendar</a>
                            <a className="text-sm font-medium text-[#637c88] hover:text-primary transition-colors" href="#">Settings</a>
                        </nav>
                        <div
                            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border border-gray-200"
                            data-alt="User profile avatar placeholder"
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB2gc2hbBLsFUx2aM_cuKIoBvY4jzZVwigUjlMAwWVsmKQILltO3gdCjXu6phmAO6kfvlhStjMMPH7xKDmJi2R8jSboHxMYYLOrjpP30y92txldI3P_y0RQh1kj1VKZNmQi7hVj3ky4A5atdE2dQhvizYWeP3r61HphSzywNsuE0_IuQAbuAEjHH1DFPNCpSiju9vE4LSkwqnRkBfEbjkkSyV9FEryKFQ0n7YJZz6RrWA6_udNps4P5oxfE7TBywhKmV6Uj-baqzCaE")' }}
                        >
                        </div>
                    </div>
                </header>

                {/* Main Content Area */}
                <main className="flex flex-1 justify-center py-10 px-4">
                    <div className="layout-content-container flex flex-col max-w-[800px] flex-1">
                        {/* Page Heading */}
                        <div className="flex flex-wrap justify-between gap-3 p-4 mb-4">
                            <p className="text-[#111518] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">Your Tasks</p>
                        </div>

                        {/* Checklist Section */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-[#dce2e5] dark:border-gray-700 p-6 mb-8">
                            <div className="px-2 space-y-2">
                                {tasks.map((task) => (
                                    <div key={task.id} className="group flex gap-x-4 py-4 flex-row items-center border-b border-gray-50 dark:border-gray-700 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors px-2 rounded-lg">
                                        <label className="flex flex-1 gap-x-4 items-center cursor-pointer">
                                            <input
                                                className="h-6 w-6 rounded border-[#dce2e5] border-2 bg-transparent text-primary checked:bg-primary checked:border-primary focus:ring-0 focus:ring-offset-0 focus:outline-none"
                                                type="checkbox"
                                                checked={task.completed}
                                                onChange={() => toggleTask(task.id)}
                                            />
                                            <p className={cn(
                                                "text-[#111518] dark:text-gray-200 text-lg font-normal leading-normal transition-all",
                                                task.completed && "line-through text-gray-400 dark:text-gray-500"
                                            )}>
                                                {task.text}
                                            </p>
                                        </label>
                                        <button
                                            onClick={() => removeTask(task.id)}
                                            className="opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20"
                                            title="Delete task"
                                        >
                                            <span className="material-symbols-outlined">delete</span>
                                        </button>
                                    </div>
                                ))}
                                {tasks.length === 0 && (
                                    <div className="flex flex-col items-center justify-center py-12 text-center">
                                        <span className="material-symbols-outlined text-6xl text-gray-200 dark:text-gray-700 mb-4">task_alt</span>
                                        <p className="text-[#111518] dark:text-gray-300 text-lg font-medium">No tasks yet</p>
                                        <p className="text-[#637c88] text-sm mt-1">Add a task below to get started on your day!</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Add Task Input Section */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-[#dce2e5] dark:border-gray-700 p-6 mb-12">
                            <div className="flex flex-col md:flex-row items-end gap-4">
                                <label className="flex flex-col min-w-40 flex-1 w-full"> {/* Ensure w-full for mobile */}
                                    <p className="text-[#111518] dark:text-gray-200 text-base font-semibold leading-normal pb-2">New Task</p>
                                    <div className="relative w-full">
                                        <input
                                            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111518] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#dce2e5] dark:border-gray-600 bg-white dark:bg-gray-900 h-14 placeholder:text-[#637c88] p-[15px] text-base font-normal leading-normal"
                                            placeholder="Enter task description..."
                                            value={newTaskText}
                                            onChange={(e) => setNewTaskText(e.target.value)}
                                            onKeyDown={handleKeyDown}
                                        />
                                    </div>
                                </label>
                                <div className="flex pb-1 w-full md:w-auto"> {/* Adjusted for responsive button */}
                                    <button
                                        onClick={handleAddTask}
                                        className="flex w-full md:min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-6 bg-primary hover:bg-[#1589c4] transition-colors text-white text-base font-bold leading-normal tracking-[0.015em] shadow-md"
                                    >
                                        <span className="material-symbols-outlined mr-2">add</span>
                                        <span className="truncate">Add Task</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Logout / Utility Section */}
                        <div className="flex px-4 py-3 justify-center border-t border-[#dce2e5] dark:border-gray-700 pt-10">
                            <button
                                onClick={handleLogout}
                                className="flex min-w-[150px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 border-2 border-primary text-primary hover:bg-primary/10 transition-colors text-base font-bold leading-normal tracking-[0.015em]"
                            >
                                <span className="material-symbols-outlined mr-2">logout</span>
                                <span className="truncate">Logout</span>
                            </button>
                        </div>
                    </div>
                </main>

                {/* Footer Decorative Element */}
                <footer className="py-6 text-center text-[#637c88] text-sm">
                    <p>© 2024 Task Manager Dashboard. Stay productive.</p>
                </footer>
            </div>
        </div>
    );
};
