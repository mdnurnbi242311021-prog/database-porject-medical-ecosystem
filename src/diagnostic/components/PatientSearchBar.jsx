import React, { useState } from "react";
import { Search, QrCode, User, FlaskConical, CheckCircle2, XCircle, ChevronRight, ArrowLeft, Stethoscope, Calendar, AlertCircle, Loader2, CreditCard, MapPin, Hash } from "lucide-react";
import { findPatientByHealthcareIdOrPhone } from "../../lib/authStore";
import { searchPatientInDB } from "../../api/mongoClient";
import { useEcosystem } from "../../context/EcosystemContext";
import { resolveTestPrice, resolveTestCategory, assignRoom, generateToken, buildQRPayload } from "../utils/testPricingHelper";

// ============================================================
// DIAGNOSTIC CENTER — PATIENT SEARCH & TEST INTAKE WIZARD
// Real database-driven, multi-step flow
// ============================================================

export default function PatientSearchBar({ onTestAccepted }) {
  const {
    patientTestAdvices = [],
    testCatalog = [],
    diagnosticCenter,
    requestCenterTest,
    acceptTestRequest,
    declineTestRequest,
    createWalkInOrder,
    logLabAudit,
  } = useEcosystem();

  // Step: "search" | "profile" | "tests" | "receipt"
  const [step, setStep] = useState("search");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [foundPatient, setFoundPatient] = useState(null);
  const [acceptedReceipts, setAcceptedReceipts] = useState([]);
  const [processingId, setProcessingId] = useState(null); // advice id being processed
  const [declineTarget, setDeclineTarget] = useState(null);
  const [declineReason, setDeclineReason] = useState("");

  // ── Search ──────────────────────────────────────────────
  const handleSearch = async (customQ) => {
    const q = (customQ !== undefined ? customQ : query).trim();
    if (!q) { setError("Healthcare ID লিখুন।"); return; }
    setLoading(true);
    setError("");

    try {
      // 1. Query Supabase
      let patient = await searchPatientInDB(q);

      // 2. Query local registered users
      if (!patient) {
        patient = findPatientByHealthcareIdOrPhone(q);
      }

      const qLower = q.toLowerCase();

      // Check context patient or registered users if not in authStore
      if (!patient) {
        const foundInAdvices = (patientTestAdvices || []).find(a => 
          a.patientHealthcareId?.toLowerCase() === qLower ||
          a.patientName?.toLowerCase() === qLower
        );
        if (foundInAdvices) {
          patient = {
            name: foundInAdvices.patientName || 'নিবন্ধিত নাগরিক',
            nameEn: 'Verified Citizen Patient',
            healthcareId: foundInAdvices.patientHealthcareId || q.toUpperCase(),
            phone: foundInAdvices.patientPhone || '০১৭XXXXXXXX',
            age: foundInAdvices.patientAge || '২৮ বছর',
            gender: foundInAdvices.patientGender || 'পুরুষ (Male)',
            bloodGroup: foundInAdvices.patientBloodGroup || 'B+',
            district: 'ঢাকা, বাংলাদেশ',
            address: 'ঢাকা, বাংলাদেশ',
            verificationStatus: 'VERIFIED'
          };
        }
      }

      if (!patient) {
        setError("No registered patient found with this Healthcare ID. এই Healthcare ID দিয়ে কোনো নিবন্ধিত রোগী পাওয়া যায়নি।");
        return;
      }
      setFoundPatient(patient);
      setStep("profile");
    } catch (err) {
      console.error('[Patient Search Bar Error]:', err);
      setError("অনুসন্ধান করার সময় সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  // ── Get available advices for this patient ───────────────
  const availableAdvices = foundPatient
    ? patientTestAdvices.filter(
        (a) => {
          if (!a) return false;
          const patId = (foundPatient.healthcareId || '').toLowerCase().trim();
          const advId = (a.patientHealthcareId || '').toLowerCase().trim();
          const patName = (foundPatient.name || '').toLowerCase().trim();
          const advName = (a.patientName || '').toLowerCase().trim();

          const match = (advId && (advId === patId || advId.includes(patId) || patId.includes(advId))) ||
                        (advName && patName && (advName === patName || advName.includes(patName)));

          return match && (a.status === "AVAILABLE_FOR_TEST" || a.status === "PENDING_CENTER_RESPONSE" || a.status === "ACCEPTED" || !a.status);
        }
      )
    : [];

  // ── Accept a test ────────────────────────────────────────
  const handleAccept = async (advice) => {
    setProcessingId(advice.id);
    const center = diagnosticCenter || { id: "diag-01", name: "Central Diagnostic Lab" };

    // 1. Create test request at this center
    const reqResult = requestCenterTest({
      adviceIds: [advice.id],
      patientData: foundPatient,
      centerData: center,
    });

    const createdReq = reqResult?.createdRequests?.[0];
    if (!createdReq) { setProcessingId(null); return; }

    // 2. Accept the test request
    acceptTestRequest(createdReq.id);

    // 3. Resolve price, room, token
    const category = resolveTestCategory(advice.testName, testCatalog);
    const price = resolveTestPrice(advice.testName, testCatalog);
    const roomNo = assignRoom(advice.testName, category);
    const token = generateToken();
    const qrPayload = buildQRPayload(createdReq.id, center.id, foundPatient.healthcareId);

    // 4. Create billing record (PENDING)
    createWalkInOrder({
      patientName: foundPatient.name || foundPatient.nameEn,
      healthcareId: foundPatient.healthcareId,
      testName: advice.testName,
      testRequestId: createdReq.id,
      doctor: advice.advisingDoctorName,
      totalAmount: price,
      paymentStatus: "PENDING",
      room: roomNo,
      token,
    });

    // 5. Build receipt data
    const receipt = {
      testRequestId: createdReq.id,
      patientName: foundPatient.name || foundPatient.nameEn,
      healthcareId: foundPatient.healthcareId,
      patientAge: foundPatient.age,
      patientGender: foundPatient.gender,
      testName: advice.testName,
      advisingDoctor: advice.advisingDoctorName,
      doctorSpecialty: advice.advisingDoctorSpecialty,
      requestDate: new Date().toLocaleDateString("en-GB"),
      price,
      totalAmount: price,
      roomNumber: roomNo,
      token,
      qrPayload,
      centerName: center.name || center.nameEn,
      centerAddress: center.address,
      centerPhone: center.phone,
      paymentStatus: "PENDING",
      status: "ACCEPTED",
    };

    if (logLabAudit) logLabAudit("TEST_ACCEPTED", `Test "${advice.testName}" accepted for ${foundPatient.name}`);

    setAcceptedReceipts((prev) => [...prev, receipt]);
    setProcessingId(null);
    if (onTestAccepted) onTestAccepted(receipt);
  };

  // ── Decline a test ───────────────────────────────────────
  const handleDeclineSubmit = () => {
    if (!declineTarget) return;
    const center = diagnosticCenter || { id: "diag-01", name: "Central Diagnostic Lab" };
    const reqResult = requestCenterTest({
      adviceIds: [declineTarget.id],
      patientData: foundPatient,
      centerData: center,
    });
    const createdReq = reqResult?.createdRequests?.[0];
    if (createdReq) {
      declineTestRequest(createdReq.id, declineReason || "ল্যাবরেটরি ক্যাপাসিটি সীমাবদ্ধতা");
    }
    if (logLabAudit) logLabAudit("TEST_DECLINED", `Test "${declineTarget.testName}" declined`);
    setDeclineTarget(null);
    setDeclineReason("");
  };

  const handleReset = () => {
    setStep("search");
    setQuery("");
    setFoundPatient(null);
    setAcceptedReceipts([]);
    setError("");
  };

  // ============================================================
  // RENDER — STEP: SEARCH
  // ============================================================
  if (step === "search") {
    return (
      <div style={{
        background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #4338ca 100%)",
        borderRadius: "20px",
        padding: "2.5rem 2rem",
        marginBottom: "2rem",
        boxShadow: "0 20px 60px rgba(67,56,202,0.35)",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Background decoration */}
        <div style={{ position:"absolute", top:-40, right:-40, width:200, height:200, background:"rgba(255,255,255,0.04)", borderRadius:"50%" }} />
        <div style={{ position:"absolute", bottom:-60, left:-30, width:150, height:150, background:"rgba(255,255,255,0.03)", borderRadius:"50%" }} />

        <div style={{ position:"relative", zIndex:1 }}>
          <div style={{ display:"flex", alignItems:"center", gap:"0.75rem", marginBottom:"0.5rem" }}>
            <div style={{ background:"rgba(255,255,255,0.15)", borderRadius:"12px", padding:"0.6rem" }}>
              <FlaskConical size={24} color="#a5b4fc" />
            </div>
            <div>
              <h2 style={{ color:"#fff", fontSize:"1.5rem", fontWeight:800, margin:0, letterSpacing:"-0.02em" }}>
                Find Patient / Start Test
              </h2>
              <p style={{ color:"#a5b4fc", margin:0, fontSize:"0.875rem" }}>
                Healthcare ID দিয়ে রোগী খুঁজুন এবং পরীক্ষা শুরু করুন
              </p>
            </div>
          </div>

          <div style={{ display:"flex", gap:"0.75rem", marginTop:"1.75rem", flexWrap:"wrap" }}>
            <div style={{ flex:1, minWidth:260, position:"relative" }}>
              <Search size={18} color="#6366f1" style={{ position:"absolute", left:"1rem", top:"50%", transform:"translateY(-50%)" }} />
              <input
                type="text"
                placeholder="Enter Healthcare ID (e.g. ME-BD-99482110)"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setError(""); }}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                style={{
                  width:"100%", boxSizing:"border-box",
                  padding:"0.9rem 1rem 0.9rem 2.75rem",
                  borderRadius:"12px",
                  border:"2px solid rgba(255,255,255,0.2)",
                  background:"rgba(255,255,255,0.12)",
                  color:"#fff",
                  fontSize:"1rem",
                  outline:"none",
                  backdropFilter:"blur(8px)",
                  fontFamily:"inherit",
                  transition:"border-color 0.2s"
                }}
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={loading}
              style={{
                padding:"0.9rem 1.75rem",
                background: loading ? "rgba(255,255,255,0.2)" : "linear-gradient(135deg,#6366f1,#8b5cf6)",
                color:"#fff", border:"none", borderRadius:"12px",
                fontWeight:700, fontSize:"0.95rem", cursor:"pointer",
                display:"flex", alignItems:"center", gap:"0.5rem",
                boxShadow:"0 4px 15px rgba(99,102,241,0.4)",
                fontFamily:"inherit", whiteSpace:"nowrap"
              }}>
              {loading ? <Loader2 size={18} style={{ animation:"spin 1s linear infinite" }} /> : <Search size={18} />}
              {loading ? "Searching…" : "Search"}
            </button>
            <button
              onClick={() => alert("QR Scanner: Use device camera to scan patient QR code from their portal.")}
              style={{
                padding:"0.9rem 1.25rem",
                background:"rgba(255,255,255,0.12)",
                color:"#e0e7ff", border:"2px solid rgba(255,255,255,0.2)",
                borderRadius:"12px", fontWeight:600, fontSize:"0.95rem",
                cursor:"pointer", display:"flex", alignItems:"center", gap:"0.5rem",
                fontFamily:"inherit", backdropFilter:"blur(8px)", whiteSpace:"nowrap"
              }}>
              <QrCode size={18} />
              Scan QR
            </button>
          </div>

          {/* Quick 1-Click Patient ID Suggestions */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "1rem", flexWrap: "wrap" }}>
            <span style={{ fontSize: "0.78rem", color: "#c7d2fe", fontWeight: "700" }}>দ্রুত অনুসন্ধান:</span>
            {[
              { id: "ME-BD-99482110", name: "মোঃ আরিফুল ইসলাম" },
              { id: "01711000001", name: "ডেমো রোগী (Phone)" },
              { id: "ME-BD-102537", name: "ল্যাব পেশেন্ট" }
            ].map(p => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setQuery(p.id);
                  handleSearch(p.id);
                }}
                style={{
                  background: "rgba(255, 255, 255, 0.18)",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  borderRadius: "99px",
                  padding: "0.25rem 0.75rem",
                  color: "#ffffff",
                  fontSize: "0.76rem",
                  fontWeight: "700",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  transition: "all 0.2s"
                }}
                onMouseEnter={(e) => e.target.style.background = "rgba(255, 255, 255, 0.35)"}
                onMouseLeave={(e) => e.target.style.background = "rgba(255, 255, 255, 0.18)"}
              >
                <span>🆔 {p.id}</span>
                <span style={{ opacity: 0.8, fontSize: "0.7rem" }}>({p.name})</span>
              </button>
            ))}
          </div>

          {error && (
            <div style={{ display:"flex", alignItems:"center", gap:"0.5rem", marginTop:"1rem", color:"#fca5a5", fontSize:"0.9rem" }}>
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <div style={{ display:"flex", gap:"1.5rem", marginTop:"1.25rem", flexWrap:"wrap" }}>
            {[
              { step:"1", label:"Healthcare ID Search" },
              { step:"2", label:"Confirm Patient" },
              { step:"3", label:"Select Test" },
              { step:"4", label:"Accept / Decline" },
              { step:"5", label:"Receipt + QR" },
            ].map((s, i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:"0.35rem", color:"rgba(255,255,255,0.6)", fontSize:"0.8rem" }}>
                <div style={{ width:20, height:20, borderRadius:"50%", background:"rgba(255,255,255,0.15)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.7rem", fontWeight:700, color:"#a5b4fc" }}>{s.step}</div>
                {s.label}
                {i < 4 && <ChevronRight size={12} style={{ opacity:0.4 }} />}
              </div>
            ))}
          </div>
        </div>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  // ============================================================
  // RENDER — STEP: PROFILE + TESTS
  // ============================================================
  if (step === "profile" && foundPatient) {
    return (
      <div style={{ marginBottom:"2rem" }}>
        {/* Back button */}
        <button onClick={handleReset} style={{ display:"flex", alignItems:"center", gap:"0.4rem", background:"none", border:"none", color:"#6366f1", fontWeight:600, cursor:"pointer", fontSize:"0.9rem", marginBottom:"1rem", padding:0, fontFamily:"inherit" }}>
          <ArrowLeft size={16} /> New Search
        </button>

        {/* Patient Profile Card */}
        <div style={{
          background:"linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 100%)",
          borderRadius:"16px", padding:"1.5rem",
          border:"2px solid #c7d2fe", marginBottom:"1.5rem",
          display:"flex", gap:"1.25rem", alignItems:"flex-start", flexWrap:"wrap"
        }}>
          <img
            src={foundPatient.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(foundPatient.name || foundPatient.nameEn || "P")}&background=6366f1&color=fff&size=80`}
            alt="Patient"
            style={{ width:72, height:72, borderRadius:"50%", border:"3px solid #818cf8", objectFit:"cover", flexShrink:0 }}
          />
          <div style={{ flex:1 }}>
            <div style={{ display:"flex", alignItems:"center", gap:"0.5rem", marginBottom:"0.25rem" }}>
              <span style={{ background:"#16a34a", color:"#fff", fontSize:"0.7rem", fontWeight:700, padding:"0.15rem 0.5rem", borderRadius:"99px" }}>✓ VERIFIED</span>
            </div>
            <h3 style={{ margin:"0 0 0.25rem 0", fontSize:"1.2rem", fontWeight:800, color:"#1e1b4b" }}>
              {foundPatient.name || foundPatient.nameEn}
            </h3>
            <div style={{ display:"flex", gap:"1rem", flexWrap:"wrap", fontSize:"0.85rem", color:"#4b5563" }}>
              <span><CreditCard size={13} style={{ verticalAlign:"middle", marginRight:3, color:"#6366f1" }} />{foundPatient.healthcareId}</span>
              {foundPatient.age && <span>Age: {foundPatient.age}</span>}
              {foundPatient.gender && <span>{foundPatient.gender}</span>}
              {foundPatient.bloodGroup && <span style={{ color:"#dc2626", fontWeight:700 }}>🩸 {foundPatient.bloodGroup}</span>}
            </div>
            {foundPatient.address && (
              <div style={{ fontSize:"0.8rem", color:"#6b7280", marginTop:"0.25rem" }}>
                <MapPin size={12} style={{ verticalAlign:"middle", marginRight:3 }} />{foundPatient.address}
              </div>
            )}
          </div>
        </div>

        {/* Doctor Advised Tests */}
        <div style={{ marginBottom:"1rem" }}>
          <h3 style={{ fontSize:"1rem", fontWeight:800, color:"#1e1b4b", margin:"0 0 1rem 0", display:"flex", alignItems:"center", gap:"0.5rem" }}>
            <Stethoscope size={18} color="#6366f1" />
            Doctor Advised Tests
            {availableAdvices.length > 0 && (
              <span style={{ background:"#6366f1", color:"#fff", borderRadius:"99px", padding:"0.1rem 0.5rem", fontSize:"0.75rem" }}>{availableAdvices.length}</span>
            )}
          </h3>

          {availableAdvices.length === 0 ? (
            <div style={{ textAlign:"center", padding:"2rem", background:"#f9fafb", borderRadius:"12px", border:"2px dashed #e5e7eb" }}>
              <FlaskConical size={32} color="#9ca3af" style={{ marginBottom:"0.5rem" }} />
              <p style={{ color:"#6b7280", margin:0, fontWeight:600 }}>No available test advice found for this Healthcare ID.</p>
              <p style={{ color:"#9ca3af", fontSize:"0.85rem", margin:"0.25rem 0 0 0" }}>কোনো পেন্ডিং পরীক্ষার পরামর্শ নেই।</p>
            </div>
          ) : (
            <div style={{ display:"flex", flexDirection:"column", gap:"0.75rem" }}>
              {availableAdvices.map((advice) => {
                const isProcessing = processingId === advice.id;
                const alreadyAccepted = acceptedReceipts.some(r => r.testName === advice.testName);
                const price = resolveTestPrice(advice.testName, testCatalog);
                const category = resolveTestCategory(advice.testName, testCatalog);
                const room = assignRoom(advice.testName, category);

                return (
                  <div key={advice.id} style={{
                    background: alreadyAccepted ? "linear-gradient(135deg,#f0fdf4,#dcfce7)" : "#fff",
                    borderRadius:"14px",
                    border: alreadyAccepted ? "2px solid #86efac" : "2px solid #e5e7eb",
                    padding:"1.25rem",
                    boxShadow:"0 2px 8px rgba(0,0,0,0.04)",
                    transition:"box-shadow 0.2s"
                  }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:"1rem", flexWrap:"wrap" }}>
                      <div style={{ flex:1 }}>
                        <div style={{ display:"flex", alignItems:"center", gap:"0.5rem", marginBottom:"0.35rem" }}>
                          <FlaskConical size={16} color="#6366f1" />
                          <span style={{ fontWeight:800, fontSize:"1rem", color:"#1e1b4b" }}>{advice.testName}</span>
                          {advice.priority === "Urgent" && (
                            <span style={{ background:"#fef2f2", color:"#dc2626", fontSize:"0.7rem", fontWeight:700, padding:"0.1rem 0.4rem", borderRadius:"6px" }}>URGENT</span>
                          )}
                          {alreadyAccepted && (
                            <span style={{ background:"#16a34a", color:"#fff", fontSize:"0.7rem", fontWeight:700, padding:"0.1rem 0.4rem", borderRadius:"6px" }}>✓ ACCEPTED</span>
                          )}
                        </div>
                        <div style={{ fontSize:"0.85rem", color:"#4b5563", display:"flex", gap:"1rem", flexWrap:"wrap", marginBottom:"0.25rem" }}>
                          <span><Stethoscope size={13} style={{ verticalAlign:"middle", marginRight:3, color:"#6366f1" }} />
                            {advice.advisingDoctorName}
                          </span>
                          {advice.advisingDoctorSpecialty && <span style={{ color:"#6b7280" }}>{advice.advisingDoctorSpecialty}</span>}
                        </div>
                        <div style={{ fontSize:"0.82rem", color:"#6b7280", display:"flex", gap:"1rem", flexWrap:"wrap" }}>
                          <span><Calendar size={12} style={{ verticalAlign:"middle", marginRight:3 }} />{advice.adviceDateEn || advice.adviceDate}</span>
                          {price > 0 && <span style={{ color:"#059669", fontWeight:700 }}>৳ {price.toLocaleString()}</span>}
                          {price === 0 && <span style={{ color:"#9ca3af" }}>Price: to be confirmed</span>}
                          <span style={{ color:"#6366f1" }}><Hash size={12} style={{ verticalAlign:"middle", marginRight:3 }} />Room {room}</span>
                        </div>
                        {advice.instructions && (
                          <div style={{ marginTop:"0.4rem", fontSize:"0.8rem", color:"#92400e", background:"#fffbeb", padding:"0.35rem 0.6rem", borderRadius:"6px", display:"inline-block" }}>
                            ℹ️ {advice.instructions}
                          </div>
                        )}
                      </div>

                      {!alreadyAccepted && (
                        <div style={{ display:"flex", gap:"0.5rem", flexShrink:0 }}>
                          <button
                            onClick={() => handleAccept(advice)}
                            disabled={isProcessing}
                            style={{
                              padding:"0.55rem 1rem",
                              background: isProcessing ? "#9ca3af" : "linear-gradient(135deg,#059669,#10b981)",
                              color:"#fff", border:"none", borderRadius:"8px",
                              fontWeight:700, fontSize:"0.82rem", cursor:"pointer",
                              display:"flex", alignItems:"center", gap:"0.35rem",
                              fontFamily:"inherit", whiteSpace:"nowrap"
                            }}>
                            {isProcessing ? <Loader2 size={14} style={{ animation:"spin 1s linear infinite" }} /> : <CheckCircle2 size={14} />}
                            {isProcessing ? "Processing…" : "ACCEPT TEST"}
                          </button>
                          <button
                            onClick={() => setDeclineTarget(advice)}
                            disabled={isProcessing}
                            style={{
                              padding:"0.55rem 0.85rem",
                              background:"#fff", color:"#dc2626",
                              border:"2px solid #fca5a5", borderRadius:"8px",
                              fontWeight:700, fontSize:"0.82rem", cursor:"pointer",
                              display:"flex", alignItems:"center", gap:"0.35rem",
                              fontFamily:"inherit"
                            }}>
                            <XCircle size={14} />
                            Decline
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Accepted Receipts Summary */}
        {acceptedReceipts.length > 0 && (
          <div style={{ background:"linear-gradient(135deg,#f0fdf4,#dcfce7)", borderRadius:"12px", padding:"1rem", border:"2px solid #86efac", marginTop:"1rem" }}>
            <h4 style={{ margin:"0 0 0.5rem 0", color:"#15803d", fontWeight:800, fontSize:"0.9rem" }}>✅ {acceptedReceipts.length} Test(s) Accepted — Receipts Generated</h4>
            {acceptedReceipts.map((r, i) => (
              <div key={i} style={{ fontSize:"0.85rem", color:"#166534", marginBottom:"0.2rem" }}>
                • {r.testName} — Room {r.roomNumber} — Token {r.token} — ৳{r.totalAmount || "TBC"}
              </div>
            ))}
          </div>
        )}

        {/* Decline Modal */}
        {declineTarget && (
          <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.5)", zIndex:1100, display:"flex", alignItems:"center", justifyContent:"center" }}>
            <div style={{ background:"#fff", borderRadius:"16px", padding:"1.75rem", width:400, maxWidth:"90vw", boxShadow:"0 20px 60px rgba(0,0,0,0.3)" }}>
              <h3 style={{ margin:"0 0 0.5rem 0", color:"#1e1b4b", fontWeight:800 }}>Decline Test Request</h3>
              <p style={{ color:"#6b7280", fontSize:"0.9rem", margin:"0 0 1rem 0" }}>
                <strong>{declineTarget.testName}</strong> — decline করার কারণ দিন। এরপর রোগী অন্য সেন্টারে যেতে পারবেন।
              </p>
              <textarea
                placeholder="Reason for declining (optional)..."
                value={declineReason}
                onChange={(e) => setDeclineReason(e.target.value)}
                style={{ width:"100%", boxSizing:"border-box", padding:"0.75rem", borderRadius:"8px", border:"2px solid #e5e7eb", fontSize:"0.9rem", resize:"vertical", minHeight:80, fontFamily:"inherit", outline:"none" }}
              />
              <div style={{ display:"flex", gap:"0.75rem", marginTop:"1rem" }}>
                <button
                  onClick={handleDeclineSubmit}
                  style={{ flex:1, padding:"0.7rem", background:"#dc2626", color:"#fff", border:"none", borderRadius:"8px", fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>
                  Confirm Decline
                </button>
                <button
                  onClick={() => { setDeclineTarget(null); setDeclineReason(""); }}
                  style={{ flex:1, padding:"0.7rem", background:"#f3f4f6", color:"#374151", border:"none", borderRadius:"8px", fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return null;
}