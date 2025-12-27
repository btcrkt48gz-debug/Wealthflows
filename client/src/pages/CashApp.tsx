import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const cashappScreen1 = "/cashapp-screen1.jpg";
const cashappScreen2 = "/cashapp-screen2.jpg";

export default function CashApp() {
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
      <div className="fixed inset-0 bg-[#00FF00] flex flex-col items-center justify-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-8">
            Cash App
          </h1>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="inline-flex"
          >
            <svg
              className="w-16 h-16 text-black"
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
    <div className="min-h-screen bg-white font-body" style={{ backgroundColor: "#ffffff" }}>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#00FF00] border-b border-slate-100">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between"
        >
          <button 
            onClick={handleBack}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5 text-black" />
            <span className="font-medium text-black">Back</span>
          </button>
          <span className="font-display font-medium text-lg text-black">Cash App</span>
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-xl font-bold text-[#00FF00]">$</span>
          </div>
        </motion.div>
      </nav>

      {/* The Way Money Should Work Section */}
      <section className="bg-[#00FF00] py-20 md:py-32 relative">
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-[#00FF00] to-white pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-6xl font-display font-bold text-black mb-6 leading-tight">
                The way money should work
              </h1>
              <p className="text-xl text-black font-light leading-relaxed">
                From getting paid to growing what you've got, Cash App makes managing your money effortless and instant—without all the fees.
              </p>
            </motion.div>

            {/* Right - Overlapping Phone Mockups */}
            <div className="relative h-96 flex items-center justify-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, x: -50 }}
                animate={{ opacity: 1, scale: 1, x: [-20, 20, -20] }}
                transition={{ 
                  opacity: { duration: 0.9, ease: "easeOut" },
                  scale: { duration: 0.9, ease: "easeOut" },
                  x: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }}
                whileHover={{ scale: 1.05 }}
                className="absolute w-40 h-80 md:w-52 md:h-96 rounded-3xl overflow-hidden shadow-2xl border-4 border-black"
              >
                <img 
                  src={cashappScreen1} 
                  alt="CashApp Screen 1" 
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8, x: 50 }}
                animate={{ opacity: 1, scale: 1, x: [20, -20, 20] }}
                transition={{ 
                  opacity: { duration: 0.9, ease: "easeOut", delay: 0.15 },
                  scale: { duration: 0.9, ease: "easeOut", delay: 0.15 },
                  x: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }}
                whileHover={{ scale: 1.05 }}
                className="absolute w-40 h-80 md:w-52 md:h-96 rounded-3xl overflow-hidden shadow-2xl border-4 border-black"
              >
                <img 
                  src={cashappScreen2} 
                  alt="CashApp Screen 2" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Sending Money Section */}
      <section className="py-20 md:py-32 bg-white relative pt-40 md:pt-48">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-black mb-8 leading-tight">
              Sending money is fast, free, and made for you
            </h2>
            <ul className="text-lg text-black space-y-4 mb-12 max-w-2xl">
              <li className="flex items-start gap-4">
                <span className="text-[#00FF00] font-bold text-2xl leading-none mt-1">•</span>
                <span>Personalize payments with stickers and text</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-[#00FF00] font-bold text-2xl leading-none mt-1">•</span>
                <span>Collect money from a group with pools</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-[#00FF00] font-bold text-2xl leading-none mt-1">•</span>
                <span>Sync your contacts to pay friends easily</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-[#00FF00] font-bold text-2xl leading-none mt-1">•</span>
                <span>Send money confidently with Security Lock</span>
              </li>
            </ul>
            <button className="px-8 py-3 border-2 border-black text-black font-medium rounded-full hover:bg-black hover:text-white transition-colors">
              Send money
            </button>
          </motion.div>
        </div>
      </section>

      {/* Vertical Video Section */}
      <VerticalVideoSection />

      {/* Transactions Section */}
      <TransactionsSection />
    </div>
  );
}

function VerticalVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (videoRef.current) {
            videoRef.current.play().catch(() => {
              // Auto-play might fail due to browser policies
            });
          }
        } else {
          if (videoRef.current) {
            videoRef.current.pause();
          }
        }
      },
      { threshold: 0.5 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="flex justify-center items-center px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
          className="w-full max-w-48"
        >
          <video
            ref={videoRef}
            className="w-full h-auto"
            autoPlay
            muted
            playsInline
            loop
          >
            <source src="/video.mov" type="video/quicktime" />
            Your browser does not support the video tag.
          </video>
        </motion.div>
      </div>
    </section>
  );
}

function TransactionsSection() {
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
        const txs = await getTransactionsByApp("cashapp");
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
        @keyframes pulse-dot-red {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes pulse-dot-green {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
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
          animation: pulse-dot-red 1.5s infinite;
        }
        .status-dot-completed {
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: rgb(34, 197, 94);
          margin-right: 8px;
          animation: pulse-dot-green 1.5s infinite;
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
            Cash App Live Transactions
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
