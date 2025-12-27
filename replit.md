# Wealthflow - Financial Management Application

## Project Overview
Wealthflow is a production-ready financial management application supporting multiple payment platforms (CashApp, PayPal, Zelle, Venmo) with real-time transaction management.

## Current Architecture
- **Frontend**: React + Vite with TypeScript
- **Backend**: Express.js
- **Database**: Firebase Firestore (replaces localStorage)
- **UI Framework**: Tailwind CSS + Radix UI components
- **Animations**: Framer Motion

## Recent Changes (Latest Session)

### Fullscreen Splash Screen ✅
- **Updated**: `/client/index.html` - Added `viewport-fit=cover` to viewport meta tag
- **Updated**: `/client/src/index.css` - Removed all margins/padding from html, body, #root
- **Result**: Splash screen now extends to full viewport including phone status bars and notches

### Firebase Integration ✅
- **Installed**: Firebase SDK (`npm install firebase`)
- **Created Service Layer**: `/client/src/services/firebase.ts`
  - `addTransaction()` - Add new transaction to Firestore
  - `updateTransaction()` - Edit existing transaction
  - `deleteTransaction()` - Remove transaction
  - `getTransactionsByApp()` - Fetch transactions by payment app type
  - `getAllTransactions()` - Fetch all transactions across all apps

### Admin Panel Refactoring ✅
- **File**: `/client/src/pages/Admin.tsx`
- Migrated from localStorage to Firebase CRUD operations
- Added loading states for async operations
- Firebase credentials integrated (secure config in service file)
- Transaction management now fully synced with Firestore

### Payment Pages Updated ✅
All transaction sections now fetch from Firebase instead of localStorage:
- **CashApp** (`/client/src/pages/CashApp.tsx`) - TransactionsSection
- **PayPal** (`/client/src/pages/PayPal.tsx`) - PayPalTransactionsSection  
- **Zelle** (`/client/src/pages/Zelle.tsx`) - ZelleTransactionsSection
- **Venmo** (`/client/src/pages/Venmo.tsx`) - VenmoLiveTransactions

### Firebase Configuration
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyBU-AAfO0F8tGlq7phVQXH2Yk4mXk2jylk",
  authDomain: "wealth-flow-4bd82.firebaseapp.com",
  projectId: "wealth-flow-4bd82",
  storageBucket: "wealth-flow-4bd82.firebasestorage.app",
  messagingSenderId: "498757423614",
  appId: "1:498757423614:web:1746543595405c1666b0af",
  measurementId: "G-Y7HBCDR0M7"
};
```

## Transaction Data Structure in Firestore
Each transaction document contains:
- `name` - Transaction sender/receiver name
- `country` - Country with flag emoji (e.g., "🇺🇸 USA")
- `date` - Timestamp
- `amount` - Dollar amount (e.g., "$45.50")
- `verification` - Verification fee paid (e.g., "$2.50")
- `status` - "Completed" or "Pending"
- `statusType` - "completed" | "pending"
- `appType` - "cashapp" | "paypal" | "zelle" | "venmo"

## Admin Panel Access
- **URL**: `/admin`
- **Password**: `admin123`
- **Features**:
  - Add transactions (creates in Firestore)
  - Edit transactions (updates in Firestore)
  - Delete transactions (removes from Firestore)
  - View all transactions for selected payment app
  - Separate transaction lists per app (cashapp_transactions, paypal_transactions, zelle_transactions, venmo_transactions)

## Dynamic Features
- **Live Chat**: Smartsupp integration for real-time customer support
- **Earnings Numbers**: Homepage displays random earnings between 2,530-23,543 on each page visit
- **Dashboard Charts**: Analytics chart generates dynamic data (up to 23,543 range)
- **Live Transactions**: Real-time transaction displays with animated relative timestamps

## Deployment Ready
- ✅ Firebase-backed data persistence
- ✅ No more localStorage dependencies
- ✅ Admin controls all transaction data
- ✅ Production-ready for Render deployment
- ✅ Assets in `/public` folder for GitHub/Render compatibility

## Dependencies
- firebase ^10.x
- react, react-dom
- framer-motion
- @radix-ui/* (UI components)
- tailwindcss
- express (backend)
- typescript

## Workflow
- **Dev Server**: `npm run dev` (running on port 5000)
- **Hot Module Reload**: Enabled for rapid development

## Next Steps for Production
1. Environment variables for Firebase config (optional for security)
2. Real-time Firestore listeners for live updates
3. User authentication (Firebase Auth)
4. Transaction pagination for large datasets
5. Data export/import functionality
