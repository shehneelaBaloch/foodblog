'use client';

import { useState } from 'react';
import { Coins, Download } from 'lucide-react';
import { FaGamepad, FaVideo, FaPaintBrush, FaPlayCircle, FaSnapchatGhost } from 'react-icons/fa';

interface AppTask {
  id: number;
  title: string;
  icon: JSX.Element;
  progress: number;
  installing: boolean;
  completed: boolean;
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<AppTask[]>([
    { id: 1, title: '8 Ball Pool', icon: <FaGamepad className="text-yellow-400 w-10 h-10" />, progress: 0, installing: false, completed: false },
    { id: 2, title: 'CapCut Video Editor', icon: <FaVideo className="text-blue-400 w-10 h-10" />, progress: 0, installing: false, completed: false },
    { id: 3, title: 'PicsArt', icon: <FaPaintBrush className="text-pink-400 w-10 h-10" />, progress: 0, installing: false, completed: false },
    { id: 4, title: 'MX Player', icon: <FaPlayCircle className="text-green-400 w-10 h-10" />, progress: 0, installing: false, completed: false },
    { id: 5, title: 'Snapchat', icon: <FaSnapchatGhost className="text-yellow-300 w-10 h-10" />, progress: 0, installing: false, completed: false },
  ]);

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;

  const handleInstall = (id: number) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, installing: true } : task
      )
    );

    let current = 0;
    const interval = setInterval(() => {
      current += 10;
      setTasks(prev =>
        prev.map(task =>
          task.id === id ? { ...task, progress: current } : task
        )
      );

      if (current >= 100) {
        clearInterval(interval);
        setTasks(prev =>
          prev.map(task =>
            task.id === id ? { ...task, installing: false, completed: true } : task
          )
        );
      }
    }, 150);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 to-black text-white p-6 pb-24">
      {/* Header with task count */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Coins className="text-yellow-400" /> Tasks to Earn
        </h1>
        <div className="text-sm md:text-base">
          <span className="font-semibold">{completed}</span> / {total} completed
        </div>
      </div>

      {/* Render App Installation Tasks */}
      <div className="space-y-6">
        {tasks.map(task => (
          <div
            key={task.id}
            className="rounded-2xl bg-purple-800/40 border border-purple-500/30 p-5 shadow"
          >
            <div className="flex items-center justify-between gap-4">
              {/* Icon + Title */}
              <div className="flex items-center gap-3">
                {task.icon}
                <div>
                  <h2 className="text-lg font-semibold">{task.title}</h2>
                  <p className="text-purple-200/80 text-xs">Install to earn</p>
                </div>
              </div>

              {/* Install Button */}
              <button
                onClick={() => handleInstall(task.id)}
                disabled={task.installing || task.completed}
                className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 text-black px-4 py-2 font-semibold hover:bg-yellow-300 disabled:opacity-60 disabled:cursor-not-allowed transition"
              >
                <Download className="w-5 h-5" />
                {task.completed
                  ? 'Installed ✅'
                  : task.installing
                  ? 'Installing…'
                  : 'Click to install'}
              </button>
            </div>

            {/* Progress bar */}
            <div className="mt-4">
              <div className="flex justify-between text-xs mb-1">
                <span>Progress</span>
                <span>{task.progress}%</span>
              </div>
              <div className="h-3 w-full bg-purple-900/70 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-yellow-300 to-yellow-500 transition-all duration-300"
                  style={{ width: `${task.progress}%` }}
                  aria-valuenow={task.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  role="progressbar"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
