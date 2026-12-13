"use client";

import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import BackgroundVideo from "../../components/BackgroundVideo";
import { Landmark, BookMarked, ArrowLeft, Sparkles } from "lucide-react";

type DepthGroup = "tarihce" | "din" | null;

export default function DerinlikPage() {
  const [selectedGroup, setSelectedGroup] = useState<DepthGroup>(null);

  return (
    <div className="page-wrapper">
      <BackgroundVideo />
      <Navbar />

      <header className="page-header-hero">
        <div className="pill-badge" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
          <Sparkles size={14} />
          <span>Derinlik</span>
        </div>
        <h1 className="page-title">
          {selectedGroup === "tarihce"
            ? "Psikolojinin Tarihçesi ve Bilim İnsanları"
            : selectedGroup === "din"
            ? "Din Psikolojisi"
            : "Derinlik"}
        </h1>
        <p className="page-desc">
          {selectedGroup === "tarihce"
            ? "Psikolojinin tarihçesi ve bilim insanları bu alanda yer alacaktır."
            : selectedGroup === "din"
            ? "Din psikolojisi içerikleri bu alanda yer alacaktır."
            : "Keşfetmek istediğiniz derinlik kategorisini seçin."}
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
                onClick={() => setSelectedGroup("tarihce")}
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
                  <Landmark size={30} />
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "24px",
                    fontWeight: 700,
                    lineHeight: 1.25,
                    textShadow: "0 2px 10px rgba(0,0,0,0.35)",
                  }}
                >
                  Psikolojinin Tarihçesi ve Bilim İnsanları
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedGroup("din")}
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
                  <BookMarked size={30} />
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "26px",
                    fontWeight: 700,
                    textShadow: "0 2px 10px rgba(0,0,0,0.35)",
                  }}
                >
                  Din Psikolojisi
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
                  {selectedGroup === "tarihce"
                    ? "Henüz eklenmiş tarihçe veya bilim insanı içeriği bulunmuyor."
                    : "Henüz eklenmiş din psikolojisi içeriği bulunmuyor."}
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
