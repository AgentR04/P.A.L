'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useState, useCallback } from 'react';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { doc, updateDoc, collection, getDocs, query, where } from 'firebase/firestore';
import { storage, db } from '@/firebase/config';
import { Upload, File, CheckCircle2, X, Loader2 } from 'lucide-react';

interface UploadedFile {
  name: string;
  url: string;
  progress: number;
  status: 'uploading' | 'success' | 'error';
}

export default function UploadZone() {
  const { user } = useAuth();
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<UploadedFile[]>([]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const droppedFiles = Array.from(e.dataTransfer.files);
      droppedFiles.forEach((file) => uploadFile(file));
    },
    [user]
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFiles = Array.from(e.target.files || []);
      selectedFiles.forEach((file) => uploadFile(file));
    },
    [user]
  );

  const uploadFile = async (file: File) => {
    if (!user) return;

    const fileData: UploadedFile = {
      name: file.name,
      url: '',
      progress: 0,
      status: 'uploading',
    };

    setFiles((prev) => [...prev, fileData]);

    try {
      // Upload to Firebase Storage
      const storageRef = ref(storage, `users/${user.uid}/documents/${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setFiles((prev) =>
            prev.map((f) =>
              f.name === file.name ? { ...f, progress } : f
            )
          );
        },
        (error) => {
          console.error('Upload error:', error);
          setFiles((prev) =>
            prev.map((f) =>
              f.name === file.name ? { ...f, status: 'error' } : f
            )
          );
        },
        async () => {
          // Upload completed
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          
          setFiles((prev) =>
            prev.map((f) =>
              f.name === file.name
                ? { ...f, url: downloadURL, status: 'success', progress: 100 }
                : f
            )
          );

          // Update task status to "in-review"
          await updateTaskStatus(file.name);
        }
      );
    } catch (error) {
      console.error('Error uploading file:', error);
      setFiles((prev) =>
        prev.map((f) =>
          f.name === file.name ? { ...f, status: 'error' } : f
        )
      );
    }
  };

  const updateTaskStatus = async (fileName: string) => {
    if (!user) return;

    try {
      // Find the task related to this document type
      const tasksRef = collection(db, 'users', user.uid, 'tasks');
      const q = query(tasksRef, where('status', '==', 'pending'));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const firstPendingTask = querySnapshot.docs[0];
        const taskRef = doc(db, 'users', user.uid, 'tasks', firstPendingTask.id);
        await updateDoc(taskRef, {
          status: 'in-review',
        });
      }
    } catch (error) {
      console.error('Error updating task status:', error);
    }
  };

  const removeFile = (fileName: string) => {
    setFiles((prev) => prev.filter((f) => f.name !== fileName));
  };

  return (
    <div className="space-y-4">
      {/* Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-8 transition-all duration-200 ${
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
        
        <label
          htmlFor="file-upload"
          className="cursor-pointer flex flex-col items-center"
        >
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
            <Upload className="w-8 h-8 text-primary-600" />
          </div>
          
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Drop your documents here
          </h3>
          
          <p className="text-sm text-gray-600 text-center mb-4">
            or click to browse files
          </p>
          
          <div className="flex gap-2 text-xs text-gray-500">
            <span className="px-2 py-1 bg-gray-100 rounded">PDF</span>
            <span className="px-2 py-1 bg-gray-100 rounded">JPG</span>
            <span className="px-2 py-1 bg-gray-100 rounded">PNG</span>
            <span className="px-2 py-1 bg-gray-100 rounded">DOC</span>
          </div>
        </label>
      </div>

      {/* Uploaded Files List */}
      {files.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-200">
          {files.map((file) => (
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
                <p className="text-sm font-medium text-gray-900 truncate">
                  {file.name}
                </p>
                {file.status === 'uploading' && (
                  <div className="mt-1">
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div
                        className="bg-primary-500 h-1.5 rounded-full transition-all duration-300"
                        style={{ width: `${file.progress}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {Math.round(file.progress)}%
                    </p>
                  </div>
                )}
                {file.status === 'success' && (
                  <p className="text-xs text-green-600 mt-1">
                    ✓ Uploaded successfully
                  </p>
                )}
                {file.status === 'error' && (
                  <p className="text-xs text-red-600 mt-1">
                    Upload failed. Please try again.
                  </p>
                )}
              </div>

              <button
                onClick={() => removeFile(file.name)}
                className="flex-shrink-0 p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex gap-3">
          <div className="flex-shrink-0">
            <File className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-blue-900 mb-1">
              Smart-Scan Upload
            </h4>
            <p className="text-xs text-blue-700">
              Our AI will automatically extract information from your documents
              and update your profile. This usually takes 2-3 minutes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
