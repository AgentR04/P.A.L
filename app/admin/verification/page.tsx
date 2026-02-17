'use client';

import { useState } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Eye, 
  ThumbsUp, 
  ThumbsDown,
  Clock,
  Filter,
  Download
} from 'lucide-react';
import { UploadedDocument, TrafficLightStatus } from '@/lib/types/onboarding';
import { DOCUMENT_TYPE_LABELS } from '@/lib/data/phases';

export default function VerificationQueuePage() {
  // Sample documents for demonstration
  const [documents, setDocuments] = useState<UploadedDocument[]>([
    {
      id: 'doc-1',
      studentId: 'student-1',
      documentType: '10th_marksheet',
      fileName: '10th_marksheet_john.pdf',
      fileUrl: '/uploads/doc-1.pdf',
      uploadedAt: '2026-02-15T10:30:00Z',
      verificationStatus: 'yellow',
      extractedData: {
        name: 'John Deo', // Typo - should be "Doe"
        rollNumber: '12345',
        percentage: '85.5'
      },
      discrepancies: ['Name mismatch: "John Deo" vs. expected "John Doe"'],
    },
    {
      id: 'doc-2',
      studentId: 'student-2',
      documentType: 'aadhar_card',
      fileName: 'aadhar_sarah.jpg',
      fileUrl: '/uploads/doc-2.jpg',
      uploadedAt: '2026-02-16T14:20:00Z',
      verificationStatus: 'red',
      discrepancies: ['Document image is blurred', 'Unable to extract Aadhar number'],
      rejectionReason: 'Poor image quality - please upload a clearer photo'
    },
    {
      id: 'doc-3',
      studentId: 'student-3',
      documentType: '12th_marksheet',
      fileName: '12th_marksheet_mike.pdf',
      fileUrl: '/uploads/doc-3.pdf',
      uploadedAt: '2026-02-17T09:15:00Z',
      verificationStatus: 'green',
      extractedData: {
        name: 'Mike Johnson',
        rollNumber: '67890',
        percentage: '92.3'
      },
      reviewedBy: 'admin-1',
      reviewedAt: '2026-02-17T09:20:00Z'
    },
    {
      id: 'doc-4',
      studentId: 'student-4',
      documentType: 'transfer_certificate',
      fileName: 'tc_emily.pdf',
      fileUrl: '/uploads/doc-4.pdf',
      uploadedAt: '2026-02-18T08:00:00Z',
      verificationStatus: 'yellow',
      extractedData: {
        studentName: 'Emily Davis',
        issueDate: '2025-05-15'
      },
      discrepancies: ['Issue date is older than 12 months']
    },
    {
      id: 'doc-5',
      studentId: 'student-5',
      documentType: 'photo',
      fileName: 'photo_alex.jpg',
      fileUrl: '/uploads/doc-5.jpg',
      uploadedAt: '2026-02-18T11:30:00Z',
      verificationStatus: 'yellow',
      discrepancies: ['Background is not white', 'Photo dimensions may not meet requirements']
    }
  ]);

  const [filterStatus, setFilterStatus] = useState<'All' | TrafficLightStatus>('All');
  const [selectedDoc, setSelectedDoc] = useState<UploadedDocument | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  // Filter documents
  const filteredDocs = documents.filter(doc => 
    filterStatus === 'All' || doc.verificationStatus === filterStatus
  );

  // Sort: Red first, then Yellow, then Green
  const sortedDocs = [...filteredDocs].sort((a, b) => {
    const priority: Record<TrafficLightStatus, number> = { red: 1, yellow: 2, green: 3 };
    return priority[a.verificationStatus] - priority[b.verificationStatus];
  });

  // Calculate stats
  const stats = {
    total: documents.length,
    pending: documents.filter(d => d.verificationStatus === 'yellow').length,
    rejected: documents.filter(d => d.verificationStatus === 'red').length,
    approved: documents.filter(d => d.verificationStatus === 'green').length,
  };

  const handleApprove = (docId: string) => {
    setDocuments(docs =>
      docs.map(doc =>
        doc.id === docId
          ? {
              ...doc,
              verificationStatus: 'green' as TrafficLightStatus,
              reviewedBy: 'admin-user',
              reviewedAt: new Date().toISOString(),
            }
          : doc
      )
    );
    setSelectedDoc(null);
  };

  const handleReject = (docId: string) => {
    if (!rejectionReason.trim()) {
      alert('Please provide a reason for rejection');
      return;
    }

    setDocuments(docs =>
      docs.map(doc =>
        doc.id === docId
          ? {
              ...doc,
              verificationStatus: 'red' as TrafficLightStatus,
              rejectionReason,
              reviewedBy: 'admin-user',
              reviewedAt: new Date().toISOString(),
            }
          : doc
      )
    );
    setSelectedDoc(null);
    setRejectionReason('');
  };

  const getStatusIcon = (status: TrafficLightStatus) => {
    switch (status) {
      case 'green':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'yellow':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'red':
        return <XCircle className="w-5 h-5 text-red-500" />;
    }
  };

  const getStatusBadge = (status: TrafficLightStatus) => {
    const styles = {
      green: 'bg-green-100 text-green-800',
      yellow: 'bg-yellow-100 text-yellow-800',
      red: 'bg-red-100 text-red-800',
    };

    const labels = {
      green: 'Auto-Approved',
      yellow: 'Needs Review',
      red: 'Rejected',
    };

    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${styles[status]}`}>
        {getStatusIcon(status)}
        {labels[status]}
      </span>
    );
  };

  return (
    <AdminLayout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Document Verification Queue</h1>
          <p className="text-gray-600">Review and verify student-uploaded documents</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-600">Total Documents</p>
              <FileText className="w-6 h-6 text-gray-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
          </div>

          <div className="bg-yellow-50 rounded-xl shadow-md p-6 border-2 border-yellow-200">
            <div className="flex items-center justify-between mb-2">
              <p className="text-yellow-700 font-medium">Needs Review</p>
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
            </div>
            <p className="text-3xl font-bold text-yellow-900">{stats.pending}</p>
          </div>

          <div className="bg-red-50 rounded-xl shadow-md p-6 border-2 border-red-200">
            <div className="flex items-center justify-between mb-2">
              <p className="text-red-700 font-medium">Rejected</p>
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <p className="text-3xl font-bold text-red-900">{stats.rejected}</p>
          </div>

          <div className="bg-green-50 rounded-xl shadow-md p-6 border-2 border-green-200">
            <div className="flex items-center justify-between mb-2">
              <p className="text-green-700 font-medium">Approved</p>
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-green-900">{stats.approved}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {(['All', 'red', 'yellow', 'green'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status as any)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    filterStatus === status
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {status === 'All' ? 'All' : status === 'red' ? 'Rejected' : status === 'yellow' ? 'Pending' : 'Approved'}
                </button>
              ))}
            </div>

            <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900">
              <Download className="w-5 h-5" />
              Export Report
            </button>
          </div>
        </div>

        {/* Documents Table */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          {sortedDocs.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No documents to review</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Status</th>
                    <th className="px-6 py-4 text-left font-semibold">Document Type</th>
                    <th className="px-6 py-4 text-left font-semibold">Student ID</th>
                    <th className="px-6 py-4 text-left font-semibold">Uploaded</th>
                    <th className="px-6 py-4 text-left font-semibold">Issues</th>
                    <th className="px-6 py-4 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {sortedDocs.map((doc, index) => (
                    <tr 
                      key={doc.id}
                      className={`hover:bg-gray-50 transition-colors ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                      }`}
                    >
                      <td className="px-6 py-4">
                        {getStatusBadge(doc.verificationStatus)}
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900">
                            {DOCUMENT_TYPE_LABELS[doc.documentType]}
                          </p>
                          <p className="text-sm text-gray-500">{doc.fileName}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-700">{doc.studentId}</td>
                      <td className="px-6 py-4">
                        <div className="text-sm">
                          <p className="text-gray-900">
                            {new Date(doc.uploadedAt).toLocaleDateString()}
                          </p>
                          <p className="text-gray-500">
                            {new Date(doc.uploadedAt).toLocaleTimeString()}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {doc.discrepancies && doc.discrepancies.length > 0 ? (
                          <div className="space-y-1">
                            {doc.discrepancies.map((issue, idx) => (
                              <p key={idx} className="text-sm text-red-600">• {issue}</p>
                            ))}
                          </div>
                        ) : (
                          <span className="text-sm text-green-600">No issues</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => setSelectedDoc(doc)}
                          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                        >
                          <Eye className="w-4 h-4" />
                          Review
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Review Modal */}
      {selectedDoc && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-4xl w-full my-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Document Review</h2>
              {getStatusBadge(selectedDoc.verificationStatus)}
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Document Info */}
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Document Type</label>
                  <p className="text-lg font-semibold text-gray-900">
                    {DOCUMENT_TYPE_LABELS[selectedDoc.documentType]}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">Student ID</label>
                  <p className="text-lg font-semibold text-gray-900">{selectedDoc.studentId}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">Uploaded</label>
                  <p className="text-gray-900">
                    {new Date(selectedDoc.uploadedAt).toLocaleString()}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">File Name</label>
                  <p className="text-gray-900">{selectedDoc.fileName}</p>
                </div>
              </div>

              {/* Extracted Data */}
              <div className="space-y-4">
                <label className="text-sm font-medium text-gray-600">Extracted Data</label>
                {selectedDoc.extractedData ? (
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    {Object.entries(selectedDoc.extractedData).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <span className="text-sm text-gray-600 capitalize">{key.replace(/_/g, ' ')}:</span>
                        <span className="text-sm font-medium text-gray-900">{value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 italic">No data extracted</p>
                )}

                {/* Discrepancies */}
                {selectedDoc.discrepancies && selectedDoc.discrepancies.length > 0 && (
                  <div>
                    <label className="text-sm font-medium text-red-600">Issues Found</label>
                    <div className="bg-red-50 rounded-lg p-4 space-y-2 mt-2">
                      {selectedDoc.discrepancies.map((issue, idx) => (
                        <p key={idx} className="text-sm text-red-700">• {issue}</p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Document Preview */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-600 mb-2 block">Document Preview</label>
              <div className="bg-gray-100 rounded-lg p-8 text-center">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Document preview would appear here</p>
                <p className="text-xs text-gray-500 mt-1">{selectedDoc.fileUrl}</p>
              </div>
            </div>

            {/* Rejection Reason Input */}
            {selectedDoc.verificationStatus === 'yellow' && (
              <div className="mb-6">
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Rejection Reason (if rejecting)
                </label>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Provide a clear reason for rejection..."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-4">
              {selectedDoc.verificationStatus === 'yellow' && (
                <>
                  <button
                    onClick={() => handleApprove(selectedDoc.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
                  >
                    <ThumbsUp className="w-5 h-5" />
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(selectedDoc.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold"
                  >
                    <ThumbsDown className="w-5 h-5" />
                    Reject
                  </button>
                </>
              )}
              <button
                onClick={() => {
                  setSelectedDoc(null);
                  setRejectionReason('');
                }}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
