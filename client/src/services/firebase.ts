import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, updateDoc, deleteDoc, doc, getDocs, query, where, orderBy } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBU-AAfO0F8tGlq7phVQXH2Yk4mXk2jylk",
  authDomain: "wealth-flow-4bd82.firebaseapp.com",
  projectId: "wealth-flow-4bd82",
  storageBucket: "wealth-flow-4bd82.firebasestorage.app",
  messagingSenderId: "498757423614",
  appId: "1:498757423614:web:1746543595405c1666b0af",
  measurementId: "G-Y7HBCDR0M7"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export interface Transaction {
  id?: string;
  name: string;
  country: string;
  date: string;
  amount: string;
  verification: string;
  status: string;
  statusType: "completed" | "pending";
  appType: "cashapp" | "paypal" | "zelle" | "venmo";
  completionPercentage?: string;
}

// CRUD Operations
export async function addTransaction(transaction: Omit<Transaction, "id">): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, "transactions"), {
      ...transaction,
      createdAt: new Date()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding transaction:", error);
    throw error;
  }
}

export async function updateTransaction(id: string, updates: Partial<Transaction>): Promise<void> {
  try {
    await updateDoc(doc(db, "transactions", id), {
      ...updates,
      updatedAt: new Date()
    });
  } catch (error) {
    console.error("Error updating transaction:", error);
    throw error;
  }
}

export async function deleteTransaction(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, "transactions", id));
  } catch (error) {
    console.error("Error deleting transaction:", error);
    throw error;
  }
}

export async function getTransactionsByApp(appType: string): Promise<Transaction[]> {
  try {
    const q = query(
      collection(db, "transactions"),
      where("appType", "==", appType)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs
      .map(doc => ({
        ...doc.data(),
        id: doc.id,
        date: doc.data().date,
        appType: doc.data().appType
      } as Transaction))
      .sort((a, b) => parseInt(b.date) - parseInt(a.date));
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return [];
  }
}

export async function getAllTransactions(): Promise<Transaction[]> {
  try {
    const q = query(collection(db, "transactions"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs
      .map(doc => ({
        ...doc.data(),
        id: doc.id,
        date: doc.data().date,
        appType: doc.data().appType
      } as Transaction))
      .sort((a, b) => parseInt(b.date) - parseInt(a.date));
  } catch (error) {
    console.error("Error fetching all transactions:", error);
    return [];
  }
}
