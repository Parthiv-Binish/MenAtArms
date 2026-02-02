import { useEffect, useRef, useState } from "react";
import "./IntroVideo.css";

export default function IntroVideo() {
  const videoRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.addEventListener('loadeddata', () => setIsLoaded(true));
      videoRef.current.addEventListener('playing', () => setIsPlaying(true));
    }
  }, []);

  const fallbackVideo = "https://cmsassets.rgpub.io/sanity/files/dsfx7636/news/409ab2fc369ba5e1fe50bac10c6676d7d1365a9f.mp4?accountingTag=VAL";

  return (
    <section className="intro-video-section" role="banner">
      {/* BACKGROUND VIDEO */}
      <div className="video-container">
        <video
          ref={videoRef}
          className={`intro-video ${isLoaded ? 'loaded' : ''} ${isPlaying ? 'playing' : ''}`}
          src={fallbackVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Background gameplay video"
        />
        
        {/* VIDEO LOADING STATE */}
        <div className={`video-loading ${isLoaded ? 'hidden' : ''}`}>
          <div className="loading-spinner"></div>
          <span className="loading-text">LOADING ESPORTS HIGHLIGHTS...</span>
        </div>
        
        {/* VIDEO CONTROLS OVERLAY */}
        <div className="video-controls">
          <button 
            className="volume-toggle"
            onClick={() => {
              if (videoRef.current) {
                videoRef.current.muted = !videoRef.current.muted;
              }
            }}
            aria-label="Toggle video sound"
          >
            <span className="volume-icon">🔇</span>
          </button>
        </div>
      </div>

      {/* ENHANCED OVERLAY */}
      <div className="intro-overlay">
        <div className="overlay-gradient"></div>
        <div className="overlay-grid"></div>
        <div className="overlay-glitch"></div>
      </div>

      {/* ESPORTS HERO CONTENT */}
      <div className="intro-content">
        {/* BRAND BADGE */}
        <div className="intro-badge">
          <div className="badge-glow"></div>
        </div>

        {/* MAIN TITLE WITH GLITCH EFFECT */}
        <div className="title-wrapper">
          <h1 className="intro-title">
            <span className="title-text">MENATARMS</span>
            <span className="title-shadow">MENATARMS</span>
            <span className="title-glitch">MENATARMS</span>
          </h1>
          
          {/* TITLE ACCENT */}
          <div className="title-accent">
            <div className="accent-line"></div>
            <div className="accent-dot"></div>
            <div className="accent-line"></div>
          </div>
        </div>

        {/* SUBTITLE WITH ANIMATION */}
        <div className="subtitle-wrapper">
          <p className="intro-subtitle">
            <span className="subtitle-word">Competitive</span>
            <span className="subtitle-separator">•</span>
            <span className="subtitle-word">Gamer</span>
            <span className="subtitle-separator">•</span>
            <span className="subtitle-word">Streamer</span>
            <span className="subtitle-separator">•</span>
            <span className="subtitle-word">Vlogger</span>
          </p>
          <div className="subtitle-pulse"></div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="intro-actions">
          <a
            href="https://www.youtube.com/@MenAtArmsGaMing"
            target="_blank"
            rel="noreferrer noopener"
            className="intro-cta primary"
          >
            <span className="cta-text">JOIN LIVE</span>
            <span className="cta-icon">▶</span>
            <div className="cta-glow"></div>
          </a>
          
          <a
            href="#games"
            className="intro-cta secondary"
          >
            <span className="cta-text">VIEW GAMES</span>
            <span className="cta-icon">↓</span>
          </a>
        </div>

        {/* SOCIAL PROMPT */}
        <div className="social-prompt">
          <div className="prompt-line"></div>
          <span className="prompt-text">FOLLOW FOR UPDATES</span>
          <div className="prompt-line"></div>
        </div>

        {/* SCROLL INDICATOR */}
        <div className="scroll-indicator">
          <div className="indicator-line"></div>
          <div className="indicator-dot"></div>
          <span className="indicator-text">EXPLORE</span>
        </div>
      </div>

      {/* STATS BAR */}
      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-number">20+</span>
          <span className="stat-label">YEARS EXP</span>
        </div>
        <div className="stat-separator"></div>
        <div className="stat-item">
          <span className="stat-number">PRO</span>
          <span className="stat-label">TIER</span>
        </div>
        <div className="stat-separator"></div>
        <div className="stat-item">
          <span className="stat-number">FPS</span>
          <span className="stat-label">MAIN GENRE</span>
        </div>
      </div>
    </section>
  );
}