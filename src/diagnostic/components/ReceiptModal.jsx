import React, { useRef } from "react";
import QRCode from "react-qr-code";
import { X, Printer, Download, CheckCircle2, Building2, User, FlaskConical, Hash, MapPin, Phone, CreditCard, Calendar } from "lucide-react";

// ============================================================
// RECEIPT MODAL — Real data from Diagnostic Center Portal
// Shows: center info, patient info, test info, price, room,
//        token, QR code, billing status
// ============================================================

export default function ReceiptModal({ isOpen, onClose, receiptInfo }) {
  const printRef = useRef(null);
  if (!isOpen || !receiptInfo) return null;

  const {
    testRequestId,
    patientName,
    healthcareId,
    patientAge,
    patientGender,
    testName,
    advisingDoctor,
    doctorSpecialty,
    requestDate,
    price = 0,
    totalAmount = 0,
    roomNumber = "04",
    token = "A-001",
    qrPayload,
    centerName,
    centerAddress,
    centerPhone,
    paymentStatus = "PENDING",
    status = "ACCEPTED",
  } = receiptInfo;

  const displayPrice = price || totalAmount || 0;
  const qrValue = qrPayload || JSON.stringify({ rid: testRequestId, hid: healthcareId });

  const paymentBadgeColor = {
    PENDING: { bg: "#fef3c7", color: "#92400e", label: "💳 PENDING" },
    PAID: { bg: "#d1fae5", color: "#065f46", label: "✅ PAID" },
    PARTIALLY_PAID: { bg: "#e0f2fe", color: "#0369a1", label: "⚡ PARTIALLY PAID" },
    REFUNDED: { bg: "#f3e8ff", color: "#7c3aed", label: "↩ REFUNDED" },
  }[paymentStatus] || { bg: "#fef3c7", color: "#92400e", label: "PENDING" };

  const handlePrint = () => {
    const printContents = printRef.current?.innerHTML;
    if (!printContents) return;
    const win = window.open("", "_blank", "width=600,height=800");
    win.document.write(`
      <html><head><title>Test Receipt — ${testName}</title>
      <style>
        body { font-family: 'Segoe UI', sans-serif; padding: 20px; color: #111; }
        .header { text-align: center; border-bottom: 2px dashed #aaa; padding-bottom: 12px; margin-bottom: 12px; }
        .row { display: flex; justify-content: space-between; padding: 4px 0; font-size: 14px; }
        .label { color: #555; }
        .value { font-weight: 600; }
        .divider { border-top: 1px dashed #ccc; margin: 10px 0; }
        .total { font-size: 18px; font-weight: 800; color: #1e1b4b; }
        .status-badge { background: #d1fae5; color: #065f46; padding: 4px 10px; border-radius: 20px; font-weight: 700; display: inline-block; margin-top: 8px; }
        .qr-wrap { text-align: center; margin: 12px 0; }
        svg { display: block; margin: 0 auto; }
        @media print { body { padding: 0; } }
      </style></head>
      <body>${printContents}</body></html>
    `);
    win.document.close();
    win.focus();
    win.print();
    win.close();
  };

  const handleDownload = () => {
    const data = JSON.stringify(receiptInfo, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `receipt_${testRequestId || "test"}_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{
      position:"fixed", inset:0, background:"rgba(0,0,0,0.6)",
      zIndex:1200, display:"flex", alignItems:"center", justifyContent:"center",
      padding:"1rem", backdropFilter:"blur(4px)"
    }}>
      <div style={{
        background:"#fff", borderRadius:"20px",
        width:"100%", maxWidth:520,
        maxHeight:"90vh", overflowY:"auto",
        boxShadow:"0 24px 80px rgba(0,0,0,0.35)",
        fontFamily:"'Plus Jakarta Sans', system-ui, sans-serif"
      }}>
        {/* Modal Header */}
        <div style={{
          background:"linear-gradient(135deg,#1e1b4b,#312e81)",
          borderRadius:"20px 20px 0 0",
          padding:"1.25rem 1.5rem",
          display:"flex", justifyContent:"space-between", alignItems:"center"
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:"0.5rem" }}>
            <CheckCircle2 size={22} color="#86efac" />
            <span style={{ color:"#fff", fontWeight:800, fontSize:"1.05rem" }}>Test Receipt Generated</span>
          </div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,0.15)", border:"none", borderRadius:"8px", padding:"0.4rem", cursor:"pointer", display:"flex" }}>
            <X size={18} color="#fff" />
          </button>
        </div>

        {/* Printable Receipt Area */}
        <div ref={printRef} style={{ padding:"1.5rem" }}>

          {/* Center Info */}
          <div className="header" style={{ textAlign:"center", borderBottom:"2px dashed #c7d2fe", paddingBottom:"1rem", marginBottom:"1rem" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"0.5rem", marginBottom:"0.25rem" }}>
              <Building2 size={18} color="#4338ca" />
              <strong style={{ fontSize:"1.05rem", color:"#1e1b4b" }}>{centerName || "Diagnostic Center"}</strong>
            </div>
            {centerAddress && <div style={{ fontSize:"0.82rem", color:"#6b7280", display:"flex", alignItems:"center", justifyContent:"center", gap:"0.25rem" }}><MapPin size={12} />{centerAddress}</div>}
            {centerPhone && <div style={{ fontSize:"0.82rem", color:"#6b7280", display:"flex", alignItems:"center", justifyContent:"center", gap:"0.25rem" }}><Phone size={12} />{centerPhone}</div>}
            <div style={{ marginTop:"0.75rem" }}>
              <span style={{ background:"#d1fae5", color:"#065f46", fontSize:"0.8rem", fontWeight:700, padding:"0.25rem 0.75rem", borderRadius:"99px" }}>✅ TEST ACCEPTED</span>
            </div>
          </div>

          {/* Patient Info */}
          <div style={{ background:"#f8faff", borderRadius:"10px", padding:"0.9rem", marginBottom:"1rem", border:"1px solid #e0e7ff" }}>
            <div style={{ display:"flex", alignItems:"center", gap:"0.4rem", marginBottom:"0.5rem", fontSize:"0.78rem", fontWeight:700, color:"#6366f1", textTransform:"uppercase", letterSpacing:"0.05em" }}>
              <User size={13} />Patient Information
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:"0.25rem" }}>
              <div>
                <div style={{ fontWeight:800, color:"#1e1b4b", fontSize:"0.98rem" }}>{patientName}</div>
                {patientAge && <div style={{ fontSize:"0.82rem", color:"#6b7280" }}>{patientAge}{patientGender ? ` · ${patientGender}` : ""}</div>}
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:"0.78rem", color:"#6b7280" }}>Healthcare ID</div>
                <div style={{ fontWeight:700, color:"#4338ca", fontSize:"0.88rem" }}>{healthcareId}</div>
              </div>
            </div>
          </div>

          {/* Test Info */}
          <div style={{ background:"#fafafa", borderRadius:"10px", padding:"0.9rem", marginBottom:"1rem", border:"1px solid #e5e7eb" }}>
            <div style={{ display:"flex", alignItems:"center", gap:"0.4rem", marginBottom:"0.5rem", fontSize:"0.78rem", fontWeight:700, color:"#6366f1", textTransform:"uppercase", letterSpacing:"0.05em" }}>
              <FlaskConical size={13} />Test Details
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"0.3rem" }}>
              <span style={{ color:"#6b7280", fontSize:"0.85rem" }}>Test Name</span>
              <span style={{ fontWeight:700, color:"#1e1b4b", fontSize:"0.9rem" }}>{testName}</span>
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"0.3rem" }}>
              <span style={{ color:"#6b7280", fontSize:"0.85rem" }}>Referred By</span>
              <span style={{ fontWeight:600, color:"#374151", fontSize:"0.85rem" }}>{advisingDoctor || "—"}</span>
            </div>
            {doctorSpecialty && (
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"0.3rem" }}>
                <span style={{ color:"#6b7280", fontSize:"0.85rem" }}>Specialty</span>
                <span style={{ color:"#6b7280", fontSize:"0.82rem" }}>{doctorSpecialty}</span>
              </div>
            )}
            <div style={{ display:"flex", justifyContent:"space-between" }}>
              <span style={{ color:"#6b7280", fontSize:"0.85rem" }}>Request Date</span>
              <span style={{ color:"#374151", fontSize:"0.85rem", display:"flex", alignItems:"center", gap:"0.25rem" }}><Calendar size={12} />{requestDate || new Date().toLocaleDateString("en-GB")}</span>
            </div>
          </div>

          {/* Billing — কত টাকা লাগবে */}
          <div style={{ borderRadius:"14px", padding:"1.1rem 1.25rem", marginBottom:"1rem", border:"2px solid #86efac", background:"linear-gradient(135deg,#f0fdf4,#dcfce7)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"0.4rem", alignItems:"center" }}>
              <span style={{ color:"#166534", fontSize:"0.85rem", fontWeight:700 }}>টেস্ট চার্জ (Test Charge):</span>
              <span style={{ fontWeight:700, color:"#166534" }}>৳ {displayPrice > 0 ? displayPrice.toLocaleString() : "TBC"}</span>
            </div>
            <div style={{ borderTop:"1.5px dashed #86efac", margin:"0.4rem 0" }} />
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ fontSize:"0.75rem", color:"#15803d", fontWeight:800, textTransform:"uppercase" }}>মোট কত টাকা লাগবে (Total Bill):</div>
                <div style={{ fontWeight:900, fontSize:"1.4rem", color:"#14532d" }}>৳ {displayPrice > 0 ? displayPrice.toLocaleString() : "To Be Confirmed"}</div>
              </div>
              <span style={{ background:paymentBadgeColor.bg, color:paymentBadgeColor.color, fontSize:"0.82rem", fontWeight:800, padding:"0.3rem 0.8rem", borderRadius:"99px", border:"1px solid rgba(0,0,0,0.1)" }}>{paymentBadgeColor.label}</span>
            </div>
          </div>

          {/* Room & Token — কত নম্বর রুমে যেতে হবে */}
          <div style={{ display:"grid", gridTemplateColumns:"1.2fr 0.8fr", gap:"0.75rem", marginBottom:"1rem" }}>
            <div style={{ background:"#eff6ff", borderRadius:"12px", padding:"0.95rem", border:"1.5px solid #bfdbfe" }}>
              <div style={{ fontSize:"0.75rem", color:"#2563eb", fontWeight:800, textTransform:"uppercase", letterSpacing:"0.05em", marginBottom:"0.3rem" }}>
                <MapPin size={13} style={{ verticalAlign:"middle", marginRight:4 }} />কত নম্বর রুমে যেতে হবে:
              </div>
              <div style={{ fontSize:"1.05rem", fontWeight:900, color:"#1e40af", lineHeight:1.3 }}>
                {roomNumber || "রুম নং ২০৪ (প্যাথলজি স্যাম্পল বুথ)"}
              </div>
            </div>
            <div style={{ background:"#f5f3ff", borderRadius:"12px", padding:"0.95rem", border:"1.5px solid #ddd6fe", textAlign:"center" }}>
              <div style={{ fontSize:"0.75rem", color:"#7c3aed", fontWeight:800, textTransform:"uppercase", letterSpacing:"0.05em", marginBottom:"0.3rem" }}>
                <Hash size={13} style={{ verticalAlign:"middle", marginRight:4 }} />টোকেন নম্বর
              </div>
              <div style={{ fontSize:"1.25rem", fontWeight:900, color:"#5b21b6" }}>{token}</div>
            </div>
          </div>

          {/* QR Code */}
          <div style={{ textAlign:"center", padding:"1.25rem", background:"#ffffff", borderRadius:"16px", border:"2px dashed #93c5fd", marginBottom:"0.5rem" }}>
            <div style={{ fontSize:"0.82rem", color:"#0284c7", fontWeight:800, marginBottom:"0.75rem", textTransform:"uppercase", letterSpacing:"0.05em" }}>
              📱 ভেরিফিকেশন QR কোড (Digital Token QR Code)
            </div>
            <div style={{ display:"inline-block", padding:"0.6rem", background:"#ffffff", borderRadius:"12px", boxShadow:"0 4px 12px rgba(0,0,0,0.06)", border:"1px solid #e2e8f0" }}>
              <QRCode value={qrValue} size={150} level="M" />
            </div>
            <div style={{ fontSize:"0.78rem", color:"#64748b", marginTop:"0.6rem", fontWeight:600 }}>
              ল্যাব বুথে এই QR কোডটি স্ক্যান করে স্যাম্পল জমা দিন • Token: <strong style={{ color:"#0284c7" }}>{token}</strong>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ padding:"0 1.5rem 1.5rem", display:"flex", gap:"0.5rem", flexWrap:"wrap" }}>
          <button onClick={handlePrint} style={btnStyle("#4338ca", "#fff")}>
            <Printer size={15} /> Print Receipt
          </button>
          <button onClick={handleDownload} style={btnStyle("#059669", "#fff")}>
            <Download size={15} /> Download
          </button>
          <button onClick={onClose} style={btnStyle("#f3f4f6", "#374151")}>
            <X size={15} /> Close
          </button>
        </div>
      </div>
    </div>
  );
}

function btnStyle(bg, color) {
  return {
    flex:1, minWidth:100, padding:"0.65rem 1rem",
    background: bg, color, border:"none", borderRadius:"10px",
    fontWeight:700, fontSize:"0.85rem", cursor:"pointer",
    display:"flex", alignItems:"center", justifyContent:"center", gap:"0.4rem",
    fontFamily:"inherit"
  };
}