"use client";

import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import BackgroundVideo from "../../components/BackgroundVideo";
import { BookOpen, FileText, ArrowLeft, Sparkles } from "lucide-react";

type ReadingGroup = "karakter" | "makaleler" | null;

export default function AnalizlerPage() {
  const [selectedGroup, setSelectedGroup] = useState<ReadingGroup>(null);

  return (
    <div className="page-wrapper">
      <BackgroundVideo />
      <Navbar />

      <header className="page-header-hero">
        <div className="pill-badge" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
          <Sparkles size={14} />
          <span>Okuma &amp; Analiz</span>
        </div>
        <h1 className="page-title">
          {selectedGroup === "karakter"
            ? "Karakter Analizleri"
            : selectedGroup === "makaleler"
            ? "Makaleler"
            : "Okuma & Analiz"}
        </h1>
        <p className="page-desc">
          {selectedGroup === "karakter"
            ? "Karakter analizleri bu alanda yer alacaktır."
            : selectedGroup === "makaleler"
            ? "Makaleler bu alanda yer alacaktır."
            : "Keşfetmek istediğiniz okuma kategorisini seçin."}
        </p>
      </header>

      <main className="content-glass-section">
        <div className="content-container" style={{ maxWidth: "900px", margin: "0 auto", padding: "20px 24px 80px" }}>
          {selectedGroup === null ? (
            <div
              className="animate-fade-up"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "24px",
              }}
            >
              <button
                type="button"
                onClick={() => setSelectedGroup("karakter")}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "16px",
                  padding: "48px 32px",
                  borderRadius: "24px",
                  background: "rgba(255, 255, 255, 0.14)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: "1px solid rgba(255, 255, 255, 0.28)",
                  color: "#ffffff",
                  cursor: "pointer",
                  transition: "transform 0.3s ease, background 0.3s ease, border-color 0.3s ease",
                  textAlign: "center",
                  boxShadow: "0 12px 32px rgba(0, 0, 0, 0.18)",
                }}
              >
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "18px",
                    background: "rgba(255, 255, 255, 0.16)",
                    border: "1px solid rgba(255, 255, 255, 0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <BookOpen size={30} />
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "26px",
                    fontWeight: 700,
                    textShadow: "0 2px 10px rgba(0,0,0,0.35)",
                  }}
                >
                  Karakter Analizleri
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedGroup("makaleler")}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "16px",
                  padding: "48px 32px",
                  borderRadius: "24px",
                  background: "rgba(255, 255, 255, 0.14)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: "1px solid rgba(255, 255, 255, 0.28)",
                  color: "#ffffff",
                  cursor: "pointer",
                  transition: "transform 0.3s ease, background 0.3s ease, border-color 0.3s ease",
                  textAlign: "center",
                  boxShadow: "0 12px 32px rgba(0, 0, 0, 0.18)",
                }}
              >
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "18px",
                    background: "rgba(255, 255, 255, 0.16)",
                    border: "1px solid rgba(255, 255, 255, 0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <FileText size={30} />
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "26px",
                    fontWeight: 700,
                    textShadow: "0 2px 10px rgba(0,0,0,0.35)",
                  }}
                >
                  Makaleler
                </span>
              </button>
            </div>
          ) : (
            <div
              className="animate-fade-up"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "24px",
              }}
            >
              <button
                type="button"
                onClick={() => setSelectedGroup(null)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 20px",
                  borderRadius: "999px",
                  background: "rgba(255, 255, 255, 0.16)",
                  border: "1px solid rgba(255, 255, 255, 0.28)",
                  color: "#ffffff",
                  fontSize: "14px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <ArrowLeft size={16} />
                <span>Kategorilere Dön</span>
              </button>

              <div
                style={{
                  width: "100%",
                  minHeight: "260px",
                  borderRadius: "24px",
                  background: "rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",
                  border: "1px solid rgba(255, 255, 255, 0.22)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "40px 24px",
                  textAlign: "center",
                  color: "rgba(255, 255, 255, 0.85)",
                  fontSize: "16px",
                }}
              >
                <span>
                  {selectedGroup === "karakter"
                    ? "Henüz eklenmiş karakter analizi bulunmuyor."
                    : "Henüz eklenmiş makale bulunmuyor."}
                </span>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
