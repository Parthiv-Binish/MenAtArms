import "./About.css";

export default function About() {
  return (
    <div className="about-section">
      <div className="about-inner">

        {/* PROFESSIONAL ESPORTS PLAYER CARD */}
        <div className="player-card">
          <div className="player-card-background-glow"></div>
          
          {/* CARD CONTAINER WITH BORDER GRADIENT */}
          <div className="player-card-container">
            {/* BORDER GRADIENT ELEMENTS */}
            <div className="card-border-top"></div>
            <div className="card-border-right"></div>
            <div className="card-border-bottom"></div>
            <div className="card-border-left"></div>
            
            {/* PROFILE IMAGE CONTAINER */}
            <div className="player-card-frame">
              <div className="player-image-overlay"></div>
              <img
                src="https://i.ibb.co/CxSDQbD/Chat-GPT-Image-Feb-1-2026-08-14-10-PM.png"
                alt="MenAtArms Gaming"
                className="player-card-image"
              />
              <div className="player-card-image-shine"></div>
            </div>

      
            {/* PLAYER NAME & TITLE */}
            <div className="player-info">
              <div className="player-name-wrapper">
                <h2 className="player-card-name">MENATARMS</h2>
                <div className="player-title">valorant Partner</div>
              </div>
              
              {/* TEAM/SIGNATURE */}
              <div className="player-signature">
                <span className="signature-text">EST. 2005</span>
              </div>
            </div>
          </div>
        </div>

        {/* ENHANCED ABOUT CONTENT */}
        <div className="about-content">
          {/* TITLE WITH ESPORTS STYLING */}
          <div className="about-header">
            <div className="title-accent-line"></div>
            <h2 className="about-title">PROFILE</h2>
            <div className="title-accent-line"></div>
          </div>
          
          <div className="about-subtitle">COMPETITIVE ESPORTS PROFILE</div>

          {/* CONTENT */}
          <div className="about-content-wrapper">
            <p className="about-text">
              I am MenAtArms, a professional FPS gamer with experience
              spanning from early competitive gaming to modern live streaming.
            </p>

            <p className="about-text">
              Since 2005, I've focused on tactical shooters, skill-based gameplay,
              and building a competitive mindset through consistent practice
              and community engagement.
            </p>

            {/* ENHANCED STATS DISPLAY */}
            <div className="about-meta">
              <div className="meta-card">
                <div className="meta-icon"></div>
                <div className="meta-content">
                  <span className="meta-label">EXPERIENCE</span>
                  <span className="meta-value">20+ YEARS</span>
                </div>
              </div>
              
              <div className="meta-card">
                <div className="meta-icon"></div>
                <div className="meta-content">
                  <span className="meta-label">PRIMARY GENRE</span>
                  <span className="meta-value">FPS</span>
                </div>
              </div>
              
              <div className="meta-card">
                <div className="meta-icon"></div>
                <div className="meta-content">
                  <span className="meta-label">FOCUS</span>
                  <span className="meta-value">COMPETITIVE PLAY</span>
                </div>
              </div>
            </div>

            {/* ACCOMPLISHMENTS SECTION */}
            <div className="accomplishments">
              <h3 className="accomplishments-title">CAREER HIGHLIGHTS</h3>
              <div className="accomplishments-list">
                <div className="accomplishment-item">
                  <span className="accomplishment-marker">•</span>
                  <span>Competitive Gaming Veteran</span>
                </div>
                <div className="accomplishment-item">
                  <span className="accomplishment-marker">•</span>
                  <span>Live Streaming Professional</span>
                </div>
                <div className="accomplishment-item">
                  <span className="accomplishment-marker">•</span>
                  <span>Tactical Gameplay Specialist</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}