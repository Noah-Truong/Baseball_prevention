"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Shield, Activity, Menu, X, Phone, Mail, Clock, MapPin, Heart, AlertTriangle, CheckCircle, ArrowRight, TrendingUp, Target, Zap, BookOpen, ChevronRight, ExternalLink, Eye, Dumbbell, BarChart3, ChevronLeft, Users, Calendar } from "lucide-react";
import Image from "next/image";
import heroImg1 from "@/public/yakyu4.jpg";
import heroImg2 from "@/public/yakyu5.jpg";

const NV = "#1a2744", OR = "#e86b2f", WH = "#ffffff";
const useInView = (t = 0.1) => { const r = useRef<HTMLDivElement>(null); const [v, s] = useState(false); useEffect(() => { const e = r.current; if (!e) return; const o = new IntersectionObserver(([x]) => { if (x.isIntersecting) { s(true); o.unobserve(e); } }, { threshold: t }); o.observe(e); return () => o.disconnect(); }, [t]); return [r, v] as const; };
const useCount = (e: number, on: boolean) => { const [v, s] = useState(0); useEffect(() => { if (!on) return; let t = 0; const st = e / 125; const id = setInterval(() => { t += st; if (t >= e) { s(e); clearInterval(id); } else s(Math.floor(t)); }, 16); return () => clearInterval(id); }, [on, e]); return v; };
const Fa = ({ children, d = 0 }: { children: React.ReactNode; d?: number }) => { const [r, v] = useInView(0.06); return <div ref={r} style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(24px)", transition: "all .7s ease " + d + "s" }}>{children}</div>; };
const SH = ({ en, jp, light }: { en: string; jp: string; light?: boolean }) => (<div style={{ marginBottom: 40 }}><div style={{ fontSize: 11, fontWeight: 700, color: OR, letterSpacing: 4 }}>{en}</div><h2 style={{ fontFamily: "'Noto Serif JP',serif", fontSize: "clamp(22px,3.5vw,32px)", fontWeight: 900, color: light ? WH : NV, marginTop: 4 }}>{jp}</h2><div style={{ width: 48, height: 3, background: OR, marginTop: 12, borderRadius: 2 }} /></div>);

function StatsSection() {
  const [ref, vis] = useInView(0.2);
  const stats = [
    { icon: <Heart size={20} />, e: 2500, s: "件以上", l: "改善症例数" },
    { icon: <Clock size={20} />, e: 15, s: "年以上", l: "施術歴" },
    { icon: <MapPin size={20} />, e: 4, s: "店舗", l: "埼玉県内" },
    { icon: <TrendingUp size={20} />, e: 95, s: "%以上", l: "選手復帰率" }
  ];
  
  return (
    <section id="stats" style={{ padding: "64px 0", background: NV + "06" }} ref={ref}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>
        <Fa><SH en="ACHIEVEMENT" jp="数字で見る実績" /></Fa>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 14 }}>
          {stats.map((st, i) => (
            <StatCard key={i} st={st} i={i} vis={vis} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ st, i, vis }: { st: { icon: React.ReactNode; e: number; s: string; l: string }; i: number; vis: boolean }) {
  const c = useCount(st.e, vis);
  return (
    <Fa d={i * 0.08}>
      <div style={{ background: WH, border: "1px solid " + NV + "15", borderRadius: 8, padding: "28px 20px", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, paddingBottom: 14, marginBottom: 14, borderBottom: "2px solid " + OR }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: OR + "15", color: OR, display: "flex", alignItems: "center", justifyContent: "center" }}>{st.icon}</div>
          <span style={{ fontSize: 13, fontWeight: 600, color: NV, opacity: .6 }}>{st.l}</span>
        </div>
        <div style={{ fontFamily: "'Noto Serif JP',serif", fontSize: 36, fontWeight: 900, color: NV }}>{c.toLocaleString()}<span style={{ fontSize: 14, color: OR }}>{st.s}</span></div>
      </div>
    </Fa>
  );
}

export default function App() {
  const [mo, setMo] = useState(false);
  const [tab, setTab] = useState(0);
  const [sl, setSl] = useState(0);
  const [fm, setFm] = useState({ n: "", e: "", p: "", m: "" });
  const go = useCallback((id: string) => { setMo(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); }, []);
  useEffect(() => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;800&family=Noto+Serif+JP:wght@700;900&display=swap"; document.head.appendChild(l); }, []);
  useEffect(() => { const id = setInterval(() => setSl(p => (p + 1) % 3), 5000); return () => clearInterval(id); }, []);

  const NAV = [{ l: "実績", id: "stats" }, { l: "障害予防", id: "prev" }, { l: "年代別", id: "guide" }, { l: "セルフケア", id: "self" }, { l: "症例", id: "cases" }, { l: "相談", id: "contact" }];
  const nvA = NV + "cc", nvB = NV + "18", nvC = NV + "08";

  const heroSlides = [
    { t: "2026年度 野球障害予防プログラム", s: "選手の未来を守る専門的アプローチ", img: heroImg1 },
    { t: "野球教室 開催予定", s: "プロ野球選手と学ぶ正しいフォーム", img: heroImg2 },
    { t: "保護者・指導者向け 無料セミナー", s: "成長期のケガを防ぐために", img: heroImg1 }
  ];

  return (
    <div style={{ fontFamily: "'Noto Sans JP',sans-serif", color: NV, background: WH }}>

      {/* TOPBAR */}
      <div style={{ background: NV, color: WH, fontSize: 11, padding: "6px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ opacity: .65 }}>野球障害予防の専門情報サイト ｜ 埼玉県内4院展開</span>
          <button onClick={() => go("contact")} style={{ background: OR, color: WH, border: "none", padding: "4px 14px", borderRadius: 4, fontSize: 11, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}><Phone size={11} />お問い合わせ</button>
        </div>
      </div>

      {/* HEADER */}
      <header style={{ background: WH, borderBottom: "3px solid " + OR, position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 8px " + nvC }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div onClick={() => go("hero")} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
            <div style={{ display: "flex", gap: 1, background: NV, borderRadius: 6, padding: "5px 9px" }}>
              <span style={{ fontFamily: "'Noto Serif JP',serif", fontSize: 17, fontWeight: 900, color: WH }}>B</span>
              <span style={{ fontFamily: "'Noto Serif JP',serif", fontSize: 17, fontWeight: 900, color: OR }}>P</span>
            </div>
            <div>
              <div style={{ fontFamily: "'Noto Serif JP',serif", fontSize: 15, fontWeight: 700, color: NV, lineHeight: 1.2 }}>野球障害予防ラボ</div>
              <div style={{ fontSize: 8, color: NV, opacity: .45, letterSpacing: 2 }}>BASEBALL PREVENTION LAB</div>
            </div>
          </div>
          <nav style={{ display: "flex", gap: 2 }} className="dnav">{NAV.map(n => <button key={n.id} onClick={() => go(n.id)} style={{ background: "none", border: "none", fontSize: 13, color: NV, padding: "8px 12px", cursor: "pointer", borderRadius: 4, fontWeight: 500 }}>{n.l}</button>)}</nav>
          <button className="mbtn" onClick={() => setMo(!mo)} style={{ background: "none", border: "none", color: NV, cursor: "pointer", display: "none" }}>{mo ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
        {mo && <div style={{ padding: "8px 20px 16px", borderTop: "1px solid " + NV + "10" }}>{NAV.map(n => <button key={n.id} onClick={() => go(n.id)} style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", fontSize: 15, padding: "12px 0", borderBottom: "1px solid " + NV + "08", cursor: "pointer", color: NV }}>{n.l}</button>)}</div>}
      </header>

      {/* HERO SLIDER */}
      <section id="hero" style={{ background: NV + "06" }}>
        <div style={{ position: "relative", height: "clamp(420px, 56vw, 600px)", overflow: "hidden" }}>
          {heroSlides.map((b, i) => (
            <div key={i} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", opacity: sl === i ? 1 : 0, transition: "opacity .8s", pointerEvents: sl === i ? "auto" : "none" }}>
              <Image src={b.img} alt="" fill style={{ objectFit: "cover", objectPosition: "center" }} priority={i === 0} />
              <div style={{ position: "relative", maxWidth: 1100, margin: "0 auto", padding: "0 40px", width: "100%", zIndex: 1 }}>
                <h2 style={{ fontFamily: "'Noto Serif JP',serif", fontSize: "clamp(24px,4vw,40px)", color: WH, fontWeight: 900, marginBottom: 12, textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>{b.t}</h2>
                <p style={{ fontSize: "clamp(14px,2vw,18px)", color: WH, opacity: .95, marginBottom: 24, textShadow: "0 1px 6px rgba(0,0,0,0.5)" }}>{b.s}</p>
                <button onClick={() => go("contact")} style={{ background: WH, color: NV, border: "none", padding: "12px 28px", borderRadius: 6, fontSize: 14, fontWeight: 700, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6 }}>詳しく見る <ArrowRight size={15} /></button>
              </div>
            </div>
          ))}
          <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8, zIndex: 2 }}>
            {[0, 1, 2].map(i => <button key={i} onClick={() => setSl(i)} style={{ width: 10, height: 10, borderRadius: "50%", border: "2px solid " + WH, background: sl === i ? WH : "transparent", cursor: "pointer", padding: 0 }} />)}
          </div>
          <button onClick={() => setSl(p => (p + 2) % 3)} style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", background: WH + "30", border: "none", color: WH, width: 40, height: 40, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 }}><ChevronLeft size={20} /></button>
          <button onClick={() => setSl(p => (p + 1) % 3)} style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", background: WH + "30", border: "none", color: WH, width: 40, height: 40, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 }}><ChevronRight size={20} /></button>
        </div>
        <div style={{ maxWidth: 1100, margin: "16px auto 0", padding: "0 20px 32px", position: "relative", zIndex: 3, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 10 }}>
          {[{ icon: <Shield size={18} />, t: "障害予防", s: "専門情報を発信", id: "prev" }, { icon: <Users size={18} />, t: "保護者向け", s: "正しい知識の啓蒙", id: "parents" }, { icon: <BookOpen size={18} />, t: "コラム", s: "最新記事を公開中", id: "blog" }, { icon: <Calendar size={18} />, t: "無料相談", s: "お気軽にどうぞ", id: "contact" }].map((b, i) => (
            <div key={i} onClick={() => go(b.id)} style={{ background: WH, border: "1px solid " + NV + "15", borderRadius: 8, padding: 14, display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: OR + "15", color: OR, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{b.icon}</div>
              <div style={{ flex: 1 }}><strong style={{ display: "block", fontSize: 12, color: NV }}>{b.t}</strong><span style={{ fontSize: 10, color: NV, opacity: .5 }}>{b.s}</span></div>
              <ChevronRight size={14} color={NV + "30"} />
            </div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <StatsSection />

      {/* PREVENTION */}
      <section id="prev" style={{ padding: "64px 0", background: WH }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>
          <Fa><SH en="PREVENTION" jp="投球障害の種類と予防法" /></Fa>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 18 }}>
            {[{ icon: <Target size={22} />, t: "野球肩", sub: "インピンジメント症候群", desc: "肩関節内で腱板が骨に挟まれて炎症を起こす障害。投球時に痛みを感じます。", tips: ["十分なウォームアップ", "肩甲骨の可動域トレーニング", "投球数の適切な管理"] },
              { icon: <Zap size={22} />, t: "野球肘", sub: "内側側副靭帯損傷", desc: "肘内側の靭帯が繰り返し引き伸ばされて損傷。放置すると手術が必要に。", tips: ["正しい投球フォーム", "変化球の制限", "前腕筋群の強化"] },
              { icon: <AlertTriangle size={22} />, t: "リトルリーガーズショルダー", sub: "上腕骨近位骨端線離開", desc: "成長期の選手に特有。成長軟骨が投球負荷で離開します。", tips: ["投球数制限の徹底", "痛みを感じたら即休養", "定期的な医療機関受診"] }
            ].map((inj, i) => (
              <Fa key={i} d={i * 0.1}><div style={{ background: WH, border: "1px solid " + NV + "15", borderRadius: 8, padding: 28 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: 16, marginBottom: 16, borderLeft: "4px solid " + OR, paddingLeft: 14 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 10, background: OR + "15", color: OR, display: "flex", alignItems: "center", justifyContent: "center" }}>{inj.icon}</div>
                  <div><h3 style={{ fontFamily: "'Noto Serif JP',serif", fontSize: 18, fontWeight: 900, color: NV }}>{inj.t}</h3><span style={{ fontSize: 11, fontWeight: 700, color: OR }}>{inj.sub}</span></div>
                </div>
                <p style={{ fontSize: 13, color: NV, opacity: .6, lineHeight: 1.8, marginBottom: 18 }}>{inj.desc}</p>
                <div style={{ background: NV + "06", borderRadius: 6, padding: 16 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: NV, letterSpacing: 1, marginBottom: 10 }}>予防ポイント</div>
                  {inj.tips.map((tip, j) => <div key={j} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: NV, opacity: .65, marginBottom: 6 }}><CheckCircle size={13} color={OR} />{tip}</div>)}
                </div>
              </div></Fa>
            ))}
          </div>
        </div>
      </section>

      {/* AGE GUIDE */}
      <section id="guide" style={{ padding: "80px 0", background: NV, color: WH, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -60, right: -60, width: 260, height: 260, borderRadius: "50%", background: OR + "08" }} />
        <div style={{ position: "absolute", bottom: -40, left: -40, width: 180, height: 180, borderRadius: "50%", background: OR + "06" }} />
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px", position: "relative", zIndex: 1 }}>
          <Fa><SH en="AGE GUIDE" jp="年代別ガイド" light /></Fa>
          <Fa d={0.1}><div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 40, maxWidth: 700, margin: "0 auto 40px" }}>
            {[{ l: "小学生", age: "6-12歳", icon: <Shield size={22} /> }, { l: "中学生", age: "13-15歳", icon: <TrendingUp size={22} /> }, { l: "高校生", age: "16-18歳", icon: <Target size={22} /> }, { l: "社会人", age: "19歳〜", icon: <Activity size={22} /> }].map((item, i) => (
              <button key={i} onClick={() => setTab(i)} style={{
                padding: "16px 8px", borderRadius: 12,
                border: tab === i ? "2px solid " + OR : "1px solid " + WH + "15",
                background: tab === i ? OR + "18" : WH + "04",
                color: WH, fontSize: 13, fontWeight: 700, cursor: "pointer",
                transition: "all .3s ease", transform: tab === i ? "scale(1.04)" : "scale(1)",
                display: "flex", flexDirection: "column", alignItems: "center", gap: 6
              }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: tab === i ? OR + "25" : WH + "08", color: tab === i ? OR : WH + "50", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .3s ease" }}>{item.icon}</div>
                <span style={{ fontSize: 14, fontWeight: 800 }}>{item.l}</span>
                <span style={{ fontSize: 10, opacity: .5, fontWeight: 400 }}>{item.age}</span>
              </button>
            ))}
          </div></Fa>
          <Fa d={0.15}>{(() => {
            const tabIcons = [<Shield key={0} size={24} />, <TrendingUp key={1} size={24} />, <Target key={2} size={24} />, <Activity key={3} size={24} />];
            const levels = [1, 2, 3, 2];
            const tabs = [
              { t: "成長期の体を守る", p: "1日50球", pw: "週200球以内", int: "楽しさ重視", w: ["投球後の肩・肘の痛み", "フォームの乱れ", "無理して投げたがる"], a: "勝利よりも成長を最優先にしましょう。骨や軟骨がまだ未成熟な時期です。" },
              { t: "投球数管理が最重要", p: "1日75球", pw: "週350球以内", int: "基礎体力定着", w: ["肘の内側の腫れ", "球速の低下", "回復が遅い"], a: "ストレートを中心にフォーム完成度を高めることが重要です。" },
              { t: "パフォーマンスと予防の両立", p: "1日100球", pw: "週500球以内", int: "専門トレーニング", w: ["慢性的な張り", "フォーム崩れ", "栄養・睡眠不足"], a: "計画的なコンディショニングとリカバリーの習慣化が鍵です。" },
              { t: "コンディショニング重視", p: "自己管理", pw: "体調に応じて調整", int: "維持・メンテナンス", w: ["ケガの再発", "ウォームアップ不足", "肩こりとの関連"], a: "セルフケアの習慣が長く野球を楽しむ秘訣です。" },
            ]; const t = tabs[tab];
            return (
              <div style={{ maxWidth: 900, margin: "0 auto" }}>
                {/* Title area */}
                <div style={{ textAlign: "center", marginBottom: 32 }}>
                  <div style={{ width: 56, height: 56, borderRadius: 14, background: OR + "20", color: OR, display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 8 }}>{tabIcons[tab]}</div>
                  <h3 style={{ fontFamily: "'Noto Serif JP',serif", fontSize: "clamp(22px,3.5vw,28px)", fontWeight: 900, color: WH, marginBottom: 8 }}>{t.t}</h3>
                  <div style={{ display: "inline-block", background: OR + "20", border: "1px solid " + OR + "40", borderRadius: 20, padding: "6px 20px", fontSize: 12, fontWeight: 700, color: OR }}>トレーニング強度：{t.int}</div>
                </div>

                {/* Main cards grid */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16, marginBottom: 20 }}>
                  {/* Pitch count card */}
                  <div style={{ background: WH + "08", border: "1px solid " + WH + "12", borderRadius: 14, padding: 24 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: OR + "20", color: OR, display: "flex", alignItems: "center", justifyContent: "center" }}><BarChart3 size={20} /></div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: OR, letterSpacing: 1 }}>投球数の目安</div>
                    </div>
                    <div style={{ fontSize: 28, fontWeight: 900, color: WH, fontFamily: "'Noto Serif JP',serif", marginBottom: 4 }}>{t.p}</div>
                    <div style={{ fontSize: 13, color: WH, opacity: .5 }}>{t.pw}</div>
                    <div style={{ marginTop: 16, display: "flex", gap: 4 }}>
                      {[1,2,3,4,5].map(n => <div key={n} style={{ flex: 1, height: 6, borderRadius: 3, background: n <= levels[tab] ? OR : WH + "12", transition: "background .4s" }} />)}
                    </div>
                    <div style={{ fontSize: 10, color: WH, opacity: .35, marginTop: 6, textAlign: "right" }}>負荷レベル</div>
                  </div>

                  {/* Warning card */}
                  <div style={{ background: WH + "08", border: "1px solid " + WH + "12", borderRadius: 14, padding: 24 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: OR + "20", color: OR, display: "flex", alignItems: "center", justifyContent: "center" }}><AlertTriangle size={20} /></div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: OR, letterSpacing: 1 }}>注意すべき症状</div>
                    </div>
                    {t.w.map((w, j) => (
                      <div key={j} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12, padding: "10px 14px", background: WH + "05", border: "1px solid " + WH + "10", borderRadius: 8 }}>
                        <div style={{ width: 22, height: 22, borderRadius: 6, background: OR + "20", color: OR, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, flexShrink: 0 }}>{j + 1}</div>
                        <span style={{ fontSize: 13, color: WH, opacity: .7 }}>{w}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Advice card */}
                <div style={{ background: OR + "12", border: "1px solid " + OR + "30", borderRadius: 14, padding: "22px 28px", display: "flex", alignItems: "flex-start", gap: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: OR + "20", color: OR, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}><BookOpen size={20} /></div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: OR, marginBottom: 6, letterSpacing: 1 }}>専門家からのアドバイス</div>
                    <p style={{ fontSize: 15, color: WH, opacity: .8, lineHeight: 1.9, margin: 0 }}>{t.a}</p>
                  </div>
                </div>
              </div>
            );
          })()}</Fa>
        </div>
      </section>

      {/* SELFCARE */}
      <section id="self" style={{ padding: "64px 0", background: NV + "06" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>
          <Fa><SH en="SELF CARE" jp="セルフケア・ストレッチ" /></Fa>
          <Fa d={0.05}><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 24 }}>
            <div style={{ borderRadius: 10, overflow: "hidden", position: "relative", height: 200 }}><Image src={heroImg1} alt="バッティング練習" fill style={{ objectFit: "cover" }} /></div>
            <div style={{ borderRadius: 10, overflow: "hidden", position: "relative", height: 200 }}><Image src={heroImg2} alt="スライディング練習" fill style={{ objectFit: "cover" }} /></div>
          </div></Fa>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 14 }}>
            {[{ t: "肩甲骨ストレッチ", icon: <Activity size={18} />, time: "30秒 x 3セット", steps: ["両腕を前に伸ばし手を組む", "背中を丸めて肩甲骨を広げる", "30秒キープし戻す"] },
              { t: "前腕ストレッチ", icon: <Zap size={18} />, time: "20秒 x 左右3セット", steps: ["片腕を伸ばし手のひらを上に", "指先を手前に引く", "20秒キープ"] },
              { t: "体幹トレーニング", icon: <Dumbbell size={18} />, time: "30秒 x 3セット", steps: ["肘とつま先で体を支える", "一直線をキープ", "30秒間維持"] },
              { t: "股関節ストレッチ", icon: <Target size={18} />, time: "30秒 x 左右2セット", steps: ["片膝を立て前方に荷重", "股関節前面の伸びを感じる", "30秒キープ"] }
            ].map((s, i) => (
              <Fa key={i} d={i * 0.08}><div style={{ background: WH, border: "1px solid " + NV + "15", borderRadius: 8, padding: 22 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: OR, color: WH, display: "flex", alignItems: "center", justifyContent: "center" }}>{s.icon}</div>
                  <div><strong style={{ fontSize: 13, color: NV, display: "block" }}>{s.t}</strong><span style={{ fontSize: 11, color: OR }}>{s.time}</span></div>
                </div>
                {s.steps.map((st, j) => <div key={j} style={{ display: "flex", gap: 8, fontSize: 13, color: NV, opacity: .6, marginBottom: 8, alignItems: "flex-start" }}>
                  <span style={{ width: 20, height: 20, borderRadius: "50%", background: NV + "08", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: NV, flexShrink: 0 }}>{j + 1}</span>{st}
                </div>)}
              </div></Fa>
            ))}
          </div>
        </div>
      </section>

      {/* PARENTS */}
      <section id="parents" style={{ padding: "64px 0", background: WH }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>
          <Fa><SH en="FOR PARENTS & COACHES" jp="保護者・指導者の方へ" /></Fa>
          <Fa d={0.05}><div style={{ borderRadius: 12, overflow: "hidden", marginBottom: 24, position: "relative", height: 260 }}>
            <Image src={heroImg2} alt="全力でプレーする少年野球選手" fill style={{ objectFit: "cover", objectPosition: "center 30%" }} />
          </div></Fa>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 20 }}>
            <Fa d={0.1}><div style={{ background: WH, border: "2px solid " + OR + "40", borderRadius: 8, padding: 28 }}>
              <h3 style={{ fontFamily: "'Noto Serif JP',serif", fontSize: 17, fontWeight: 700, color: NV, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}><AlertTriangle size={18} color={OR} /> 要注意チェックリスト</h3>
              <p style={{ fontSize: 13, color: NV, opacity: .55, marginBottom: 16, lineHeight: 1.7 }}>以下の症状に一つでも当てはまる場合は早めの受診を。</p>
              {["投球後に肩や肘を押さえる", "球速低下・コントロール悪化", "痛くないと言うが表情が曇る", "フォームが以前と違う", "練習後に腕が上がらない", "朝の肩・肘のこわばり"].map((c, i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: NV, marginBottom: 10, opacity: .7 }}><div style={{ width: 18, height: 18, borderRadius: 4, border: "2px solid " + OR, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: OR, fontWeight: 700, flexShrink: 0 }}>!</div>{c}</div>)}
            </div></Fa>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Fa d={0.15}><div style={{ background: NV + "06", border: "1px solid " + NV + "12", borderRadius: 8, padding: 24 }}>
                <h3 style={{ fontFamily: "'Noto Serif JP',serif", fontSize: 16, fontWeight: 700, color: NV, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}><Eye size={16} color={OR} /> 正しい投球フォーム</h3>
                {["肘が肩ラインより上がりすぎない", "ステップ足がターゲットに向く", "フォロースルーが自然", "体全体を使って投げる"].map((p, i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: NV, opacity: .65, marginBottom: 8 }}><CheckCircle size={13} color={OR} />{p}</div>)}
              </div></Fa>
              <Fa d={0.2}><div style={{ background: NV + "06", border: "1px solid " + NV + "12", borderRadius: 8, padding: 24 }}>
                <h3 style={{ fontFamily: "'Noto Serif JP',serif", fontSize: 16, fontWeight: 700, color: NV, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}><Shield size={16} color={OR} /> オーバートレーニング防止</h3>
                {["連投は最大2日、3日目は休養", "試合後2日間の投球禁止", "年間2-3ヶ月のオフ期間", "痛みがあれば絶対投げさせない"].map((p, i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: NV, opacity: .65, marginBottom: 8 }}><CheckCircle size={13} color={OR} />{p}</div>)}
              </div></Fa>
            </div>
          </div>
        </div>
      </section>

      {/* CASES */}
      <section id="cases" style={{ padding: "64px 0", background: NV + "06" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>
          <Fa><SH en="CASE STUDY" jp="改善症例紹介" /></Fa>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[{ ini: "T.K", age: "14歳 ピッチャー", sym: "野球肘（内側側副靭帯損傷）", res: "3ヶ月で完全復帰。球速向上、大会でエースとして完投。" },
              { ini: "S.M", age: "16歳 投手/外野", sym: "インピンジメント症候群", res: "2.5ヶ月で復帰。予選大会に間に合い県ベスト8に貢献。" },
              { ini: "R.H", age: "11歳 ピッチャー", sym: "リトルリーガーズショルダー", res: "4ヶ月で完全復帰。再発なくシーズン完走。" },
            ].map((c, i) => (
              <Fa key={i} d={i * 0.06}><div style={{ background: WH, border: "1px solid " + NV + "15", borderRadius: 8, padding: 22, display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 140 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 8, background: NV, color: OR, fontFamily: "'Noto Serif JP',serif", fontWeight: 900, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>{c.ini}</div>
                  <strong style={{ fontSize: 13, color: NV }}>{c.age}</strong>
                </div>
                <div style={{ display: "inline-block", background: OR + "15", color: OR, fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 4 }}>{c.sym}</div>
                <div style={{ flex: 1, fontSize: 13, color: NV, opacity: .6, lineHeight: 1.7, minWidth: 200 }}>{c.res}</div>
                <div style={{ background: OR + "15", color: OR, fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 4 }}>完全復帰</div>
              </div></Fa>
            ))}
          </div>
          <p style={{ fontSize: 11, color: NV, opacity: .35, marginTop: 12 }}>※プライバシー保護のため、イニシャル表記としています</p>
        </div>
      </section>

      {/* VISION */}
      <section id="vision" style={{ position: "relative", padding: "64px 0", background: NV, color: WH, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.15 }}>
          <Image src={heroImg1} alt="" fill style={{ objectFit: "cover", objectPosition: "center" }} />
        </div>
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 20px", position: "relative", zIndex: 1 }}>
          <Fa><SH en="VISION" jp="地域の野球少年を守りたい" light /></Fa>
          {[{ y: "2024-25", t: "専門サイト開設", d: "SEO対策で質の高いコンテンツを継続発信。", done: true },
            { y: "2025-26", t: "野球教室・予防検診", d: "プロ選手との連携。少年チームへ無料検診。", done: true },
            { y: "2026-27", t: "メディア掲載", d: "地元メディアへの掲載で認知拡大。", done: false },
            { y: "2028-", t: "ネーミングライツ獲得", d: "市営球場から理念を発信。", done: false },
          ].map((it, i) => (
            <Fa key={i} d={i * 0.08}><div style={{ display: "flex", gap: 18, marginBottom: 16 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 32, flexShrink: 0 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: it.done ? OR : "transparent", border: it.done ? "none" : "2px solid " + WH + "20", display: "flex", alignItems: "center", justifyContent: "center", color: WH }}>{it.done && <CheckCircle size={14} />}</div>
                {i < 3 && <div style={{ width: 2, flex: 1, background: WH + "10" }} />}
              </div>
              <div style={{ background: WH + "06", border: "1px solid " + WH + "08", borderRadius: 8, padding: 20, flex: 1 }}>
                <span style={{ color: OR, fontSize: 12, fontWeight: 700 }}>{it.y}</span>
                <h4 style={{ fontFamily: "'Noto Serif JP',serif", fontSize: 16, fontWeight: 700, margin: "6px 0", color: WH }}>{it.t}</h4>
                <p style={{ fontSize: 13, color: WH, opacity: .45, lineHeight: 1.7 }}>{it.d}</p>
              </div>
            </div></Fa>
          ))}
        </div>
      </section>

      {/* BLOG */}
      <section id="blog" style={{ padding: "64px 0", background: WH }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>
          <Fa><SH en="BLOG & COLUMN" jp="最新コラム" /></Fa>
          <div style={{ borderTop: "2px solid " + NV }}>
            {[{ d: "2026.01.15", cat: "投球管理", t: "投球数の目安とは？年代別ガイドライン完全版" },
              { d: "2026.01.08", cat: "セルフケア", t: "野球肩を防ぐ！肩甲骨トレーニング5選" },
              { d: "2025.12.28", cat: "保護者向け", t: "成長期の野球少年が気をつけるべき3つのサイン" }
            ].map((a, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: "1px solid " + NV + "12", cursor: "pointer" }}>
                <span style={{ fontSize: 13, color: NV, opacity: .45, width: 90, flexShrink: 0 }}>{a.d}</span>
                <span style={{ fontSize: 10, color: WH, background: OR, padding: "2px 10px", borderRadius: 3, fontWeight: 700, flexShrink: 0 }}>{a.cat}</span>
                <span style={{ fontSize: 14, color: NV, fontWeight: 500 }}>{a.t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "64px 0", background: NV + "06" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>
          <Fa><SH en="CONTACT" jp="お問い合わせ" /></Fa>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 32 }}>
            <Fa d={0.05}><div>
              {[{ n: "n", l: "お名前", t: "text", p: "山田 太郎" }, { n: "e", l: "メールアドレス", t: "email", p: "example@email.com" }, { n: "p", l: "お電話番号", t: "tel", p: "090-1234-5678" }].map(f => <div key={f.n} style={{ marginBottom: 14 }}><label style={{ display: "block", fontSize: 12, fontWeight: 600, color: NV, opacity: .55, marginBottom: 6 }}>{f.l}</label><input type={f.t} placeholder={f.p} value={fm[f.n as keyof typeof fm]} onChange={e => setFm(p => ({ ...p, [f.n]: e.target.value }))} style={{ width: "100%", padding: "12px 14px", border: "1px solid " + NV + "20", borderRadius: 6, fontSize: 14, outline: "none", boxSizing: "border-box", color: NV }} /></div>)}
              <div style={{ marginBottom: 14 }}><label style={{ display: "block", fontSize: 12, fontWeight: 600, color: NV, opacity: .55, marginBottom: 6 }}>お問い合わせ内容</label><textarea rows={4} placeholder="お気軽にご記入ください" value={fm.m} onChange={e => setFm(p => ({ ...p, m: e.target.value }))} style={{ width: "100%", padding: "12px 14px", border: "1px solid " + NV + "20", borderRadius: 6, fontSize: 14, fontFamily: "inherit", outline: "none", resize: "vertical", boxSizing: "border-box", color: NV }} /></div>
              <button onClick={() => alert("送信完了（デモ）")} style={{ width: "100%", padding: 14, background: OR, color: WH, border: "none", borderRadius: 6, fontSize: 15, fontWeight: 700, cursor: "pointer" }}>送信する</button>
            </div></Fa>
            <Fa d={0.1}><div style={{ background: WH, border: "1px solid " + NV + "15", borderRadius: 8, padding: 28 }}>
              <h4 style={{ fontFamily: "'Noto Serif JP',serif", fontSize: 16, fontWeight: 700, color: NV, marginBottom: 24 }}>お問い合わせ方法</h4>
              {[{ icon: <Phone size={16} />, l: "お電話", v: "048-123-4567" }, { icon: <Mail size={16} />, l: "メール", v: "info@baseball-prevention.jp" }, { icon: <Clock size={16} />, l: "営業時間", v: "9:00 - 20:00（日祝休み）" }].map((c, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 8, background: OR + "15", color: OR, display: "flex", alignItems: "center", justifyContent: "center" }}>{c.icon}</div>
                  <div><span style={{ display: "block", fontSize: 11, color: NV, opacity: .45 }}>{c.l}</span><strong style={{ fontSize: 14, color: NV }}>{c.v}</strong></div>
                </div>
              ))}
            </div></Fa>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: NV, color: WH, padding: "48px 0 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 36, paddingBottom: 32, borderBottom: "1px solid " + WH + "08" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <div style={{ display: "flex", gap: 1, background: WH + "10", borderRadius: 5, padding: "4px 8px" }}><span style={{ fontFamily: "'Noto Serif JP',serif", fontSize: 15, fontWeight: 900, color: WH }}>B</span><span style={{ fontFamily: "'Noto Serif JP',serif", fontSize: 15, fontWeight: 900, color: OR }}>P</span></div>
                <span style={{ fontFamily: "'Noto Serif JP',serif", fontWeight: 700, fontSize: 14 }}>野球障害予防ラボ</span>
              </div>
              <p style={{ fontSize: 12, lineHeight: 1.8, opacity: .4 }}>埼玉県の整骨院グループが運営する野球障害予防の専門情報サイトです。</p>
            </div>
            <div>
              <h4 style={{ fontSize: 12, fontWeight: 700, marginBottom: 14, letterSpacing: 1 }}>院一覧</h4>
              {[["さいたま本院", "大宮区桜木町1-2-3"], ["川越院", "脇田本町4-5-6"], ["所沢院", "日吉町7-8-9"], ["春日部院", "中央1-10-11"]].map(([n, a], i) => <div key={i} style={{ marginBottom: 10 }}><strong style={{ display: "block", fontSize: 13, opacity: .65 }}>{n}</strong><span style={{ fontSize: 11, opacity: .35 }}>{a}</span></div>)}
            </div>
            <div>
              <h4 style={{ fontSize: 12, fontWeight: 700, marginBottom: 14, letterSpacing: 1 }}>サイトマップ</h4>
              {["ホーム", "実績", "障害予防", "年代別ガイド", "セルフケア", "症例", "ビジョン", "コラム", "お問い合わせ"].map((l, i) => <div key={i} style={{ fontSize: 12, marginBottom: 8, opacity: .4, cursor: "pointer" }}>{l}</div>)}
            </div>
          </div>
          <div style={{ padding: "20px 0", textAlign: "center", fontSize: 11, opacity: .2 }}>Copyright 2026 野球障害予防専門サイト All Rights Reserved.</div>
        </div>
      </footer>

      <style>{`@media(max-width:900px){.dnav{display:none!important}.mbtn{display:block!important}}@media(min-width:901px){.mbtn{display:none!important}}*{box-sizing:border-box}::selection{background:${OR}40}`}</style>
    </div>
  );
}
