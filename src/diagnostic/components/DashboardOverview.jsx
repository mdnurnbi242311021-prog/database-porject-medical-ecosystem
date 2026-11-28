import React, { useState } from "react";
import {
  Users, Clock, FlaskConical, CheckCircle2, FileText, Send, Plus, Search,
  QrCode, TestTube, Droplet, UploadCloud, PhoneCall, CreditCard,
  AlertTriangle, TrendingUp, ArrowRight, Activity, Zap, Star, BarChart3
} from "lucide-react";
import { useEcosystem } from "../../context/EcosystemContext";

export default function DashboardOverview({
  onNavigate = () => {},
  onSelectTab = () => {},
  onOpenNewBill = () => {},
  onOpenQRScan = () => {},
  onOpenQRScanner = () => {},
  onOpenContactDoctor = () => {},
  onOpenAI = () => {},
}) {
  const { testRequests = [], samples = [], invoices = [], diagnosticCenter } = useEcosystem();

  const handleNav = (tab) => {
    if (typeof onNavigate === "function") onNavigate(tab);
    else if (typeof onSelectTab === "function") onSelectTab(tab);
  };

  const handleQR = typeof onOpenQRScanner === "function" ? onOpenQRScanner : typeof onOpenQRScan === "function" ? onOpenQRScan : () => handleNav("patients");
  const handleContact = typeof onOpenContactDoctor === "function" ? onOpenContactDoctor : () => {};

  const safeTests = (testRequests || []).filter((t) => {
    if (!t || !t.id) return false;
    const id = String(t.id);
    if (id.startsWith("test-") || id.startsWith("mock-") || id.startsWith("t-")) return false;
    if (t.status === "AVAILABLE_FOR_TEST") return false;
    if (diagnosticCenter?.id && t.centerId && t.centerId !== diagnosticCenter.id && t.assignedCenterId && t.assignedCenterId !== diagnosticCenter.id) return false;
    return true;
  });
  const safeSamples = samples || [];
  const pendingRequests = safeTests.filter((t) => t.status === "PENDING" || t.status === "PENDING_CENTER_RESPONSE" || t.status === "SAMPLE_REQUIRED").length;
  const samplesCollected = safeSamples.filter((s) => s.status === "COLLECTED" || s.status === "IN_LAB").length;
  const testsInProcessing = safeTests.filter((t) => t.status === "PROCESSING").length;
  const reportsReady = safeTests.filter((t) => t.status === "AWAITING_VERIFICATION" || t.status === "REPORT_READY").length;
  const reportsPublished = safeTests.filter((t) => t.status === "REPORT_PUBLISHED" || t.status === "COMPLETED").length;
  const acceptedToday = safeTests.filter((t) => t.status === "ACCEPTED").length;
  const totalPatientsToday = new Set([...safeTests.map((t) => t.patientId || t.patientName), ...safeSamples.map((s) => s.patientId || s.patientName)].filter(Boolean)).size;

  const kpis = [
    { title: "আজকের রোগী", sub: "Total Patients Today", count: totalPatientsToday, icon: Users, gradient: "linear-gradient(135deg,#667eea,#764ba2)", shadow: "rgba(102,126,234,0.35)", tab: "patients" },
    { title: "অপেক্ষমান", sub: "Pending Requests", count: pendingRequests, icon: Clock, gradient: "linear-gradient(135deg,#f093fb,#f5576c)", shadow: "rgba(245,87,108,0.3)", tab: "requests" },
    { title: "গৃহীত টেস্ট", sub: "Accepted Today", count: acceptedToday, icon: CheckCircle2, gradient: "linear-gradient(135deg,#4facfe,#00f2fe)", shadow: "rgba(79,172,254,0.3)", tab: "requests" },
    { title: "নমুনা সংগৃহীত", sub: "Samples Collected", count: samplesCollected, icon: Droplet, gradient: "linear-gradient(135deg,#fa709a,#fee140)", shadow: "rgba(250,112,154,0.3)", tab: "samples" },
    { title: "প্রসেসিং চলছে", sub: "In Processing", count: testsInProcessing, icon: FlaskConical, gradient: "linear-gradient(135deg,#a18cd1,#fbc2eb)", shadow: "rgba(161,140,209,0.35)", tab: "processing" },
    { title: "রিপোর্ট রেডি", sub: "Awaiting Verification", count: reportsReady, icon: FileText, gradient: "linear-gradient(135deg,#0891b2,#06b6d4)", shadow: "rgba(8,145,178,0.3)", tab: "report-builder" },
    { title: "প্রকাশিত", sub: "Reports Published", count: reportsPublished, icon: Star, gradient: "linear-gradient(135deg,#11998e,#38ef7d)", shadow: "rgba(17,153,142,0.3)", tab: "reports" },
  ];

  const quickActions = [
    { id: "walkin", emoji: "➕", label: "New Walk-in Test", sub: "নতুন টেস্ট বুকিং", action: () => handleNav("walkin"), gradient: "linear-gradient(135deg,#667eea,#764ba2)", shadow: "rgba(102,126,234,0.3)" },
    { id: "search", emoji: "🔍", label: "Search Patient", sub: "রোগী অনুসন্ধান", action: () => handleNav("patients"), gradient: "linear-gradient(135deg,#f093fb,#f5576c)", shadow: "rgba(245,87,108,0.25)" },
    { id: "qr", emoji: "📷", label: "Scan Healthcare QR", sub: "QR কোড স্ক্যান", action: handleQR, gradient: "linear-gradient(135deg,#4facfe,#00f2fe)", shadow: "rgba(79,172,254,0.25)" },
    { id: "requests", emoji: "🧪", label: "Accept Test Request", sub: "অর্ডার অনুমোদন", action: () => handleNav("requests"), gradient: "linear-gradient(135deg,#43e97b,#38f9d7)", shadow: "rgba(67,233,123,0.25)" },
    { id: "samples", emoji: "🩸", label: "Record Sample", sub: "নমুনা সংগ্রহ এন্ট্রি", action: () => handleNav("samples"), gradient: "linear-gradient(135deg,#fa709a,#fee140)", shadow: "rgba(250,112,154,0.25)" },
    { id: "report-builder", emoji: "📄", label: "Create / Upload Report", sub: "রিপোর্ট বিল্ডার + ইমেজ", action: () => handleNav("report-builder"), gradient: "linear-gradient(135deg,#a18cd1,#fbc2eb)", shadow: "rgba(161,140,209,0.3)" },
    { id: "contact", emoji: "👨‍⚕️", label: "Contact Doctor", sub: "ডাক্তারের সাথে যোগাযোগ", action: handleContact, gradient: "linear-gradient(135deg,#f6d365,#fda085)", shadow: "rgba(246,211,101,0.3)" },
    { id: "billing", emoji: "💳", label: "Create Invoice", sub: "বিল ও ইনভয়েস", action: () => handleNav("billing"), gradient: "linear-gradient(135deg,#0891b2,#7c3aed)", shadow: "rgba(124,58,237,0.25)" },
  ];

  const statTest = safeTests.find((t) => t.priority === "STAT" || t.priority === "Urgent");
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "শুভ সকাল" : hour < 17 ? "শুভ বিকেল" : "শুভ সন্ধ্যা";

  return (
    <div style={{ marginBottom: "1.75rem" }}>

      {/* ── Hero Welcome Banner ── */}
      <div style={{
        background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 45%, #4c1d95 100%)",
        borderRadius: "24px",
        padding: "2rem 2.5rem",
        marginBottom: "1.5rem",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 20px 60px rgba(49,46,129,0.4)"
      }}>
        {/* Decorative circles */}
        <div style={{ position:"absolute", top:-50, right:-30, width:180, height:180, background:"rgba(255,255,255,0.05)", borderRadius:"50%" }} />
        <div style={{ position:"absolute", bottom:-40, left:100, width:140, height:140, background:"rgba(167,139,250,0.08)", borderRadius:"50%" }} />
        <div style={{ position:"absolute", top:20, right:160, width:80, height:80, background:"rgba(196,181,253,0.06)", borderRadius:"50%" }} />

        <div style={{ position:"relative", zIndex:1, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"1rem" }}>
          <div>
            <div style={{ color:"#a5b4fc", fontSize:"0.85rem", fontWeight:600, marginBottom:"0.35rem", display:"flex", alignItems:"center", gap:"0.4rem" }}>
              <Activity size={14} /> DIAGNOSTIC CENTER PORTAL
            </div>
            <h2 style={{ color:"#fff", fontSize:"1.7rem", fontWeight:900, margin:"0 0 0.35rem 0", lineHeight:1.2 }}>
              {greeting}, {diagnosticCenter?.name?.split(" ").slice(0,3).join(" ") || "ডায়াগনস্টিক সেন্টার"} 👋
            </h2>
            <p style={{ color:"#c4b5fd", fontSize:"0.88rem", margin:0 }}>
              পেশেন্ট টেস্ট, নমুনা সংগ্রহ, ল্যাব প্রসেসিং ও ডিজিটাল রিপোর্ট পরিচালনা করুন।
            </p>
          </div>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:"0.5rem" }}>
            <span style={{ background:"rgba(255,255,255,0.12)", backdropFilter:"blur(8px)", color:"#e0e7ff", fontSize:"0.82rem", fontWeight:700, padding:"0.45rem 1rem", borderRadius:"12px", border:"1px solid rgba(255,255,255,0.15)" }}>
              📅 {new Date().toLocaleDateString("bn-BD", { weekday:"long", day:"numeric", month:"long" })}
            </span>
            <span style={{ background:"linear-gradient(135deg,#10b981,#059669)", color:"#fff", fontSize:"0.75rem", fontWeight:800, padding:"0.35rem 0.85rem", borderRadius:"99px", boxShadow:"0 4px 12px rgba(16,185,129,0.4)" }}>
              ● ২৪/৭ ইমার্জেন্সি ল্যাব সক্রিয়
            </span>
          </div>
        </div>
      </div>

      {/* ── STAT / Emergency Alert Banner ── */}
      {statTest && (
        <div style={{
          background: "linear-gradient(135deg, #fef2f2, #fff1f2)",
          border: "2px solid #fca5a5",
          borderRadius: "18px",
          padding: "1rem 1.4rem",
          marginBottom: "1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
          boxShadow: "0 4px 20px rgba(239,68,68,0.12)",
          animation: "pulse-red 2s infinite"
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:"0.75rem" }}>
            <div style={{ width:12, height:12, borderRadius:"50%", background:"#ef4444", boxShadow:"0 0 8px #ef4444" }} />
            <div>
              <div style={{ fontSize:"0.92rem", fontWeight:800, color:"#991b1b" }}>
                🔴 জরুরি {statTest.priority} টেস্ট অর্ডার অপেক্ষমান!
              </div>
              <div style={{ fontSize:"0.78rem", color:"#b91c1c" }}>
                রোগী: {statTest.patientName} • টেস্ট: {statTest.name || statTest.testName}
              </div>
            </div>
          </div>
          <button onClick={() => handleNav("requests")} style={{ background:"linear-gradient(135deg,#dc2626,#ef4444)", color:"#fff", border:"none", borderRadius:"10px", padding:"0.5rem 1.1rem", fontSize:"0.82rem", fontWeight:800, cursor:"pointer", boxShadow:"0 4px 12px rgba(220,38,38,0.35)", fontFamily:"inherit" }}>
            জরুরি অর্ডার দেখুন →
          </button>
        </div>
      )}

      {/* ── KPI Stats Grid ── */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(155px, 1fr))", gap:"1rem", marginBottom:"1.75rem" }}>
        {kpis.map((kpi, idx) => {
          const IconC = kpi.icon;
          return (
            <div key={idx} onClick={() => handleNav(kpi.tab)} style={{
              background: kpi.gradient,
              borderRadius: "20px",
              padding: "1.25rem",
              cursor: "pointer",
              transition: "all 0.2s",
              boxShadow: `0 8px 24px ${kpi.shadow}`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: "130px",
              position: "relative",
              overflow: "hidden"
            }} className="kpi-card-hover">
              {/* bg decoration */}
              <div style={{ position:"absolute", bottom:-15, right:-15, width:70, height:70, background:"rgba(255,255,255,0.1)", borderRadius:"50%" }} />
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", position:"relative", zIndex:1 }}>
                <div style={{ background:"rgba(255,255,255,0.2)", borderRadius:"12px", padding:"0.5rem", backdropFilter:"blur(4px)" }}>
                  <IconC size={20} color="#fff" />
                </div>
                <span style={{ fontSize:"2rem", fontWeight:900, color:"#fff", lineHeight:1 }}>{kpi.count}</span>
              </div>
              <div style={{ position:"relative", zIndex:1 }}>
                <div style={{ fontSize:"0.92rem", fontWeight:800, color:"#fff", lineHeight:1.2 }}>{kpi.title}</div>
                <div style={{ fontSize:"0.72rem", color:"rgba(255,255,255,0.75)", marginTop:"0.15rem" }}>{kpi.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Quick Actions Panel ── */}
      <div style={{
        background: "#fff",
        borderRadius: "24px",
        padding: "1.75rem",
        border: "1.5px solid #e5e7eb",
        boxShadow: "0 4px 24px rgba(0,0,0,0.04)"
      }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1.25rem", flexWrap:"wrap", gap:"0.75rem" }}>
          <div>
            <div style={{ fontSize:"0.73rem", fontWeight:800, color:"#6366f1", textTransform:"uppercase", letterSpacing:"0.08em" }}>
              <Zap size={12} style={{ verticalAlign:"middle", marginRight:4 }} />LABORATORY SHORTCUTS
            </div>
            <h3 style={{ fontSize:"1.2rem", fontWeight:800, color:"#1e1b4b", margin:"0.2rem 0 0 0" }}>
              Quick Action Panel
              <span style={{ fontSize:"0.85rem", color:"#6b7280", fontWeight:500, marginLeft:"0.5rem" }}>(দ্রুত ল্যাব অ্যাকশন)</span>
            </h3>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:"0.35rem", background:"#f0f9ff", padding:"0.35rem 0.75rem", borderRadius:"99px" }}>
            <BarChart3 size={13} color="#0891b2" />
            <span style={{ fontSize:"0.75rem", fontWeight:700, color:"#0891b2" }}>{quickActions.length} Actions</span>
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))", gap:"0.85rem" }}>
          {quickActions.map((act) => (
            <button key={act.id} onClick={act.action} style={{
              background: "#fff",
              border: "1.5px solid #f0f0f0",
              borderRadius: "16px",
              padding: "1.1rem 1.15rem",
              cursor: "pointer",
              textAlign: "left",
              display: "flex",
              alignItems: "center",
              gap: "0.85rem",
              transition: "all 0.2s",
              fontFamily: "inherit",
              boxShadow: "0 2px 8px rgba(0,0,0,0.03)"
            }} className="quick-act-btn" data-gradient={act.gradient}>
              <div style={{
                width: 42, height: 42, borderRadius: "12px",
                background: act.gradient,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.2rem", flexShrink: 0,
                boxShadow: `0 4px 12px ${act.shadow}`
              }}>
                {act.emoji}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: "0.88rem", fontWeight: 800, color: "#1e1b4b", marginBottom: "0.1rem", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
                  {act.label}
                </div>
                <div style={{ fontSize: "0.73rem", color: "#6b7280" }}>{act.sub}</div>
              </div>
              <ArrowRight size={15} color="#d1d5db" />
            </button>
          ))}
        </div>
      </div>

      <style>{`
        .kpi-card-hover:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 16px 40px rgba(0,0,0,0.18) !important;
        }
        .quick-act-btn:hover {
          border-color: #a5b4fc !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(99,102,241,0.12) !important;
          background: #fafbff !important;
        }
        @keyframes pulse-red {
          0%, 100% { box-shadow: 0 4px 20px rgba(239,68,68,0.12); }
          50% { box-shadow: 0 4px 28px rgba(239,68,68,0.25); }
        }
      `}</style>
    </div>
  );
}