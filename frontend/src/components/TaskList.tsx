import React, { useState } from 'react';
import { Task, TaskUpdate } from '../types/task.ts';
import TaskItem from './TaskItem.tsx';

interface TaskListProps {
  tasks: Task[];
  onUpdate: (id: number, task: TaskUpdate) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  onStatusChange: (id: number, status: string) => Promise<void>;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onUpdate, onDelete, onStatusChange }) => {
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleEdit = (id: number) => {
    setEditingId(id);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleSaveEdit = async (id: number, taskData: TaskUpdate) => {
    try {
      await onUpdate(id, taskData);
      setEditingId(null);
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <div className="text-gray-400 text-6xl mb-4">📝</div>
        <h3 className="text-xl font-medium text-gray-600 mb-2">No tasks yet</h3>
        <p className="text-gray-500">Create your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Your Tasks</h2>
      
      <div className="space-y-4">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            isEditing={editingId === task.id}
            onEdit={() => handleEdit(task.id)}
            onCancelEdit={handleCancelEdit}
            onSave={handleSaveEdit}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
            statusColor={getStatusColor(task.status)}
            statusText={getStatusText(task.status)}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
