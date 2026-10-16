// Thin client for the LTSICON backend.
//
// Design goal: NEVER break the existing UI. Every call is best-effort — if the
// backend is down or misconfigured, these resolve to { ok:false } instead of
// throwing, and the localStorage-based flow keeps working exactly as before.
//
// Set the API origin at build time with VITE_API_BASE (defaults to localhost).

const API_BASE = import.meta.env?.VITE_API_BASE || "";

// Read the login token (shared with serverAuth.js) for authed calls.
function authHeader() {
  try {
    const t = localStorage.getItem("ltsi_token");
    return t ? { authorization: `Bearer ${t}` } : {};
  } catch {
    return {};
  }
}

async function request(path, { method = "POST", body, isForm = false, auth = false } = {}) {
  try {
    const res = await fetch(`${API_BASE}/api${path}`, {
      method,
      headers: {
        ...(isForm ? {} : { "content-type": "application/json" }),
        ...(auth ? authHeader() : {}),
      },
      body: isForm ? body : body ? JSON.stringify(body) : undefined,
    });
    let data = null;
    try {
      data = await res.json();
    } catch {
      /* non-JSON response */
    }
    if (!res.ok) {
      return { ok: false, status: res.status, errors: data?.errors || ["Request failed."] };
    }
    return { ok: true, status: res.status, ...(data || {}) };
  } catch (err) {
    // Network error / backend offline — don't surface as a thrown exception.
    return { ok: false, offline: true, errors: [err?.message || "Network error."] };
  }
}

/**
 * Submit an abstract. Pass a plain object of fields; if `file` (a File) is
 * present it's sent as multipart/form-data, otherwise as JSON.
 */
export async function submitAbstract(fields, onProgress) {
  const { file, ...rest } = fields;
  if (file) {
    const contentType = file.type || "application/octet-stream";
    // Try S3 direct upload first: ask the backend for a presigned PUT URL, upload
    // the file straight to S3 (bypasses Cloudflare + the server), then submit the
    // abstract with the S3 key.
    const pre = await request("/abstracts/presign", { body: { fileName: file.name, fileType: contentType } });
    if (pre.ok && pre.uploadUrl && pre.key) {
      const put = await putToS3(pre.uploadUrl, file, contentType, onProgress);
      if (!put.ok) return { ok: false, errors: ["The file upload failed. Please check your connection and try again."] };
      return request("/abstracts", {
        body: { ...rest, s3Key: pre.key, fileName: file.name, fileSize: file.size, fileMime: contentType },
      });
    }
    // Fallback (S3 not configured): multipart through the server (local disk).
    const fd = new FormData();
    Object.entries(rest).forEach(([k, v]) =>
      fd.append(k, Array.isArray(v) ? JSON.stringify(v) : v ?? "")
    );
    fd.append("file", file);
    return uploadWithProgress(`${API_BASE}/api/abstracts`, fd, onProgress);
  }
  return request("/abstracts", { body: rest });
}

// Direct PUT of a File to a presigned S3 URL. The Content-Type MUST match what
// the presign used. Resolves { ok } and never throws.
function putToS3(url, file, contentType, onProgress) {
  return new Promise((resolve) => {
    try {
      const xhr = new XMLHttpRequest();
      xhr.open("PUT", url);
      xhr.setRequestHeader("Content-Type", contentType);
      if (xhr.upload && typeof onProgress === "function") {
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
        };
      }
      xhr.onload = () => resolve({ ok: xhr.status >= 200 && xhr.status < 300, status: xhr.status });
      xhr.onerror = () => resolve({ ok: false });
      xhr.send(file);
    } catch {
      resolve({ ok: false });
    }
  });
}

// Multipart upload with a progress callback (server fallback). Resolves to the
// same shape as request() — never throws.
function uploadWithProgress(url, formData, onProgress) {
  return new Promise((resolve) => {
    try {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", url);
      if (xhr.upload && typeof onProgress === "function") {
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
        };
      }
      xhr.onload = () => {
        let data = null;
        try { data = JSON.parse(xhr.responseText); } catch { /* non-JSON */ }
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve({ ok: true, status: xhr.status, ...(data || {}) });
        } else {
          resolve({ ok: false, status: xhr.status, errors: (data && data.errors) || ["Upload failed."] });
        }
      };
      xhr.onerror = () => resolve({ ok: false, offline: true, errors: ["Network error during upload."] });
      xhr.ontimeout = () => resolve({ ok: false, errors: ["The upload timed out. Please try again."] });
      xhr.send(formData);
    } catch (err) {
      resolve({ ok: false, offline: true, errors: [err?.message || "Upload failed."] });
    }
  });
}

/** Step 1 lead capture. */
export function createRegistration(payload) {
  return request("/registrations", { body: payload });
}

/** For the logged-in delegate: existing paid registration + purchased workshops. */
export function myRegistrationSummary() {
  return request("/registrations/my-summary", { method: "GET", auth: true });
}

/** Mark a pending registration as failed (called when a Razorpay payment fails). */
export function markRegistrationFailed(reference) {
  return request(`/registrations/${encodeURIComponent(reference)}/fail`, { method: "PUT" });
}

/** Create a Razorpay order for the given amount (major units, e.g. rupees). */
export function createPaymentOrder({ amount, currency, reference }) {
  return request("/payments/order", { body: { amount, currency, reference } });
}

/** Loads the Razorpay Checkout script once; resolves true when window.Razorpay is ready. */
export function loadRazorpay() {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if (window.Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

/**
 * Final-step payment confirmation for an existing reference (JSON).
 * Includes the verified Razorpay ids (order/payment/signature).
 */
export function confirmRegistration(reference, payload) {
  return request(`/registrations/${encodeURIComponent(reference)}`, {
    method: "PUT",
    body: payload || {},
  });
}

// ── Liver Transplant Pathology (standalone service; no login) ──

/** Create a pending Liver Transplant booking. Returns { registrationId, amount }. */
export function createLiverTransplant(payload) {
  return request("/liver-transplant", { body: payload });
}

/** Confirm a Liver Transplant booking after a verified Razorpay payment. */
export function confirmLiverTransplant(registrationId, payload) {
  return request(`/liver-transplant/${encodeURIComponent(registrationId)}`, {
    method: "PUT",
    body: payload || {},
  });
}

/** Mark a Liver Transplant booking failed/cancelled (payment aborted). */
export function markLiverTransplantFailed(registrationId, status = "failed") {
  return request(`/liver-transplant/${encodeURIComponent(registrationId)}/fail`, {
    method: "PUT",
    body: { status },
  });
}

// ── Accommodation booking (standalone; no login) ──
export function createAccommodation(payload) {
  return request("/accommodation", { body: payload });
}
export function confirmAccommodation(bookingId, payload) {
  return request(`/accommodation/${encodeURIComponent(bookingId)}`, { method: "PUT", body: payload || {} });
}
export function markAccommodationFailed(bookingId, status = "failed") {
  return request(`/accommodation/${encodeURIComponent(bookingId)}/fail`, { method: "PUT", body: { status } });
}
