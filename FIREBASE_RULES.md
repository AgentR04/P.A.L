# Firebase Security Rules

## Firestore Security Rules

Copy and paste these rules into your Firebase Console → Firestore Database → Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // User documents - only accessible by the user themselves
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      
      // Tasks sub-collection
      match /tasks/{taskId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      
      // Messages sub-collection
      match /messages/{messageId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

## Firebase Storage Security Rules

Copy and paste these rules into your Firebase Console → Storage → Rules:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // User files - only accessible by the user themselves
    match /users/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      // Limit file size to 10MB
      allow write: if request.resource.size < 10 * 1024 * 1024;
    }
  }
}
```

## How to Apply These Rules

### For Firestore:
1. Go to Firebase Console → Firestore Database
2. Click on the "Rules" tab
3. Replace the content with the Firestore rules above
4. Click "Publish"

### For Storage:
1. Go to Firebase Console → Storage
2. Click on the "Rules" tab
3. Replace the content with the Storage rules above
4. Click "Publish"

## Test Mode (Development Only)

If you're just testing and want to allow all reads/writes temporarily:

### Firestore Test Mode:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

### Storage Test Mode:
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if true;
    }
  }
}
```

⚠️ **WARNING:** Never use test mode rules in production! They allow anyone to access your data.
