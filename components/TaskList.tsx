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
  CreditCard 
} from 'lucide-react';

interface Task {
  id: string;
  title: string;
  status: 'completed' | 'pending' | 'locked' | 'in-review';
  deadline: string;
  type: string;
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return <CheckCircle2 className="w-5 h-5 text-green-500" />;
    case 'pending':
      return <Circle className="w-5 h-5 text-yellow-500" />;
    case 'in-review':
      return <Clock className="w-5 h-5 text-blue-500" />;
    case 'locked':
      return <Lock className="w-5 h-5 text-gray-400" />;
    default:
      return <Circle className="w-5 h-5 text-gray-400" />;
  }
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'upload':
      return <UploadIcon className="w-4 h-4" />;
    case 'payment':
      return <CreditCard className="w-4 h-4" />;
    case 'verification':
      return <CheckCircle2 className="w-4 h-4" />;
    default:
      return <FileText className="w-4 h-4" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-green-50 border-green-200';
    case 'pending':
      return 'bg-yellow-50 border-yellow-200';
    case 'in-review':
      return 'bg-blue-50 border-blue-200';
    case 'locked':
      return 'bg-gray-50 border-gray-200';
    default:
      return 'bg-white border-gray-200';
  }
};

export default function TaskList() {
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

  const handleTaskClick = async (taskId: string, currentStatus: string) => {
    if (!user || currentStatus === 'locked' || currentStatus === 'in-review') return;

    const newStatus = currentStatus === 'completed' ? 'pending' : 'completed';
    const taskRef = doc(db, 'users', user.uid, 'tasks', taskId);
    
    try {
      await updateDoc(taskRef, { status: newStatus });
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div
          key={task.id}
          onClick={() => handleTaskClick(task.id, task.status)}
          className={`rounded-xl border-2 p-4 transition-all duration-200 ${getStatusColor(
            task.status
          )} ${
            task.status === 'locked' || task.status === 'in-review' 
              ? 'opacity-60 cursor-not-allowed' 
              : 'hover:shadow-md cursor-pointer'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 mt-1">
              {getStatusIcon(task.status)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-gray-900">{task.title}</h3>
                <div className="flex-shrink-0 p-2 bg-white rounded-lg">
                  {getTypeIcon(task.type)}
                </div>
              </div>
              
              <div className="flex items-center gap-4 mt-2">
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${
                    task.status === 'completed'
                      ? 'bg-green-100 text-green-700'
                      : task.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-700'
                      : task.status === 'in-review'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {task.status === 'in-review' ? 'In Review' : task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                </span>
                
                <span className="text-xs text-gray-600 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Due: {new Date(task.deadline).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
