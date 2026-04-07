import React from "react";
import { useNavigate } from "react-router-dom";
import LOGO from "../../assets/images/logo.svg";

const features = [
  { icon: "✈️", title: "Capture Journeys", desc: "Log your trips with notes and memories." },
  { icon: "🗺️", title: "Track Destinations", desc: "Keep a record of every place you've visited." },
  { icon: "📖", title: "Your Private Journal", desc: "A personal space only you can see and relive." },
];

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.root}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Pacifico&family=Nunito:wght@400;600;700&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        .logo-img   { animation: float 3.5s ease-in-out infinite; }
        .hero-block { animation: fadeUp 0.8s ease both; }
        .cards-row  { animation: fadeUp 0.8s ease 0.3s both; }

        .travel-word {
        font-family: 'Fredoka One', cursive;
        font-size: 3.2rem;
        background: linear-gradient(90deg, #0077b6, #00b4d8, #0077b6);
        background-size: 200% auto;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        animation: shimmer 3s linear infinite;
        display: inline-block;
        white-space: nowrap; 
        line-height: 1;   
        }
        .tales-word {
           font-family: 'Fredoka One', cursive;
          font-size: 3.2rem;
          color: #f77f00;
          display: inline-block;
          position: relative;
        }
        .tales-word::after {
          content: '';
          display: block;
          height: 4px;
          border-radius: 4px;
          background: linear-gradient(90deg, #f77f00, #ffd166);
          margin-top: 2px;
        }

        .btn-primary:hover  { background: #005f8e; }
        .btn-outline:hover  { background: #e8f6fb; }
        .feature-card:hover { transform: translateY(-4px); box-shadow: 0 6px 20px rgba(0,0,0,0.1); }
        .feature-card { transition: transform 0.2s, box-shadow 0.2s; }
      `}</style>

      {/* Hero */}
      <div className="hero-block" style={styles.hero}>
        <img src={LOGO} alt="Travel Tales Logo" className="logo-img" style={styles.logo} />

        {/* Creative Title */}
        <div style={styles.titleRow}>
          <span className="travel-word">Travel</span>
          
          <span className="tales-word">Tales</span>
        </div>

        <p style={styles.tagline}>✦ Where every trip becomes a story worth telling ✦</p>

        <p style={styles.subtext}>
          Your personal travel journal — capture memories, record experiences,
          and relive every adventure.
        </p>

        <div style={styles.btnRow}>
          <button className="btn-primary" style={styles.btnPrimary} onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="btn-outline" style={styles.btnOutline} onClick={() => navigate("/signUp")}>
            Sign Up
          </button>
        </div>
      </div>

      {/* Divider */}
      <div style={styles.divider} />

      {/* Feature Cards */}
      <div className="cards-row" style={styles.features}>
        {features.map((f, i) => (
          <div key={i} className="feature-card" style={styles.card}>
            <span style={styles.cardIcon}>{f.icon}</span>
            <h3 style={styles.cardTitle}>{f.title}</h3>
            <p style={styles.cardDesc}>{f.desc}</p>
          </div>
        ))}
      </div>

      <p style={styles.footer}>Start your journey today — it's free.</p>
    </div>
  );
};

const styles = {
  root: {
    minHeight: "100vh",
    background: "#f0f8ff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 24px",
    fontFamily: "'Nunito', sans-serif",
    color: "#1a1a2e",
  },
  hero: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    marginBottom: "36px",
    overflow: "visible",
    width: "100%", 
  },
  logo: {
    height: "140px",
    width: "auto",
    marginBottom: "16px",
  },
  titleRow: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    marginBottom: "10px",
    overflow: "visible",
  },
  tagline: {
    fontSize: "0.95rem",
    color: "#888",
    letterSpacing: "0.08em",
    marginBottom: "14px",
  },
  subtext: {
    fontSize: "1.05rem",
    color: "#555",
    maxWidth: "460px",
    lineHeight: 1.7,
    margin: "0 0 28px",
  },
  btnRow: {
    display: "flex",
    gap: "14px",
  },
  btnPrimary: {
    background: "#0077b6",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "12px 32px",
    fontSize: "1rem",
    fontWeight: 700,
    cursor: "pointer",
    transition: "background 0.2s",
    fontFamily: "'Nunito', sans-serif",
  },
  btnOutline: {
    background: "transparent",
    color: "#0077b6",
    border: "2px solid #0077b6",
    borderRadius: "8px",
    padding: "12px 32px",
    fontSize: "1rem",
    fontWeight: 700,
    cursor: "pointer",
    transition: "background 0.2s",
    fontFamily: "'Nunito', sans-serif",
  },
  divider: {
    width: "60px",
    height: "3px",
    background: "#0077b6",
    borderRadius: "4px",
    margin: "0 auto 36px",
    opacity: 0.3,
  },
  features: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
    maxWidth: "860px",
  },
  card: {
    background: "#fff",
    borderRadius: "14px",
    padding: "28px 24px",
    width: "240px",
    textAlign: "center",
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
  },
  cardIcon: {
    fontSize: "2rem",
    display: "block",
    marginBottom: "12px",
  },
  cardTitle: {
    fontSize: "1rem",
    fontWeight: 700,
    marginBottom: "8px",
    color: "#1a1a2e",
    fontFamily: "'Nunito', sans-serif",
  },
  cardDesc: {
    fontSize: "0.88rem",
    color: "#666",
    lineHeight: 1.6,
    margin: 0,
  },
  footer: {
    marginTop: "40px",
    fontSize: "0.9rem",
    color: "#aaa",
  },
};

export default LandingPage;