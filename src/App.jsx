import { useEffect, useRef, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion";
import { SVG_MAP } from "./NatureSVGs";
import { PAIRINGS, XING_DATA } from "./xingData";

// ──────────────────────────────────────────────
// Audio — typewriter key click
// ──────────────────────────────────────────────
let _audioCtx = null;
function getAudioCtx() {
       if (!_audioCtx) _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
       return _audioCtx;
}
function playChime() {
       try {
              const ctx = getAudioCtx();
              // Short noise burst shaped like a mechanical key strike
              const duration = 0.045;
              const bufferSize = Math.floor(ctx.sampleRate * duration);
              const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
              const data = buffer.getChannelData(0);
              for (let i = 0; i < bufferSize; i++) {
                     // Exponential decay envelope on white noise
                     const env = Math.pow(1 - i / bufferSize, 4);
                     data[i] = (Math.random() * 2 - 1) * env;
              }
              const source = ctx.createBufferSource();
              source.buffer = buffer;
              // Bandpass to get the "clack" midrange
              const filter = ctx.createBiquadFilter();
              filter.type = "bandpass";
              filter.frequency.value = 2200;
              filter.Q.value = 0.7;
              const gain = ctx.createGain();
              gain.gain.setValueAtTime(0.18, ctx.currentTime);
              source.connect(filter);
              filter.connect(gain);
              gain.connect(ctx.destination);
              source.start(ctx.currentTime);
       } catch {
              /* silently fail if audio blocked */
       }
}

// ──────────────────────────────────────────────
// Typewriter hook
// ──────────────────────────────────────────────
function useTypewriter(text, active, speed = 90, onChar) {
       const [displayed, setDisplayed] = useState("");
       const onCharRef = useRef(onChar);
       useEffect(() => {
              onCharRef.current = onChar;
       });
       useEffect(() => {
              if (!active) {
                     setDisplayed("");
                     return;
              }
              setDisplayed("");
              let i = 0;
              const id = setInterval(() => {
                     i++;
                     setDisplayed(text.slice(0, i));
                     const ch = text[i - 1];
                     if (onCharRef.current && ch && ch !== "\n" && ch !== " ") onCharRef.current(ch);
                     if (i >= text.length) clearInterval(id);
              }, speed);
              return () => clearInterval(id);
       }, [text, active, speed]);
       return displayed;
}

// ──────────────────────────────────────────────
// Background colour
// ──────────────────────────────────────────────
function applyBg(emotion) {
       if (!emotion) {
              document.body.style.backgroundColor = "hsl(30,15%,94%)";
              return;
       }
       document.body.style.backgroundColor = `hsl(${emotion.bgHue},${emotion.bgSat},${emotion.bgLit})`;
}

// ──────────────────────────────────────────────
// NatureCard
// ──────────────────────────────────────────────
function NatureCard({ item, selected, onClick }) {
       const SvgComp = SVG_MAP[item.svg];
       return (
              <motion.button
                     onClick={onClick}
                     whileHover={{ scale: 1.04 }}
                     whileTap={{ scale: 0.97 }}
                     animate={selected ? { scale: 1.05 } : { scale: 1 }}
                     style={{
                            backdropFilter: "blur(4px)",
                            cursor: "pointer",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: "8px",
                            padding: "16px",
                            borderRadius: "12px",
                            border: selected ? "1px solid rgba(100,90,80,0.45)" : "1px solid rgba(180,170,160,0.35)",
                            background: selected ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.25)",
                            boxShadow: selected ? "0 2px 12px rgba(0,0,0,0.08)" : "none",
                            transition: "all 0.3s ease",
                            position: "relative",
                            width: "100%",
                            textAlign: "center",
                     }}>
                     <div style={{ width: "64px", height: "80px", display: "flex", alignItems: "center", justifyContent: "center", color: "#6b7280" }}>
                            <SvgComp opacity={selected ? 0.95 : 0.65} />
                     </div>
                     <div>
                            <p style={{ fontFamily: "'Noto Serif SC', serif", fontSize: "15px", fontWeight: 500, color: "#4b4540", lineHeight: 1.3 }}>{item.name}</p>
                            <p style={{ fontSize: "13px", color: "#7a7068", fontWeight: 400, letterSpacing: "0.05em", marginTop: "2px" }}>{item.nameEn}</p>
                     </div>
                     {selected && (
                            <motion.div
                                   initial={{ scale: 0 }}
                                   animate={{ scale: 1 }}
                                   style={{ position: "absolute", top: "8px", right: "8px", width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#7c6f64" }}
                            />
                     )}
              </motion.button>
       );
}

// ──────────────────────────────────────────────
// EmotionCard
// ──────────────────────────────────────────────
function EmotionCard({ item, selected, onClick }) {
       return (
              <motion.button
                     onClick={onClick}
                     whileHover={{ scale: 1.02 }}
                     whileTap={{ scale: 0.98 }}
                     animate={selected ? { scale: 1.03 } : { scale: 1 }}
                     style={{ backdropFilter: "blur(4px)", cursor: "pointer", padding: "16px 20px", borderRadius: "12px", border: selected ? "1px solid rgba(100,90,80,0.45)" : "1px solid rgba(180,170,160,0.35)", background: selected ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.25)", boxShadow: selected ? "0 2px 12px rgba(0,0,0,0.08)" : "none", transition: "all 0.3s ease", position: "relative", width: "100%", textAlign: "left" }}>
                     <p style={{ fontFamily: "'Noto Serif SC', serif", fontSize: "20px", fontWeight: 600, color: "#4b4540" }}>{item.label}</p>
                     <p style={{ fontSize: "12px", color: "#7a7068", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: "4px", fontWeight: 500 }}>{item.labelEn}</p>
                     <p style={{ fontSize: "15px", color: "#4b4540", fontWeight: 400, marginTop: "8px", lineHeight: 1.6, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{item.effect}</p>
                     {selected && (
                            <motion.div
                                   initial={{ scale: 0 }}
                                   animate={{ scale: 1 }}
                                   style={{ position: "absolute", top: "12px", right: "12px", width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#7c6f64" }}
                            />
                     )}
              </motion.button>
       );
}

// ──────────────────────────────────────────────
// Artefact screen
// ──────────────────────────────────────────────
function Artefact({ nature, emotion, onReset }) {
       const SvgComp = SVG_MAP[nature.svg];
       const pairingKey = `${nature.id}-${emotion.id}`;
       const pairingText = PAIRINGS[pairingKey] || emotion.effect;

       const poemTyped = useTypewriter(nature.poem, true, 90, playChime);
       const poemDone = poemTyped.length >= nature.poem.length;
       const poemEnTyped = useTypewriter(nature.poemEn, poemDone, 28);
       const poemEnDone = poemEnTyped.length >= nature.poemEn.length;

       const [reflection, setReflection] = useState("");
       const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

       useEffect(() => {
              const handleResize = () => setIsMobile(window.innerWidth < 768);
              window.addEventListener("resize", handleResize);
              return () => window.removeEventListener("resize", handleResize);
       }, []);

       return (
              <motion.div
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     exit={{ opacity: 0 }}
                     transition={{ duration: 1 }}
                     style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "48px 24px", position: "relative", zIndex: 10 }}>
                     {/* Large faded SVG backdrop */}
                     <motion.div
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 0.14, scale: 1 }}
                            transition={{ duration: 2.5, ease: "easeOut" }}
                            style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", color: emotion.accent }}>
                            <div style={{ width: "420px", height: "420px", maxWidth: "90vw" }}>
                                   <SvgComp opacity={1} />
                            </div>
                     </motion.div>

                     {/* Content */}
                     <div style={{ position: "relative", zIndex: 10, maxWidth: "640px", width: "100%", textAlign: "center" }}>
                            {/* Label */}
                            <motion.div
                                   initial={{ opacity: 0, y: 16 }}
                                   animate={{ opacity: 1, y: 0 }}
                                   transition={{ delay: 0.5, duration: 1 }}
                                   style={{ marginBottom: "32px" }}>
                                   <p style={{ fontSize: "12px", letterSpacing: "0.4em", textTransform: "uppercase", color: "#8a8078", marginBottom: "12px", fontWeight: 500 }}>The Xing · 興</p>
                                   <h2 style={{ fontFamily: "'Noto Serif SC', serif", fontSize: isMobile ? "32px" : "42px", fontWeight: 300, color: "#4b4540", lineHeight: 1.2 }}>
                                          {nature.name} <span style={{ color: "#ccc5bc", margin: "0 12px" }}>×</span> {emotion.label}
                                   </h2>
                                   <p style={{ color: "#8a8078", fontWeight: 400, letterSpacing: "0.12em", marginTop: "6px", fontSize: "15px" }}>
                                          {nature.nameEn} · {emotion.labelEn}
                                   </p>
                            </motion.div>

                            {/* Divider */}
                            <motion.div
                                   initial={{ scaleX: 0 }}
                                   animate={{ scaleX: 1 }}
                                   transition={{ delay: 1.2, duration: 1.4, ease: "easeInOut" }}
                                   style={{ height: "1px", background: "linear-gradient(to right, transparent, #c8bfb8, transparent)", marginBottom: "36px" }}
                            />

                            {/* Asymmetrical Layout Container - Responsive */}
                            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row-reverse", justifyContent: "space-between", gap: "48px", marginBottom: "40px", alignItems: isMobile ? "center" : "flex-start", textAlign: isMobile ? "center" : "left" }}>
                                   {/* Right side: Chinese Poem */}
                                   <div style={{ flexShrink: 0, marginBottom: isMobile ? "24px" : "0" }}>
                                          <p
                                                 style={{
                                                        fontFamily: "'Zhi Mang Xing', cursive",
                                                        fontSize: isMobile ? "36px" : "44px",
                                                        color: "#3a3028",
                                                        letterSpacing: "0.1em",
                                                        lineHeight: 1.6,
                                                        height: isMobile ? "240px" : "280px",
                                                        writingMode: "vertical-rl",
                                                 }}>
                                                 {poemTyped}
                                          </p>
                                   </div>

                                   {/* Left side: English & Interpretation */}
                                   <div style={{ flex: 1, paddingTop: isMobile ? "0" : "16px" }}>
                                          <p style={{ color: "#6e655f", fontWeight: 400, fontStyle: "italic", fontSize: isMobile ? "16px" : "17px", lineHeight: 1.9, whiteSpace: "pre-line", minHeight: "72px", marginBottom: "32px" }}>{poemEnTyped}</p>

                                          <AnimatePresence>
                                                 {poemEnDone && (
                                                        <motion.div
                                                               initial={{ opacity: 0, x: -10 }}
                                                               animate={{ opacity: 1, x: 0 }}
                                                               transition={{ duration: 1.5 }}>
                                                               <p style={{ color: "#4b4540", fontWeight: 400, fontSize: isMobile ? "16px" : "17px", lineHeight: 1.8, fontStyle: "italic" }}>"{pairingText}"</p>
                                                        </motion.div>
                                                 )}
                                          </AnimatePresence>
                                   </div>
                            </div>

                            {/* Source */}
                            <AnimatePresence>
                                   {poemEnDone && (
                                          <motion.p
                                                 initial={{ opacity: 0 }}
                                                 animate={{ opacity: 1 }}
                                                 transition={{ duration: 1.5, delay: 0.4 }}
                                                 style={{ fontSize: "12px", color: "#9e948c", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "40px", fontWeight: 500 }}>
                                                 《詩經》— Shijing, Classic of Poetry
                                          </motion.p>
                                   )}
                            </AnimatePresence>

                            {/* Reflection Prompt */}
                            <AnimatePresence>
                                   {poemEnDone && (
                                          <motion.div
                                                 initial={{ opacity: 0, y: 20 }}
                                                 animate={{ opacity: 1, y: 0 }}
                                                 transition={{ duration: 1.5, delay: 1 }}
                                                 style={{ marginBottom: "40px", textAlign: "center" }}>
                                                 <p style={{ fontSize: "14px", color: "#6e655f", fontWeight: 400, marginBottom: "16px", fontStyle: "italic" }}>How does this poem resonate with you? What feelings or memories does it evoke?</p>
                                                 <textarea
                                                        value={reflection}
                                                        onChange={(e) => setReflection(e.target.value)}
                                                        placeholder="Write your reflection here..."
                                                        style={{
                                                               width: "100%",
                                                               maxWidth: "400px",
                                                               height: "80px",
                                                               padding: "12px",
                                                               borderRadius: "8px",
                                                               border: "1px solid rgba(120,105,90,0.3)",
                                                               background: "rgba(255,255,255,0.7)",
                                                               backdropFilter: "blur(4px)",
                                                               fontSize: "14px",
                                                               color: "#4b4540",
                                                               fontFamily: "inherit",
                                                               resize: "vertical",
                                                               outline: "none",
                                                        }}
                                                 />
                                          </motion.div>
                                   )}
                            </AnimatePresence>

                            {/* Reset button */}
                            <AnimatePresence>
                                   {poemEnDone && (
                                          <motion.button
                                                 initial={{ opacity: 0 }}
                                                 animate={{ opacity: 1 }}
                                                 transition={{ duration: 1, delay: 1.2 }}
                                                 onClick={onReset}
                                                 whileHover={{ scale: 1.04 }}
                                                 whileTap={{ scale: 0.97 }}
                                                 style={{ fontSize: "12px", color: "#5a4f48", letterSpacing: "0.25em", textTransform: "uppercase", border: "1.5px solid rgba(120,105,90,0.55)", padding: "13px 36px", borderRadius: "999px", background: "rgba(255,255,255,0.55)", backdropFilter: "blur(6px)", cursor: "pointer", transition: "all 0.3s ease", fontWeight: 500, boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
                                                 Begin Again
                                          </motion.button>
                                   )}
                            </AnimatePresence>
                     </div>
              </motion.div>
       );
}

// ──────────────────────────────────────────────
// Main App
// ──────────────────────────────────────────────
export default function App() {
       const [selectedNature, setSelectedNature] = useState(null);
       const [selectedEmotion, setSelectedEmotion] = useState(null);
       const [showArtefact, setShowArtefact] = useState(false);
       const [merging, setMerging] = useState(false);

       useEffect(() => {
              applyBg(selectedEmotion);
       }, [selectedEmotion]);

       useEffect(() => {
              if (selectedNature && selectedEmotion && !showArtefact && !merging) {
                     const t = setTimeout(() => {
                            setMerging(true);
                            setTimeout(() => {
                                   setShowArtefact(true);
                                   setMerging(false);
                            }, 800);
                     }, 300);
                     return () => clearTimeout(t);
              }
       }, [selectedNature, selectedEmotion, showArtefact, merging]);

       function handleReset() {
              setShowArtefact(false);
              setSelectedNature(null);
              setSelectedEmotion(null);
              applyBg(null);
       }

       return (
              <div style={{ position: "relative", minHeight: "100vh", zIndex: 10 }}>
                     <AnimatePresence mode="wait">
                            {showArtefact ? (
                                   <Artefact
                                          key="artefact"
                                          nature={selectedNature}
                                          emotion={selectedEmotion}
                                          onReset={handleReset}
                                   />
                            ) : (
                                   <motion.div
                                          key="selector"
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: merging ? 0 : 1 }}
                                          exit={{ opacity: 0 }}
                                          transition={{ duration: 0.7 }}
                                          style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
                                          {/* Header */}
                                          <header style={{ textAlign: "center", paddingTop: "56px", paddingBottom: "32px", padding: "56px 24px 32px" }}>
                                                 <motion.p
                                                        initial={{ opacity: 0, y: -10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ delay: 0.1 }}
                                                        style={{ fontSize: "13px", letterSpacing: "0.35em", textTransform: "uppercase", color: "#5a5048", marginBottom: "14px", fontWeight: 600 }}>
                                                        興 · The Xing Generator
                                                 </motion.p>
                                                 <motion.h1
                                                        initial={{ opacity: 0, y: -8 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ delay: 0.2 }}
                                                        style={{ fontFamily: "'Noto Serif SC', serif", fontSize: "60px", fontWeight: 500, color: "#3a3028", margin: "0 0 8px", letterSpacing: "0.06em" }}>
                                                        詩經
                                                 </motion.h1>
                                                 <motion.p
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        transition={{ delay: 0.4 }}
                                                        style={{ color: "#6e655f", fontWeight: 400, fontSize: "16px", maxWidth: "360px", margin: "0 auto", lineHeight: 1.7 }}>
                                                        Choose a nature image, then an inner state. The poem will find the bridge between them.
                                                 </motion.p>
                                          </header>

                                          {/* Status bar */}
                                          <motion.div
                                                 initial={{ opacity: 0 }}
                                                 animate={{ opacity: 1 }}
                                                 transition={{ delay: 0.6 }}
                                                 style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", marginBottom: "24px", padding: "0 24px" }}>
                                                 <span style={{ fontSize: "13px", letterSpacing: "0.15em", textTransform: "uppercase", color: selectedNature ? "#3a3028" : "#a8a098", transition: "color 0.5s ease", fontWeight: 500 }}>{selectedNature ? `✓ ${selectedNature.nameEn}` : "① Nature"}</span>
                                                 <span style={{ color: "#ddd5cc" }}>—</span>
                                                 <span style={{ fontSize: "13px", letterSpacing: "0.15em", textTransform: "uppercase", color: selectedEmotion ? "#3a3028" : "#a8a098", transition: "color 0.5s ease", fontWeight: 500 }}>{selectedEmotion ? `✓ ${selectedEmotion.labelEn}` : "② Feeling"}</span>
                                          </motion.div>

                                          {/* Two-column layout */}
                                          <div style={{ flex: 1, display: "flex", flexWrap: "wrap", gap: "0", maxWidth: "960px", margin: "0 auto", width: "100%", padding: "0 16px 48px" }}>
                                                 {/* Left — Nature */}
                                                 <motion.section
                                                        initial={{ opacity: 0, x: -20 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ delay: 0.3 }}
                                                        style={{ flex: "1 1 340px", padding: "0 20px" }}>
                                                        <p style={{ fontFamily: "'Noto Serif SC', serif", textAlign: "center", fontSize: "10px", color: "#b0a89e", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "20px" }}>物象 · The Physical</p>
                                                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: "12px" }}>
                                                               {XING_DATA.nature.map((item) => (
                                                                      <NatureCard
                                                                             key={item.id}
                                                                             item={item}
                                                                             selected={selectedNature?.id === item.id}
                                                                             onClick={() => setSelectedNature(item)}
                                                                      />
                                                               ))}
                                                        </div>
                                                 </motion.section>

                                                 {/* Divider */}
                                                 <div style={{ display: "flex", alignItems: "stretch", justifyContent: "center", padding: "0 8px", minWidth: "1px" }}>
                                                        <div style={{ width: "1px", background: "linear-gradient(to bottom, transparent, #d8d0c8, transparent)", margin: "32px 0" }} />
                                                 </div>

                                                 {/* Right — Emotion */}
                                                 <motion.section
                                                        initial={{ opacity: 0, x: 20 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ delay: 0.3 }}
                                                        style={{ flex: "1 1 300px", padding: "0 20px" }}>
                                                        <p style={{ fontFamily: "'Noto Serif SC', serif", textAlign: "center", fontSize: "10px", color: "#b0a89e", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "20px" }}>情感 · The Internal</p>
                                                        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                                                               {XING_DATA.emotions.map((item) => (
                                                                      <EmotionCard
                                                                             key={item.id}
                                                                             item={item}
                                                                             selected={selectedEmotion?.id === item.id}
                                                                             onClick={() => setSelectedEmotion(item)}
                                                                      />
                                                               ))}
                                                        </div>
                                                 </motion.section>
                                          </div>

                                          {/* Footer */}
                                          <motion.footer
                                                 initial={{ opacity: 0 }}
                                                 animate={{ opacity: 1 }}
                                                 transition={{ delay: 1 }}
                                                 style={{ textAlign: "center", paddingBottom: "32px", fontSize: "12px", color: "#9e948c", letterSpacing: "0.08em", fontWeight: 500 }}>
                                                 《詩經》c. 1046–771 BCE · 興 xīng — to stimulate the imagination through natural imagery
                                          </motion.footer>
                                   </motion.div>
                            )}
                     </AnimatePresence>
              </div>
       );
}
