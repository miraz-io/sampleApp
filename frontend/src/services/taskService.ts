import axios from 'axios';
import { Task, TaskCreate, TaskUpdate } from '../types/task.ts';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const taskService = {
  async getTasks(): Promise<Task[]> {
    const response = await api.get('/api/tasks');
    return response.data;
  },

  async getTask(id: number): Promise<Task> {
    const response = await api.get(`/api/tasks/${id}`);
    return response.data;
  },

  async createTask(task: TaskCreate): Promise<Task> {
    const response = await api.post('/api/tasks', task);
    return response.data;
  },

  async updateTask(id: number, task: TaskUpdate): Promise<Task> {
    const response = await api.put(`/api/tasks/${id}`, task);
    return response.data;
  },

  async deleteTask(id: number): Promise<void> {
    await api.delete(`/api/tasks/${id}`);
  },

  async updateTaskStatus(id: number, status: string): Promise<Task> {
    const response = await api.patch(`/api/tasks/${id}/status?status=${status}`);
    return response.data;
  },
};
