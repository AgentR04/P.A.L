'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useState, useCallback } from 'react';
import { ref, uploadBytesResumable, getDownloadURL, listAll, deleteObject } from 'firebase/storage';
import { storage } from '@/firebase/config';
import { Upload, File, CheckCircle2, X, Loader2, Trash2, Download, Eye } from 'lucide-react';

interface UploadedFile {
  name: string;
  url: string;
  progress: number;
  status: 'uploading' | 'success' | 'error';
}

interface StoredFile {
  name: string;
  url: string;
  uploadedAt: Date;
}

export default function DocumentsPage() {
  const { user } = useAuth();
  const [uploadingFiles, setUploadingFiles] = useState<UploadedFile[]>([]);
  const [storedFiles, setStoredFiles] = useState<StoredFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);

  const loadStoredFiles = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const storageRef = ref(storage, `users/${user.uid}/documents/`);
      const result = await listAll(storageRef);
      
      const files = await Promise.all(
        result.items.map(async (item) => {
          const url = await getDownloadURL(item);
          return {
            name: item.name,
            url,
            uploadedAt: new Date(),
          };
        })
      );
      
      setStoredFiles(files);
    } catch (error) {
      console.error('Error loading files:', error);
    } finally {
      setLoading(false);
    }
  };

  useState(() => {
    loadStoredFiles();
  });

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    droppedFiles.forEach((file) => uploadFile(file));
  }, [user]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    selectedFiles.forEach((file) => uploadFile(file));
  }, [user]);

  const uploadFile = async (file: File) => {
    if (!user) return;

    const fileData: UploadedFile = {
      name: file.name,
      url: '',
      progress: 0,
      status: 'uploading',
    };

    setUploadingFiles((prev) => [...prev, fileData]);

    try {
      const storageRef = ref(storage, `users/${user.uid}/documents/${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setUploadingFiles((prev) =>
            prev.map((f) =>
              f.name === file.name ? { ...f, progress } : f
            )
          );
        },
        (error) => {
          console.error('Upload error:', error);
          setUploadingFiles((prev) =>
            prev.map((f) =>
              f.name === file.name ? { ...f, status: 'error' } : f
            )
          );
        },
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          
          setUploadingFiles((prev) =>
            prev.map((f) =>
              f.name === file.name
                ? { ...f, url: downloadURL, status: 'success', progress: 100 }
                : f
            )
          );

          // Refresh stored files
          setTimeout(() => {
            loadStoredFiles();
            setUploadingFiles((prev) => prev.filter((f) => f.name !== file.name));
          }, 1500);
        }
      );
    } catch (error) {
      console.error('Error uploading file:', error);
      setUploadingFiles((prev) =>
        prev.map((f) =>
          f.name === file.name ? { ...f, status: 'error' } : f
        )
      );
    }
  };

  const deleteFile = async (fileName: string) => {
    if (!user || !confirm('Are you sure you want to delete this file?')) return;

    try {
      const fileRef = ref(storage, `users/${user.uid}/documents/${fileName}`);
      await deleteObject(fileRef);
      loadStoredFiles();
    } catch (error) {
      console.error('Error deleting file:', error);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Documents</h1>
        <p className="text-gray-600">Upload and manage your documents</p>
      </div>

      {/* Upload Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-12 mb-8 transition-all duration-200 ${
          isDragging
            ? 'border-primary-500 bg-primary-50 scale-105'
            : 'border-gray-300 bg-white hover:border-primary-400'
        }`}
      >
        <input
          type="file"
          onChange={handleFileSelect}
          multiple
          className="hidden"
          id="file-upload"
          accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
        />
        
        <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mb-4">
            <Upload className="w-10 h-10 text-primary-600" />
          </div>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Drop your documents here
          </h3>
          
          <p className="text-gray-600 text-center mb-4">
            or click to browse files
          </p>
          
          <div className="flex gap-2 text-xs text-gray-500">
            <span className="px-3 py-1 bg-gray-100 rounded">PDF</span>
            <span className="px-3 py-1 bg-gray-100 rounded">JPG</span>
            <span className="px-3 py-1 bg-gray-100 rounded">PNG</span>
            <span className="px-3 py-1 bg-gray-100 rounded">DOC</span>
          </div>
        </label>
      </div>

      {/* Uploading Files */}
      {uploadingFiles.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Uploading...</h2>
          <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-200">
            {uploadingFiles.map((file) => (
              <div key={file.name} className="p-4 flex items-center gap-3">
                <div className="flex-shrink-0">
                  {file.status === 'uploading' && (
                    <Loader2 className="w-5 h-5 text-primary-500 animate-spin" />
                  )}
                  {file.status === 'success' && (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  )}
                  {file.status === 'error' && (
                    <X className="w-5 h-5 text-red-500" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                  {file.status === 'uploading' && (
                    <div className="mt-1">
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div
                          className="bg-primary-500 h-1.5 rounded-full transition-all duration-300"
                          style={{ width: `${file.progress}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{Math.round(file.progress)}%</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stored Files */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Documents</h2>
        
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse bg-gray-200 h-32 rounded-xl"></div>
            ))}
          </div>
        ) : storedFiles.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <File className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No documents uploaded yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {storedFiles.map((file) => (
              <div
                key={file.name}
                className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <File className="w-8 h-8 text-primary-600 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 truncate">{file.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {file.uploadedAt.toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  <a
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 transition-colors text-sm font-medium"
                  >
                    <Eye className="w-4 h-4" />
                    View
                  </a>
                  <button
                    onClick={() => deleteFile(file.name)}
                    className="px-3 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors"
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
  );
}
