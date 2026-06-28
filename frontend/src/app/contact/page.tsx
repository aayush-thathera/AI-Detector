'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Contact() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) router.push('/login');
  }, [user, authLoading, router]);

  if (authLoading || !user) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setSubject(''); setMessage('');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <Link href="/dashboard" className="text-[#6C63FF] text-sm hover:underline mb-6 inline-block">← Back to Dashboard</Link>
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl font-bold text-white mb-8">Contact Support</motion.h1>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-[#6C63FF]/10 flex items-center justify-center text-2xl">💬</div>
            <div>
              <h3 className="text-lg font-semibold text-white">Get in Touch</h3>
              <p className="text-white/40 text-sm">We&apos;ll get back to you within 24 hours</p>
            </div>
          </div>

          {sent ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-xl font-semibold text-white mb-2">Message Sent!</h3>
              <p className="text-white/40">We&apos;ll get back to you soon.</p>
              <button onClick={() => setSent(false)}
                className="mt-6 px-6 py-2.5 rounded-xl text-[#6C63FF] border border-[#6C63FF]/20 hover:bg-[#6C63FF]/10 text-sm font-medium transition-all">
                Send Another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm text-white/60 mb-2">Your Email</label>
                <input type="email" value={user.email} disabled
                  className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white/50 cursor-not-allowed" />
              </div>
              <div>
                <label className="block text-sm text-white/60 mb-2">Subject</label>
                <input type="text" value={subject} onChange={e => setSubject(e.target.value)} required
                  className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#6C63FF]/50 transition-all"
                  placeholder="What do you need help with?" />
              </div>
              <div>
                <label className="block text-sm text-white/60 mb-2">Message</label>
                <textarea value={message} onChange={e => setMessage(e.target.value)} required rows={5}
                  className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#6C63FF]/50 transition-all resize-none"
                  placeholder="Describe your issue..." />
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit"
                className="w-full py-3.5 rounded-xl text-white font-semibold bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6] shadow-lg shadow-[#6C63FF]/25">
                Send Message
              </motion.button>
            </form>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="grid md:grid-cols-3 gap-4 mt-6">
          {[
            { icon: '📧', title: 'Email', info: 'support@aishield.com' },
            { icon: '💬', title: 'Live Chat', info: 'Available 24/7' },
            { icon: '📚', title: 'Documentation', info: 'docs.aishield.com' },
          ].map((item, i) => (
            <div key={i} className="glass rounded-2xl p-5 text-center">
              <div className="text-2xl mb-2">{item.icon}</div>
              <p className="text-white font-medium text-sm">{item.title}</p>
              <p className="text-white/40 text-xs mt-1">{item.info}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
