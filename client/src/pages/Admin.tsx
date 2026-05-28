import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, Plus, Trash2, Edit2 } from "lucide-react";
import { motion } from "framer-motion";
import { addTransaction, updateTransaction, deleteTransaction, getTransactionsByApp, getAllTransactions, Transaction as FirebaseTransaction } from "@/services/firebase";

const ADMIN_PASSWORD = "admin123";

type AppType = "cashapp" | "paypal" | "zelle" | "venmo" | null;

interface Transaction extends FirebaseTransaction {
  id: string;
}

export default function Admin() {
  const [, navigate] = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [selectedApp, setSelectedApp] = useState<AppType>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    country: "",
    date: "",
    amount: "",
    verification: "",
    status: "Completed",
    completionPercentage: "",
  });

  const getAppColor = (app: AppType) => {
    if (app === "cashapp") return "#00FF00";
    if (app === "zelle") return "#6c1ed3";
    if (app === "venmo") return "#3D95CE";
    return "#5EBDE8";
  };

  const getAppLabel = (app: AppType) => {
    if (app === "cashapp") return "Cash App";
    if (app === "zelle") return "Zelle";
    if (app === "venmo") return "Venmo";
    return "PayPal";
  };

  const handleLogin = () => {
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setPasswordInput("");
    } else {
      alert("Incorrect password");
      setPasswordInput("");
    }
  };

  const handleSelectApp = async (app: AppType) => {
    setSelectedApp(app);
    setLoading(true);
    try {
      const appString = app as string;
      const txs = await getTransactionsByApp(appString);
      setTransactions(txs as Transaction[]);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      alert("Failed to load transactions. Please try again.");
    } finally {
      setLoading(false);
    }
    setEditingId(null);
    setShowAddForm(false);
    setFormData({ name: "", country: "", date: "", amount: "", verification: "", status: "Completed", completionPercentage: "" });
  };

  const handleBackToApps = () => {
    setSelectedApp(null);
    setEditingId(null);
    setShowAddForm(false);
    setFormData({ name: "", country: "", date: "", amount: "", verification: "", status: "Completed", completionPercentage: "" });
  };

  useEffect(() => {
    if (showAddForm && !editingId) {
      setFormData(prev => ({ ...prev, date: Date.now().toString() }));
    }
  }, [showAddForm, editingId]);

  const handleAddTransaction = async () => {
    if (formData.name && formData.country && formData.amount && formData.verification && selectedApp) {
      setLoading(true);
      try {
        const appString = selectedApp as string;
        await addTransaction({
          name: formData.name,
          country: formData.country,
          date: formData.date,
          amount: formData.amount,
          verification: formData.verification,
          status: formData.status,
          statusType: formData.status === "Pending" ? "pending" : "completed",
          appType: appString as "cashapp" | "paypal" | "zelle" | "venmo",
          completionPercentage: formData.completionPercentage,
        });
        const txs = await getTransactionsByApp(appString);
        setTransactions(txs as Transaction[]);
        setFormData({ name: "", country: "", date: "", amount: "", verification: "", status: "Completed", completionPercentage: "" });
        setShowAddForm(false);
      } catch (error) {
        console.error("Error adding transaction:", error);
        alert("Failed to add transaction. Please try again.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleEdit = (tx: Transaction) => {
    setEditingId(tx.id || "");
    setFormData({
      name: tx.name,
      country: tx.country,
      date: tx.date,
      amount: tx.amount,
      verification: tx.verification,
      status: tx.status,
      completionPercentage: tx.completionPercentage || "",
    });
  };

  const handleSaveEdit = async () => {
    if (editingId && selectedApp) {
      setLoading(true);
      try {
        const appString = selectedApp as string;
        await updateTransaction(editingId, {
          name: formData.name,
          country: formData.country,
          date: formData.date,
          amount: formData.amount,
          verification: formData.verification,
          status: formData.status,
          statusType: formData.status === "Pending" ? "pending" : "completed",
          appType: appString as "cashapp" | "paypal" | "zelle" | "venmo",
          completionPercentage: formData.completionPercentage,
        });
        const txs = await getTransactionsByApp(appString);
        setTransactions(txs as Transaction[]);
        setEditingId(null);
        setFormData({ name: "", country: "", date: "", amount: "", verification: "", status: "Completed", completionPercentage: "" });
      } catch (error) {
        console.error("Error updating transaction:", error);
        alert("Failed to update transaction. Please try again.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this transaction?")) {
      setLoading(true);
      try {
        await deleteTransaction(id);
        setTransactions(transactions.filter(tx => tx.id !== id));
      } catch (error) {
        console.error("Error deleting transaction:", error);
        alert("Failed to delete transaction. Please try again.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setShowAddForm(false);
    setFormData({ name: "", country: "", date: "", amount: "", verification: "", status: "Completed", completionPercentage: "" });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md"
        >
          <h1 className="text-3xl font-bold text-black mb-2 text-center">Admin Dashboard</h1>
          <p className="text-gray-600 text-center mb-6">Enter password to manage transactions</p>
          <input
            type="password"
            placeholder="Enter password"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleLogin()}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Login
          </button>
        </motion.div>
      </div>
    );
  }

  if (!selectedApp) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-gray-600 hover:text-black transition mb-6"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
            <h1 className="text-4xl font-bold text-black">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">Select a payment app to manage transactions</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { app: "cashapp" as AppType, color: "#00FF00", label: "Cash App", icon: "$" },
              { app: "paypal" as AppType, color: "#5EBDE8", label: "PayPal", icon: "P" },
              { app: "zelle" as AppType, color: "#6c1ed3", label: "Zelle", icon: "Z" },
              { app: "venmo" as AppType, color: "#3D95CE", label: "Venmo", icon: "V" },
            ].map((item, idx) => (
              <motion.button
                key={item.app}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => handleSelectApp(item.app)}
                className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition p-8 text-left group"
                style={{ backgroundColor: item.color }}
              >
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition" />
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-lg mb-4">
                    <span className="text-2xl font-bold" style={{ color: item.color }}>{item.icon}</span>
                  </div>
                  <h2 className="text-3xl font-bold text-black mb-2">{item.label}</h2>
                  <p className="text-black font-light">Manage {item.label} transactions</p>
                  <div className="mt-6 inline-flex items-center gap-2 text-black font-semibold">
                    <span>Open Admin</span>
                    <ArrowLeft className="w-4 h-4 rotate-180" />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const accentColor = getAppColor(selectedApp);
  const appLabel = getAppLabel(selectedApp);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={handleBackToApps}
              className="flex items-center gap-2 text-gray-600 hover:text-black transition"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Apps</span>
            </button>
          </div>
          <h1 className="text-3xl font-bold text-black">{appLabel} - Transaction Management</h1>
          <div className="w-32"></div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <button
            onClick={() => setShowAddForm(true)}
            disabled={loading}
            className="flex items-center gap-2 text-black px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
            style={{ backgroundColor: accentColor }}
          >
            <Plus className="w-5 h-5" />
            Add Transaction
          </button>
        </motion.div>

        {(showAddForm || editingId) && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-8 rounded-lg shadow-lg mb-8">
            <h2 className="text-2xl font-bold text-black mb-6">
              {editingId ? "Edit Transaction" : "Add New Transaction"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2"
                style={{ "--tw-ring-color": accentColor } as any}
              />
              <input
                type="text"
                placeholder="Country (e.g., 🇺🇸 USA)"
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2"
                style={{ "--tw-ring-color": accentColor } as any}
              />
              <input
                type="text"
                placeholder="Timestamp"
                value={formData.date}
onChange={(e) => setFormData({ ...formData, date: e.target.value })}
               
                className="border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 text-gray-400 focus:outline-none focus:ring-2 cursor-not-allowed"
                style={{ "--tw-ring-color": accentColor } as any}
              />
              <input
                type="text"
                placeholder="Amount (e.g., $45.50)"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2"
                style={{ "--tw-ring-color": accentColor } as any}
              />
              <input
                type="text"
                placeholder="Verification Paid (e.g., $2.50)"
                value={formData.verification}
                onChange={(e) => setFormData({ ...formData, verification: e.target.value })}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2"
                style={{ "--tw-ring-color": accentColor } as any}
              />
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2"
                style={{ "--tw-ring-color": accentColor } as any}
              >
                <option>Completed</option>
                <option>Pending</option>
              </select>
              <input
                type="text"
                placeholder="Completion % (e.g., 85%)"
                value={formData.completionPercentage}
                onChange={(e) => setFormData({ ...formData, completionPercentage: e.target.value })}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2"
                style={{ "--tw-ring-color": accentColor } as any}
              />
            </div>
            <div className="flex gap-4 mt-6">
              <button
                onClick={editingId ? handleSaveEdit : handleAddTransaction}
                disabled={loading}
                className="text-black px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
                style={{ backgroundColor: accentColor }}
              >
                {editingId ? "Save Changes" : "Add Transaction"}
              </button>
              <button
                onClick={handleCancel}
                disabled={loading}
                className="bg-gray-300 text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-400 transition disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading...</p>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-200">
                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Name</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Country</th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Date</th>
                    <th className="text-right py-4 px-6 font-semibold text-gray-700">Amount</th>
                    <th className="text-right py-4 px-6 font-semibold text-gray-700">Verification</th>
                    <th className="text-right py-4 px-6 font-semibold text-gray-700">Completion %</th>
                    <th className="text-right py-4 px-6 font-semibold text-gray-700">Status</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx) => (
                    <motion.tr
                      key={tx.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-b border-gray-100 hover:bg-gray-50 transition"
                    >
                      <td className="py-4 px-6 text-black font-medium">{tx.name}</td>
                      <td className="py-4 px-6 text-gray-600">{tx.country}</td>
                      <td className="py-4 px-6 text-gray-600">{tx.date}</td>
                      <td className="py-4 px-6 text-right text-black font-semibold">{tx.amount}</td>
                      <td className="py-4 px-6 text-right text-gray-700">{tx.verification}</td>
                      <td className="py-4 px-6 text-right text-blue-600 font-medium">{tx.completionPercentage || "0%"}</td>
                      <td className="py-4 px-6 text-right">
                        <span className={`font-medium ${tx.statusType === 'pending' ? 'text-red-600' : 'text-green-600'}`}>
                          {tx.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center flex gap-2 justify-center">
                        <button
                          onClick={() => handleEdit(tx)}
                          disabled={loading}
                          className="p-2 hover:bg-blue-100 rounded transition disabled:opacity-50"
                        >
                          <Edit2 className="w-4 h-4 text-blue-600" />
                        </button>
                        <button
                          onClick={() => handleDelete(tx.id || "")}
                          disabled={loading}
                          className="p-2 hover:bg-red-100 rounded transition disabled:opacity-50"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {transactions.length === 0 && !showAddForm && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">No transactions yet</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="text-black px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
              style={{ backgroundColor: accentColor }}
            >
              Add Your First Transaction
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
