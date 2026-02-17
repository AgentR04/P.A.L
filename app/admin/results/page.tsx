'use client';

import { useState } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { BarChart3, Filter, Download, TrendingUp } from 'lucide-react';

interface Result {
  id: string;
  studentUsername: string;
  examTitle: string;
  score: number;
  totalMarks: number;
  date: string;
  time: string;
  percentage: number;
  status: 'Passed' | 'Failed';
}

export default function ResultsPage() {
  // Sample data for demonstration
  const [results] = useState<Result[]>([
    {
      id: '1',
      studentUsername: 'john_doe',
      examTitle: 'Introduction to Programming',
      score: 85,
      totalMarks: 100,
      date: '2025-01-15',
      time: '10:30 AM',
      percentage: 85,
      status: 'Passed'
    },
    {
      id: '2',
      studentUsername: 'sarah_smith',
      examTitle: 'Data Structures',
      score: 72,
      totalMarks: 100,
      date: '2025-01-15',
      time: '11:45 AM',
      percentage: 72,
      status: 'Passed'
    },
    {
      id: '3',
      studentUsername: 'mike_johnson',
      examTitle: 'Introduction to Programming',
      score: 45,
      totalMarks: 100,
      date: '2025-01-15',
      time: '2:15 PM',
      percentage: 45,
      status: 'Failed'
    },
    {
      id: '4',
      studentUsername: 'emily_davis',
      examTitle: 'Algorithms',
      score: 92,
      totalMarks: 100,
      date: '2025-01-16',
      time: '9:00 AM',
      percentage: 92,
      status: 'Passed'
    },
    {
      id: '5',
      studentUsername: 'john_doe',
      examTitle: 'Data Structures',
      score: 78,
      totalMarks: 100,
      date: '2025-01-16',
      time: '11:30 AM',
      percentage: 78,
      status: 'Passed'
    }
  ]);

  const [filterStatus, setFilterStatus] = useState<'All' | 'Passed' | 'Failed'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Filter results
  const filteredResults = results.filter(result => {
    const matchesStatus = filterStatus === 'All' || result.status === filterStatus;
    const matchesSearch = 
      result.studentUsername.toLowerCase().includes(searchTerm.toLowerCase()) ||
      result.examTitle.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Calculate statistics
  const totalAttempts = results.length;
  const averageScore = results.reduce((sum, r) => sum + r.percentage, 0) / totalAttempts || 0;
  const passedCount = results.filter(r => r.status === 'Passed').length;
  const failedCount = results.filter(r => r.status === 'Failed').length;

  return (
    <AdminLayout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Exam Results</h1>
          <p className="text-gray-600">View and analyze student performance</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-blue-100">Total Attempts</p>
              <BarChart3 className="w-6 h-6 text-blue-200" />
            </div>
            <p className="text-3xl font-bold">{totalAttempts}</p>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-green-100">Passed</p>
              <TrendingUp className="w-6 h-6 text-green-200" />
            </div>
            <p className="text-3xl font-bold">{passedCount}</p>
            <p className="text-sm text-green-100 mt-1">
              {totalAttempts > 0 ? ((passedCount / totalAttempts) * 100).toFixed(1) : 0}% pass rate
            </p>
          </div>

          <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-red-100">Failed</p>
              <BarChart3 className="w-6 h-6 text-red-200" />
            </div>
            <p className="text-3xl font-bold">{failedCount}</p>
            <p className="text-sm text-red-100 mt-1">
              {totalAttempts > 0 ? ((failedCount / totalAttempts) * 100).toFixed(1) : 0}% fail rate
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-purple-100">Average Score</p>
              <TrendingUp className="w-6 h-6 text-purple-200" />
            </div>
            <p className="text-3xl font-bold">{averageScore.toFixed(1)}%</p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search by student username or exam title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Status Filter */}
            <div className="flex gap-2">
              {(['All', 'Passed', 'Failed'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                    filterStatus === status
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            {/* Export Button */}
            <button className="flex items-center gap-2 px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-all">
              <Download className="w-5 h-5" />
              Export
            </button>
          </div>
        </div>

        {/* Results Table */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          {filteredResults.length === 0 ? (
            <div className="text-center py-12">
              <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No results found</p>
              <p className="text-sm text-gray-400 mt-2">
                {searchTerm || filterStatus !== 'All' 
                  ? 'Try adjusting your filters'
                  : 'Results will appear here once students complete exams'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Student</th>
                    <th className="px-6 py-4 text-left font-semibold">Exam Title</th>
                    <th className="px-6 py-4 text-left font-semibold">Score</th>
                    <th className="px-6 py-4 text-left font-semibold">Percentage</th>
                    <th className="px-6 py-4 text-left font-semibold">Status</th>
                    <th className="px-6 py-4 text-left font-semibold">Date & Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredResults.map((result, index) => (
                    <tr 
                      key={result.id} 
                      className={`hover:bg-gray-50 transition-colors ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white font-semibold">
                            {result.studentUsername.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-medium text-gray-900">{result.studentUsername}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-700">{result.examTitle}</td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-gray-900">
                          {result.score}/{result.totalMarks}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                            <div
                              className={`h-2 rounded-full ${
                                result.percentage >= 70 
                                  ? 'bg-green-500' 
                                  : result.percentage >= 50 
                                  ? 'bg-yellow-500' 
                                  : 'bg-red-500'
                              }`}
                              style={{ width: `${result.percentage}%` }}
                            />
                          </div>
                          <span className="font-medium text-gray-900">{result.percentage}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                            result.status === 'Passed'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {result.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm">
                          <div className="text-gray-900 font-medium">{result.date}</div>
                          <div className="text-gray-500">{result.time}</div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Results Summary */}
        {filteredResults.length > 0 && (
          <div className="mt-6 text-sm text-gray-600 text-center">
            Showing {filteredResults.length} of {totalAttempts} result(s)
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
