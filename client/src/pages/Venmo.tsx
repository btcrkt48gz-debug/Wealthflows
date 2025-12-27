import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";

const venmoPhoneMockup = "/IMG_1349_1766593529096.webp";
const venmoFriendsImage = "/IMG_1352_1766594020429.webp";
const venmoDebitCardImage = "/IMG_1354_1766597605998.webp";

export default function Venmo() {
  const [, navigate] = useLocation();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleBack = () => {
    navigate("/");
  };

  if (showSplash) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden" style={{ backgroundColor: "#003d7a" }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-8">
            Venmo
          </h1>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="inline-flex"
          >
            <svg
              className="w-16 h-16 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="6" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-body" style={{ backgroundColor: "#ffffff" }}>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-200" style={{ backgroundColor: "#ffffff" }}>
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between"
        >
          <button 
            onClick={handleBack}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            data-testid="button-back-venmo"
          >
            <ArrowLeft className="w-5 h-5 text-black" />
            <span className="font-medium text-black">Back</span>
          </button>
          <span className="font-display font-bold text-2xl" style={{ color: "#3D95CE" }}>venmo</span>
          <div className="w-10"></div>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 md:py-32 relative" style={{ backgroundColor: "#E3F2FD" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <h1 className="text-5xl lg:text-6xl font-display font-bold text-black mb-6 leading-tight">
                Safe, fast, & easy
              </h1>
              <p className="text-lg md:text-xl text-black/80 font-light leading-relaxed mb-8">
                See why millions of people use Venmo to pay, get paid, shop, and share.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-full font-semibold text-white flex items-center gap-2 mx-auto lg:mx-0"
                style={{ background: "linear-gradient(135deg, #3D95CE 0%, #B366D9 100%)" }}
                data-testid="button-get-venmo"
              >
                <span className="text-lg">V</span>
                <span>Get Venmo</span>
              </motion.button>
            </motion.div>

            {/* Right - Phone Mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="flex justify-center items-center"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-full max-w-sm"
              >
                <img 
                  src={venmoPhoneMockup}
                  alt="Venmo App Phone Mockup" 
                  className="w-full h-auto"
                  data-testid="img-venmo-mockup"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Send to Friends Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-black mb-6 leading-tight">
                Send to friends
              </h2>
              <p className="text-lg text-black/80 font-light leading-relaxed mb-6">
                Whether you're splitting everyday bills, paying your friend back for an activity, or sending a gift card,* Venmo makes it easy. Write a custom note or use gift wrap to make the payment feel personalized.
              </p>
              <motion.a
                href="#"
                whileHover={{ color: "#0056b3" }}
                className="text-lg font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                data-testid="link-learn-more"
              >
                Learn more
              </motion.a>
              <p className="text-sm text-black/60 font-light mt-4">
                *Venmo account required. Eligibility requirements and terms apply.
              </p>
            </motion.div>

            {/* Right - Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 40 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.3 }}
              className="flex justify-center items-center"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-full max-w-md"
              >
                <img 
                  src={venmoFriendsImage}
                  alt="Friends using Venmo" 
                  className="w-full h-auto rounded-3xl"
                  data-testid="img-venmo-friends"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sending Money Section */}
      <section className="py-20 md:py-32" style={{ backgroundColor: "#f5f5f5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: -40 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.3 }}
              className="flex justify-center items-center order-2 lg:order-1"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-full max-w-md"
              >
                <img 
                  src={venmoDebitCardImage}
                  alt="Sending money is just the start" 
                  className="w-full h-auto"
                  data-testid="img-venmo-sending"
                />
              </motion.div>
            </motion.div>

            {/* Right Content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.3 }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-black mb-6 leading-tight">
                Sending money is just the start
              </h2>
              <p className="text-lg text-black/80 font-light leading-relaxed mb-6">
                Earn cash back rewards, shop special offers, and even explore crypto. Use the app to discover all the ways to make the most of your money.
              </p>
              <motion.a
                href="#"
                whileHover={{ color: "#0056b3" }}
                className="text-lg font-semibold text-blue-600 hover:text-blue-700 transition-colors"
              >
                Learn more
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      <VenmoLiveTransactions />
    </div>
  );
}

function VenmoLiveTransactions() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [, setRefresh] = useState(0);

  const getRelativeTime = (timestamp: string | number) => {
    const time = typeof timestamp === 'string' ? parseInt(timestamp) : timestamp;
    const now = Date.now();
    const diff = now - time;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    let number, unit;
    if (seconds < 60) {
      number = seconds;
      unit = `second${seconds !== 1 ? 's' : ''} ago`;
    } else if (minutes < 60) {
      number = minutes;
      unit = `minute${minutes !== 1 ? 's' : ''} ago`;
    } else if (hours < 24) {
      number = hours;
      unit = `hour${hours !== 1 ? 's' : ''} ago`;
    } else {
      number = days;
      unit = `day${days !== 1 ? 's' : ''} ago`;
    }

    return (
      <div className="flex flex-col items-start">
        <span className="font-semibold">{number}</span>
        <span className="text-xs">{unit}</span>
      </div>
    );
  };

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const { getTransactionsByApp } = await import("@/services/firebase");
        const txs = await getTransactionsByApp("venmo");
        setTransactions(txs);
      } catch (error) {
        console.error("Error fetching transactions:", error);
      }
    };
    
    fetchTransactions();

    const interval = setInterval(() => {
      fetchTransactions();
      setRefresh(prev => prev + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 md:py-24 bg-white">
      <style>{`
        @keyframes pulse-dot-live {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .status-dot-pending {
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: rgb(220, 38, 38);
          margin-right: 8px;
          animation: pulse-dot 1.5s infinite;
        }
        .status-dot-completed {
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: rgb(34, 197, 94);
          margin-right: 8px;
          animation: pulse-dot 1.5s infinite;
        }
        .live-dot {
          display: inline-block;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: rgb(34, 197, 94);
          margin-right: 8px;
          animation: pulse-dot-live 1.5s infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h3 className="text-xl font-display font-semibold text-black mb-8 flex items-center">
            <span className="live-dot"></span>
            Venmo Live Transactions
          </h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Name</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Country</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600 min-w-[60px]">Date</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-600">Amount</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-600">Verification Paid</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Completion %</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx, idx) => (
                  <motion.tr
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    viewport={{ once: true }}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-3 px-4 text-black font-medium whitespace-nowrap">{tx.name}</td>
                    <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{tx.country}</td>
                    <td className="py-3 px-4 text-gray-600 min-w-[60px]">{getRelativeTime(tx.date)}</td>
                    <td className="py-3 px-4 text-right text-black font-semibold">{tx.amount}</td>
                    <td className="py-3 px-4 text-right text-gray-700 font-medium">{tx.verification}</td>
                    <td className="py-3 px-4 text-blue-600 font-medium">{tx.completionPercentage || "0%"}</td>
                    <td className="py-3 px-4 text-right flex items-center justify-end gap-2">
                      <span className={`status-dot-${tx.statusType}`}></span>
                      <span className={`font-medium ${tx.statusType === 'pending' ? 'text-red-600' : 'text-green-600'}`}>{tx.status}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
