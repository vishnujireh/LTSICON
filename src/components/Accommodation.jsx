import { useEffect, useRef, useState } from "react";
import {
  createAccommodation,
  confirmAccommodation,
  markAccommodationFailed,
  createPaymentOrder,
  loadRazorpay,
} from "../lib/api.js";
import PhoneField from "./PhoneField.jsx";

const GST_RATE = 18;
const OCCUPANCY = [
  { key: "Single Occupancy", rate: 15000 },
  { key: "Double Occupancy", rate: 18000 },
  { key: "Twin-Sharing Occupancy", rate: 10000 },
];
const HOTELS = ["Grande Bay Resort", "Welcom ITC", "Four Points by Sheraton"];

const ALT_HOTELS = [
  { name: "Grande Bay Resort And Spa", dist: "Approx. 400 m from the venue · 5-min walk", url: "https://share.google/L3Odc01gSwhSTBay8" },
  { name: "Welcomhotel by ITC Hotels, Kences Palm Beach", dist: "Approx. 3.8 km from the venue · 5-min drive", url: "https://share.google/AxunoI4L9Eqv4KDWU" },
  { name: "Four Points by Sheraton Mahabalipuram Resort & Convention Center", dist: "Approx. 3.9 km from the venue · 5-min drive", url: "https://share.google/TpWtvpIA1RFWeFbRk" },
];

const TERMS = [
  "Accommodation is subject to availability and confirmed only after verification of the accommodation payment.",
  "The above rates are per room per night, excluding applicable GST.",
  "Hotel allocation will be made by the Conference Secretariat based on availability.",
  "Check-in and check-out will be as per the respective hotel's standard timings.",
  "Any additional charges during the stay (extra bed, room service, laundry, minibar, additional nights, upgrades, or other personal expenses) will be borne by the guest.",
  "Any change in check-in/check-out dates or room occupancy is subject to availability and applicable charges.",
  "Cancellation and refund, if applicable, will be governed by the conference/accommodation cancellation policy.",
  "Guests must carry a valid photo ID at the time of check-in.",
  "The Conference Secretariat is not responsible for personal belongings, loss, damage, or expenses incurred during the hotel stay.",
  "By submitting this form, the delegate confirms the information is accurate and agrees to abide by these terms.",
];

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;
const EMPTY = { fullName: "", phone: "", email: "", conferenceRegNo: "", checkIn: "", checkOut: "", roomOccupancy: "", hotelPreference: "" };

function nightsBetween(ci, co) {
  const a = Date.parse(ci), b = Date.parse(co);
  if (Number.isNaN(a) || Number.isNaN(b) || b <= a) return 0;
  return Math.round((b - a) / 86400000);
}

const cls = (err) => `w-full rounded-[12px] border ${err ? "border-red-400" : "border-[#D2D2D7]"} bg-white px-4 py-2.5 text-base text-[#33242A] outline-none focus:border-[#6E1A2B] sm:text-sm`;

// Defined at module level (NOT inside the modal) so inputs keep focus while typing.
function AField({ label, name, req, full, error, children }) {
  return (
    <label data-field={name} className={`flex flex-col gap-1.5 ${full ? "sm:col-span-2" : ""}`}>
      <span className="text-sm font-semibold text-[#6E1A2B]">{label}{req && <span className="text-red-500"> *</span>}</span>
      {children}
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  );
}

export default function Accommodation() {
  const [open, setOpen] = useState(false);
  return (
    <section id="accommodation" className="bg-[#F4ECD9] py-24 px-5 lg:px-10 xl:px-20 2xl:px-32">
      <div className="mx-auto max-w-[1040px]">
        <div className="mx-auto mb-12 max-w-[760px] text-center">
          <span className="mb-4 inline-flex items-center justify-center gap-3 text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-[#8A6A12]">
            <span className="h-px w-8 bg-[#8A6A12]" />
            Stay with us
          </span>
          <h2 className="font-serif text-4xl font-bold text-[#6E1A2B] sm:text-5xl">Accommodation Booking</h2>
          <p className="mt-4 text-[#6E5C54]">Book your stay for LTSICON 2026. Rates are per room per night (excluding 18% GST).</p>
        </div>

        {/* Tariff */}
        <div className="grid gap-4 sm:grid-cols-3">
          {OCCUPANCY.map((o) => (
            <div key={o.key} className="rounded-2xl border border-[#E7D9BB] bg-white p-6 text-center shadow-[0_14px_40px_-28px_rgba(110,26,43,0.35)]">
              <p className="font-serif text-lg font-semibold text-[#6E1A2B]">{o.key}</p>
              <p className="mt-2 font-serif text-3xl font-bold text-[#6E1A2B]">{money(o.rate)}</p>
              <p className="mt-1 text-xs text-[#6E5C54]">+ 18% GST · per room / night</p>
            </div>
          ))}
        </div>

        {/* Venue sold out + alternate hotels */}
        <div className="mt-8 rounded-2xl border border-[#C9A227]/50 bg-[#FBF5E9] p-6">
          <p className="text-sm text-[#6E5C54]">
            Accommodation at the venue — <b className="text-[#6E1A2B]">Radisson Blu Resort Temple Bay, Mamallapuram</b> — is <b className="text-[#6E1A2B]">SOLD OUT</b>.
            The alternate hotels available for booking are:
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {ALT_HOTELS.map((h) => (
              <a key={h.name} href={h.url} target="_blank" rel="noreferrer"
                className="group rounded-xl border border-[#E7D9BB] bg-white p-4 transition hover:-translate-y-0.5 hover:border-[#C9A227]">
                <p className="font-semibold text-[#6E1A2B] group-hover:underline">{h.name}</p>
                <p className="mt-1 text-xs text-[#6E5C54]">{h.dist}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#8A6A12]">View on map
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3"><path d="M7 17 17 7M7 7h10v10" /></svg>
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl bg-gradient-to-r from-[#6E1A2B] to-[#8A2338] px-8 py-7 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-serif text-xl font-bold text-[#FBF1DD]">Ready to book your stay?</p>
            <p className="mt-1 text-sm text-[#F3E7C6]">You'll need your paid conference registration number.</p>
          </div>
          <button type="button" onClick={() => setOpen(true)}
            className="cursor-pointer inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C9A227] px-8 py-3.5 text-sm font-bold text-[#3A1018] transition hover:-translate-y-0.5 hover:bg-[#e0b93b]">
            Book Accommodation
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
          </button>
        </div>

        {/* Terms */}
        <details className="mt-6 rounded-2xl border border-[#E7D9BB] bg-white p-5">
          <summary className="cursor-pointer text-sm font-semibold text-[#6E1A2B]">Terms &amp; Conditions</summary>
          <ol className="mt-3 ml-5 list-decimal space-y-1.5 text-sm text-[#6E5C54]">
            {TERMS.map((t, i) => <li key={i}>{t}</li>)}
          </ol>
        </details>
      </div>

      {open && <BookingModal onClose={() => setOpen(false)} />}
    </section>
  );
}

function BookingModal({ onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");
  const [done, setDone] = useState(null);
  const dialogRef = useRef(null);
  const bookingRef = useRef(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape" && !paying) onClose(); };
    document.addEventListener("keydown", onKey);
    setTimeout(() => dialogRef.current?.querySelector("input")?.focus(), 30);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); };
  }, [onClose, paying]);

  const set = (k) => (e) => {
    const value = e?.target ? e.target.value : e;
    setForm((f) => ({ ...f, [k]: value }));
    setErrors((prev) => (prev[k] ? { ...prev, [k]: undefined } : prev));
    bookingRef.current = null; // details changed → re-create the booking server-side
  };

  const rate = OCCUPANCY.find((o) => o.key === form.roomOccupancy)?.rate || 0;
  const nights = nightsBetween(form.checkIn, form.checkOut);
  const base = rate * nights;
  const gst = Math.round(base * (GST_RATE / 100));
  const total = base + gst;

  function validate() {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required.";
    if (!/^\S+@\S+\.\S+$/.test((form.email || "").trim())) e.email = "A valid email is required.";
    const digits = (form.phone || "").replace(/[^\d]/g, "");
    if (!form.phone) e.phone = "Phone number is required.";
    else if (digits.length < 7 || digits.length > 15) e.phone = "Enter a valid phone number.";
    if (!form.conferenceRegNo.trim()) e.conferenceRegNo = "Conference registration number is required.";
    if (!form.checkIn) e.checkIn = "Check-in date is required.";
    if (!form.checkOut) e.checkOut = "Check-out date is required.";
    if (form.checkIn && form.checkOut && nights < 1) e.checkOut = "Check-out must be after check-in.";
    if (!form.roomOccupancy) e.roomOccupancy = "Please select room occupancy.";
    return e;
  }

  async function proceed() {
    setPayError("");
    const found = validate();
    if (Object.keys(found).length) {
      setErrors(found);
      dialogRef.current?.querySelector(`[data-field="${Object.keys(found)[0]}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setPaying(true);
    try {
      const ready = await loadRazorpay();
      if (!ready) { setPayError("Couldn't load the payment gateway. Check your connection and retry."); return; }

      if (!bookingRef.current) {
        const res = await createAccommodation({
          fullName: form.fullName, phoneNumber: form.phone, email: form.email,
          conferenceRegNo: form.conferenceRegNo, checkIn: form.checkIn, checkOut: form.checkOut,
          roomOccupancy: form.roomOccupancy, hotelPreference: form.hotelPreference || undefined,
        });
        if (!res.ok) { setPayError((res.errors && res.errors.join(" ")) || "Couldn't start the booking. Please try again."); return; }
        bookingRef.current = { bookingId: res.bookingId, amount: res.amount };
      }
      const { bookingId, amount } = bookingRef.current;

      const order = await createPaymentOrder({ amount, currency: "₹", reference: bookingId });
      if (!order.ok || !order.orderId) { setPayError((order.errors && order.errors.join(" ")) || "Couldn't start the payment."); return; }

      const rzp = new window.Razorpay({
        key: order.keyId, amount: order.amount, currency: order.currency,
        name: "LTSICON Chennai 2026", description: "Accommodation Booking",
        order_id: order.orderId,
        prefill: { name: form.fullName, email: form.email, contact: form.phone },
        theme: { color: "#6E1A2B" },
        handler: (resp) => finish(bookingId, resp),
        modal: { ondismiss: () => { setPaying(false); setPayError("Payment was cancelled. Your details are saved — you can retry."); markAccommodationFailed(bookingId, "cancelled").catch(() => {}); } },
      });
      rzp.on("payment.failed", (resp) => { setPaying(false); setPayError(resp?.error?.description || "Payment failed. You can retry."); markAccommodationFailed(bookingId, "failed").catch(() => {}); });
      rzp.open();
    } catch {
      setPayError("Something went wrong starting the payment. Please try again.");
    } finally {
      setPaying(false);
    }
  }

  async function finish(bookingId, resp) {
    setPaying(true);
    const res = await confirmAccommodation(bookingId, {
      razorpay_order_id: resp.razorpay_order_id,
      razorpay_payment_id: resp.razorpay_payment_id,
      razorpay_signature: resp.razorpay_signature,
    });
    setPaying(false);
    if (res.ok) setDone(res);
    else setPayError((res.errors && res.errors.join(" ")) || "Payment verification failed. Please contact us with your payment id.");
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm sm:items-center"
      role="dialog" aria-modal="true"
      onMouseDown={(e) => { if (e.target === e.currentTarget && !paying) onClose(); }}>
      <div ref={dialogRef} className="my-6 w-full max-w-2xl rounded-2xl bg-[#FBF5E9] shadow-2xl">
        <div className="flex items-center justify-between rounded-t-2xl border-b border-[#E7D9BB] bg-[#6E1A2B] px-6 py-4">
          <h3 className="font-serif text-lg font-semibold text-[#FBF1DD]">Accommodation Booking</h3>
          <button type="button" onClick={() => !paying && onClose()} aria-label="Close" disabled={paying}
            className="cursor-pointer rounded-full p-1.5 text-[#FBF1DD] transition hover:bg-white/15 disabled:opacity-40">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="max-h-[75vh] overflow-y-auto px-6 py-5">
          {done ? (
            <SuccessView data={done} onClose={onClose} />
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <AField label="Full Name" name="fullName" req error={errors.fullName}><input className={cls(errors.fullName)} value={form.fullName} onChange={set("fullName")} placeholder="Your full name" /></AField>
                <AField label="Email" name="email" req error={errors.email}><input type="email" className={cls(errors.email)} value={form.email} onChange={set("email")} placeholder="name@email.com" /></AField>
                <AField label="Phone Number" name="phone" req error={errors.phone}><PhoneField value={form.phone} onChange={set("phone")} className={cls(errors.phone)} /></AField>
                <AField label="Conference Registration Number" name="conferenceRegNo" req error={errors.conferenceRegNo}><input className={cls(errors.conferenceRegNo)} value={form.conferenceRegNo} onChange={set("conferenceRegNo")} placeholder="e.g. LTSICON_0094" /></AField>
                <AField label="Check-in Date" name="checkIn" req error={errors.checkIn}><input type="date" className={cls(errors.checkIn)} value={form.checkIn} onChange={set("checkIn")} /></AField>
                <AField label="Check-out Date" name="checkOut" req error={errors.checkOut}><input type="date" className={cls(errors.checkOut)} value={form.checkOut} onChange={set("checkOut")} /></AField>
                <AField label="Room Occupancy" name="roomOccupancy" req error={errors.roomOccupancy}>
                  <select className={cls(errors.roomOccupancy)} value={form.roomOccupancy} onChange={set("roomOccupancy")}>
                    <option value="">Select occupancy</option>
                    {OCCUPANCY.map((o) => <option key={o.key} value={o.key}>{o.key} — {money(o.rate)}/night</option>)}
                  </select>
                </AField>
                <AField label="Hotel Preference (optional)" name="hotelPreference">
                  <select className={cls()} value={form.hotelPreference} onChange={set("hotelPreference")}>
                    <option value="">No preference</option>
                    {HOTELS.map((h) => <option key={h} value={h}>{h}</option>)}
                  </select>
                </AField>
              </div>

              <p className="mt-2 text-xs text-[#6E5C54]">Hotel preference does not guarantee allocation. Allocation rights lie with the Organizing Committee as per conference policy.</p>

              {/* Live price */}
              <div className="mt-5 rounded-xl border border-[#C9A227]/50 bg-[#F3E7C6] p-4 text-sm">
                {nights > 0 && rate > 0 ? (
                  <div className="space-y-1 text-[#6E1A2B]">
                    <div className="flex justify-between"><span>{money(rate)} × {nights} night{nights === 1 ? "" : "s"}</span><span>{money(base)}</span></div>
                    <div className="flex justify-between"><span>GST (18%)</span><span>{money(gst)}</span></div>
                    <div className="mt-1 flex justify-between border-t border-[#C9A227]/50 pt-1 font-serif text-lg font-bold"><span>Total payable</span><span>{money(total)}</span></div>
                  </div>
                ) : (
                  <p className="text-[#6E5C54]">Select occupancy and valid dates to see the total.</p>
                )}
              </div>

              {payError && <p className="mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">{payError}</p>}

              <div className="mt-6 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
                <button type="button" onClick={() => !paying && onClose()} disabled={paying} className="rounded-full border cursor-pointer border-[#E7D9BB] px-6 py-3 text-sm font-semibold text-[#6E1A2B] transition hover:bg-[#F3E7C6] disabled:opacity-40">Cancel</button>
                <button type="button" onClick={proceed} disabled={paying || total <= 0}
                  className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-full bg-[#6E1A2B] px-7 py-3 text-sm font-semibold text-[#FBF1DD] transition hover:-translate-y-0.5 hover:bg-[#4A1220] disabled:cursor-not-allowed disabled:opacity-60">
                  {paying ? "Processing…" : total > 0 ? `Proceed to Pay ${money(total)}` : "Proceed to Pay"}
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
      <p className="mx-auto mt-1 max-w-md text-sm text-[#6E5C54]">Your accommodation booking is confirmed. A confirmation email with your invoice has been sent. Hotel allocation is subject to availability.</p>
      <div className="mx-auto mt-5 max-w-md rounded-xl border border-[#E7D9BB] bg-white px-5 py-3 text-left">
        {detail("Booking ID", data.bookingId)}
        {detail("Name", data.fullName)}
        {detail("Check-in", data.checkIn)}
        {detail("Check-out", data.checkOut)}
        {detail("Nights", data.nights)}
        {detail("Room Occupancy", data.roomOccupancy)}
        {detail("Hotel Preference", data.hotelPreference || "No preference")}
        {detail("Amount Paid", money(data.amountPaid))}
        {detail("Payment Status", "Paid")}
        {detail("Transaction / Payment ID", data.transactionId)}
        {detail("Date & Time", dt.toLocaleString("en-IN"))}
      </div>
      <button type="button" onClick={onClose} className="mt-6 rounded-full bg-[#6E1A2B] px-8 py-3 text-sm font-semibold text-[#FBF1DD] transition hover:bg-[#4A1220]">Done</button>
    </div>
  );
}
