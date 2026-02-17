# Quick Start Guide - P.A.L

This guide will get you up and running in **10 minutes**!

## ⚡ Quick Setup Checklist

- [ ] Node.js installed (v18+)
- [ ] Firebase account created
- [ ] Firebase project created
- [ ] Authentication enabled (Google)
- [ ] Firestore database created
- [ ] Storage bucket created
- [ ] Environment variables configured
- [ ] Dependencies installed
- [ ] Dev server running

---

## 🔥 Step-by-Step Setup

### Step 1: Create Firebase Project (3 minutes)

1. **Go to:** https://console.firebase.google.com/
2. **Click:** "Add Project"
3. **Name it:** "P.A.L" or anything you like
4. **Disable** Google Analytics (optional, saves time)
5. **Click:** "Create Project"

### Step 2: Enable Google Authentication (1 minute)

1. **Click:** Authentication → Get Started
2. **Click:** "Sign-in method" tab
3. **Enable:** Google
4. **Add support email:** Your email
5. **Save**

### Step 3: Create Firestore Database (1 minute)

1. **Click:** Firestore Database → Create Database
2. **Choose:** "Start in test mode"
3. **Select:** Your nearest region (e.g., us-central)
4. **Click:** Enable

### Step 4: Create Storage Bucket (1 minute)

1. **Click:** Storage → Get Started
2. **Choose:** "Start in test mode"
3. **Click:** Done

### Step 5: Get Firebase Config (2 minutes)

1. **Click:** Project Settings (⚙️ icon) → General tab
2. **Scroll to:** "Your apps" section
3. **Click:** Web icon (`</>`)
4. **Register app:** Name it "P.A.L Web"
5. **Copy** the firebaseConfig object:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "p-a-l-xxx.firebaseapp.com",
  projectId: "p-a-l-xxx",
  storageBucket: "p-a-l-xxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:xxxxx"
};
```

### Step 6: Configure Your Project (2 minutes)

1. **Navigate to project folder:**
   ```bash
   cd "c:\Users\rutu2\Windows\Desktop\P.A.L"
   ```

2. **Open `.env.local` file** (already exists)

3. **Replace values** with your Firebase config:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=p-a-l-xxx.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=p-a-l-xxx
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=p-a-l-xxx.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
   NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:xxxxx
   ```

4. **Save** the file

### Step 7: Run the App! (30 seconds)

```bash
npm run dev
```

**Open:** http://localhost:3000

---

## 🎉 You're Done!

### Testing the App

1. **Click** "Continue with Google"
2. **Sign in** with your Google account
3. **See your dashboard** with tasks
4. **Try the chat widget** (bottom right)
5. **Upload a test document**

---

## 🐛 Common Issues

### Issue: "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org/

### Issue: "Firebase not configured"
**Solution:** 
- Check if `.env.local` exists
- Verify all values are correct
- Restart dev server: Stop (Ctrl+C) and run `npm run dev` again

### Issue: "Google sign-in not working"
**Solution:**
- Go to Firebase Console → Authentication
- Verify Google is enabled
- Add `localhost` to authorized domains

### Issue: "Permission denied" in Firestore
**Solution:**
- Go to Firestore → Rules
- Make sure you're in test mode:
```javascript
allow read, write: if true;
```

---

## 🚀 Next Steps

Once your app is running:

1. **Customize Tasks:** Edit `contexts/AuthContext.tsx`
2. **Change Colors:** Modify `tailwind.config.js`
3. **Add More Features:** Explore the components folder
4. **Deploy:** Use Vercel or Netlify (see README.md)

---

## 📱 Features to Try

- ✅ **Task Management:** Complete tasks and watch progress increase
- 💬 **Chatbot:** Ask questions like "Hello", "help", "upload"
- 📁 **File Upload:** Drag and drop files in the upload zone
- 🎯 **Real-time Updates:** Open in 2 tabs, see changes sync instantly

---

## 🔒 Before Going Live

When you're ready to deploy to production:

1. **Update Firestore Rules:** See `FIREBASE_RULES.md`
2. **Update Storage Rules:** See `FIREBASE_RULES.md`
3. **Add authorized domains** in Firebase Console for your production URL
4. **Test authentication** with real users

---

## 💡 Pro Tips

- Use **private/incognito mode** to test new user experience
- Keep Firebase Console open in another tab for debugging
- Check **Firestore → Data** to see your database in real-time
- Monitor **Authentication → Users** to see signed-in users

---

## 🆘 Need Help?

1. Check the main [README.md](README.md)
2. Review [FIREBASE_RULES.md](FIREBASE_RULES.md)
3. Check browser console for errors (F12)
4. Verify Firebase Console for any service issues

---

**Happy Hacking! 🎉**
