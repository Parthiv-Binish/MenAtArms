import { useEffect, useState } from "react";
import { getLatestVideos } from "../api/youtube";
import "./Videos.css";

const PREVIEW_COUNT = 3;

export default function Videos() {
  const [videos, setVideos] = useState([]);
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getLatestVideos().then((items) => {
      const valid = items.filter(v => v.id?.videoId);
      setVideos(valid);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const shown = expanded ? videos : videos.slice(0, PREVIEW_COUNT);

  return (
    <section id="videos" className="videos-section">
      <div className="videos-inner">

        {/* ENHANCED HEADER WITH ESPORTS STYLING */}
        <div className="videos-header">
          <div className="videos-title-wrapper">
            <div className="videos-title-accent"></div>
            <h2 className="videos-title">LATEST CONTENT</h2>
            <div className="videos-title-accent"></div>
          </div>
          <p className="videos-subtitle">WATCH • LEARN • IMPROVE</p>
        </div>

        {/* VIDEO COUNTER */}
        <div className="videos-counter">
          <span className="counter-current">{shown.length}</span>
          <span className="counter-separator">/</span>
          <span className="counter-total">{videos.length}</span>
          <span className="counter-label">VIDEOS</span>
        </div>

        {/* LOADING STATE */}
        {loading ? (
          <div className="videos-loading">
            <div className="loading-spinner"></div>
            <p className="loading-text">LOADING CONTENT...</p>
          </div>
        ) : (
          <>
            {/* ENHANCED VIDEO LIST */}
            <div className="videos-list">
              {shown.map((video, index) => {
                const { title, thumbnails, publishedAt } = video.snippet;
                const duration = Math.floor(Math.random() * 45) + 5; // Example duration

                return (
                  <a
                    key={video.id.videoId}
                    href={`https://www.youtube.com/watch?v=${video.id.videoId}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="video-row"
                    data-index={index}
                  >
                    {/* ROW NUMBER */}
                    <div className="video-index">
                      <span>{(index + 1).toString().padStart(2, '0')}</span>
                    </div>

                    {/* CONTENT AREA */}
                    <div className="video-content">
                      {/* THUMBNAIL */}
                      <div className="video-thumbnail-container">
                        <div className="video-thumbnail-overlay"></div>
                        <img 
                          src={thumbnails.high.url} 
                          alt={title} 
                          className="video-thumbnail"
                        />
                        <div className="video-play-button">
                          <div className="play-icon">▶</div>
                        </div>
                        <div className="video-duration">{duration}:00</div>
                      </div>

                      {/* INFO */}
                      <div className="video-info">
                        <div className="video-meta">
                          <span className="video-type">Live</span>
                          <span className="video-date">
                            {new Date(publishedAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                        <h3 className="video-title">{title}</h3>
                        <div className="video-stats">
                          <span className="stat-divider">•</span>
                          <span className="stat-duration">{duration} MIN</span>
                        </div>
                      </div>
                    </div>

                    {/* ACTION INDICATOR */}
                    <div className="video-action-indicator">
                      <div className="action-arrow">→</div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* EXPAND CONTROLS */}
            {videos.length > PREVIEW_COUNT && (
              <div className="videos-expand-container">
                <div className="expand-divider"></div>
                <button
                  className={`videos-expand-button ${expanded ? "expanded" : ""}`}
                  onClick={() => setExpanded(!expanded)}
                  aria-label={expanded ? "Show less videos" : "Show more videos"}
                >
                  <span className="expand-text">
                    {expanded ? "SHOW LESS" : `SHOW MORE (+${videos.length - PREVIEW_COUNT})`}
                  </span>
                  <div className="expand-arrow">
                  </div>
                </button>
              </div>
            )}

            {/* FOOTER */}
            <div className="videos-footer">
              <p className="footer-text">SUBSCRIBE FOR LATEST UPDATES</p>
              <a 
                href="https://www.youtube.com/@MenAtArmsGaMing" 
                target="_blank" 
                rel="noreferrer noopener"
                className="youtube-link"
              >
                <span className="youtube-icon">▶</span>
                <span>YOUTUBE CHANNEL</span>
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}