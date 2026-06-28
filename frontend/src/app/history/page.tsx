'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';

interface Scan {
  _id: string;
  type: string;
  fileName: string;
  result: { aiProbability: number; confidenceScore: number; riskLevel: string; processingTime: number };
  createdAt: string;
}

export default function History() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [scans, setScans] = useState<Scan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) router.push('/login');
    if (user) {
      api.get('/scan/history').then(res => setScans(res.data.scans)).catch(() => {}).finally(() => setLoading(false));
    }
  }, [user, authLoading, router]);

  const downloadReport = (scan: Scan) => {
    const report = `AI SHIELD DETECTION REPORT\n${'='.repeat(40)}\n\nFile: ${scan.fileName}\nType: ${scan.type.toUpperCase()}\nDate: ${new Date(scan.createdAt).toLocaleString()}\n\nRESULTS\n${'-'.repeat(20)}\nAI Probability: ${scan.result.aiProbability}%\nConfidence Score: ${scan.result.confidenceScore}%\nRisk Level: ${scan.result.riskLevel}\nProcessing Time: ${scan.result.processingTime}s\n\n© AI Shield - AI Detection Platform`;
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `aishield-report-${scan._id}.txt`; a.click();
    URL.revokeObjectURL(url);
  };

  if (authLoading || !user) return null;

  const getRiskColor = (risk: string) => {
    switch (risk) { case 'Critical': return 'text-red-400 bg-red-500/10'; case 'High': return 'text-orange-400 bg-orange-500/10'; case 'Medium': return 'text-yellow-400 bg-yellow-500/10'; default: return 'text-green-400 bg-green-500/10'; }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/dashboard" className="text-[#6C63FF] text-sm hover:underline mb-6 inline-block">← Back to Dashboard</Link>
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl font-bold text-white mb-8">Scan History</motion.h1>

        {loading ? (
          <div className="flex justify-center py-20">
            <svg className="animate-spin h-8 w-8 text-[#6C63FF]" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
          </div>
        ) : scans.length === 0 ? (
          <div className="glass rounded-2xl p-12 text-center">
            <div className="text-5xl mb-4">📭</div>
            <p className="text-white/50">No scans yet. Start analyzing on the dashboard!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {scans.map((scan, i) => (
              <motion.div key={scan._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#6C63FF]/10 flex items-center justify-center text-lg">
                    {scan.type === 'image' ? '🖼️' : '🎬'}
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm truncate max-w-[200px]">{scan.fileName}</p>
                    <p className="text-white/30 text-xs">{new Date(scan.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="text-center">
                    <div className="text-sm font-bold text-red-400">{scan.result.aiProbability}%</div>
                    <div className="text-white/30 text-xs">AI Prob</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-bold text-[#a78bfa]">{scan.result.confidenceScore}%</div>
                    <div className="text-white/30 text-xs">Confidence</div>
                  </div>
                  <span className={`px-3 py-1 rounded-lg text-xs font-medium ${getRiskColor(scan.result.riskLevel)}`}>
                    {scan.result.riskLevel}
                  </span>
                  <button onClick={() => downloadReport(scan)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#6C63FF] bg-[#6C63FF]/10 hover:bg-[#6C63FF]/20 transition-all">
                    📥 Report
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
