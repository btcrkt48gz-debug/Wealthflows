# Firebase Firestore Setup for Wealthflow

## Issue: "Failed to add transaction" in Admin

This happens because Firestore has default security rules that deny unauthenticated writes.

## Fix: Update Firestore Security Rules

1. Go to your Firebase Console: https://console.firebase.google.com/
2. Select your project: `wealth-flow-4bd82`
3. Navigate to: **Firestore Database** → **Rules** tab
4. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow all reads and writes for development
    // WARNING: This is NOT secure for production!
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

5. Click **Publish**
6. Return to Wealthflow and try adding a transaction again

## For Production
Before deploying to production, implement proper security:
- Use Firebase Authentication (sign-up/login)
- Restrict writes to authenticated users only
- Add user-specific data access rules

```javascript
// Production-safe rules example:
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /transactions/{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Current Firebase Config
- Project: wealth-flow-4bd82
- Database: Firestore
- Collections: transactions (auto-created on first write)

## Status
After updating Firestore rules, the admin dashboard will successfully:
- ✅ Add transactions
- ✅ Edit transactions
- ✅ Delete transactions
- ✅ Fetch from Firestore in payment pages
