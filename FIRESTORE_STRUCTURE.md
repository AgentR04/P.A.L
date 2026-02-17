# Firestore Data Structure

This document shows the exact structure of data in your Firestore database.

## Collection: `users`

Each user has a document with their UID as the document ID.

### Document Structure

```javascript
users/{userId}/
{
  displayName: "John Doe",
  email: "john.doe@example.com",
  studentID: "",
  department: "",
  onboarding_progress: 0,
  createdAt: "2024-08-01T10:30:00.000Z"
}
```

### Sub-collection: `tasks`

Each user has a `tasks` sub-collection with individual task documents.

```javascript
users/{userId}/tasks/task_1
{
  title: "Verify Email",
  status: "completed",  // 'completed' | 'pending' | 'locked' | 'in-review'
  deadline: "2024-08-01",
  type: "verification"  // 'verification' | 'upload' | 'payment'
}

users/{userId}/tasks/task_2
{
  title: "Upload 12th Marksheet",
  status: "pending",
  deadline: "2024-08-05",
  type: "upload"
}

users/{userId}/tasks/task_3
{
  title: "Upload Admission Letter",
  status: "pending",
  deadline: "2024-08-07",
  type: "upload"
}

users/{userId}/tasks/task_4
{
  title: "Pay Hostel Fees",
  status: "locked",
  deadline: "2024-08-10",
  type: "payment"
}
```

### Sub-collection: `messages`

Chat messages between the user and the Digital Senior bot.

```javascript
users/{userId}/messages/{messageId}
{
  text: "Hello! How can I help you?",
  sender: "user",  // 'user' | 'bot'
  timestamp: Timestamp(1234567890)
}
```

---

## Example: Complete User Document

Here's what a complete user document looks like in Firestore:

```
📁 users/
  └── 📄 abc123xyz (User UID)
      ├── displayName: "Arjun Mehta"
      ├── email: "arjun.mehta@university.edu"
      ├── studentID: "2024CS001"
      ├── department: "Computer Science"
      ├── onboarding_progress: 25
      ├── createdAt: "2024-08-01T09:00:00.000Z"
      │
      ├── 📁 tasks/
      │   ├── 📄 task_1
      │   │   ├── title: "Verify Email"
      │   │   ├── status: "completed"
      │   │   ├── deadline: "2024-08-01"
      │   │   └── type: "verification"
      │   │
      │   ├── 📄 task_2
      │   │   ├── title: "Upload 12th Marksheet"
      │   │   ├── status: "in-review"
      │   │   ├── deadline: "2024-08-05"
      │   │   └── type: "upload"
      │   │
      │   ├── 📄 task_3
      │   │   ├── title: "Upload Admission Letter"
      │   │   ├── status: "pending"
      │   │   ├── deadline: "2024-08-07"
      │   │   └── type: "upload"
      │   │
      │   └── 📄 task_4
      │       ├── title: "Pay Hostel Fees"
      │       ├── status: "locked"
      │       ├── deadline: "2024-08-10"
      │       └── type: "payment"
      │
      └── 📁 messages/
          ├── 📄 msg_abc123
          │   ├── text: "Hello! I need help with uploading documents"
          │   ├── sender: "user"
          │   └── timestamp: Timestamp(1722499200)
          │
          └── 📄 msg_abc124
              ├── text: "To upload documents, use the Smart-Scan Upload zone..."
              ├── sender: "bot"
              └── timestamp: Timestamp(1722499201)
```

---

## Task Status States

| Status | Description | UI Color |
|--------|-------------|----------|
| `completed` | Task is done | Green |
| `pending` | Task needs to be done | Yellow |
| `in-review` | Document uploaded, pending review | Blue |
| `locked` | Task is locked until previous tasks complete | Gray |

---

## Task Types

| Type | Icon | Description |
|------|------|-------------|
| `verification` | ✓ | Email/phone verification tasks |
| `upload` | 📤 | Document upload tasks |
| `payment` | 💳 | Fee payment tasks |

---

## How Data is Created

### 1. New User Signs In

When a user signs in with Google for the first time:

```javascript
// Automatically created in AuthContext.tsx
users/{userId}/
{
  displayName: "From Google Profile",
  email: "From Google Profile",
  studentID: "",
  department: "",
  onboarding_progress: 0,
  createdAt: "Current Timestamp"
}
```

### 2. Initial Tasks Created

The app automatically creates 4 tasks for new users:

```javascript
// Created in AuthContext.tsx → initializeUserTasks()
users/{userId}/tasks/task_1 → Verify Email (completed)
users/{userId}/tasks/task_2 → Upload 12th Marksheet (pending)
users/{userId}/tasks/task_3 → Upload Admission Letter (pending)
users/{userId}/tasks/task_4 → Pay Hostel Fees (locked)
```

### 3. Messages Created

When user sends a chat message:

```javascript
// Created in ChatWidget.tsx
users/{userId}/messages/{generatedId}
{
  text: "User's message",
  sender: "user",
  timestamp: serverTimestamp()
}

// Bot response created 1 second later
users/{userId}/messages/{generatedId}
{
  text: "Bot's response",
  sender: "bot",
  timestamp: serverTimestamp()
}
```

### 4. File Upload Updates Tasks

When a file is uploaded:

```javascript
// UploadZone.tsx updates the first pending task
users/{userId}/tasks/task_2
{
  status: "in-review"  // Changed from "pending"
}
```

---

## Storage Structure

Files uploaded by users are stored in Firebase Storage:

```
gs://your-project.appspot.com/
└── users/
    └── {userId}/
        └── documents/
            ├── admission_letter.pdf
            ├── marksheet_12th.pdf
            └── photo.jpg
```

---

## Progress Calculation

Progress is calculated automatically based on completed tasks:

```javascript
progress = (completedTasks / totalTasks) * 100

Example:
- Total tasks: 4
- Completed: 1
- Progress: (1/4) * 100 = 25%
```

---

## Querying Data

### Get All User Tasks

```javascript
const tasksRef = collection(db, 'users', userId, 'tasks');
const q = query(tasksRef, orderBy('deadline', 'asc'));
const snapshot = await getDocs(q);
```

### Get Only Pending Tasks

```javascript
const tasksRef = collection(db, 'users', userId, 'tasks');
const q = query(tasksRef, where('status', '==', 'pending'));
const snapshot = await getDocs(q);
```

### Get Chat Messages

```javascript
const messagesRef = collection(db, 'users', userId, 'messages');
const q = query(messagesRef, orderBy('timestamp', 'asc'));
const snapshot = await getDocs(q);
```

---

## Real-time Listeners

The app uses Firestore's real-time listeners for instant updates:

### Task List (TaskList.tsx)

```javascript
onSnapshot(tasksQuery, (snapshot) => {
  // Updates UI automatically when tasks change
});
```

### Chat Widget (ChatWidget.tsx)

```javascript
onSnapshot(messagesQuery, (snapshot) => {
  // Updates chat UI automatically when new messages arrive
});
```

---

## Testing Data

### Add Test Data Manually

1. Go to Firebase Console → Firestore Database
2. Click "Start collection"
3. Collection ID: `users`
4. Document ID: `testuser123`
5. Add fields as shown in the structure above

### Or Use Firebase Console

Navigate through the visual interface to add documents and sub-collections.

---

## Data Validation

### Client-Side

The app validates:
- User must be authenticated to access data
- Only own user data can be accessed
- File uploads limited to specific types

### Server-Side (Firestore Rules)

```javascript
// User can only access their own data
allow read, write: if request.auth.uid == userId;
```

---

## Best Practices

1. **Always use serverTimestamp()** for timestamps
2. **Use sub-collections** for nested data (tasks, messages)
3. **Validate data** on both client and server
4. **Use real-time listeners** for live updates
5. **Keep documents small** (< 1MB per document)

---

This structure is automatically created by the app when users sign in. No manual setup required! 🎉
