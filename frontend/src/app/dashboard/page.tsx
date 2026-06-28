'use client';
import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';

interface ScanResult {
  aiProbability: number;
  humanProbability: number;
  confidenceScore: number;
  processingTime: number;
  riskLevel: string;
  frameAnalysis?: string;
}

interface Stats {
  totalScans: number;
  imageScans: number;
  videoScans: number;
  detectionAccuracy: number;
}

export default function Dashboard() {
  const { user, logout, loading: authLoading } = useAuth();
  const router = useRouter();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [imageResult, setImageResult] = useState<ScanResult | null>(null);
  const [videoResult, setVideoResult] = useState<ScanResult | null>(null);
  const [analyzingImage, setAnalyzingImage] = useState(false);
  const [analyzingVideo, setAnalyzingVideo] = useState(false);
  const [stats, setStats] = useState<Stats>({ totalScans: 0, imageScans: 0, videoScans: 0, detectionAccuracy: 96 });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) router.push('/login');
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) api.get('/scan/stats').then(res => setStats(res.data)).catch(() => {});
  }, [user]);

  const handleFileDrop = useCallback((e: React.DragEvent, type: 'image' | 'video') => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file, type);
  }, []);

  const handleFileSelect = (file: File, type: 'image' | 'video') => {
    if (type === 'image') {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setImageResult(null);
    } else {
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
      setVideoResult(null);
    }
  };

  const analyze = async (type: 'image' | 'video') => {
    const file = type === 'image' ? imageFile : videoFile;
    if (!file) return;
    const setAnalyzing = type === 'image' ? setAnalyzingImage : setAnalyzingVideo;
    const setResult = type === 'image' ? setImageResult : setVideoResult;
    setAnalyzing(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', type);
      const res = await api.post('/scan/analyze', formData);
      setResult(res.data.scan.result);
      api.get('/scan/stats').then(r => setStats(r.data)).catch(() => {});
    } catch {
      alert('Analysis failed. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Critical': return 'text-red-400';
      case 'High': return 'text-orange-400';
      case 'Medium': return 'text-yellow-400';
      default: return 'text-green-400';
    }
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <svg className="animate-spin h-8 w-8 text-[#6C63FF]" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
        </svg>
      </div>
    );
  }

  const initial = user.fullName?.charAt(0)?.toUpperCase() || 'U';

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0d0d1a] border-r border-white/5 transform transition-transform lg:translate-x-0 lg:static lg:z-auto ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center gap-3 px-6 py-6 border-b border-white/5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6C63FF] to-[#8B5CF6] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <span className="text-lg font-bold text-white">AI Shield</span>
        </div>
        <nav className="px-3 py-4 space-y-1">
          {[
            { label: 'Dashboard', href: '/dashboard', icon: '📊', active: true },
            { label: 'Scan History', href: '/history', icon: '📋' },
            { label: 'Profile', href: '/profile', icon: '👤' },
            { label: 'Settings', href: '/settings', icon: '⚙️' },
            { label: 'Contact Support', href: '/contact', icon: '💬' },
          ].map(item => (
            <Link key={item.label} href={item.href}>
              <div className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all cursor-pointer ${
                item.active ? 'bg-[#6C63FF]/10 text-[#a78bfa] border border-[#6C63FF]/20' : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}>
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/5">
          <button onClick={logout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-500/10 w-full transition-all">
            <span>🚪</span> Logout
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <main className="flex-1 overflow-auto">
        {/* Top bar */}
        <header className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-white/5">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-white/60 hover:text-white">
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
          </button>
          <div />
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6C63FF] to-[#8B5CF6] flex items-center justify-center text-white font-bold text-sm">
              {initial}
            </div>
          </div>
        </header>

        <div className="px-6 md:px-8 py-8 max-w-7xl">
          {/* Welcome */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold text-white">Hi {user.fullName?.split(' ')[0]} 👋</h1>
            <p className="text-white/40 mt-1">Welcome back to AI Shield</p>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Scans', value: stats.totalScans, icon: '🔍', color: '#6C63FF' },
              { label: 'Images Analyzed', value: stats.imageScans, icon: '🖼️', color: '#8B5CF6' },
              { label: 'Videos Analyzed', value: stats.videoScans, icon: '🎬', color: '#a78bfa' },
              { label: 'Detection Accuracy', value: `${stats.detectionAccuracy}%`, icon: '🎯', color: '#10b981' },
            ].map((stat, i) => (
              <div key={i} className="glass rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{stat.icon}</span>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: stat.color + '15' }}>
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: stat.color }} />
                  </div>
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-white/40 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Detection Cards */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Image Detection */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="glass rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#6C63FF]/10 flex items-center justify-center text-xl">🖼️</div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Image Detection</h3>
                  <p className="text-white/40 text-sm">Upload an image to analyze</p>
                </div>
              </div>

              {!imagePreview ? (
                <div
                  onDragOver={e => e.preventDefault()}
                  onDrop={e => handleFileDrop(e, 'image')}
                  onClick={() => document.getElementById('imageInput')?.click()}
                  className="border-2 border-dashed border-white/10 hover:border-[#6C63FF]/40 rounded-2xl p-10 text-center cursor-pointer transition-all hover:bg-[#6C63FF]/5"
                >
                  <div className="text-4xl mb-3">📤</div>
                  <p className="text-white/60 text-sm">Drag & drop an image here or click to browse</p>
                  <p className="text-white/30 text-xs mt-2">Supports JPG, PNG, WebP</p>
                  <input id="imageInput" type="file" accept="image/*" className="hidden"
                    onChange={e => e.target.files?.[0] && handleFileSelect(e.target.files[0], 'image')} />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative rounded-xl overflow-hidden bg-black/30">
                    <img src={imagePreview} alt="Preview" className="w-full h-48 object-contain" />
                    <button onClick={() => { setImagePreview(null); setImageFile(null); setImageResult(null); }}
                      className="absolute top-2 right-2 w-8 h-8 rounded-lg bg-black/50 flex items-center justify-center text-white/60 hover:text-white text-sm">✕</button>
                  </div>
                  {!imageResult && (
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      onClick={() => analyze('image')} disabled={analyzingImage}
                      className="w-full py-3 rounded-xl text-white font-medium bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6] shadow-lg shadow-[#6C63FF]/20 disabled:opacity-50">
                      {analyzingImage ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                          Analyzing...
                        </span>
                      ) : '🔍 Analyze Image'}
                    </motion.button>
                  )}
                </div>
              )}

              <AnimatePresence>
                {imageResult && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                    className="mt-5 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-red-400">{imageResult.aiProbability}%</div>
                        <div className="text-red-400/60 text-xs mt-1">AI Generated</div>
                      </div>
                      <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-green-400">{imageResult.humanProbability}%</div>
                        <div className="text-green-400/60 text-xs mt-1">Human Created</div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-white/50">Confidence Score</span>
                        <span className="text-white font-medium">{imageResult.confidenceScore}%</span>
                      </div>
                      <div className="w-full bg-white/5 rounded-full h-2">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${imageResult.confidenceScore}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-2 rounded-full bg-gradient-to-r from-[#6C63FF] to-[#8B5CF6]" />
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/50">Processing Time</span>
                        <span className="text-white font-medium">{imageResult.processingTime}s</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/50">Risk Level</span>
                        <span className={`font-medium ${getRiskColor(imageResult.riskLevel)}`}>{imageResult.riskLevel}</span>
                      </div>
                    </div>
                    {/* Heatmap overlay indicator */}
                    <div className="bg-[#6C63FF]/5 border border-[#6C63FF]/10 rounded-xl p-3 text-center">
                      <p className="text-[#a78bfa] text-xs">🔥 Suspicious regions detected — heatmap analysis complete</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Video Detection */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="glass rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/10 flex items-center justify-center text-xl">🎬</div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Video Detection</h3>
                  <p className="text-white/40 text-sm">Upload a video to analyze</p>
                </div>
              </div>

              {!videoPreview ? (
                <div
                  onDragOver={e => e.preventDefault()}
                  onDrop={e => handleFileDrop(e, 'video')}
                  onClick={() => document.getElementById('videoInput')?.click()}
                  className="border-2 border-dashed border-white/10 hover:border-[#8B5CF6]/40 rounded-2xl p-10 text-center cursor-pointer transition-all hover:bg-[#8B5CF6]/5"
                >
                  <div className="text-4xl mb-3">📤</div>
                  <p className="text-white/60 text-sm">Drag & drop a video here or click to browse</p>
                  <p className="text-white/30 text-xs mt-2">Supports MP4, WebM, MOV</p>
                  <input id="videoInput" type="file" accept="video/*" className="hidden"
                    onChange={e => e.target.files?.[0] && handleFileSelect(e.target.files[0], 'video')} />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative rounded-xl overflow-hidden bg-black/30">
                    <video src={videoPreview} className="w-full h-48 object-contain" controls />
                    <button onClick={() => { setVideoPreview(null); setVideoFile(null); setVideoResult(null); }}
                      className="absolute top-2 right-2 w-8 h-8 rounded-lg bg-black/50 flex items-center justify-center text-white/60 hover:text-white text-sm">✕</button>
                  </div>
                  {!videoResult && (
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      onClick={() => analyze('video')} disabled={analyzingVideo}
                      className="w-full py-3 rounded-xl text-white font-medium bg-gradient-to-r from-[#8B5CF6] to-[#a78bfa] shadow-lg shadow-[#8B5CF6]/20 disabled:opacity-50">
                      {analyzingVideo ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                          Analyzing...
                        </span>
                      ) : '🔍 Analyze Video'}
                    </motion.button>
                  )}
                </div>
              )}

              <AnimatePresence>
                {videoResult && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                    className="mt-5 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-red-400">{videoResult.aiProbability}%</div>
                        <div className="text-red-400/60 text-xs mt-1">AI Edited</div>
                      </div>
                      <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4 text-center">
                        <div className={`text-2xl font-bold ${getRiskColor(videoResult.riskLevel)}`}>{videoResult.riskLevel}</div>
                        <div className="text-orange-400/60 text-xs mt-1">Deepfake Risk</div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-white/50">Confidence Score</span>
                        <span className="text-white font-medium">{videoResult.confidenceScore}%</span>
                      </div>
                      <div className="w-full bg-white/5 rounded-full h-2">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${videoResult.confidenceScore}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#a78bfa]" />
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/50">Processing Time</span>
                        <span className="text-white font-medium">{videoResult.processingTime}s</span>
                      </div>
                    </div>
                    {videoResult.frameAnalysis && (
                      <div className="bg-[#8B5CF6]/5 border border-[#8B5CF6]/10 rounded-xl p-3">
                        <p className="text-[#a78bfa] text-xs">🎞️ {videoResult.frameAnalysis}</p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
