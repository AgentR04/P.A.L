'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';
import { collection, query, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { 
  CheckCircle2, 
  Circle, 
  Lock, 
  Clock,
  FileText,
  Upload as UploadIcon,
  CreditCard,
  Calendar,
  AlertCircle
} from 'lucide-react';

interface Task {
  id: string;
  title: string;
  status: 'completed' | 'pending' | 'locked' | 'in-review';
  deadline: string;
  type: string;
}

export default function TasksPage() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const tasksRef = collection(db, 'users', user.uid, 'tasks');
    const q = query(tasksRef);

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Task[];
      
      setTasks(tasksData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const toggleTaskStatus = async (taskId: string, currentStatus: string) => {
    if (!user || currentStatus === 'locked' || currentStatus === 'in-review') return;

    const newStatus = currentStatus === 'completed' ? 'pending' : 'completed';
    const taskRef = doc(db, 'users', user.uid, 'tasks', taskId);
    
    try {
      await updateDoc(taskRef, { status: newStatus });
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      completed: { color: 'bg-green-100 text-green-700', icon: CheckCircle2, text: 'Completed' },
      pending: { color: 'bg-yellow-100 text-yellow-700', icon: Circle, text: 'Pending' },
      'in-review': { color: 'bg-blue-100 text-blue-700', icon: Clock, text: 'In Review' },
      locked: { color: 'bg-gray-100 text-gray-600', icon: Lock, text: 'Locked' },
    };
    
    const badge = badges[status as keyof typeof badges] || badges.pending;
    const Icon = badge.icon;
    
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${badge.color}`}>
        <Icon className="w-3 h-3" />
        {badge.text}
      </span>
    );
  };

  const getDaysUntilDeadline = (deadline: string) => {
    const today = new Date();
    const due = new Date(deadline);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { text: 'Overdue', color: 'text-red-600' };
    if (diffDays === 0) return { text: 'Due today', color: 'text-orange-600' };
    if (diffDays <= 3) return { text: `${diffDays} days left`, color: 'text-orange-600' };
    return { text: `${diffDays} days left`, color: 'text-gray-600' };
  };

  if (loading) {
    return (
      <div className="p-8 max-w-6xl mx-auto">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 bg-gray-200 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  const completedTasks = tasks.filter(t => t.status === 'completed');
  const pendingTasks = tasks.filter(t => t.status === 'pending');
  const inReviewTasks = tasks.filter(t => t.status === 'in-review');
  const lockedTasks = tasks.filter(t => t.status === 'locked');

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Tasks</h1>
        <p className="text-gray-600">Manage and track your onboarding tasks</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-medium">Completed</p>
              <p className="text-2xl font-bold text-green-700">{completedTasks.length}</p>
            </div>
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-4 border border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-600 text-sm font-medium">Pending</p>
              <p className="text-2xl font-bold text-yellow-700">{pendingTasks.length}</p>
            </div>
            <AlertCircle className="w-8 h-8 text-yellow-600" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-sm font-medium">In Review</p>
              <p className="text-2xl font-bold text-blue-700">{inReviewTasks.length}</p>
            </div>
            <Clock className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Locked</p>
              <p className="text-2xl font-bold text-gray-700">{lockedTasks.length}</p>
            </div>
            <Lock className="w-8 h-8 text-gray-600" />
          </div>
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        {tasks.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No tasks found</p>
          </div>
        ) : (
          tasks.map((task) => {
            const daysInfo = getDaysUntilDeadline(task.deadline);
            
            return (
              <div
                key={task.id}
                className={`bg-white rounded-xl border-2 p-6 transition-all duration-200 hover:shadow-md ${
                  task.status === 'locked' ? 'opacity-60' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    {/* Checkbox */}
                    <button
                      onClick={() => toggleTaskStatus(task.id, task.status)}
                      disabled={task.status === 'locked' || task.status === 'in-review'}
                      className={`mt-1 ${
                        task.status === 'locked' || task.status === 'in-review'
                          ? 'cursor-not-allowed'
                          : 'cursor-pointer hover:scale-110'
                      } transition-transform`}
                    >
                      {task.status === 'completed' ? (
                        <CheckCircle2 className="w-6 h-6 text-green-500" />
                      ) : task.status === 'in-review' ? (
                        <Clock className="w-6 h-6 text-blue-500" />
                      ) : task.status === 'locked' ? (
                        <Lock className="w-6 h-6 text-gray-400" />
                      ) : (
                        <Circle className="w-6 h-6 text-gray-300 hover:text-primary-500" />
                      )}
                    </button>

                    {/* Task Info */}
                    <div className="flex-1">
                      <h3 className={`text-lg font-semibold mb-2 ${
                        task.status === 'completed' ? 'line-through text-gray-500' : 'text-gray-900'
                      }`}>
                        {task.title}
                      </h3>
                      
                      <div className="flex flex-wrap items-center gap-3">
                        {getStatusBadge(task.status)}
                        
                        <span className={`flex items-center gap-1 text-sm ${daysInfo.color}`}>
                          <Calendar className="w-4 h-4" />
                          {new Date(task.deadline).toLocaleDateString()} • {daysInfo.text}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
