'use client';

import AdminLayout from '@/components/AdminLayout';
import { Users, FileEdit, BarChart3, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Overview of the P.A.L system</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-10 h-10 text-blue-600" />
            </div>
            <p className="text-gray-600 text-sm mb-1">Total Users</p>
            <p className="text-3xl font-bold text-gray-900">0</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-10 h-10 text-green-600" />
            </div>
            <p className="text-gray-600 text-sm mb-1">Students</p>
            <p className="text-3xl font-bold text-gray-900">0</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <FileEdit className="w-10 h-10 text-purple-600" />
            </div>
            <p className="text-gray-600 text-sm mb-1">Total Exams</p>
            <p className="text-3xl font-bold text-gray-900">0</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <BarChart3 className="w-10 h-10 text-orange-600" />
            </div>
            <p className="text-gray-600 text-sm mb-1">Quiz Attempts</p>
            <p className="text-3xl font-bold text-gray-900">0</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <a
              href="/admin/users"
              className="p-6 border-2 border-blue-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center group"
            >
              <Users className="w-10 h-10 text-blue-600 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <p className="font-semibold text-gray-900 mb-1">Create User</p>
              <p className="text-sm text-gray-600">Add new student or admin</p>
            </a>

            <a
              href="/admin/exams"
              className="p-6 border-2 border-purple-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all text-center group"
            >
              <FileEdit className="w-10 h-10 text-purple-600 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <p className="font-semibold text-gray-900 mb-1">Create Exam</p>
              <p className="text-sm text-gray-600">Set up a new quiz</p>
            </a>

            <a
              href="/admin/results"
              className="p-6 border-2 border-orange-200 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-all text-center group"
            >
              <BarChart3 className="w-10 h-10 text-orange-600 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <p className="font-semibold text-gray-900 mb-1">View Results</p>
              <p className="text-sm text-gray-600">Check student scores</p>
            </a>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl shadow-md p-8 text-white">
          <h2 className="text-2xl font-bold mb-2">Welcome to P.A.L Admin Portal! 👋</h2>
          <p className="text-purple-100">
            Use the navigation menu to manage users, create exams, and view student results. 
            Get started by creating your first user account or setting up an exam.
          </p>
        </div>
      </div>
    </AdminLayout>
  );
}
