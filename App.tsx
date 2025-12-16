import React, { useState, useRef, useEffect } from 'react';
import { EmergencyBar } from './components/EmergencyBar';
import { Navbar } from './components/Navbar';
import { Timeline } from './components/Timeline';
import { LiveDashboard } from './components/LiveDashboard';
import { DocumentArchive } from './components/DocumentArchive';
import { ActionCenter } from './components/ActionCenter';
import { Lock, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';

const HeroSection = () => {
    const { t, dir } = useLanguage();
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(true);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const handleTimeUpdate = () => {
            setCurrentTime(video.currentTime);
            if (video.duration) {
                setProgress((video.currentTime / video.duration) * 100);
            }
        };

        const handleLoadedMetadata = () => {
             setDuration(video.duration);
        };

        video.addEventListener('timeupdate', handleTimeUpdate);
        video.addEventListener('loadedmetadata', handleLoadedMetadata);

        return () => {
            video.removeEventListener('timeupdate', handleTimeUpdate);
            video.removeEventListener('loadedmetadata', handleLoadedMetadata);
        };
    }, []);

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = Number(e.target.value);
        if (videoRef.current) {
            const time = (value / 100) * videoRef.current.duration;
            videoRef.current.currentTime = time;
            setProgress(value);
        }
    };

    const formatTime = (seconds: number) => {
        if (!seconds || isNaN(seconds)) return "00:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    return (
      <header className="relative bg-slate-900 h-[700px] flex items-center justify-center text-center px-4 overflow-hidden group">
        <div className="absolute inset-0 z-0">
             <video 
                ref={videoRef}
                src="https://assets.mixkit.co/videos/preview/mixkit-starry-sky-over-hills-at-night-1162-large.mp4" 
                poster="https://picsum.photos/1920/1080?grayscale"
                className="w-full h-full object-cover"
                autoPlay
                muted={isMuted}
                loop
                playsInline
             />
             <div className="absolute inset-0 bg-slate-900/60 transition-opacity duration-500"></div>
        </div>
        
        {/* Vertical Stats Counter - Desktop/Tablet (Left Side) */}
        <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 left-6 lg:left-12 z-30 flex-col gap-8 lg:gap-12 text-left pointer-events-none select-none">
            <div className="flex flex-col">
               <span className="text-4xl lg:text-6xl font-black text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">1,500+</span>
               <span className="text-emerald-400 font-bold text-xs lg:text-sm uppercase tracking-widest mt-2 bg-slate-900/60 backdrop-blur-md px-3 py-1 rounded-r-lg border-l-2 border-emerald-500 w-fit shadow-lg">{t.statDays}</span>
            </div>
            <div className="flex flex-col">
               <span className="text-4xl lg:text-6xl font-black text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">12</span>
               <span className="text-emerald-400 font-bold text-xs lg:text-sm uppercase tracking-widest mt-2 bg-slate-900/60 backdrop-blur-md px-3 py-1 rounded-r-lg border-l-2 border-emerald-500 w-fit shadow-lg">{t.statReports}</span>
            </div>
            <div className="flex flex-col">
               <span className="text-4xl lg:text-6xl font-black text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">25,400</span>
               <span className="text-emerald-400 font-bold text-xs lg:text-sm uppercase tracking-widest mt-2 bg-slate-900/60 backdrop-blur-md px-3 py-1 rounded-r-lg border-l-2 border-emerald-500 w-fit shadow-lg">{t.statSigners}</span>
            </div>
        </div>

        <div className="relative z-20 max-w-4xl mx-auto text-white mt-8">
          <span className="inline-block py-1 px-3 border border-emerald-500 rounded-full text-emerald-400 text-sm font-bold mb-6 tracking-wide backdrop-blur-sm bg-black/20">
             {t.heroTitle}
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight drop-shadow-xl">
            {t.heroTitle} <br/>
            <span className="text-emerald-500">{t.heroSubtitle}</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            {t.heroDesc}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#action" className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition transform hover:-translate-y-1 shadow-lg shadow-emerald-900/50">
              {t.joinCampaign}
            </a>
            <a href="#documents" className="px-8 py-4 bg-white/10 backdrop-blur-md border-2 border-white/30 hover:bg-white hover:text-slate-900 text-white font-bold rounded-lg transition">
              {t.viewEvidence}
            </a>
          </div>

          {/* Mobile Only Stats (Horizontal fallback) */}
          <div className="md:hidden mt-12 grid grid-cols-3 gap-2 border-t border-white/10 pt-6">
             <div className="text-center">
                 <span className="block text-2xl font-black text-white">1.5k+</span>
                 <span className="text-[10px] text-emerald-400 font-bold uppercase">{t.statDays}</span>
             </div>
             <div className="text-center border-x border-white/10">
                 <span className="block text-2xl font-black text-white">12</span>
                 <span className="text-[10px] text-emerald-400 font-bold uppercase">{t.statReports}</span>
             </div>
             <div className="text-center">
                 <span className="block text-2xl font-black text-white">25k</span>
                 <span className="text-[10px] text-emerald-400 font-bold uppercase">{t.statSigners}</span>
             </div>
          </div>
        </div>

        {/* Video Controls */}
        <div className="absolute bottom-0 left-0 right-0 z-30 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 pt-12 transition-opacity duration-300 opacity-0 group-hover:opacity-100 flex flex-col gap-3">
            <input 
                type="range" 
                min="0" 
                max="100" 
                value={progress} 
                onChange={handleSeek}
                className="w-full h-1.5 bg-slate-600/50 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-emerald-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-lg hover:[&::-webkit-slider-thumb]:scale-110 transition-all focus:outline-none"
            />
            
            <div className="flex items-center justify-between text-white text-sm font-medium px-1">
                <div className="flex items-center gap-6">
                    <button onClick={togglePlay} className="hover:text-emerald-400 transition transform hover:scale-110">
                        {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current" />}
                    </button>
                    
                    <div className="flex items-center gap-2 group/vol">
                        <button onClick={toggleMute} className="hover:text-emerald-400 transition">
                            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                        </button>
                        <div className="w-0 overflow-hidden group-hover/vol:w-20 transition-all duration-300">
                             <div className="h-1 bg-slate-600 rounded-full w-full ml-2"></div>
                        </div>
                    </div>
                    
                    <span className="font-mono text-xs text-slate-300 tracking-wider">
                        {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                </div>
                
                <div className="text-xs text-slate-400 uppercase tracking-[0.2em] font-bold hidden sm:block">
                    Evidence Footage • Archive ID: 892-A
                </div>
            </div>
        </div>
      </header>
    );
};

const Footer = () => {
    const { t } = useLanguage();
    return (
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center items-center mb-8">
             <Lock className="w-5 h-5 mx-2 text-emerald-600" />
             <span className="font-semibold text-slate-200">{t.footerPrivacy}</span>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-sm mb-8">
            <div>
              <p>{t.footerTracking}</p>
            </div>
            <div>
              <p>{t.footerData}</p>
            </div>
            <div>
              <p>{t.footerContact}</p>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-900 text-xs text-slate-600">
            &copy; {new Date().getFullYear()} Aldihani Justice.
          </div>
        </div>
      </footer>
    );
};

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
        <EmergencyBar />
        <Navbar />
        <HeroSection />
        <main>
          <Timeline />
          <LiveDashboard />
          <DocumentArchive />
          <ActionCenter />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;