import { useEffect, useRef, useState } from "react";
import {
  createLiverTransplant,
  confirmLiverTransplant,
  markLiverTransplantFailed,
  createPaymentOrder,
  loadRazorpay,
} from "../lib/api.js";
import PhoneField from "./PhoneField.jsx";
import { MCI_STATES } from "../lib/mciStates.js";

// Poster content (adapted to the site's design system).
const HIGHLIGHTS = [
  "Comprehensive coverage of liver transplant pathology from donor to recipient",
  "Expert faculty with extensive experience in hepatopathology",
  "Interactive case discussions with real-world scenarios",
  "Latest insights on digital pathology & AI",
  "Certificate of Participation for all delegates",
];

const ATTENDEES = [
  "Pathology Residents & Students",
  "Practicing Pathologists",
  "Hepatopathology Enthusiasts",
  "Transplant Team Members",
];

const SESSIONS = [
  {
    title: "Session 1",
    items: [
      "Normal liver",
      "Approach to grossing of explant liver",
      "Pathology of liver failure",
      "Current challenges in histopathological examination of liver cancer",
      "Pathological evaluation of liver donor biopsies (DDLT and LLDLT)",
    ],
  },
  {
    title: "Session 2",
    items: [
      "Acute TCMR and AMR",
      "Late allograft rejection",
      "Chronic rejection",
      "Biliary and vascular issues post-transplant",
      "Recurrence and de novo liver disease",
    ],
  },
  {
    title: "Session 3",
    items: [
      "Hepatic complication of drugs post liver transplant",
      "Post-transplantation lymphoproliferative lesions & opportunistic infections",
      "Pathology evaluation of pediatric liver tumours, gross and microscopy",
      "Digital pathology and AI in liver pathology",
    ],
  },
  {
    title: "Session 4",
    items: ["Case discussion: 7 cases (10 minutes each) — 70 minutes"],
  },
];

const EMPTY = {
  fullName: "", email: "", phone: "", department: "", designation: "",
  institution: "", mciNmcNumber: "", mciStateCouncil: "", address: "", city: "", state: "",
};

const bullet =
  "relative pl-6 leading-relaxed text-[#6E5C54] before:absolute before:left-0 before:top-0 before:font-bold before:text-[#C9A227] before:content-['›']";

export default function LiverTransplantPathology() {
  const [open, setOpen] = useState(false);

  return (
    <section id="liver-transplant-pathology" className="bg-[#FBF5E9] py-24 px-5 lg:px-10 xl:px-20 2xl:px-32">
      <div className="mx-auto max-w-[1180px]">
        <div className="mx-auto mb-12 max-w-[760px] text-center">
          <span className="mb-4 inline-flex items-center justify-center gap-3 text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-[#8A6A12]">
            <span className="h-px w-8 bg-[#8A6A12]" />
            Certificate Course
          </span>
          <h2 className="font-serif text-4xl font-bold text-[#6E1A2B] sm:text-5xl">Liver Transplant Pathology</h2>
          <p className="mt-4 text-lg italic text-[#6E5C54]">Learn. Understand. Excel in Liver Transplant Pathology.</p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm font-semibold text-[#6E1A2B]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A227]/60 bg-[#F3E7C6] px-4 py-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-[#8A6A12]"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
              12th Dec 2026, Saturday
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A227]/60 bg-[#F3E7C6] px-4 py-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-[#8A6A12]"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
              9 AM – 5 PM
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A227]/60 bg-[#F3E7C6] px-4 py-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-[#8A6A12]"><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0Z" /><circle cx="12" cy="10" r="3" /></svg>
              Radisson Blu Temple Bay, Mamallapuram
            </span>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Course highlights */}
          <div className="rounded-2xl border border-[#E7D9BB] bg-white p-7 shadow-[0_14px_40px_-24px_rgba(110,26,43,0.35)]">
            <h3 className="mb-4 font-serif text-2xl font-semibold text-[#6E1A2B]">Course Highlights</h3>
            <ul className="space-y-3">
              {HIGHLIGHTS.map((t) => <li key={t} className={bullet}>{t}</li>)}
            </ul>
            <h3 className="mb-4 mt-8 font-serif text-2xl font-semibold text-[#6E1A2B]">Who Should Attend?</h3>
            <ul className="space-y-3">
              {ATTENDEES.map((t) => <li key={t} className={bullet}>{t}</li>)}
            </ul>
          </div>

          {/* Program */}
          <div className="rounded-2xl border border-[#E7D9BB] bg-white p-7 shadow-[0_14px_40px_-24px_rgba(110,26,43,0.35)]">
            <h3 className="mb-4 font-serif text-2xl font-semibold text-[#6E1A2B]">Program</h3>
            <div className="space-y-5">
              {SESSIONS.map((s) => (
                <div key={s.title}>
                  <p className="mb-2 inline-block rounded-md bg-[#6E1A2B] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#FBF1DD]">{s.title}</p>
                  <ul className="space-y-1.5">
                    {s.items.map((t) => <li key={t} className={`${bullet} text-sm`}>{t}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fee + CTA */}
        <div className="mt-10 flex flex-col items-center justify-between gap-6 rounded-2xl border border-[#C9A227]/50 bg-[#6E1A2B] px-8 py-8 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#E7C766]">Registration Fee</p>
            <p className="mt-1 font-serif text-4xl font-bold text-white">₹1,000<span className="ml-2 align-middle text-sm font-normal text-[#F3E7C6]">(Inclusive of GST)</span></p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#C9A227] px-8 py-3.5 text-sm font-semibold text-[#3A1018] transition hover:-translate-y-0.5 hover:bg-[#e0b93b]"
          >
            Register / Book Now
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
          </button>
        </div>
      </div>

      {open && <BookingModal onClose={() => setOpen(false)} />}
    </section>
  );
}

/* ─────────────────────────── Booking modal ─────────────────────────── */

function BookingModal({ onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");
  const [done, setDone] = useState(null); // confirmation payload on success
  const dialogRef = useRef(null);
  const bookingRef = useRef(null); // { registrationId, amount } kept across retries

  // Body scroll-lock + Esc to close + initial focus.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape" && !paying) onClose(); };
    document.addEventListener("keydown", onKey);
    // Focus first field for keyboard users.
    setTimeout(() => dialogRef.current?.querySelector("input")?.focus(), 30);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); };
  }, [onClose, paying]);

  // Simple focus trap within the dialog.
  const onKeyDownTrap = (e) => {
    if (e.key !== "Tab") return;
    const nodes = dialogRef.current?.querySelectorAll(
      'button, input, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!nodes || !nodes.length) return;
    const list = Array.from(nodes).filter((n) => !n.disabled && n.offsetParent !== null);
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  const set = (k) => (e) => {
    const value = e?.target ? e.target.value : e;
    setForm((f) => ({ ...f, [k]: value }));
    setErrors((prev) => (prev[k] ? { ...prev, [k]: undefined } : prev));
  };

  function validate() {
    const e = {};
    const req = (k, msg) => { if (!String(form[k] || "").trim()) e[k] = msg; };
    req("fullName", "Full name is required.");
    if (!/^\S+@\S+\.\S+$/.test((form.email || "").trim())) e.email = "A valid email is required.";
    const digits = (form.phone || "").replace(/[^\d]/g, "");
    if (!form.phone) e.phone = "Phone number is required.";
    else if (digits.length < 7 || digits.length > 15) e.phone = "Enter a valid phone number.";
    req("department", "Department is required.");
    req("designation", "Designation is required.");
    req("institution", "Institution is required.");
    req("mciNmcNumber", "MCI / NMC number is required.");
    req("mciStateCouncil", "MCI State Council is required.");
    req("address", "Address is required.");
    req("city", "City is required.");
    req("state", "State is required.");
    return e;
  }

  async function proceed() {
    setPayError("");
    const found = validate();
    if (Object.keys(found).length) {
      setErrors(found);
      const first = Object.keys(found)[0];
      dialogRef.current?.querySelector(`[data-field="${first}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setPaying(true);
    try {
      const ready = await loadRazorpay();
      if (!ready) { setPayError("Couldn't load the payment gateway. Check your connection and retry."); return; }

      // Create (or reuse) the pending booking. The amount is set by the server.
      if (!bookingRef.current) {
        const res = await createLiverTransplant({
          fullName: form.fullName, email: form.email, phoneNumber: form.phone,
          department: form.department, designation: form.designation, institution: form.institution,
          mciNmcNumber: form.mciNmcNumber, mciStateCouncil: form.mciStateCouncil,
          address: form.address, city: form.city, state: form.state,
        });
        if (!res.ok) {
          setPayError((res.errors && res.errors.join(" ")) || "Couldn't start the booking. Please try again.");
          return;
        }
        bookingRef.current = { registrationId: res.registrationId, amount: res.amount };
      }
      const { registrationId, amount } = bookingRef.current;

      const order = await createPaymentOrder({ amount, currency: "₹", reference: registrationId });
      if (!order.ok || !order.orderId) {
        setPayError((order.errors && order.errors.join(" ")) || "Couldn't start the payment. Please try again.");
        return;
      }

      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "LTSICON Chennai 2026",
        description: "Liver Transplant Pathology Certificate Course",
        order_id: order.orderId,
        prefill: { name: form.fullName, email: form.email, contact: form.phone },
        theme: { color: "#6E1A2B" },
        handler: (resp) => finish(registrationId, resp),
        modal: {
          ondismiss: () => {
            setPaying(false);
            setPayError("Payment was cancelled. Your details are saved — you can retry.");
            markLiverTransplantFailed(registrationId, "cancelled").catch(() => {});
          },
        },
      });
      rzp.on("payment.failed", (resp) => {
        setPaying(false);
        setPayError(resp?.error?.description || "Payment failed. Your details are saved — you can retry.");
        markLiverTransplantFailed(registrationId, "failed").catch(() => {});
      });
      rzp.open();
    } catch {
      setPayError("Something went wrong starting the payment. Please try again.");
    } finally {
      setPaying(false);
    }
  }

  async function finish(registrationId, resp) {
    setPaying(true);
    const res = await confirmLiverTransplant(registrationId, {
      razorpay_order_id: resp.razorpay_order_id,
      razorpay_payment_id: resp.razorpay_payment_id,
      razorpay_signature: resp.razorpay_signature,
    });
    setPaying(false);
    if (res.ok) setDone(res);
    else setPayError((res.errors && res.errors.join(" ")) || "Payment verification failed. Please contact us with your payment id.");
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lt-modal-title"
      onMouseDown={(e) => { if (e.target === e.currentTarget && !paying) onClose(); }}
    >
      <div
        ref={dialogRef}
        onKeyDown={onKeyDownTrap}
        className="my-6 w-full max-w-2xl rounded-2xl bg-[#FBF5E9] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between rounded-t-2xl border-b border-[#E7D9BB] bg-[#6E1A2B] px-6 py-4">
          <h3 id="lt-modal-title" className="font-serif text-lg font-semibold text-[#FBF1DD]">
            Liver Transplant Pathology — Registration
          </h3>
          <button
            type="button"
            onClick={() => !paying && onClose()}
            aria-label="Close"
            className="rounded-full p-1.5 text-[#FBF1DD] transition hover:bg-white/15 disabled:opacity-40"
            disabled={paying}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="max-h-[75vh] overflow-y-auto px-6 py-5">
          {done ? (
            <SuccessView data={done} onClose={onClose} />
          ) : (
            <>
              <div className="mb-4 flex items-center justify-between rounded-xl border border-[#C9A227]/50 bg-[#F3E7C6] px-4 py-3">
                <span className="text-sm font-semibold text-[#6E1A2B]">Service Fee</span>
                <span className="font-serif text-xl font-bold text-[#6E1A2B]">₹1,000 <span className="text-xs font-normal">(Incl. GST)</span></span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full Name" req name="fullName" error={errors.fullName}>
                  <input className={cls(errors.fullName)} value={form.fullName} onChange={set("fullName")} placeholder="Your full name" />
                </Field>
                <Field label="Email" req name="email" error={errors.email}>
                  <input type="email" className={cls(errors.email)} value={form.email} onChange={set("email")} placeholder="name@institution.org" />
                </Field>
                <Field label="Phone Number" req name="phone" error={errors.phone}>
                  <PhoneField value={form.phone} onChange={set("phone")} className={cls(errors.phone)} />
                </Field>
                <Field label="Department" req name="department" error={errors.department}>
                  <input className={cls(errors.department)} value={form.department} onChange={set("department")} placeholder="e.g. Pathology" />
                </Field>
                <Field label="Designation" req name="designation" error={errors.designation}>
                  <input className={cls(errors.designation)} value={form.designation} onChange={set("designation")} placeholder="e.g. Consultant Pathologist" />
                </Field>
                <Field label="Institution" req name="institution" error={errors.institution}>
                  <input className={cls(errors.institution)} value={form.institution} onChange={set("institution")} placeholder="Hospital / College" />
                </Field>
                <Field label="MCI / NMC Number" req name="mciNmcNumber" error={errors.mciNmcNumber}>
                  <input className={cls(errors.mciNmcNumber)} value={form.mciNmcNumber} onChange={set("mciNmcNumber")} placeholder="Registration number" />
                </Field>
                <Field label="MCI State Council" req name="mciStateCouncil" error={errors.mciStateCouncil}>
                  <select className={cls(errors.mciStateCouncil)} value={form.mciStateCouncil} onChange={set("mciStateCouncil")}>
                    <option value="">Select State Council</option>
                    {MCI_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </Field>
                <Field label="Address" req name="address" error={errors.address} full>
                  <textarea rows={2} className={cls(errors.address)} value={form.address} onChange={set("address")} placeholder="Street address" />
                </Field>
                <Field label="City" req name="city" error={errors.city}>
                  <input className={cls(errors.city)} value={form.city} onChange={set("city")} placeholder="City" />
                </Field>
                <Field label="State" req name="state" error={errors.state}>
                  <input className={cls(errors.state)} value={form.state} onChange={set("state")} placeholder="State" />
                </Field>
              </div>

              {payError && (
                <p className="mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">{payError}</p>
              )}

              <div className="mt-6 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
                <button type="button" onClick={() => !paying && onClose()} disabled={paying}
                  className="rounded-full border border-[#E7D9BB] px-6 py-3 text-sm font-semibold text-[#6E1A2B] transition hover:bg-[#F3E7C6] disabled:opacity-40">
                  Cancel
                </button>
                <button type="button" onClick={proceed} disabled={paying}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6E1A2B] px-7 py-3 text-sm font-semibold text-[#FBF1DD] transition hover:-translate-y-0.5 hover:bg-[#4A1220] disabled:cursor-not-allowed disabled:opacity-60">
                  {paying ? "Processing…" : "Proceed to Pay ₹1,000"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function SuccessView({ data, onClose }) {
  const dt = data.date ? new Date(data.date) : new Date();
  const detail = (label, value) => (
    <div className="flex justify-between gap-4 border-b border-[#F0E7D3] py-2 text-sm last:border-b-0">
      <span className="text-[#8A6A12]">{label}</span>
      <span className="text-right font-semibold text-[#33242A]">{value || "—"}</span>
    </div>
  );
  return (
    <div className="text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
        <svg viewBox="0 0 24 24" fill="none" stroke="#16794c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7"><path d="M20 6 9 17l-5-5" /></svg>
      </div>
      <h4 className="font-serif text-2xl font-bold text-[#6E1A2B]">Payment Successful</h4>
      <p className="mx-auto mt-1 max-w-md text-sm text-[#6E5C54]">
        Your Liver Transplant Pathology registration is confirmed. A confirmation email with your invoice has been sent.
      </p>
      <div className="mx-auto mt-5 max-w-md rounded-xl border border-[#E7D9BB] bg-white px-5 py-3 text-left">
        {detail("Registration ID", data.registrationId)}
        {detail("Name", data.fullName)}
        {detail("Email", data.email)}
        {detail("Service", data.serviceName)}
        {detail("Amount Paid", `₹${Number(data.amountPaid || 0).toLocaleString("en-IN")}`)}
        {detail("Payment Status", "Paid")}
        {detail("Transaction / Payment ID", data.transactionId)}
        {detail("Date & Time", dt.toLocaleString("en-IN"))}
      </div>
      <button type="button" onClick={onClose}
        className="mt-6 rounded-full bg-[#6E1A2B] px-8 py-3 text-sm font-semibold text-[#FBF1DD] transition hover:bg-[#4A1220]">
        Done
      </button>
    </div>
  );
}

/* helpers */
function cls(error) {
  return `w-full rounded-[12px] border ${error ? "border-red-400" : "border-[#D2D2D7]"} bg-white px-4 py-2.5 text-base text-[#33242A] outline-none focus:border-[#6E1A2B] sm:text-sm`;
}

function Field({ label, req, name, error, full, children }) {
  return (
    <label data-field={name} className={`flex flex-col gap-1.5 ${full ? "sm:col-span-2" : ""}`}>
      <span className="text-sm font-semibold text-[#6E1A2B]">
        {label}{req && <span className="text-red-500"> *</span>}
      </span>
      {children}
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  );
}
