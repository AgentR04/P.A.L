# P.A.L - Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    NEXT.JS APPLICATION                           │
│  ┌────────────────┐  ┌────────────────┐  ┌──────────────────┐  │
│  │  Login Page    │  │   Dashboard    │  │  Protected       │  │
│  │  (/)           │→ │   (/dashboard) │  │  Routes          │  │
│  │                │  │                │  │                  │  │
│  │  - Google Auth │  │  - Stats       │  │  - Auth Check    │  │
│  │  - Redirect    │  │  - Task List   │  │  - Redirect      │  │
│  └────────────────┘  │  - Chat Widget │  └──────────────────┘  │
│                      │  - Upload Zone │                         │
│                      └────────────────┘                         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ Firebase SDK
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FIREBASE BACKEND                              │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  AUTHENTICATION                                           │  │
│  │  • Google OAuth Provider                                  │  │
│  │  • User Session Management                                │  │
│  │  • JWT Tokens                                             │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  FIRESTORE DATABASE                                       │  │
│  │                                                            │  │
│  │  users/{userId}/                                          │  │
│  │  ├── displayName, email, progress                         │  │
│  │  ├── tasks/{taskId}/                                      │  │
│  │  │   └── title, status, deadline, type                    │  │
│  │  └── messages/{messageId}/                                │  │
│  │      └── text, sender, timestamp                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  CLOUD STORAGE                                            │  │
│  │  users/{userId}/documents/                                │  │
│  │  ├── admission_letter.pdf                                 │  │
│  │  ├── marksheet.pdf                                        │  │
│  │  └── photo.jpg                                            │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## Component Architecture

```
AuthContext (Global)
    │
    ├─→ Layout (Root)
    │   └─→ Login Page (/)
    │       └─→ Google Sign-in Button
    │
    └─→ Dashboard Layout (/dashboard)
        ├─→ Sidebar
        │   ├─→ User Profile
        │   ├─→ Navigation Menu
        │   └─→ Sign Out Button
        │
        ├─→ Dashboard Page
        │   ├─→ Welcome Header
        │   ├─→ Stats Grid (3 cards)
        │   ├─→ Progress Bar
        │   ├─→ Task List (Firestore real-time)
        │   └─→ Upload Zone (Storage)
        │
        └─→ Chat Widget (Floating)
            ├─→ Message List (Firestore real-time)
            ├─→ Input Form
            └─→ Bot Response Logic
```

## Data Flow

### 1. Authentication Flow
```
User Clicks "Sign in with Google"
    ↓
Google OAuth Popup
    ↓
Firebase Auth Validates
    ↓
User Object Created in Context
    ↓
Firestore User Document Created
    ↓
Initial Tasks Created
    ↓
Redirect to Dashboard
```

### 2. Task Management Flow
```
Dashboard Loads
    ↓
TaskList Component Mounts
    ↓
Subscribe to Firestore (onSnapshot)
    ↓
Real-time Updates When Tasks Change
    ↓
Progress Calculated Automatically
    ↓
UI Updates Instantly
```

### 3. Chat Flow
```
User Sends Message
    ↓
Message Added to Firestore
    ↓
UI Updates (Real-time Listener)
    ↓
Bot Response Generated (1s delay)
    ↓
Bot Message Added to Firestore
    ↓
UI Updates to Show Bot Message
```

### 4. Upload Flow
```
User Drops File
    ↓
File Uploaded to Firebase Storage
    ↓
Progress Tracked (0-100%)
    ↓
Download URL Retrieved
    ↓
First Pending Task Status → "in-review"
    ↓
Progress Bar Updates
```

## Tech Stack Layers

```
┌─────────────────────────────────────┐
│  PRESENTATION LAYER                 │
│  • React Components                 │
│  • Tailwind CSS                     │
│  • Lucide Icons                     │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│  APPLICATION LAYER                  │
│  • Next.js (App Router)             │
│  • TypeScript                       │
│  • React Hooks & Context            │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│  BUSINESS LOGIC LAYER               │
│  • AuthContext (Auth State)         │
│  • Custom Hooks (useAuth)           │
│  • Component Logic                  │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│  DATA ACCESS LAYER                  │
│  • Firebase SDK                     │
│  • Firestore Queries                │
│  • Storage API                      │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│  CLOUD INFRASTRUCTURE               │
│  • Firebase Authentication          │
│  • Cloud Firestore                  │
│  • Cloud Storage                    │
└─────────────────────────────────────┘
```

## Security Model

```
Client-Side Security:
├── Protected Routes (useAuth check)
├── User can only see own dashboard
└── Environment variables for config

Firebase Security Rules:
├── Firestore Rules
│   └── Users can only R/W own documents
├── Storage Rules
│   └── Users can only access own files
└── Authentication Required
```

## Real-time Features

```
Real-time Listeners (onSnapshot):

1. Task List
   └── Updates when any task status changes

2. Chat Widget
   └── Updates when new messages are added

3. Progress Bar
   └── Recalculates when tasks update

4. User Profile
   └── Updates when displayName changes
```

## File Structure Map

```
src/
├── app/                    # Next.js Routes
│   ├── page.tsx           # Login page (/)
│   ├── layout.tsx         # Root layout + AuthProvider
│   ├── globals.css        # Global styles
│   └── dashboard/
│       ├── page.tsx       # Dashboard UI
│       └── layout.tsx     # Protected wrapper
│
├── components/            # React Components
│   ├── Sidebar.tsx        # Navigation
│   ├── TaskList.tsx       # Task display + Firestore
│   ├── ProgressBar.tsx    # Progress visualization
│   ├── UploadZone.tsx     # File upload + Storage
│   └── ChatWidget.tsx     # Chat UI + Firestore
│
├── contexts/              # State Management
│   └── AuthContext.tsx    # Auth state + hooks
│
└── firebase/              # Backend Config
    └── config.ts          # Firebase initialization
```

## Performance Optimizations

1. **Server-Side Rendering (SSR)**
   - Next.js renders pages on server
   - Faster initial load

2. **Client-Side Caching**
   - Firebase SDK caches queries locally
   - Offline support built-in

3. **Optimistic Updates**
   - UI updates before server confirms
   - Feels instant to users

4. **Code Splitting**
   - Next.js automatically splits bundles
   - Only loads needed code

5. **Image Optimization**
   - Next.js Image component
   - Automatic format conversion

## Scalability

```
User Load:
├── 1-1000 users    → Free Firebase plan
├── 1K-100K users   → Firebase Blaze plan ($25-200/mo)
└── 100K+ users     → Firebase Blaze + CDN

Database:
├── Firestore scales automatically
├── Real-time updates for all users
└── No server management needed

Storage:
├── 5GB free
├── $0.026 per GB after
└── CDN included
```

## Future Enhancements

```
Phase 2 (AI Integration):
└── FastAPI Backend
    ├── Document OCR (Google Vision)
    ├── Chatbot AI (OpenAI GPT-4)
    └── Smart Recommendations

Phase 3 (Advanced Features):
├── Admin Dashboard
├── Analytics & Reporting
├── Email Notifications
└── Payment Gateway

Phase 4 (Mobile):
├── React Native App
├── Push Notifications
└── Offline Mode
```

---

This architecture is designed for:
- ⚡ Fast development
- 🚀 Easy deployment
- 📈 Automatic scaling
- 💰 Cost-effective
- 🔒 Secure by default
