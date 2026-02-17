interface ProgressBarProps {
  progress: number;
}

export default function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold text-gray-900">Onboarding Progress</h3>
        <span className="text-2xl font-bold text-primary-600">{progress}%</span>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className="bg-gradient-to-r from-primary-500 to-purple-600 h-4 rounded-full transition-all duration-500 ease-out relative overflow-hidden"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute inset-0 bg-white opacity-20 animate-pulse"></div>
        </div>
      </div>
      
      <p className="text-sm text-gray-600 mt-3">
        {progress === 100 
          ? '🎉 Congratulations! You\'ve completed all tasks!' 
          : `Keep going! ${100 - progress}% remaining`}
      </p>
    </div>
  );
}
