'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  AlertCircle, 
  FileText, 
  Upload, 
  MessageSquare,
  LogOut,
  ChevronRight,
  Award,
  TrendingUp,
  Lock
} from 'lucide-react';
import { Phase, Task, OnboardingJourney, TaskStatus } from '@/lib/types/onboarding';
import { 
  DEFAULT_PHASES, 
  calculatePhaseCompletion, 
  calculateOverallProgress, 
  unlockNextPhase,
  getTaskStatus 
} from '@/lib/data/phases';

export default function StudentDashboard() {
  const router = useRouter();
  const [studentName] = useState('John Doe');
  const [onboardingJourney, setOnboardingJourney] = useState<OnboardingJourney>({
    studentId: 'student-1',
    currentPhase: 'docs',
    overallProgress: 0,
    phases: DEFAULT_PHASES,
    startedAt: new Date().toISOString()
  });
  const [selectedPhase, setSelectedPhase] = useState<string>('docs');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  // Update phase completion percentages
  useEffect(() => {
    const updatedPhases = onboardingJourney.phases.map(phase => ({
      ...phase,
      completionPercentage: calculatePhaseCompletion(phase)
    }));
    
    const overallProgress = calculateOverallProgress(updatedPhases);
    
    setOnboardingJourney(prev => ({
      ...prev,
      phases: updatedPhases,
      overallProgress
    }));
  }, []);

  const handleTaskClick = (task: Task) => {
    if (task.documentType) {
      setSelectedTask(task);
      setShowUploadModal(true);
    } else {
      // Mark as completed for non-document tasks
      completeTask(task.phase, task.id);
    }
  };

  const completeTask = (phaseId: string, taskId: string) => {
    setOnboardingJourney(prev => {
      const updatedPhases = prev.phases.map(phase => {
        if (phase.id === phaseId) {
          const updatedTasks = phase.tasks.map(task => {
            if (task.id === taskId) {
              return { ...task, status: 'completed' as TaskStatus, completedAt: new Date().toISOString() };
            }
            return task;
          });

          const updatedPhase = { ...phase, tasks: updatedTasks };
          const newCompletion = calculatePhaseCompletion(updatedPhase);
          
          // Check if phase is complete
          if (newCompletion === 100) {
            const unlockedPhases = unlockNextPhase(prev.phases, phase.id);
            return unlockedPhases.find(p => p.id === phaseId) || updatedPhase;
          }
          
          return updatedPhase;
        }
        return phase;
      });

      const overallProgress = calculateOverallProgress(updatedPhases);

      return {
        ...prev,
        phases: updatedPhases,
        overallProgress
      };
    });
  };

  const handleDocumentUpload = (file: File) => {
    if (!selectedTask) return;

    // Simulate upload and auto-verification
    setTimeout(() => {
      completeTask(selectedTask.phase, selectedTask.id);
      setShowUploadModal(false);
      setSelectedTask(null);
    }, 1500);
  };

  const handleLogout = () => {
    router.push('/');
  };

  const currentPhaseData = onboardingJourney.phases.find(p => p.id === selectedPhase);

  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-blue-500" />;
      case 'overdue':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Circle className="w-5 h-5 text-gray-300" />;
    }
  };

  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 border-green-200';
      case 'in-progress':
        return 'bg-blue-50 border-blue-200';
      case 'overdue':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Welcome, {studentName}! 👋</h1>
              <p className="text-sm text-gray-600 mt-1">Your onboarding journey is in progress</p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push('/chat')}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
              >
                <MessageSquare className="w-5 h-5" />
                Ask P.A.L.
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overall Progress Card */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl shadow-lg p-6 mb-8 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold">Onboarding Progress</h2>
              <p className="text-purple-100 mt-1">Complete all phases to start your college journey</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold">{onboardingJourney.overallProgress}%</div>
              <p className="text-sm text-purple-100">Overall Complete</p>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-purple-400/30 rounded-full h-3">
            <div
              className="bg-white rounded-full h-3 transition-all duration-500"
              style={{ width: `${onboardingJourney.overallProgress}%` }}
            />
          </div>

          {/* Phase Pills */}
          <div className="grid grid-cols-4 gap-4 mt-6">
            {onboardingJourney.phases.map((phase, index) => (
              <button
                key={phase.id}
                onClick={() => setSelectedPhase(phase.id)}
                disabled={phase.isLocked}
                className={`relative p-4 rounded-lg transition-all ${
                  phase.isLocked
                    ? 'bg-purple-500/30 cursor-not-allowed'
                    : selectedPhase === phase.id
                    ? 'bg-white text-purple-600 shadow-lg'
                    : 'bg-purple-500/50 hover:bg-purple-500/70'
                }`}
              >
                {phase.isLocked && (
                  <Lock className="w-4 h-4 absolute top-2 right-2 text-purple-200" />
                )}
                <div className="text-2xl font-bold mb-1">{index + 1}</div>
                <div className="text-sm font-semibold">{phase.name}</div>
                <div className="text-xs mt-1 opacity-90">{phase.completionPercentage}%</div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Phase Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6">
              {currentPhaseData ? (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{currentPhaseData.name}</h3>
                      <p className="text-gray-600 mt-1">{currentPhaseData.description}</p>
                    </div>
                    {currentPhaseData.isLocked && (
                      <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg">
                        <Lock className="w-5 h-5 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">Locked</span>
                      </div>
                    )}
                  </div>

                  {/* Task List */}
                  <div className="space-y-3">
                    {currentPhaseData.tasks.map((task) => {
                      const taskStatus = getTaskStatus(task);
                      return (
                        <div
                          key={task.id}
                          className={`border-2 rounded-lg p-4 transition-all ${getStatusColor(
                            taskStatus
                          )} ${
                            currentPhaseData.isLocked
                              ? 'opacity-50 cursor-not-allowed'
                              : task.status !== 'completed'
                              ? 'hover:shadow-md cursor-pointer'
                              : ''
                          }`}
                          onClick={() => !currentPhaseData.isLocked && task.status !== 'completed' && handleTaskClick(task)}
                        >
                          <div className="flex items-start gap-4">
                            <div className="mt-1">{getStatusIcon(taskStatus)}</div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-semibold text-gray-900">{task.title}</h4>
                                {task.deadline && task.status !== 'completed' && (
                                  <span className={`text-xs px-2 py-1 rounded ${
                                    taskStatus === 'overdue'
                                      ? 'bg-red-100 text-red-700'
                                      : 'bg-yellow-100 text-yellow-700'
                                  }`}>
                                    Due: {new Date(task.deadline).toLocaleDateString()}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-gray-600">{task.description}</p>
                              {task.documentType && task.status !== 'completed' && (
                                <div className="mt-3 flex items-center gap-2 text-purple-600">
                                  <Upload className="w-4 h-4" />
                                  <span className="text-sm font-medium">Click to upload document</span>
                                </div>
                              )}
                              {task.status === 'completed' && task.completedAt && (
                                <p className="text-xs text-green-600 mt-2">
                                  ✓ Completed on {new Date(task.completedAt).toLocaleDateString()}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Select a phase to view tasks</p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats Sidebar */}
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Stats</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium text-gray-700">Completed</span>
                  </div>
                  <span className="text-lg font-bold text-green-600">
                    {onboardingJourney.phases.reduce(
                      (sum, p) => sum + p.tasks.filter(t => t.status === 'completed').length,
                      0
                    )}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium text-gray-700">In Progress</span>
                  </div>
                  <span className="text-lg font-bold text-blue-600">
                    {onboardingJourney.phases.reduce(
                      (sum, p) => sum + p.tasks.filter(t => t.status === 'in-progress').length,
                      0
                    )}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Circle className="w-5 h-5 text-gray-400" />
                    <span className="text-sm font-medium text-gray-700">Not Started</span>
                  </div>
                  <span className="text-lg font-bold text-gray-600">
                    {onboardingJourney.phases.reduce(
                      (sum, p) => sum + p.tasks.filter(t => t.status === 'not-started').length,
                      0
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* Help Card */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-md p-6 text-white">
              <MessageSquare className="w-10 h-10 mb-3" />
              <h3 className="font-semibold text-lg mb-2">Need Help?</h3>
              <p className="text-sm text-indigo-100 mb-4">
                Ask P.A.L. anything about campus, courses, or procedures!
              </p>
              <button
                onClick={() => router.push('/chat')}
                className="w-full px-4 py-2 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
              >
                Start Chatting
              </button>
            </div>

            {/* Achievements Card */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-yellow-500" />
                <h3 className="font-semibold text-gray-900">Achievements</h3>
              </div>
              <div className="space-y-2">
                {onboardingJourney.overallProgress >= 25 && (
                  <div className="flex items-center gap-2 p-2 bg-yellow-50 rounded">
                    <Award className="w-4 h-4 text-yellow-600" />
                    <span className="text-sm text-gray-700">First Steps</span>
                  </div>
                )}
                {onboardingJourney.overallProgress >= 50 && (
                  <div className="flex items-center gap-2 p-2 bg-yellow-50 rounded">
                    <Award className="w-4 h-4 text-yellow-600" />
                    <span className="text-sm text-gray-700">Halfway Hero</span>
                  </div>
                )}
                {onboardingJourney.overallProgress >= 100 && (
                  <div className="flex items-center gap-2 p-2 bg-yellow-50 rounded">
                    <Award className="w-4 h-4 text-yellow-600" />
                    <span className="text-sm text-gray-700">Onboarding Complete!</span>
                  </div>
                )}
                {onboardingJourney.overallProgress < 25 && (
                  <p className="text-sm text-gray-500 text-center py-4">
                    Complete tasks to unlock achievements!
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && selectedTask && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{selectedTask.title}</h2>
            <p className="text-gray-600 mb-6">{selectedTask.description}</p>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-500 transition-colors cursor-pointer">
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    handleDocumentUpload(e.target.files[0]);
                  }
                }}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-sm font-medium text-gray-700">Click to upload</p>
                <p className="text-xs text-gray-500 mt-1">PDF, JPG, PNG (Max 5MB)</p>
              </label>
            </div>

            <div className="flex gap-4 mt-6">
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  setSelectedTask(null);
                }}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
