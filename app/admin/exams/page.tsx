'use client';

import { useState } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { FileEdit, Plus, Trash2, Edit, PlusCircle } from 'lucide-react';

interface Question {
  id: string;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: 'A' | 'B' | 'C' | 'D';
}

interface Exam {
  id: string;
  title: string;
  subject: string;
  duration: number;
  totalMarks: number;
  questions: Question[];
}

export default function ManageExamsPage() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [showExamForm, setShowExamForm] = useState(false);
  const [selectedExam, setSelectedExam] = useState<string | null>(null);
  const [showQuestionForm, setShowQuestionForm] = useState(false);
  
  const [examData, setExamData] = useState({
    title: '',
    subject: '',
    duration: 30,
    totalMarks: 100
  });

  const [questionData, setQuestionData] = useState({
    questionText: '',
    optionA: '',
    optionB: '',
    optionC: '',
    optionD: '',
    correctAnswer: 'A' as 'A' | 'B' | 'C' | 'D'
  });

  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleCreateExam = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!examData.title || !examData.subject) {
      setError('Please fill in all exam fields');
      return;
    }

    const newExam: Exam = {
      id: Date.now().toString(),
      title: examData.title,
      subject: examData.subject,
      duration: examData.duration,
      totalMarks: examData.totalMarks,
      questions: []
    };

    setExams([...exams, newExam]);
    setSuccess('Exam created successfully! Now add questions to it.');
    setExamData({ title: '', subject: '', duration: 30, totalMarks: 100 });
    setShowExamForm(false);
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!selectedExam) {
      setError('Please select an exam first');
      return;
    }

    if (!questionData.questionText || !questionData.optionA || !questionData.optionB || 
        !questionData.optionC || !questionData.optionD) {
      setError('Please fill in all question fields');
      return;
    }

    const newQuestion: Question = {
      id: Date.now().toString(),
      ...questionData
    };

    const updatedExams = exams.map(exam => {
      if (exam.id === selectedExam) {
        return { ...exam, questions: [...exam.questions, newQuestion] };
      }
      return exam;
    });

    setExams(updatedExams);
    setSuccess('Question added successfully!');
    setQuestionData({
      questionText: '',
      optionA: '',
      optionB: '',
      optionC: '',
      optionD: '',
      correctAnswer: 'A'
    });
    setShowQuestionForm(false);
  };

  const handleDeleteExam = (id: string) => {
    if (confirm('Are you sure? This will delete the exam and all its questions.')) {
      setExams(exams.filter(e => e.id !== id));
      setSuccess('Exam deleted successfully!');
      if (selectedExam === id) setSelectedExam(null);
    }
  };

  const handleDeleteQuestion = (examId: string, questionId: string) => {
    if (confirm('Are you sure you want to delete this question?')) {
      const updatedExams = exams.map(exam => {
        if (exam.id === examId) {
          return { ...exam, questions: exam.questions.filter(q => q.id !== questionId) };
        }
        return exam;
      });
      setExams(updatedExams);
      setSuccess('Question deleted successfully!');
    }
  };

  const currentExam = exams.find(e => e.id === selectedExam);

  return (
    <AdminLayout>
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Exams</h1>
            <p className="text-gray-600">Create exams and add questions</p>
          </div>
          <button
            onClick={() => setShowExamForm(true)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all shadow-md"
          >
            <Plus className="w-5 h-5" />
            Create New Exam
          </button>
        </div>

        {/* Messages */}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
            {success}
          </div>
        )}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {/* Create Exam Modal */}
        {showExamForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl p-8 max-w-2xl w-full">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Create New Exam</h2>
              
              <form onSubmit={handleCreateExam} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Exam Title *
                  </label>
                  <input
                    type="text"
                    value={examData.title}
                    onChange={(e) => setExamData({ ...examData, title: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Introduction to Computer Science"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    value={examData.subject}
                    onChange={(e) => setExamData({ ...examData, subject: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Computer Science"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Duration (minutes) *
                    </label>
                    <input
                      type="number"
                      value={examData.duration}
                      onChange={(e) => setExamData({ ...examData, duration: Number(e.target.value) })}
                      required
                      min="1"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Total Marks *
                    </label>
                    <input
                      type="number"
                      value={examData.totalMarks}
                      onChange={(e) => setExamData({ ...examData, totalMarks: Number(e.target.value) })}
                      required
                      min="1"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700"
                  >
                    Create Exam
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowExamForm(false)}
                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add Question Modal */}
        {showQuestionForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-white rounded-xl shadow-2xl p-8 max-w-3xl w-full my-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Add Question</h2>
              
              <form onSubmit={handleAddQuestion} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Question Text *
                  </label>
                  <textarea
                    value={questionData.questionText}
                    onChange={(e) => setQuestionData({ ...questionData, questionText: e.target.value })}
                    required
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="What is...?"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Option A *
                    </label>
                    <input
                      type="text"
                      value={questionData.optionA}
                      onChange={(e) => setQuestionData({ ...questionData, optionA: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Option B *
                    </label>
                    <input
                      type="text"
                      value={questionData.optionB}
                      onChange={(e) => setQuestionData({ ...questionData, optionB: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Option C *
                    </label>
                    <input
                      type="text"
                      value={questionData.optionC}
                      onChange={(e) => setQuestionData({ ...questionData, optionC: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Option D *
                    </label>
                    <input
                      type="text"
                      value={questionData.optionD}
                      onChange={(e) => setQuestionData({ ...questionData, optionD: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Correct Answer *
                  </label>
                  <select
                    value={questionData.correctAnswer}
                    onChange={(e) => setQuestionData({ ...questionData, correctAnswer: e.target.value as 'A' | 'B' | 'C' | 'D' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                  </select>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-semibold"
                  >
                    Add Question
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowQuestionForm(false)}
                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Exams List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">All Exams ({exams.length})</h2>
              
              {exams.length === 0 ? (
                <div className="text-center py-8">
                  <FileEdit className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500">No exams yet</p>
                  <p className="text-sm text-gray-400 mt-1">Create your first exam</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {exams.map((exam) => (
                    <div
                      key={exam.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedExam === exam.id
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-purple-300'
                      }`}
                      onClick={() => setSelectedExam(exam.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{exam.title}</h3>
                          <p className="text-sm text-gray-600">{exam.subject}</p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                            <span>🕒 {exam.duration} min</span>
                            <span>📝 {exam.questions.length} questions</span>
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteExam(exam.id);
                          }}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Questions Panel */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6">
              {currentExam ? (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">{currentExam.title}</h2>
                      <p className="text-sm text-gray-600 mt-1">
                        {currentExam.questions.length} question(s) • {currentExam.totalMarks} marks • {currentExam.duration} minutes
                      </p>
                    </div>
                    <button
                      onClick={() => setShowQuestionForm(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                    >
                      <PlusCircle className="w-5 h-5" />
                      Add Question
                    </button>
                  </div>

                  {currentExam.questions.length === 0 ? (
                    <div className="text-center py-12">
                      <FileEdit className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-500">No questions yet</p>
                      <p className="text-sm text-gray-400 mt-1">Add questions to this exam</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {currentExam.questions.map((q, index) => (
                        <div key={q.id} className="border-2 border-gray-200 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-900">Q{index + 1}. {q.questionText}</h3>
                            </div>
                            <button
                              onClick={() => handleDeleteQuestion(currentExam.id, q.id)}
                              className="text-red-500 hover:text-red-700 ml-2"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <div className={`p-2 rounded ${q.correctAnswer === 'A' ? 'bg-green-50 border border-green-200' : 'bg-gray-50'}`}>
                              <strong>A:</strong> {q.optionA}
                            </div>
                            <div className={`p-2 rounded ${q.correctAnswer === 'B' ? 'bg-green-50 border border-green-200' : 'bg-gray-50'}`}>
                              <strong>B:</strong> {q.optionB}
                            </div>
                            <div className={`p-2 rounded ${q.correctAnswer === 'C' ? 'bg-green-50 border border-green-200' : 'bg-gray-50'}`}>
                              <strong>C:</strong> {q.optionC}
                            </div>
                            <div className={`p-2 rounded ${q.correctAnswer === 'D' ? 'bg-green-50 border border-green-200' : 'bg-gray-50'}`}>
                              <strong>D:</strong> {q.optionD}
                            </div>
                          </div>
                          <p className="text-xs text-green-700 mt-2">✓ Correct Answer: {q.correctAnswer}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-12">
                  <FileEdit className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">Select an exam to view questions</p>
                  <p className="text-sm text-gray-400 mt-2">Or create a new exam to get started</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
