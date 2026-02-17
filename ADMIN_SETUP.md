# Admin System Setup Guide

## Overview
P.A.L now supports **role-based authentication** with separate portals for **Students** and **Administrators**. This guide explains how to set up the admin system and manage users.

---

## 🔐 Security Model

### Key Features:
- ✅ **No Public Sign-up**: Users cannot self-register
- ✅ **Admin-Only User Creation**: Only admins can create new accounts
- ✅ **Role-Based Access**: Separate dashboards for students and admins
- ✅ **Firebase Authentication**: Secure email/password for admins, Google OAuth for students

---

## 📋 How It Works

### Landing Page (`/`)
When users visit the application, they see two options:
1. **Student Portal** → Google Sign-in
2. **Admin Dashboard** → Email/Password login

### Authentication Flow:

#### Students:
1. Click "Login as Student"
2. Sign in with Google account
3. Automatically redirected to `/dashboard`
4. Access their personalized onboarding journey

#### Admins:
1. Click "Login as Admin"
2. Enter email and password
3. System checks if user has `role: 'admin'` in Firestore
4. If verified, redirected to `/admin/dashboard`
5. Can create new users and manage the system

---

## 🚀 Initial Setup: Creating Your First Admin

Since no public sign-up is allowed, you must manually create the first admin account through Firebase Console.

### Step-by-Step Instructions:

#### 1. Create Admin User in Firebase Authentication

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **pal-hackathon**
3. Navigate to **Authentication** → **Users**
4. Click **Add User**
5. Enter:
   - **Email**: `admin@yourschool.edu` (or your preferred admin email)
   - **Password**: Create a strong password (minimum 6 characters)
6. Click **Add User**
7. **Copy the User UID** (you'll need this in the next step)

#### 2. Add Admin Role in Firestore

1. In Firebase Console, go to **Firestore Database**
2. Navigate to the `users` collection
3. Click **Add Document**
4. Enter:
   - **Document ID**: Paste the User UID from step 1
   - **Fields**:
     ```
     email: "admin@yourschool.edu"
     displayName: "Admin Name"
     role: "admin"
     createdAt: "2024-02-17T00:00:00Z"
     ```
5. Click **Save**

#### 3. Test Admin Login

1. Go to your application: `http://localhost:3000`
2. Click **"Login as Admin"**
3. Enter the admin credentials you created
4. You should be redirected to `/admin/dashboard`

---

## 👥 Creating New Users (After First Admin Setup)

Once you have an admin account, you can create new users from the Admin Dashboard:

### Create a Student Account:

1. Log in as admin
2. Go to **Admin Dashboard** → **Manage Users**
3. Select **Account Type**: Student
4. Fill in:
   - Full Name
   - Email Address
   - Password
   - Student ID (optional)
   - Department (optional)
5. Click **Create Student Account**
6. Default tasks are automatically created for the student

### Create Another Admin Account:

1. Follow the same steps as above
2. Select **Account Type**: Admin
3. Fill in name, email, and password
4. Click **Create Admin Account**

---

## 🏗️ System Architecture

### Routes:

```
/                          → Landing page (role selection)
/auth/student             → Student login (Google OAuth)
/auth/admin               → Admin login (email/password)
/dashboard/*              → Student portal (protected)
/admin/dashboard          → Admin overview
/admin/users              → User management (create accounts)
/admin/settings           → System configuration
```

### Database Structure:

```
Firestore:
  users (collection)
    {userId} (document)
      - email: string
      - displayName: string
      - role: "student" | "admin"
      - studentID: string (students only)
      - department: string (students only)
      - createdAt: timestamp
      - createdBy: userId (for audit trail)
      
      tasks (subcollection) - only for students
        {taskId}
          - title: string
          - description: string
          - status: "pending" | "completed" | "locked" | "in-review"
          - order: number
```

---

## 🔒 Security Best Practices

### 1. Firestore Security Rules (IMPORTANT)

Update your Firestore rules to enforce role-based access:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Helper function to check if user is admin
    function isAdmin() {
      return request.auth != null && 
             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Users collection
    match /users/{userId} {
      // Anyone can read their own document
      allow read: if request.auth != null && request.auth.uid == userId;
      
      // Only admins can create or update users
      allow create, update: if isAdmin();
      
      // Only admins can delete users
      allow delete: if isAdmin();
      
      // Tasks subcollection
      match /tasks/{taskId} {
        // Users can read/write their own tasks
        allow read, write: if request.auth != null && request.auth.uid == userId;
        
        // Admins can read/write any tasks
        allow read, write: if isAdmin();
      }
    }
    
    // Admins can read all users for dashboard
    match /users/{userId} {
      allow list: if isAdmin();
    }
  }
}
```

**Apply these rules in Firebase Console:**
1. Go to **Firestore Database** → **Rules**
2. Replace the existing rules with the above code
3. Click **Publish**

### 2. Password Requirements

- Minimum 6 characters (enforced by Firebase)
- Recommend requiring complex passwords for admins
- Advise users to change default passwords on first login

### 3. Account Management

- Only admins can create accounts (no public registration)
- All user creation actions are logged with `createdBy` field
- Failed admin login attempts are monitored by Firebase

---

## 🎯 Admin Dashboard Features

### Overview Page (`/admin/dashboard`):
- **Total Students**: Count of registered students
- **Average Progress**: Overall completion percentage
- **Total Tasks**: Sum of all tasks across students
- **Completed Tasks**: Sum of completed tasks
- **Student Table**: View all students with progress bars

### User Management (`/admin/users`):
- Create new student accounts
- Create new admin accounts
- Set initial passwords
- Assign student IDs and departments

### System Settings (`/admin/settings`):
- Configuration options (coming soon)
- System-wide parameters

---

## 🔧 Troubleshooting

### "Access denied. Admin privileges required"
- Check that the user has `role: 'admin'` in Firestore
- Verify the document ID matches the Firebase Auth UID

### "Invalid email or password"
- Confirm credentials are correct
- Check Firebase Authentication console for the user

### Can't see students in dashboard
- Ensure Firestore security rules allow admins to read all users
- Check that students have been created with proper role

### Student can't access dashboard
- Verify Google sign-in is enabled in Firebase Authentication
- Check that authentication popup isn't blocked by browser

---

## 📊 Next Steps

After setting up your admin system:

1. ✅ Create your first admin account (follow instructions above)
2. ✅ Test admin login and dashboard access
3. ✅ Update Firestore security rules (critical for production)
4. ✅ Create student accounts from admin panel
5. ✅ Test student login flow
6. ✅ Monitor user activity and progress

---

## 🆘 Support

If you encounter issues:
1. Check browser console for errors
2. Verify Firebase configuration in `.env.local`
3. Ensure Firestore security rules are published
4. Check that the correct Firebase project is selected

For development questions, refer to:
- [Firebase Authentication Docs](https://firebase.google.com/docs/auth)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- Main README.md in project root
