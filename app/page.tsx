"use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <main style={styles.page}>
      {/* FILM GRAIN */}
      <div style={styles.grain} />

      {/* HERO */}
      <section
        style={{
          ...styles.hero,
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(30px)",
        }}
      >
        <div style={styles.logoWrap}>
          <h1 style={styles.logoMain}>BLΛCKVITΛ</h1>
          <p style={styles.logoSub}>FILMS</p>
        </div>

        <div style={styles.line} />

        <p style={styles.tagline}>
          Between Imagination and Reality
        </p>
      </section>

      {/* ABOUT */}
      <section style={styles.section}>
        <h2 style={styles.heading}>ABOUT</h2>

        <p style={styles.text}>
          BlackVita Films is a cinematic storytelling studio based in Mindanao, Philippines,
          driven by a team of local creatives, focused on action, drama, thriller, and sci-fi
          narratives that explore the space between imagination and reality.
        </p>

        <p style={styles.credit}>
          Founded by Erica Change<br />
          Writer · Director
        </p>
      </section>

      {/* PROJECTS */}
      <section style={styles.sectionDark}>
        <h2 style={styles.heading}>PROJECTS</h2>

        <div style={styles.grid}>
          <div style={styles.card}>
            <div style={styles.placeholder} />
            <h3 style={styles.cardTitle}>ISA NALANG</h3>
            <p style={styles.cardText}>[ SHORT FILM / DEVELOPMENT ]</p>
          </div>

          <div style={styles.card}>
            <div style={styles.placeholder} />
            <h3 style={styles.cardTitle}>PROJECT II</h3>
            <p style={styles.cardText}>[ IN PRODUCTION ]</p>
          </div>

          <div style={styles.card}>
            <div style={styles.placeholder} />
            <h3 style={styles.cardTitle}>PROJECT III</h3>
            <p style={styles.cardText}>[ COMING SOON ]</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        © {new Date().getFullYear()} BLΛCKVITΛ FILMS
      </footer>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    backgroundColor: "#050505",
    color: "#fff",
    fontFamily: "Arial, sans-serif",
    lineHeight: 1.6,
  },

  grain: {
    pointerEvents: "none",
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    opacity: 0.05,
    zIndex: 9999,
    backgroundImage:
      "url('https://www.transparenttextures.com/patterns/asfalt-dark.png')",
  },

  hero: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "0 30px",
    transition: "all 2s ease",
  },

  logoWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginBottom: "10px",
  },

  logoMain: {
    fontSize: "clamp(48px, 7vw, 86px)",
    letterSpacing: "12px",
    fontWeight: 200,
    margin: 0,
    textTransform: "uppercase",
  },

  logoSub: {
    fontSize: "12px",
    letterSpacing: "6px",
    marginTop: "8px",
    color: "#666",
  },

  line: {
    width: "140px",
    height: "1px",
    backgroundColor: "#444",
    margin: "25px 0",
  },

  tagline: {
    color: "#d0d0d0",
    fontSize: "12px",
    letterSpacing: "4px",
    textTransform: "uppercase",
    marginTop: "10px",
    fontWeight: 200,
  },

  section: {
    padding: "80px 20px",
    maxWidth: "800px",
    margin: "0 auto",
    textAlign: "center",
  },

  sectionDark: {
    padding: "80px 20px",
    backgroundColor: "#0a0a0a",
    textAlign: "center",
  },

  heading: {
    fontSize: "18px",
    letterSpacing: "5px",
    marginBottom: "30px",
    fontWeight: 300,
  },

  text: {
    color: "#bbb",
    lineHeight: "1.8",
    fontSize: "14px",
  },

  credit: {
    marginTop: "30px",
    color: "#888",
    fontSize: "13px",
    letterSpacing: "2px",
    lineHeight: "1.8",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "20px",
    marginTop: "40px",
  },

  card: {
    backgroundColor: "#0f0f0f",
    padding: "22px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.06)",
  },

  placeholder: {
    height: "120px",
    backgroundColor: "#1a1a1a",
    marginBottom: "15px",
  },

  cardTitle: {
    fontSize: "14px",
    letterSpacing: "2px",
    marginBottom: "8px",
  },

  cardText: {
    fontSize: "12px",
    color: "#777",
  },

  footer: {
    textAlign: "center",
    padding: "60px 20px",
    color: "#333",
    fontSize: "11px",
    letterSpacing: "3px",
  },
};