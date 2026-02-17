# P.A.L - Proactive Academic Lifecycle Agent

<div align="center">
  <h3>🎓 Your Digital Academic Companion</h3>
  <p>A gamified student onboarding platform built with Next.js and Firebase</p>
</div>

---

## 🚀 Features

### Student Portal
- ✨ **Google Authentication** - Seamless sign-in with Google OAuth
- 📊 **Gamified Dashboard** - Track your onboarding progress with visual feedback
- ✅ **Task Management** - Real-time task tracking with Firestore
- 💬 **Digital Senior Chatbot** - AI-powered assistant to guide you through onboarding
- 📁 **Smart-Scan Upload** - Drag-and-drop document upload with Firebase Storage
- 🎨 **Beautiful UI** - Modern, responsive design with Tailwind CSS
- ⚡ **Real-time Updates** - Firestore integration for instant data synchronization

### Admin Portal
- 🔐 **Role-Based Authentication** - Separate login for administrators
- 👥 **User Management** - Create and manage student accounts (no public sign-up)
- 📈 **Analytics Dashboard** - Monitor student progress and completion rates
- 🛡️ **Secure Access Control** - Admin-only user creation and system management

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Backend:** Firebase (Auth, Firestore, Storage)
- **Icons:** Lucide React
- **Deployment Ready:** Vercel, Netlify, or any Node.js host

---

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** 18.x or higher
- **npm** or **yarn** package manager
- A **Firebase** account ([Create one here](https://firebase.google.com/))

---

## 🔥 Firebase Setup

### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Name it "P.A.L" or any name you prefer
4. Follow the setup wizard

### 2. Enable Authentication

1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Enable **Google** as a sign-in provider
3. Add your project's authorized domains (localhost for development)

### 3. Create Firestore Database

1. Go to **Firestore Database** → **Create database**
2. Start in **test mode** (for development)
3. Choose your preferred region

### 4. Create Storage Bucket

1. Go to **Storage** → **Get Started**
2. Start in **test mode** (for development)
3. Your bucket will be created automatically

### 5. Get Your Firebase Config

1. Go to **Project Settings** (gear icon) → **General**
2. Scroll down to "Your apps" → Click **Web** icon (</>)
3. Register your app
4. Copy the `firebaseConfig` object

---

## 💻 Installation & Setup

### 1. Clone or Use This Project

```bash
cd "c:\Users\rutu2\Windows\Desktop\P.A.L"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key-here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

**⚠️ Important:** Replace all values with your actual Firebase config from step 5 above.

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
P.A.L/
├── app/
│   ├── dashboard/
│   │   ├── layout.tsx          # Protected dashboard layout
│   │   └── page.tsx            # Dashboard main page
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout with AuthProvider
│   └── page.tsx                # Login page
├── components/
│   ├── ChatWidget.tsx          # Digital Senior chatbot
│   ├── ProgressBar.tsx         # Progress visualization
│   ├── Sidebar.tsx             # Navigation sidebar
│   ├── TaskList.tsx            # Task management component
│   └── UploadZone.tsx          # File upload interface
├── contexts/
│   └── AuthContext.tsx         # Authentication context & hooks
├── firebase/
│   └── config.ts               # Firebase initialization
├── .env.local                  # Environment variables (create this!)
├── next.config.js              # Next.js configuration
├── tailwind.config.js          # Tailwind configuration
└── package.json                # Dependencies
```

---

## 🎮 Usage Guide

### For Students

1. **Sign In** - Use your Google account to sign in
2. **View Dashboard** - See your personalized onboarding progress
3. **Complete Tasks** - Work through tasks one by one
4. **Upload Documents** - Drag and drop required documents
5. **Chat with Digital Senior** - Ask questions anytime using the chat widget

### Firestore Data Structure

The app automatically creates this structure:

```
users/{userId}/
  ├── displayName: string
  ├── email: string
  ├── onboarding_progress: number
  ├── tasks/
  │   ├── task_1: { title, status, deadline, type }
  │   ├── task_2: { ... }
  │   └── ...
  └── messages/
      ├── message_1: { text, sender, timestamp }
      └── ...
```

---

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to change the color scheme:

```js
theme: {
  extend: {
    colors: {
      primary: {
        // Customize your brand colors here
      },
    },
  },
}
```

### Tasks

Modify initial tasks in `contexts/AuthContext.tsx` → `initializeUserTasks()` function.

### Chatbot Responses

Customize bot responses in `components/ChatWidget.tsx` → `getBotResponse()` function.

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com/)
3. Import your repository
4. Add environment variables from `.env.local`
5. Deploy!

### Deploy to Netlify

```bash
npm run build
```

Upload the `.next` folder to Netlify or connect your Git repository.

---

## 🔒 Security Rules

### Firestore Rules (Production)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      
      match /tasks/{taskId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      
      match /messages/{messageId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

### Storage Rules (Production)

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /users/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

## 🐛 Troubleshooting

### "Firebase not configured" error

- Check if `.env.local` exists and has correct values
- Restart the dev server after adding environment variables

### Authentication not working

- Verify Google Auth is enabled in Firebase Console
- Check if authorized domains include `localhost`

### Firestore permission denied

- Make sure you're in test mode for development
- Apply security rules for production

---

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

## 🎯 Roadmap

- [x] ✅ Admin dashboard for managing students (COMPLETED)
- [x] ✅ Role-based authentication system (COMPLETED)
- [ ] AI-powered document OCR for auto-filling forms
- [ ] Email notifications for pending tasks
- [ ] Multi-language support
- [ ] Mobile app (React Native)

---

## 🔐 Admin Setup

P.A.L includes a complete admin system with role-based access control. To set up your first admin account and learn about user management, see:

📖 **[ADMIN_SETUP.md](./ADMIN_SETUP.md)** - Complete guide for creating admins and managing users

**Quick Start:**
1. Create first admin via Firebase Console
2. Add `role: "admin"` to user document in Firestore
3. Login at `/auth/admin` with email/password
4. Create student accounts from Admin Dashboard

---

## 👥 Contributing

This is a hackathon project, but contributions are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- Built for hackathon participants who value speed and simplicity
- Inspired by the need for better student onboarding experiences
- Powered by Firebase and Next.js

---

<div align="center">
  <p>Made with ❤️ for students worldwide</p>
  <p>⭐ Star this repo if you find it helpful!</p>
</div>
