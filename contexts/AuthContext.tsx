'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { 
  User, 
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut
} from 'firebase/auth';
import { auth, googleProvider, db } from '@/firebase/config';
import { doc, setDoc, getDoc } from 'firebase/firestore';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signInWithGoogle: async () => {},
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      
      // Create user document if it doesn't exist
      if (user) {
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        
        if (!userDoc.exists()) {
          await setDoc(userDocRef, {
            displayName: user.displayName || 'Student',
            email: user.email,
            studentID: '',
            department: '',
            onboarding_progress: 0,
            createdAt: new Date().toISOString(),
          });
          
          // Create initial tasks
          await initializeUserTasks(user.uid);
        }
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const initializeUserTasks = async (userId: string) => {
    const tasksRef = doc(db, 'users', userId, 'tasks', 'task_1');
    await setDoc(tasksRef, {
      title: 'Verify Email',
      status: 'completed',
      deadline: '2024-08-01',
      type: 'verification',
    });

    const task2Ref = doc(db, 'users', userId, 'tasks', 'task_2');
    await setDoc(task2Ref, {
      title: 'Upload 12th Marksheet',
      status: 'pending',
      deadline: '2024-08-05',
      type: 'upload',
    });

    const task3Ref = doc(db, 'users', userId, 'tasks', 'task_3');
    await setDoc(task3Ref, {
      title: 'Upload Admission Letter',
      status: 'pending',
      deadline: '2024-08-07',
      type: 'upload',
    });

    const task4Ref = doc(db, 'users', userId, 'tasks', 'task_4');
    await setDoc(task4Ref, {
      title: 'Pay Hostel Fees',
      status: 'locked',
      deadline: '2024-08-10',
      type: 'payment',
    });
  };

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Error signing in with Google:', error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  };

  const value = {
    user,
    loading,
    signInWithGoogle,
    signOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
