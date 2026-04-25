"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const [stats, setStats] = useState<any>(null);
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedVideo, setSelectedVideo] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalLoading, setModalLoading] = useState(false);

  useEffect(() => {
    if (session) {
      fetch("/api/youtube/stats").then(res => res.json()).then(setStats);
      fetch("/api/youtube/videos").then(res => res.json()).then(setVideos).finally(() => setLoading(false));
    }
  }, [session]);

  const fetchVideoDetails = async (videoId: string) => {
    setIsModalOpen(true);
    setModalLoading(true);
    try {
      const res = await fetch(`/api/youtube/video-stats?videoId=${videoId}`);
      const data = await res.json();
      setSelectedVideo(data);
    } catch (error) {
      console.error(error);
    } finally {
      setModalLoading(false);
    }
  };

  // FUTURISZTIKUS BETÖLTŐ KÉPERNYŐ
  if (status === "loading") return (
    <div className="flex h-screen items-center justify-center bg-slate-950">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <div className="absolute h-full w-full animate-spin rounded-full border-b-4 border-t-4 border-cyan-500 opacity-70"></div>
        <div className="h-16 w-16 animate-pulse rounded-full bg-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.6)]"></div>
      </div>
    </div>
  );

  // FUTURISZTIKUS LOGIN KÉPERNYŐ
  if (!session) return (
    <div className="relative flex h-screen items-center justify-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>
      <div className="relative z-10 flex flex-col items-center rounded-3xl border border-white/10 bg-black/40 p-12 backdrop-blur-xl shadow-[0_0_50px_rgba(0,0,0,0.8)]">
        <h1 className="mb-8 bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-4xl font-black tracking-widest text-transparent drop-shadow-lg text-center">
          SYSTEM_ACCESS
        </h1>
        <button 
          onClick={() => signIn("google")} 
          className="group relative overflow-hidden rounded-xl bg-cyan-500/10 px-8 py-4 font-bold text-cyan-400 border border-cyan-500/50 transition-all hover:bg-cyan-500/20 hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] active:scale-95"
        >
          <span className="relative z-10">INITIALIZE LOGIN SEQUENCE</span>
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent transition-transform duration-500 group-hover:translate-x-full"></div>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30">
      {/* HÁTTÉR RÁCS (HUD EFFECT) */}
      <div className="fixed inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* 1. ÜVEGHATÁSÚ NAVIGÁCIÓ */}
      <nav className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/50 p-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 animate-pulse rounded-full bg-fuchsia-500 shadow-[0_0_10px_rgba(217,70,239,0.8)]"></div>
            <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text font-black tracking-widest text-transparent md:text-xl">
              NEXUS//DASHBOARD
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-sm font-medium text-cyan-500/70 md:block">USER: {session.user?.name}</span>
            <button 
              onClick={() => signOut()} 
              className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-xs font-bold tracking-widest text-red-400 transition-colors hover:bg-red-500/20 hover:text-red-300 hover:shadow-[0_0_15px_rgba(239,68,68,0.3)]"
            >
              DISCONNECT
            </button>
          </div>
        </div>
      </nav>

      {/* 2. FŐ TARTALOM */}
      <main className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-6 p-4 md:grid-cols-3 md:p-6 lg:gap-8">
        
        {/* STATISZTIKA KÁRTYA */}
        <div className="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all hover:border-cyan-500/30 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Channel.Status</h2>
            <div className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-bold text-cyan-400">ONLINE</div>
          </div>
          
          <h3 className="mb-8 truncate text-2xl font-black text-white">{stats?.snippet?.title || "FETCHING_DATA..."}</h3>
          
          <div className="relative overflow-hidden rounded-2xl border border-fuchsia-500/20 bg-gradient-to-br from-fuchsia-500/10 to-transparent p-5">
            <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-fuchsia-500/20 blur-2xl"></div>
            <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-fuchsia-400">Subscribers</p>
            <p className="font-mono text-4xl font-black text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
              {stats ? Number(stats.statistics.subscriberCount).toLocaleString('hu-HU') : "---"}
            </p>
          </div>
        </div>

        {/* VIDEÓ LISTA KONTÉNER */}
        <div className="md:col-span-2">
          <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="flex flex-col gap-2 border-b border-white/10 p-6 md:flex-row md:items-center md:justify-between">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Database // Video_Archive</h2>
              <span className="w-fit rounded-md border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[10px] font-bold uppercase text-cyan-400">
                Records Found: {videos.length}
              </span>
            </div>
            
            <div className="flex-1 overflow-y-auto p-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10 hover:scrollbar-thumb-white/20 max-h-[60vh]">
              {loading ? (
                <div className="flex h-40 items-center justify-center text-sm font-mono text-cyan-500/50 animate-pulse">Scanning records...</div>
              ) : videos.length > 0 ? (
                <div className="space-y-2">
                  {videos.map((v: any) => (
                    <div key={v.id.videoId} className="group flex flex-col gap-4 rounded-2xl border border-transparent bg-transparent p-3 transition-all duration-300 hover:border-white/10 hover:bg-white/5 md:flex-row md:items-center">
                      
                      {/* Bélyegkép cyber effekttel */}
                      <div className="relative h-20 w-full shrink-0 overflow-hidden rounded-xl border border-white/10 md:w-36">
                        <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
                        <img 
                          src={v.snippet.thumbnails?.medium?.url || v.snippet.thumbnails?.default?.url} 
                          alt="thumb"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        {/* Fake timestamp overlay */}
                        <div className="absolute bottom-1 right-1 z-20 rounded bg-black/70 px-1 py-0.5 text-[8px] font-mono text-cyan-400 backdrop-blur-sm">
                          {new Date(v.snippet.publishedAt).toLocaleDateString('hu-HU').replace(/\s/g, '')}
                        </div>
                      </div>

                      {/* Szöveg és Gombok */}
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <h4 className="line-clamp-2 text-sm font-bold text-slate-200 group-hover:text-cyan-300 transition-colors" title={v.snippet.title}>
                          {v.snippet.title}
                        </h4>
                        
                        <div className="mt-3 flex flex-wrap gap-2">
                          <button 
                            onClick={() => fetchVideoDetails(v.id.videoId)}
                            className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-400 transition-all hover:bg-cyan-500/20 hover:shadow-[0_0_15px_rgba(34,211,238,0.3)] active:scale-95"
                          >
                            Analyze
                          </button>
                          
                          <a 
                            href={`https://www.youtube.com/watch?v=${v.id.videoId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 transition-all hover:bg-white/10 hover:text-white"
                          >
                            Open_Link
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-10 text-center font-mono text-sm text-slate-500">No records found.</div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* --- MODAL (Inline styles, de a kinézete Tailwind stílusú és sötét) --- */}
      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
          
          {/* Cyberpunk Sötétítő háttér */}
          <div 
            style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(2, 6, 23, 0.85)', backdropFilter: 'blur(8px)' }}
            onClick={() => setIsModalOpen(false)}
          ></div>

          {/* Ablak tartalom */}
          <div 
            style={{
              position: 'relative',
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              border: '1px solid rgba(34, 211, 238, 0.3)',
              padding: '2rem',
              borderRadius: '1.5rem',
              width: '90%',
              maxWidth: '500px',
              boxShadow: '0 0 50px -12px rgba(34, 211, 238, 0.15), inset 0 0 20px rgba(34, 211, 238, 0.05)',
              zIndex: 10000,
              color: 'white'
            }}
          >
            {/* Fejléc díszítés */}
            <div style={{ position: 'absolute', top: 0, left: '2rem', right: '2rem', height: '2px', background: 'linear-gradient(to right, transparent, #22d3ee, transparent)' }}></div>

            <button 
              onClick={() => setIsModalOpen(false)}
              style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', fontSize: '1.2rem', cursor: 'pointer', color: '#64748b', background: 'none', border: 'none' }}
              onMouseOver={(e) => e.currentTarget.style.color = '#22d3ee'}
              onMouseOut={(e) => e.currentTarget.style.color = '#64748b'}
            >
              ✕
            </button>

            {modalLoading ? (
              <div style={{ textAlign: 'center', padding: '3rem 0', fontFamily: 'monospace', color: '#22d3ee', animation: 'pulse 2s infinite' }}>
                <div style={{ width: '40px', height: '40px', border: '3px solid rgba(34,211,238,0.3)', borderTopColor: '#22d3ee', borderRadius: '50%', margin: '0 auto 1rem auto', animation: 'spin 1s linear infinite' }}></div>
                DECRYPTING_DATA...
              </div>
            ) : selectedVideo && (
              <div>
                <p style={{ fontSize: '0.6rem', letterSpacing: '0.1em', color: '#64748b', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Target Identified</p>
                <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '2rem', paddingRight: '2rem', lineHeight: '1.4', color: '#f8fafc' }}>
                  {selectedVideo.snippet.title}
                </h2>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  {/* Views */}
                  <div style={{ backgroundColor: 'rgba(34, 211, 238, 0.05)', padding: '1.2rem', borderRadius: '1rem', border: '1px solid rgba(34, 211, 238, 0.2)' }}>
                    <p style={{ fontSize: '0.65rem', fontWeight: 'bold', color: '#22d3ee', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Views</p>
                    <p style={{ fontSize: '1.8rem', fontWeight: '900', color: 'white', fontFamily: 'monospace', textShadow: '0 0 10px rgba(34,211,238,0.5)' }}>
                      {Number(selectedVideo.statistics.viewCount).toLocaleString('hu-HU')}
                    </p>
                  </div>
                  
                  {/* Likes */}
                  <div style={{ backgroundColor: 'rgba(217, 70, 239, 0.05)', padding: '1.2rem', borderRadius: '1rem', border: '1px solid rgba(217, 70, 239, 0.2)' }}>
                    <p style={{ fontSize: '0.65rem', fontWeight: 'bold', color: '#d946ef', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Likes</p>
                    <p style={{ fontSize: '1.8rem', fontWeight: '900', color: 'white', fontFamily: 'monospace', textShadow: '0 0 10px rgba(217,70,239,0.5)' }}>
                      {Number(selectedVideo.statistics.likeCount).toLocaleString('hu-HU')}
                    </p>
                  </div>

                  {/* Comments */}
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '1.2rem', borderRadius: '1rem', border: '1px solid rgba(255, 255, 255, 0.1)', gridColumn: 'span 2', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <p style={{ fontSize: '0.65rem', fontWeight: 'bold', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Comments</p>
                      <p style={{ fontSize: '1.5rem', fontWeight: 'bold', fontFamily: 'monospace', color: '#e2e8f0' }}>
                        {Number(selectedVideo.statistics.commentCount).toLocaleString('hu-HU')}
                      </p>
                    </div>
                    <div style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '50%', color: '#94a3b8' }}>
                      💬
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => setIsModalOpen(false)}
                  style={{
                    marginTop: '2rem',
                    width: '100%',
                    backgroundColor: 'rgba(34, 211, 238, 0.1)',
                    color: '#22d3ee',
                    padding: '1rem 0',
                    borderRadius: '1rem',
                    fontWeight: 'bold',
                    letterSpacing: '0.1em',
                    cursor: 'pointer',
                    border: '1px solid rgba(34, 211, 238, 0.3)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'rgba(34, 211, 238, 0.2)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(34,211,238,0.3)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'rgba(34, 211, 238, 0.1)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  CLOSE_TERMINAL
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      
      {/* Egy kis CSS a custom görgetősávhoz és a spinner animációhoz a modálban */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}} />
    </div>
  );
}