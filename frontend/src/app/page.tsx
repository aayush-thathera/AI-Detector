'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#6C63FF]/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#8B5CF6]/10 blur-[120px]" />
      </div>

      <motion.nav initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        className="relative z-10 flex items-center justify-between px-6 md:px-16 py-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6C63FF] to-[#8B5CF6] flex items-center justify-center shadow-lg shadow-[#6C63FF]/25">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-white">AI Shield</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 rounded-xl text-sm font-medium text-white/80 hover:text-white border border-white/10 hover:border-[#6C63FF]/50 transition-all">
              Login
            </motion.button>
          </Link>
          <Link href="/signup">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6] shadow-lg shadow-[#6C63FF]/25">
              Sign Up
            </motion.button>
          </Link>
        </div>
      </motion.nav>

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-20 md:pt-32 pb-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6C63FF]/10 border border-[#6C63FF]/20 text-[#a78bfa] text-sm mb-8">
          <span className="w-2 h-2 rounded-full bg-[#6C63FF] animate-pulse" />
          Powered by Advanced AI Technology
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white max-w-4xl leading-tight">
          Detect AI-Generated{' '}
          <span className="bg-gradient-to-r from-[#6C63FF] via-[#8B5CF6] to-[#a78bfa] bg-clip-text text-transparent">
            Images & Videos
          </span>{' '}
          Instantly
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="text-lg md:text-xl text-white/50 max-w-2xl mt-6 leading-relaxed">
          AI Shield uses cutting-edge deep learning to identify AI-generated and manipulated media.
          Protect yourself from deepfakes, AI art fraud, and synthetic content.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 mt-10">
          <Link href="/signup">
            <motion.button whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(108, 99, 255, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-2xl text-white font-semibold bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6] shadow-xl shadow-[#6C63FF]/25 text-lg">
              Get Started Free
            </motion.button>
          </Link>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-2xl text-white/80 font-semibold border border-white/10 hover:border-[#6C63FF]/40 text-lg transition-all">
            Learn More
          </motion.button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 mt-20 md:mt-28">
          {[
            { value: '99.2%', label: 'Accuracy' },
            { value: '50K+', label: 'Scans Done' },
            { value: '<2s', label: 'Avg Speed' },
            { value: '10K+', label: 'Users' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#6C63FF] to-[#a78bfa] bg-clip-text text-transparent">{stat.value}</div>
              <div className="text-white/40 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
          className="grid md:grid-cols-3 gap-6 mt-20 md:mt-28 max-w-5xl w-full">
          {[
            { icon: '🖼️', title: 'Image Detection', desc: 'Detect AI-generated images with pixel-level analysis and heatmap visualization.' },
            { icon: '🎬', title: 'Video Detection', desc: 'Analyze videos frame-by-frame to identify deepfakes and AI manipulations.' },
            { icon: '📊', title: 'Detailed Reports', desc: 'Get comprehensive analysis reports with confidence scores and risk levels.' },
          ].map((feature, i) => (
            <motion.div key={i} whileHover={{ y: -5, borderColor: 'rgba(108, 99, 255, 0.4)' }}
              className="glass rounded-2xl p-8 text-left transition-all cursor-default">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <footer className="relative z-10 text-center py-8 text-white/30 text-sm border-t border-white/5">
        © 2024 AI Shield. All rights reserved.
      </footer>
    </div>
  );
}
