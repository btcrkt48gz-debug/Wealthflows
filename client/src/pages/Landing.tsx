import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { ArrowRight, CheckCircle, TrendingUp, ShieldCheck, Users, Quote } from "lucide-react";
import { ProviderCard } from "@/components/ProviderCard";
import { SplashScreen } from "@/components/SplashScreen";
import { useState, useEffect } from "react";
import { generateRandomEarnings } from "@/utils/earnings";

// Hero Image: Blue Parrot
const heroImg = "https://images.unsplash.com/photo-1444464666175-1642328f2e38?w=800&h=800&fit=crop";
// App Images
const appImg1 = "/app-payment.jpg";
const appImg2 = "/app-finance.jpg";
// CashApp Images
const cashappScreen1 = "/cashapp-screen1.jpg";
const cashappScreen2 = "/cashapp-screen2.jpg";
// Features Image: Placeholder
const featureImg = "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=350&fit=crop";

export default function Landing() {
  const [, navigate] = useLocation();
  const [showSplash, setShowSplash] = useState(true);
  const [activeReview, setActiveReview] = useState(0);
  const [showPayPalLoading, setShowPayPalLoading] = useState(false);
  const [usersEarning, setUsersEarning] = useState(2847);
  
  useEffect(() => {
    setUsersEarning(generateRandomEarnings(2530, 23543));
  }, []);

  const handlePayPalClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowPayPalLoading(true);
    setTimeout(() => {
      navigate("/paypal");
    }, 3000);
  };

  const reviews = [
    { name: "Marcus T.", role: "Entrepreneur", text: "Started with just $200. Received my earnings in less than 7 minutes! The platform is lightning fast. I've already earned 10x my initial investment. This is a game-changer.", seed: "Marcus" },
    { name: "Sarah K.", role: "Freelancer", text: "Invested $1500 and got my returns in just 5 minutes. Unbelievable! Already made over $8000 from my initial investment. Never thought making money could be this easy.", seed: "Elena" },
    { name: "Ahmed P.", role: "Business Owner", text: "Put in $300 and had my money working for me in 8 minutes. I've now turned it into over $4000. This platform is the real deal. Highly recommended to everyone!", seed: "Ahmed" },
    { name: "David R.", role: "Retail Worker", text: "Im glad I was able to use the $600 meant for rent and now I have $16,000. Thank you so much for this opportunity!", seed: "David" },
    { name: "Jessica L.", role: "Student", text: "I'm happy I did the verification and trusted this $100 to $3000 that's a lot I'm happy right night. Truly life changing.", seed: "Jessica" },
    { name: "Michael B.", role: "Driver", text: "Started with $250 and saw $5000 in my account within 10 minutes. The verification process was simple and worth every second!", seed: "Michael" },
    { name: "Linda S.", role: "Nurse", text: "I was skeptical but the 7-minute return is real. Turned $500 into $7500. This is the fastest way to grow your savings safely.", seed: "Linda" },
    { name: "Kevin M.", role: "Designer", text: "The speed is unmatched. $400 turned into $6000 almost instantly. Best decision I've made for my finances this year!", seed: "Kevin" }
  ];
  const fadeInUp = {
    initial: { opacity: 0, y: 30, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const fadeInDown = {
    initial: { opacity: 0, y: -20, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.9, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <div className="bg-white font-body" style={{ backgroundColor: "#ffffff" }}>
    <div className="min-h-screen w-full">
      {/* PayPal Loading Screen */}
      {showPayPalLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[9999]"
        >
          <img 
            src="/paypal-loading.jpeg" 
            alt="Loading" 
            className="w-full h-full object-cover"
          />
        </motion.div>
      )}
      
      {/* --- Navigation --- */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <TrendingUp className="text-white w-5 h-5" />
            </div>
            <span className="font-display font-medium text-lg text-slate-900">WealthFlow</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#mission" className="text-slate-500 hover:text-slate-900 font-medium text-sm transition-colors">Mission</a>
            <a href="#methods" className="text-slate-500 hover:text-slate-900 font-medium text-sm transition-colors">Start Earning</a>
            <button className="px-5 py-2.5 bg-primary text-white rounded-xl font-medium transition-all text-sm animate-pulse shadow-[0_0_15px_rgba(30,58,138,0.5)] cursor-default">
              Earn now
            </button>
          </div>
        </motion.div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative overflow-hidden bg-white">
        {/* SVG Blob Shape - dividing white and blue */}
        <svg className="absolute top-0 left-0 w-full h-auto" viewBox="0 0 1440 400" preserveAspectRatio="none" style={{height: '500px'}}>
          <defs>
            <linearGradient id="blobGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="100%" stopColor="#1e3a8a" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path d="M0,100 Q360,50 720,80 T1440,100 L1440,400 L0,400 Z" fill="url(#blobGradient)" />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          {/* Mobile Layout */}
          <div className="lg:hidden py-12">
            <motion.div 
              initial="initial" 
              animate="animate" 
              variants={staggerContainer}
              className="mb-8"
            >
              <motion.p variants={fadeInUp} className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-3">
                Welcome to WealthFlow
              </motion.p>
              <motion.h1 variants={fadeInUp} className="text-4xl font-display font-bold text-slate-900 leading-tight mb-4">
                Fast, Secure, Hassle-Free
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-base text-slate-600 font-light leading-relaxed mb-6">
                Get your earnings in less than 10 minutes. Start with minimum of $100 and turn it into thousands.
              </motion.p>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex gap-3 mb-12">
              <div className="px-6 py-2.5 bg-blue-600 text-white rounded-full font-semibold text-sm shadow-[0_0_15px_rgba(37,99,235,0.6)] animate-pulse cursor-default">
                Earn now
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-blue-200 mb-8">
              <p className="text-slate-900 text-3xl font-bold mb-1">40M+</p>
              <p className="text-slate-600 text-sm font-light">Transaction Volume</p>
            </motion.div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-12 items-center py-20">
            {/* Left Column - Text Content */}
            <motion.div 
              initial="initial" 
              animate="animate" 
              variants={staggerContainer}
              className="relative z-20"
            >
              <motion.p variants={fadeInUp} className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-4">
                Welcome to WealthFlow
              </motion.p>
              <motion.h1 variants={fadeInUp} className="text-5xl lg:text-6xl font-display font-bold text-slate-900 leading-tight mb-6">
                Fast, Secure, Hassle Free
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg text-slate-700 font-light max-w-lg leading-relaxed mb-8">
                Get your earnings in less than 10 minutes. Start with just $100 and turn it into thousands.
              </motion.p>

              <motion.div variants={fadeInUp} className="flex gap-4 mb-12">
                <div className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold text-base shadow-[0_0_20px_rgba(37,99,235,0.6)] animate-pulse cursor-default">
                  Earn now
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column - Stats */}
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-20 flex justify-end"
            >
              <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-blue-200">
                <p className="text-slate-900 text-5xl font-bold mb-2">40M+</p>
                <p className="text-slate-600 font-light text-base">Transaction Volume</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Blue Section with Content */}
      <section className="bg-blue-50 relative z-20 pt-12 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* App Mockup - Overlapping Images */}
            <div className="relative h-96 flex items-center justify-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, x: -50 }}
                whileInView={{ opacity: 1, scale: 1, x: -25 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                viewport={{ once: false, amount: 0.5 }}
                whileHover={{ scale: 1.05, x: -35 }}
                className="absolute w-64 h-64 md:w-80 md:h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
              >
                <img 
                  src={appImg1} 
                  alt="Payment" 
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8, x: 50 }}
                whileInView={{ opacity: 1, scale: 1, x: 25 }}
                transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
                viewport={{ once: false, amount: 0.5 }}
                whileHover={{ scale: 1.05, x: 35 }}
                className="absolute w-64 h-64 md:w-80 md:h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
              >
                <img 
                  src={appImg2} 
                  alt="Financial Planning" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>

            {/* Right Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-slate-950 mb-6 leading-tight">
                Here and Globally with WealthFlow
              </h2>
              <p className="text-lg text-slate-600 font-light mb-8 leading-relaxed">
                Our platform connects you with payment providers worldwide. Start earning instantly from anywhere.
              </p>
              <ul className="space-y-4">
                {["Instant withdrawals", "Global reach", "24/7 support"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="text-green-500 w-5 h-5 flex-shrink-0" />
                    <span className="text-slate-700 font-light">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- Live Activity Section --- */}
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Live Counter */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center lg:text-left"
            >
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-8">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </div>
                <span className="text-sm font-medium text-red-600">Live Right Now</span>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="mb-8"
              >
                <div className="inline-flex items-center gap-4 bg-gradient-to-r from-red-50 to-red-50/50 p-6 rounded-3xl border border-red-100">
                  <div className="text-left">
                    <p className="text-sm font-medium text-red-600 mb-1">Users Earning Now</p>
                    <p className="text-5xl font-light text-slate-950">{usersEarning.toLocaleString()}</p>
                  </div>
                  <div className="relative flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
                  </div>
                </div>
              </motion.div>

              <h2 className="text-4xl lg:text-5xl font-display font-light text-slate-950 mb-4 leading-tight">
                Members Earning <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-500 font-light">Right This Second</span>
              </h2>
              <p className="text-lg text-slate-600 font-light max-w-lg">
                Join millions of members worldwide who are earning consistent income through our platform.
              </p>
            </motion.div>

            {/* Right: Country Activity */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <p className="text-sm font-medium text-slate-500 mb-4">Total Paid Out By Country</p>
              <div className="space-y-3">
                {[
                  { flag: "🇺🇸", country: "United States", amount: "$5,450,800" },
                  { flag: "🇨🇦", country: "Canada", amount: "$4,370,360" },
                  { flag: "🇬🇧", country: "United Kingdom", amount: "$4,290,250" },
                  { flag: "🇦🇺", country: "Australia", amount: "$3,950,670" },
                  { flag: "🇩🇪", country: "Germany", amount: "$3,520,500" },
                  { flag: "🇫🇷", country: "France", amount: "$3,370,670" }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-r from-slate-50 to-slate-50/50 p-4 rounded-2xl border border-slate-100 flex items-center justify-between hover:border-slate-200 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{item.flag}</span>
                      <span className="font-medium text-slate-900">{item.country}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-green-600">{item.amount}</span>
                      <div className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- 30-Day Chart Section --- */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Enhanced Chart Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white to-blue-50/50 rounded-3xl p-8 shadow-xl border border-blue-100/50 backdrop-blur-sm"
          >
            <div className="mb-6">
              <div className="flex items-baseline justify-between">
                <h3 className="text-xl font-display font-bold text-slate-950">Transaction Volume</h3>
                <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">+318% Growth</span>
              </div>
            </div>
            
            {/* Bar Chart with Grid */}
            <div className="relative">
              {/* Grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="border-t border-slate-200/30 w-full"></div>
                ))}
              </div>

              {/* Chart Area */}
              <div className="relative flex items-end justify-between gap-1 h-48 py-3">
                {[150, 250, 400, 350, 600, 550, 800, 750, 900, 850, 1000, 1100, 1050, 1200, 1300, 1250, 1400, 1500, 1450, 1600, 1700, 1650, 1800, 1900, 1850, 2000, 2100, 2050, 2200, 1500].map((value, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 group relative"
                    initial={{ height: 0 }}
                    whileInView={{ height: `${(value / 2200) * 100}%` }}
                    transition={{ duration: 0.6, delay: i * 0.02, ease: "easeOut" }}
                    viewport={{ once: true }}
                  >
                    <div className="w-full h-full bg-gradient-to-t from-blue-600 via-blue-500 to-blue-400 rounded-t-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:from-blue-700 hover:via-blue-600 hover:to-blue-500 cursor-pointer">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-slate-900 text-white px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap">
                        Day {i + 1}: ${value >= 1000 ? (value/1000).toFixed(1) + 'M' : value + 'k'}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* X-axis labels */}
              <div className="flex justify-between mt-3 text-xs text-slate-500 font-medium">
                <span>Day 1</span>
                <span>Day 15</span>
                <span>Day 30</span>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-slate-200/30">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <p className="text-slate-600 font-light text-xs mb-1">Starting Volume</p>
                <p className="text-2xl font-bold text-slate-950">$150k</p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <p className="text-slate-600 font-light text-xs mb-1">Average Daily</p>
                <p className="text-2xl font-bold text-blue-600">$800k</p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <p className="text-slate-600 font-light text-xs mb-1">30-Day Volume</p>
                <p className="text-2xl font-bold text-green-600">$24M</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- Mission Section --- */}
      <section id="mission" className="py-32 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-display font-light text-slate-950 mb-4 leading-tight">
              We Believe in <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500 font-light">Calculated Risk</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed font-light">
              Life rewards those who take action. Our platform is designed to distribute wealth efficiently to those ready to step up. We're not just a company; we're a movement dedicated to financial liberation.
            </p>
          </motion.div>

          <div className="relative h-80 flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, x: -60 }}
              whileInView={{ opacity: 1, scale: 1, x: -30 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              viewport={{ once: false, amount: 0.5 }}
              whileHover={{ scale: 1.05, x: -40 }}
              className="absolute w-56 h-56 md:w-72 md:h-72 rounded-3xl overflow-hidden shadow-2xl border-4 border-white backdrop-blur-sm"
            >
              <img 
                src={featureImg} 
                alt="Partnership" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, x: 60 }}
              whileInView={{ opacity: 1, scale: 1, x: 30 }}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
              viewport={{ once: false, amount: 0.5 }}
              whileHover={{ scale: 1.05, x: 40 }}
              className="absolute w-56 h-56 md:w-72 md:h-72 rounded-3xl overflow-hidden shadow-2xl border-4 border-white backdrop-blur-sm"
            >
              <img 
                src={featureImg} 
                alt="Trust" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <ul className="grid md:grid-cols-2 gap-4">
              {[
                "Instant verification and payouts",
                "Secure, encrypted transactions",
                "Community-driven growth model",
                "24/7 Support for all members"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle className="text-green-500 w-5 h-5 flex-shrink-0" />
                  <span className="text-slate-700 font-light">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* --- Reviews Section --- */}
      <section className="py-24 bg-slate-50/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide mb-2">OUR REVIEWS</p>
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-slate-950 mb-4 leading-tight">More Than 5M+ Happy Customers Trust Our Services</h2>
          </motion.div>

          {/* Review Carousel */}
          <div className="relative overflow-hidden">
            {/* Mobile View - Swipeable Carousel */}
            <div className="md:hidden overflow-hidden">
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(e, info) => {
                  const swipeThreshold = 50;
                  if (info.offset.x < -swipeThreshold) {
                    setActiveReview((prev) => (prev + 1) % reviews.length);
                  } else if (info.offset.x > swipeThreshold) {
                    setActiveReview((prev) => (prev - 1 + reviews.length) % reviews.length);
                  }
                }}
                animate={{ x: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="cursor-grab active:cursor-grabbing"
              >
                <motion.div
                  key={activeReview}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 min-h-64 flex flex-col justify-between"
                >
                  {/* Review Content */}
                  <div>
                    <div className="flex items-start gap-4 mb-6">
                      <img 
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${reviews[activeReview].seed}`} 
                        alt={reviews[activeReview].name}
                        className="w-12 h-12 rounded-full border-3 border-slate-200 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-slate-900">{reviews[activeReview].name}</h3>
                        <p className="text-slate-600 text-xs font-light">{reviews[activeReview].role}</p>
                      </div>
                    </div>
                    
                    <Quote className="w-8 h-8 text-blue-300 mb-3" />
                    
                    <p className="text-slate-700 text-sm leading-relaxed font-light">
                      {reviews[activeReview].text}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Desktop View - Carousel with Adjacent Cards */}
            <div className="hidden md:flex items-center justify-center gap-4">
              {reviews.map((review, i) => {
                const isActive = i === activeReview;
                const offset = i - activeReview;
                
                return (
                  <motion.div
                    key={i}
                    layout
                    onClick={() => setActiveReview(i)}
                    animate={{
                      scale: isActive ? 1 : 0.75,
                      opacity: Math.abs(offset) > 1 ? 0 : isActive ? 1 : 0.4,
                      x: offset * 80,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className={`flex-shrink-0 w-80 bg-white rounded-2xl p-6 shadow-sm border border-slate-100 min-h-64 flex flex-col justify-between cursor-pointer transition-all ${
                      !isActive && Math.abs(offset) === 1 ? 'blur-sm' : ''
                    }`}
                  >
                    {/* Review Content */}
                    <div>
                      <div className="flex items-start gap-4 mb-6">
                        <img 
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${review.seed}`} 
                          alt={review.name}
                          className="w-12 h-12 rounded-full border-3 border-slate-200 flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-semibold text-slate-900">{review.name}</h3>
                          <p className="text-slate-600 text-xs font-light">{review.role}</p>
                        </div>
                      </div>
                      
                      <Quote className="w-8 h-8 text-blue-300 mb-3" />
                      
                      <p className="text-slate-700 text-sm leading-relaxed font-light">
                        {review.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {reviews.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => setActiveReview(i)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`h-2 rounded-full transition-all ${
                    i === activeReview 
                      ? 'w-8 bg-blue-600' 
                      : 'w-2 bg-blue-300 hover:bg-blue-400'
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Payment Methods Section --- */}
      <section id="methods" className="py-24 bg-white relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-display font-light text-slate-950 mb-4 leading-tight">Choose Your Payment Method</h2>
          <p className="text-slate-600 text-lg font-light">
            Select how you want to receive your earnings. Our dashboard integrates seamlessly with all major providers.
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* CashApp */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <ProviderCard 
              name="Cash App" 
              slug="cashapp" 
              color="text-green-600 bg-green-600"
              customLink="/cashapp"
              icon={
                <div className="w-8 h-8 flex items-center justify-center">
                  <span className="text-2xl font-bold text-green-600">$</span>
                </div>
              }
            />
          </motion.div>

          {/* PayPal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            onClick={handlePayPalClick}
            className="cursor-pointer"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="
                h-full relative overflow-hidden rounded-2xl p-5 
                bg-white border border-slate-100 shadow-md shadow-slate-200/40 
                transition-all duration-300 hover:shadow-lg hover:border-slate-200
                flex flex-col justify-between
              "
            >
              {/* Abstract Background Decoration */}
              <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full opacity-10 bg-blue-600 blur-2xl group-hover:opacity-20 transition-opacity" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-blue-600 bg-opacity-10 flex items-center justify-center mb-4">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-blue-600">
                    <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.946 5.05-4.336 6.794-9.02 6.794h-2.13c-.37 0-.687.26-.74.616l-.326 2.067c-.023.143-.047.287-.077.436l-.714 4.89zM19.16 5.854c.48-2.775-1.58-3.7-4.478-3.7H9.15c-.17 0-.315.124-.342.296L7.26 13.913l2.87-1.12c.07-.028.14-.042.21-.042h2.24c3.47 0 6.075-1.528 6.58-6.9z"/>
                  </svg>
                </div>
                
                <h3 className="text-lg font-medium text-slate-900 mb-1">PayPal</h3>
                <p className="text-slate-500 text-xs font-light">
                  Manage your PayPal earnings securely.
                </p>
              </div>

              <div className="relative z-10 mt-4 flex items-center text-xs font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                View Dashboard
                <ArrowRight className="w-3 h-3 ml-1 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          </motion.div>

          {/* Zelle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
          >
            <motion.a
              href="/zelle"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="
                h-full relative overflow-hidden rounded-2xl p-5 
                bg-white border border-slate-100 shadow-md shadow-slate-200/40 
                transition-all duration-300 hover:shadow-lg hover:border-slate-200
                flex flex-col justify-between
                cursor-pointer block
              "
            >
              {/* Abstract Background Decoration */}
              <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full opacity-10 bg-purple-600 blur-2xl group-hover:opacity-20 transition-opacity" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-purple-600 bg-opacity-10 flex items-center justify-center mb-4">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-purple-700">
                    <text x="2" y="18" fontSize="20" fontWeight="bold">Z</text>
                  </svg>
                </div>
                
                <h3 className="text-lg font-medium text-slate-900 mb-1">Zelle</h3>
                <p className="text-slate-500 text-xs font-light">
                  Send money directly to bank accounts.
                </p>
              </div>

              <div className="relative z-10 mt-4 flex items-center text-xs font-medium text-slate-900 group-hover:text-purple-600 transition-colors">
                View Dashboard
                <ArrowRight className="w-3 h-3 ml-1 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.a>
          </motion.div>

          {/* Venmo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.a
              href="/venmo"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="
                h-full relative overflow-hidden rounded-2xl p-5 
                bg-white border border-slate-100 shadow-md shadow-slate-200/40 
                transition-all duration-300 hover:shadow-lg hover:border-slate-200
                flex flex-col justify-between
                cursor-pointer block
              "
            >
              {/* Abstract Background Decoration */}
              <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full opacity-10 bg-blue-500 blur-2xl group-hover:opacity-20 transition-opacity" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-blue-500 bg-opacity-10 flex items-center justify-center mb-4">
                  <span className="text-lg font-bold text-blue-600">V</span>
                </div>
                
                <h3 className="text-lg font-medium text-slate-900 mb-1">Venmo</h3>
                <p className="text-slate-500 text-xs font-light">
                  Send money directly to friends and family.
                </p>
              </div>

              <div className="relative z-10 mt-4 flex items-center text-xs font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                View Dashboard
                <ArrowRight className="w-3 h-3 ml-1 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-slate-950 text-slate-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-white w-5 h-5" />
                </div>
                <span className="font-display font-medium text-lg text-white">WealthFlow</span>
              </div>
              <p className="max-w-xs text-slate-500 text-sm font-light">
                Empowering individuals to achieve financial freedom through strategic risk-taking and community support.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-white mb-4 text-sm">Company</h4>
              <ul className="space-y-2 text-xs">
                <li><Link href="/about-us" className="hover:text-primary transition-colors">About Us</Link></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-white mb-4 text-sm">Legal</h4>
              <ul className="space-y-2 text-xs">
                <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                <li><a href="#" className="hover:text-primary transition-colors">Disclaimers</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-600 font-light">
            © 2024 WealthFlow Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
    </div>
  );
}
