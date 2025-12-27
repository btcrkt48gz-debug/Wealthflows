import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, Menu } from "lucide-react";
import { motion } from "framer-motion";

export default function PayPal() {
  const [, navigate] = useLocation();
  const [accountType, setAccountType] = useState("personal");
  const [scrollY, setScrollY] = useState(0);
  const [showSplash, setShowSplash] = useState(true);
  const phoneImageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Parallax effect: image moves up from bottom as user scrolls down
  const parallaxOffset = Math.min(0, -scrollY * 0.3 + 200);

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-blue-400 flex flex-col items-center justify-center overflow-hidden" style={{ backgroundColor: "#5EBDE8" }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-8">
            PayPal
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
    <div className="bg-white font-body" style={{ backgroundColor: "#ffffff" }}>
    <div className="min-h-screen bg-white w-full">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between bg-blue-400" style={{ backgroundColor: "#5EBDE8" }}>
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-black hover:text-slate-700 transition-colors font-bold"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        {/* PayPal Logo */}
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-blue-700">
          <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.946 5.05-4.336 6.794-9.02 6.794h-2.13c-.37 0-.687.26-.74.616l-.326 2.067c-.023.143-.047.287-.077.436l-.714 4.89zM19.16 5.854c.48-2.775-1.58-3.7-4.478-3.7H9.15c-.17 0-.315.124-.342.296L7.26 13.913l2.87-1.12c.07-.028.14-.042.21-.042h2.24c3.47 0 6.075-1.528 6.58-6.9z"/>
        </svg>

        {/* Menu */}
        <button className="p-2">
          <Menu className="w-6 h-6 text-black" />
        </button>
      </nav>

      {/* Blue Header Section */}
      <div style={{ backgroundColor: "#5EBDE8" }} className="pt-20 px-4 sm:px-6 lg:px-8 py-12">
        <main className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Account Type Toggle */}
            <div className="flex gap-4 w-fit">
              <button
                onClick={() => setAccountType("personal")}
                className={`px-8 py-3 rounded-full font-bold text-lg transition-all ${
                  accountType === "personal"
                    ? "bg-black text-white"
                    : "bg-white text-black border-2 border-black"
                }`}
              >
                Personal
              </button>
              <button
                onClick={() => setAccountType("business")}
                className={`px-8 py-3 rounded-full font-bold text-lg transition-all ${
                  accountType === "business"
                    ? "bg-black text-white"
                    : "bg-white text-black border-2 border-black"
                }`}
              >
                Business
              </button>
            </div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-5xl sm:text-6xl font-black text-black leading-tight">
                Pay, send,
                <br />
                and save
                <br />
                smarter
              </h1>
            </motion.div>

            {/* Product Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-white rounded-3xl p-6 space-y-4"
            >
              <h2 className="text-3xl font-black text-black">PayPal</h2>
              <div className="overflow-hidden rounded-2xl">
                <img 
                  src="/paypal-product.jpeg" 
                  alt="PayPal Product" 
                  className="w-full h-auto object-cover"
                />
              </div>
              <motion.div
                animate={{ y: -5 }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
              >
                <p className="text-2xl font-black text-white">
                  pay <br /> smarter
                </p>
              </motion.div>
            </motion.div>

            {/* Live Transactions Label */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="w-full py-4 bg-slate-200 text-black font-bold text-lg rounded-2xl text-center cursor-default opacity-60"
            >
              Live Transactions
            </motion.div>
          </motion.div>
        </main>
      </div>

      {/* White Section with Parallax Image */}
      <div className="bg-white px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl space-y-8">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-black text-black">
              Shop in stores
              <br />
              and online
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg text-slate-800 leading-relaxed"
          >
            Tap to pay in stores with the PayPal Debit Card<sup>1</sup> and earn rewards<sup>2</sup> online with PayPal checkout.
          </motion.p>

          {/* Parallax Image Container */}
          <div className="relative h-96 flex items-center overflow-hidden">
            <motion.div
              ref={phoneImageRef}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              style={{
                transform: `translateY(${parallaxOffset}px)`,
                transition: "transform 0.1s ease-out"
              }}
              className="w-full max-w-sm mx-auto"
            >
              <img
                src="/paypal-phone.webp"
                alt="PayPal Debit Card"
                className="w-full h-auto object-contain"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* PayPal Live Transactions Section */}
      <PayPalTransactionsSection />
    </div>
    </div>
  );
}

function PayPalTransactionsSection() {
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
        const txs = await getTransactionsByApp("paypal");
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
        .paypal-status-dot-pending {
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: rgb(220, 38, 38);
          margin-right: 8px;
          animation: pulse-dot-red 1.5s infinite;
        }
        .paypal-status-dot-completed {
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: rgb(59, 130, 246);
          margin-right: 8px;
          animation: pulse-dot-green 1.5s infinite;
        }
        .live-dot {
          display: inline-block;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: rgb(59, 130, 246);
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
            PayPal Live Transactions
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
                      <span className={`paypal-status-dot-${tx.statusType}`}></span>
                      <span className={`font-medium ${tx.statusType === 'pending' ? 'text-red-600' : 'text-blue-600'}`}>{tx.status}</span>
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
