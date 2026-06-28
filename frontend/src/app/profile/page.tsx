'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';

export default function Profile() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [pwMsg, setPwMsg] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) router.push('/login');
    if (user) { setFullName(user.fullName); setEmail(user.email); }
  }, [user, authLoading, router]);

  const updateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true); setMsg('');
    try {
      await api.put('/auth/profile', { fullName, email });
      setMsg('Profile updated successfully!');
    } catch (err: any) {
      setMsg(err.response?.data?.message || 'Update failed');
    } finally { setSaving(false); }
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault(); setPwMsg('');
    try {
      await api.put('/auth/change-password', { currentPassword, newPassword });
      setPwMsg('Password changed successfully!');
      setCurrentPassword(''); setNewPassword('');
    } catch (err: any) {
      setPwMsg(err.response?.data?.message || 'Failed');
    }
  };

  if (authLoading || !user) return null;

  return (
    <div className="min-h-screen bg-[#0a0a0f] px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <Link href="/dashboard" className="text-[#6C63FF] text-sm hover:underline mb-6 inline-block">← Back to Dashboard</Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-8 mb-6">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#6C63FF] to-[#8B5CF6] flex items-center justify-center text-white text-2xl font-bold">
              {user.fullName?.charAt(0)?.toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Profile Settings</h2>
              <p className="text-white/40 text-sm">Manage your account</p>
            </div>
          </div>

          {msg && <div className="bg-[#6C63FF]/10 border border-[#6C63FF]/20 text-[#a78bfa] px-4 py-3 rounded-xl text-sm mb-6">{msg}</div>}

          <form onSubmit={updateProfile} className="space-y-5">
            <div>
              <label className="block text-sm text-white/60 mb-2">Full Name</label>
              <input type="text" value={fullName} onChange={e => setFullName(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#6C63FF]/50 transition-all" />
            </div>
            <div>
              <label className="block text-sm text-white/60 mb-2">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#6C63FF]/50 transition-all" />
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={saving}
              className="px-8 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6] shadow-lg shadow-[#6C63FF]/20 disabled:opacity-50">
              {saving ? 'Saving...' : 'Save Changes'}
            </motion.button>
          </form>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-8">
          <h3 className="text-xl font-semibold text-white mb-6">Change Password</h3>
          {pwMsg && <div className="bg-[#6C63FF]/10 border border-[#6C63FF]/20 text-[#a78bfa] px-4 py-3 rounded-xl text-sm mb-6">{pwMsg}</div>}
          <form onSubmit={changePassword} className="space-y-5">
            <div>
              <label className="block text-sm text-white/60 mb-2">Current Password</label>
              <input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} required
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#6C63FF]/50 transition-all" />
            </div>
            <div>
              <label className="block text-sm text-white/60 mb-2">New Password</label>
              <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} required
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#6C63FF]/50 transition-all" />
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit"
              className="px-8 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6] shadow-lg shadow-[#6C63FF]/20">
              Change Password
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
