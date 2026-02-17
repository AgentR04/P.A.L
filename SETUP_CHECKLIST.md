# 🚀 Pre-Launch Checklist

Complete this checklist before running the app for the first time!

## ✅ Firebase Setup

- [ ] Firebase account created at https://console.firebase.google.com
- [ ] New Firebase project created (named "P.A.L" or similar)
- [ ] **Authentication** → Google Sign-in enabled
- [ ] **Firestore Database** created (test mode)
- [ ] **Storage** enabled (test mode)
- [ ] Firebase web app registered (got your config)

## ✅ Local Setup

- [ ] Node.js installed (v18+): Run `node --version` to check
- [ ] Project dependencies installed: Run `npm install`
- [ ] `.env.local` file created from `.env.example`
- [ ] All 6 Firebase environment variables filled in `.env.local`

## ✅ Firebase Config Values

Make sure your `.env.local` has these filled:

```env
✓ NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
✓ NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx.firebaseapp.com
✓ NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx
✓ NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=xxx.appspot.com
✓ NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123...
✓ NEXT_PUBLIC_FIREBASE_APP_ID=1:123...
```

## 🎯 Ready to Launch?

If all boxes are checked, run:

```bash
npm run dev
```

Then open: http://localhost:3000

## 🐛 Troubleshooting

### npm install fails
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### "Firebase Config Error"
- Check if `.env.local` exists (not `.env.example`)
- Make sure all values are filled (no "your-xxx-here")
- Restart dev server after editing `.env.local`

### Google Sign-in doesn't work
- Go to Firebase Console → Authentication
- Verify Google provider is **enabled** (not just added)
- Check authorized domains include `localhost`

### Port 3000 already in use
- Find and kill the process using port 3000
- Or run on different port: `npm run dev -- -p 3001`

## 📝 Quick Test Steps

Once the app is running:

1. [ ] Login page loads at http://localhost:3000
2. [ ] "Continue with Google" button visible
3. [ ] Click button → Google sign-in popup appears
4. [ ] After sign-in → Redirected to dashboard
5. [ ] Dashboard shows your name and email
6. [ ] Task list visible with 4 tasks
7. [ ] Chat widget button visible (bottom right)
8. [ ] Click chat → Chat window opens
9. [ ] Send a message → Bot responds
10. [ ] Upload zone visible and accepts files

All green? You're ready to build! 🎉

## 🔧 Optional: Apply Production Security Rules

For production deployment, apply these:

- [ ] Update Firestore rules (see `FIREBASE_RULES.md`)
- [ ] Update Storage rules (see `FIREBASE_RULES.md`)
- [ ] Add production domain to authorized domains
- [ ] Enable Firebase billing (for scaling)

---

**Need help?** Check `QUICKSTART.md` or `README.md`
