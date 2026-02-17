'use client';

import { useRouter } from 'next/navigation';
import { Sparkles, UserCircle, Shield, CheckCircle, MessageSquare, Upload, TrendingUp, Clock, Zap } from 'lucide-react';

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-500 via-blue-600 to-purple-600">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12">
        {/* Logo/Brand Section */}
        <div className="text-center mb-16 animate-slide-in">
          <div className="inline-flex items-center justify-center w-28 h-28 bg-white rounded-full shadow-2xl mb-6">
            <Sparkles className="w-14 h-14 text-primary-600" />
          </div>
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-4 tracking-tight">
            P.A.L
          </h1>
          <p className="text-blue-100 text-2xl md:text-3xl font-semibold mb-3">
            Proactive Academic Lifecycle Agent
          </p>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Your intelligent digital companion for seamless academic onboarding 🎓
          </p>
        </div>

        {/* Features Section */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-white">
              <CheckCircle className="w-10 h-10 mb-3 text-green-300" />
              <h3 className="text-xl font-semibold mb-2">Task Tracking</h3>
              <p className="text-blue-100 text-sm">Stay on top of your onboarding with real-time task management</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-white">
              <MessageSquare className="w-10 h-10 mb-3 text-yellow-300" />
              <h3 className="text-xl font-semibold mb-2">24/7 AI Assistant</h3>
              <p className="text-blue-100 text-sm">Get instant answers from your Digital Senior anytime</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-white">
              <Upload className="w-10 h-10 mb-3 text-purple-300" />
              <h3 className="text-xl font-semibold mb-2">Smart Document Upload</h3>
              <p className="text-blue-100 text-sm">Drag-and-drop your documents with automatic processing</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-white">
              <TrendingUp className="w-10 h-10 mb-3 text-blue-300" />
              <h3 className="text-xl font-semibold mb-2">Progress Dashboard</h3>
              <p className="text-blue-100 text-sm">Visualize your journey with gamified progress tracking</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-white">
              <Zap className="w-10 h-10 mb-3 text-orange-300" />
              <h3 className="text-xl font-semibold mb-2">Real-time Sync</h3>
              <p className="text-blue-100 text-sm">All your data synced instantly across devices</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-white">
              <Clock className="w-10 h-10 mb-3 text-pink-300" />
              <h3 className="text-xl font-semibold mb-2">Time Saving</h3>
              <p className="text-blue-100 text-sm">Complete onboarding 3x faster with intelligent automation</p>
            </div>
          </div>
        </div>

        {/* Role Selection Cards */}
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Choose Your Portal</h2>
          
          <div className="grid md:grid-cols-2 gap-8 animate-slide-in">
            {/* Student Login Card */}
            <div
              onClick={() => router.push('/auth/student')}
              className="bg-white rounded-3xl shadow-2xl p-10 cursor-pointer hover:scale-105 hover:shadow-3xl transition-all duration-300 group border-4 border-transparent hover:border-blue-500"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <UserCircle className="w-12 h-12 text-white" />
                </div>
                
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Student Portal
                </h2>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Access your personalized onboarding journey, track tasks, upload documents, and get 24/7 assistance from your Digital Senior.
                </p>
                
                <div className="space-y-2 mb-6 text-left w-full">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Interactive Dashboard</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>AI-Powered Chatbot</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Document Management</span>
                  </div>
                </div>
                
                <button className="w-full py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-bold text-lg hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl">
                  Login as Student →
                </button>
              </div>
            </div>

            {/* Admin Login Card */}
            <div
              onClick={() => router.push('/auth/admin')}
              className="bg-white rounded-3xl shadow-2xl p-10 cursor-pointer hover:scale-105 hover:shadow-3xl transition-all duration-300 group border-4 border-transparent hover:border-purple-500"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <Shield className="w-12 h-12 text-white" />
                </div>
                
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Admin Dashboard
                </h2>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Manage students, monitor progress, create tasks, and oversee the entire onboarding process with powerful analytics.
                </p>
                
                <div className="space-y-2 mb-6 text-left w-full">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-purple-500" />
                    <span>User Management</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-purple-500" />
                    <span>Real-time Analytics</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-purple-500" />
                    <span>System Configuration</span>
                  </div>
                </div>
                
                <button className="w-full py-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-purple-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl">
                  Login as Admin →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 space-y-4">
          <div className="flex items-center justify-center gap-4 text-white text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Secure</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <span>Real-time</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
              <span>AI-Powered</span>
            </div>
          </div>
          <p className="text-blue-200 text-xs">
            Built with Next.js, Firebase & Advanced AI • © 2026 P.A.L
          </p>
        </div>
      </div>
    </main>
  );
}
