'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Settings() {
  const { user, loading: authLoading, logout } = useAuth();
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [autoAnalyze, setAutoAnalyze] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) router.push('/login');
  }, [user, authLoading, router]);

  if (authLoading || !user) return null;

  const Toggle = ({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) => (
    <button onClick={() => { onChange(!value); setSaved(false); }}
      className={`relative w-12 h-6 rounded-full transition-all ${value ? 'bg-[#6C63FF]' : 'bg-white/10'}`}>
      <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${value ? 'left-6' : 'left-0.5'}`} />
    </button>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0f] px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <Link href="/dashboard" className="text-[#6C63FF] text-sm hover:underline mb-6 inline-block">← Back to Dashboard</Link>
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl font-bold text-white mb-8">Settings</motion.h1>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Email Notifications</p>
              <p className="text-white/40 text-sm">Receive scan result notifications via email</p>
            </div>
            <Toggle value={notifications} onChange={setNotifications} />
          </div>
          <div className="border-t border-white/5" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Auto-Analyze on Upload</p>
              <p className="text-white/40 text-sm">Automatically start analysis when file is uploaded</p>
            </div>
            <Toggle value={autoAnalyze} onChange={setAutoAnalyze} />
          </div>
          <div className="border-t border-white/5" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Theme</p>
              <p className="text-white/40 text-sm">Dark mode is enabled by default</p>
            </div>
            <span className="text-[#a78bfa] text-sm font-medium px-3 py-1 rounded-lg bg-[#6C63FF]/10">Dark</span>
          </div>
          <div className="border-t border-white/5" />
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={() => setSaved(true)}
            className="px-8 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6] shadow-lg shadow-[#6C63FF]/20">
            Save Settings
          </motion.button>
          {saved && <p className="text-green-400 text-sm">Settings saved successfully!</p>}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-8 mt-6">
          <h3 className="text-xl font-semibold text-red-400 mb-4">Danger Zone</h3>
          <p className="text-white/40 text-sm mb-4">Once you delete your account, there is no going back.</p>
          <button className="px-6 py-2.5 rounded-xl text-red-400 border border-red-500/20 hover:bg-red-500/10 text-sm font-medium transition-all">
            Delete Account
          </button>
        </motion.div>
      </div>
    </div>
  );
}
