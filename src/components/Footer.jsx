import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-inner">
        {/* TOP SECTION WITH BRANDING */}
        <div className="footer-top">
          <div className="footer-brand-section">
            <div className="footer-brand-glow"></div>
            <div className="footer-brand-wrapper">
              <h2 className="footer-brand">MENATARMS</h2>
              <div className="footer-tagline">Valorant Partner</div>
            </div>
            <div className="footer-brand-accent"></div>
          </div>

          {/* SOCIAL LINKS WITH ICONS */}
          <div className="footer-social-section">
            <div className="social-links-title">CONNECT</div>
            <div className="footer-links-grid">
              <a 
                href="https://www.youtube.com/@MenAtArmsGaMing" 
                target="_blank" 
                rel="noreferrer noopener"
                className="social-link"
                aria-label="YouTube Channel"
              >
                <div className="social-link-inner">
                  <span className="social-text">YouTube</span>
                </div>
                <div className="social-link-hover"></div>
              </a>
              
              <a 
                href="https://discord.com/invite/mVmJp2vwH3" 
                target="_blank" 
                rel="noreferrer noopener"
                className="social-link"
                aria-label="Discord Server"
              >
                <div className="social-link-inner">
                  <span className="social-text">Discord</span>
                </div>
                <div className="social-link-hover"></div>
              </a>
              
              <a 
                href="https://kick.com/menatarms" 
                target="_blank" 
                rel="noreferrer noopener"
                className="social-link"
                aria-label="Kick Stream"
              >
                <div className="social-link-inner">
                  <span className="social-text">Kick</span>
                </div>
                <div className="social-link-hover"></div>
              </a>
              
              <a 
                href="https://instagram.com/menatarms_gaming/?hl=en" 
                target="_blank" 
                rel="noreferrer noopener"
                className="social-link"
                aria-label="Instagram Profile"
              >
                <div className="social-link-inner">
                  <span className="social-text">Instagram</span>
                </div>
                <div className="social-link-hover"></div>
              </a>
            </div>
          </div>
        </div>

        {/* ANIMATED DIVIDER */}
        <div className="footer-divider-container">
          <div className="footer-divider-glow"></div>
          <div className="footer-divider"></div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="footer-bottom">
          {/* COPYRIGHT */}
          <div className="footer-copyright">
            <div className="copyright-symbol">&copy;</div>
            <div className="copyright-content">
              <span className="copyright-year">{new Date().getFullYear()}</span>
              <span className="copyright-name">MenAtArms Gaming</span>
            </div>
          </div>

          {/* LEGAL NOTE */}
          <div className="footer-legal">
            <div className="legal-note">
              <div className="legal-icon">ℹ</div>
              <p className="footer-note">
                This site is not affiliated with MenAtArmGaming.
              </p>
            </div>
            <div className="legal-links">
              <a href="#privacy" className="legal-link">Privacy Policy</a>
              <span className="link-separator">•</span>
              <a href="#terms" className="legal-link">Terms of Service</a>
              <span className="link-separator">•</span>
              <a href="#contact" className="legal-link">Contact</a>
            </div>
          </div>

          {/* BACK TO TOP */}
          <button 
            className="footer-back-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
          >
            <span className="back-top-arrow">↑</span>
            <span className="back-top-text">TOP</span>
          </button>
        </div>

        
      </div>
    </footer>
  );
}