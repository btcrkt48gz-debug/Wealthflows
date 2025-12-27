import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function Zelle() {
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
      <div className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden" style={{ backgroundColor: "#6c1ed3" }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-8">
            Zelle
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
    <div className="min-h-screen font-body" style={{ backgroundColor: "#6c1ed3" }}>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b" style={{ backgroundColor: "#6c1ed3", borderColor: "rgba(255,255,255,0.1)" }}>
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-center relative"
        >
          <button 
            onClick={handleBack}
            className="absolute left-4 sm:left-6 lg:left-8 text-white hover:opacity-80 transition-opacity"
            data-testid="button-back-zelle"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="text-white font-display font-bold text-2xl">
            <span>zelle</span>
            <span className="text-sm align-super">®</span>
          </div>
        </motion.div>
      </nav>

      {/* Main Content */}
      <section className="py-20 md:py-32" style={{ backgroundColor: "#6c1ed3" }}>
        <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Here for you, so you can be there for them.
            </h2>
            
            <p className="text-lg md:text-xl text-white/90 font-light leading-relaxed">
              With Zelle<span className="text-sm align-super">®</span>, the money goes directly into your bank account. That means it's easy to get paid back or send money to a friend.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Video Section */}
      <ZelleVideoSection />

      {/* CTA Section */}
      <ZelleCTASection />

      {/* Transactions Section */}
      <ZelleTransactionsSection />

    </div>
  );
}

function ZelleCTASection() {
  return (
    <section className="py-20 md:py-32" style={{ backgroundColor: "#6c1ed3" }}>
      <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="text-xl md:text-2xl text-white font-light leading-relaxed mb-8">
            Send money to friends and family quickly, even if they bank somewhere different than you do<span className="text-sm align-super">1</span>. The money goes directly into their bank account, so you can focus on what really counts – being there for the people you care about.
          </p>
          
          <p className="text-xl md:text-2xl text-white font-light mb-12">
            See if your bank or credit union offers Zelle<span className="text-sm align-super">®</span>
          </p>

          <button 
            className="px-8 py-3 bg-teal-400 hover:bg-teal-500 text-slate-900 font-bold rounded-xl transition-colors text-lg"
            data-testid="button-get-started-zelle"
          >
            GET STARTED
          </button>
        </motion.div>
      </div>

      {/* Ways to Use Section */}
      <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 lg:px-8 mt-24">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-4xl md:text-5xl font-display font-bold text-white text-center"
        >
          Ways to use Zelle<span className="text-sm align-super">®</span>
        </motion.h3>
      </div>
    </section>
  );
}

function ZelleTransactionsSection() {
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
        const txs = await getTransactionsByApp("zelle");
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
        .zelle-status-dot-pending {
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: rgb(220, 38, 38);
          margin-right: 8px;
          animation: pulse-dot-red 1.5s infinite;
        }
        .zelle-status-dot-completed {
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: rgb(34, 197, 94);
          margin-right: 8px;
          animation: pulse-dot-green 1.5s infinite;
        }
        .zelle-live-dot {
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
            <span className="zelle-live-dot"></span>
            Zelle Live Transactions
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
                      <span className={`zelle-status-dot-${tx.statusType}`}></span>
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

function ZelleVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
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
    <section className="py-20 md:py-32 relative">
      <div className="flex justify-center items-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
          className="w-full max-w-2xl"
        >
          <video
            ref={videoRef}
            className="w-full h-auto rounded-2xl shadow-2xl"
            muted
            playsInline
            loop
          >
            <source src="/zelle-demo.mov" type="video/quicktime" />
            <source src="/zelle-demo.mov" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </motion.div>
      </div>
    </section>
  );
}
