import { useState } from "react";

const FORMS = {
  master: "https://forms.gle/6keNCWeUATBPmEFfA",
  shark: "https://forms.gle/VohNPB31uw4BiFxi7",
};

/* ---------- tiny icon set (inline, currentColor) ---------- */
const Icon = {
  film: (c = "") => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" /><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5" /></svg>,
  bulb: (c = "") => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1h6c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2Z" /></svg>,
  check: (c = "") => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>,
  list: (c = "") => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></svg>,
  trophy: (c = "") => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z" /></svg>,
  users: (c = "") => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
  target: (c = "") => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>,
  shield: (c = "") => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /></svg>,
  arrow: (c = "") => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M7 7h10v10" /></svg>,
  star: (c = "") => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z" /></svg>,
};

/* ---------- reusable building blocks ---------- */
function StatChip({ icon, children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-[#FBF1DD] backdrop-blur-sm ring-1 ring-white/20">
      <span className="h-4 w-4">{icon}</span>
      {children}
    </span>
  );
}

function Hero({ eyebrow, title, subtitle, tagline, stats }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#6E1A2B] via-[#5a1422] to-[#3A1018] p-8 text-[#FBF1DD] sm:p-10">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#C9A227]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-[#C9A227]/10 blur-3xl" />
      <div className="relative">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#C9A227]/20 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#E7C766] ring-1 ring-[#C9A227]/40">
          {eyebrow}
        </span>
        <h3 className="mt-4 font-serif text-3xl font-bold leading-tight sm:text-4xl">{title}</h3>
        <p className="mt-2 text-lg font-semibold text-[#E7C766]">{subtitle}</p>
        <p className="mt-1 italic text-[#F3E7C6]/90">{tagline}</p>
        {stats?.length ? (
          <div className="mt-6 flex flex-wrap gap-2.5">
            {stats.map((s, i) => <StatChip key={i} icon={s.icon}>{s.text}</StatChip>)}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Panel({ icon, title, children }) {
  return (
    <div className="rounded-2xl border border-[#EADFC6] bg-white p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#FBF5E9] text-[#6E1A2B] ring-1 ring-[#EADFC6]">
          <span className="h-5 w-5">{icon}</span>
        </span>
        <h4 className="font-serif text-lg font-bold text-[#6E1A2B]">{title}</h4>
      </div>
      {children}
    </div>
  );
}

// Grid of items each with a gold check — modern replacement for a plain bullet list.
function CheckGrid({ items, cols = "sm:grid-cols-2" }) {
  return (
    <div className={`grid grid-cols-1 gap-3 ${cols}`}>
      {items.map((t) => (
        <div key={t} className="flex items-start gap-3 rounded-xl border border-[#EADFC6] bg-[#FDFaf3] px-4 py-3">
          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#6E1A2B] text-white">
            {Icon.check("h-3 w-3")}
          </span>
          <span className="text-sm leading-relaxed text-[#4A4038]">{t}</span>
        </div>
      ))}
    </div>
  );
}

function Cta({ href, children }) {
  return (
    <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl bg-gradient-to-r from-[#6E1A2B] to-[#8A2338] p-6 text-center sm:flex-row sm:justify-between sm:text-left">
      <p className="font-serif text-lg font-semibold text-[#FBF1DD]">{children}</p>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C9A227] px-7 py-3 text-sm font-bold text-[#3A1018] transition hover:-translate-y-0.5 hover:bg-[#e0b93b]"
      >
        Submit via Google Form
        {Icon.arrow("h-4 w-4")}
      </a>
    </div>
  );
}

/* ---------------------------- Master Class ---------------------------- */
function MasterClass() {
  return (
    <div className="space-y-6">
      <Hero
        eyebrow="Master Video Class"
        title="Technical Advances & Innovations in Liver Transplantation"
        subtitle="Teach a technique. Share an idea. Advance transplantation."
        tagline="The LTSICON 2026 Master Video Class invites submissions showcasing technical innovations, surgical refinements and practical solutions to challenging problems in liver transplantation. Submissions are open to all. This session goes beyond showing an operation. Each video should explain the technique, the thinking behind it and the key lessons for others."
        // stats={[
        //   { icon: Icon.film("h-4 w-4"), text: "Video ≤ 8 min" },
        //   { icon: Icon.list("h-4 w-4"), text: "150-word description" },
        //   { icon: Icon.star("h-4 w-4"), text: "6 selected" },
        //   { icon: Icon.check("h-4 w-4"), text: "Open to all" },
        // ]}
      />

      

      <Panel icon={Icon.bulb("h-5 w-5")} title="What can be submitted?">
        <CheckGrid items={[
          "Innovative or modified transplant techniques",
          "Solutions to challenging intraoperative problems",
          "Complex vascular or biliary reconstruction",
          "Donor hepatectomy or graft modification techniques",
          "Paediatric, re-transplantation or transplant-oncology techniques",
          "Novel applications of technology",
          "Technical refinements with a meaningful learning point",
        ]} />
      </Panel>

      {/* Flow */}
      <div className="rounded-2xl border border-[#C9A227]/40 bg-[#FBF5E9] p-6">
        <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#8A6A12]">What your video should demonstrate</p>
        <div className="flex flex-wrap items-center gap-2">
          {["The Problem", "The Innovation", "The Technique", "The Learning"].map((s, i, a) => (
            <span key={s} className="flex items-center gap-2">
              <span className="rounded-full bg-[#6E1A2B] px-4 py-2 text-sm font-semibold text-[#FBF1DD]">{s}</span>
              {i < a.length - 1 && <span className="text-[#C9A227]">{Icon.arrow("h-4 w-4")}</span>}
            </span>
          ))}
        </div>
        <p className="mt-4 text-sm text-[#6E5C54]">A rare case alone is not enough — explain what you did differently, why you did it and what others can learn.</p>
      </div>

      <Panel icon={Icon.list("h-5 w-5")} title="Submission guidelines">
        <CheckGrid items={[
          "Provide a clear video title, author name and institution/affiliation.",
          "Include a description of up to 150 words — problem, innovation, technique and key learning.",
          "Submit a video of no more than 8 minutes.",
          "Use clear visuals and narration or explanatory captions.",
          "Submit an accessible video link with viewing permissions enabled (MP4 preferred).",
          "Remove patient-identifying information; meet applicable ethical and consent requirements.",
          "Ensure you have permission to submit all material included in the video.",
        ]} />
      </Panel>

      <Panel icon={Icon.star("h-5 w-5")} title="Selection & presentation">
        <p className="text-[#6E5C54]">
          Six videos will be selected for presentation at the main conference, reviewed for innovation, technical significance,
          educational value, clarity and applicability.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-[#FBF5E9] px-4 py-3 ring-1 ring-[#EADFC6]"><b className="text-[#6E1A2B]">8 minutes</b> <span className="text-sm text-[#6E5C54]">— master video presentation</span></div>
          <div className="rounded-xl bg-[#FBF5E9] px-4 py-3 ring-1 ring-[#EADFC6]"><b className="text-[#6E1A2B]">2 minutes</b> <span className="text-sm text-[#6E5C54]">— moderated discussion</span></div>
        </div>
         <p className="text-[#6E5C54] mt-4">
          Selected authors will be notified using the contact details provided in their submission.
        </p>
      </Panel>

      <Cta href={FORMS.master}>Ready to share your technique?</Cta>
    </div>
  );
}

/* ---------------------------- Shark Tank ---------------------------- */
function SharkTank() {
  const submitItems = [
    { t: "Concept note", d: "Up to 300 words" },
    { t: "Pitch deck", d: "Five slides" },
    { t: "Optional video", d: "Up to two minutes" },
  ];
  return (
    <div className="space-y-6">
      <Hero
        eyebrow="Shark Tank Proposal"
        title="From Clinical Problem to Transplant Innovation"
        subtitle="Pitch. Challenge. Innovate."
        tagline="The LTSICON 2026 Shark Tank is a live innovation challenge for ideas that could improve liver transplantation. Whether you have identified a problem, developed a prototype, tested a solution or begun putting one into practice, we invite you to share your idea with a multidisciplinary panel."
        // stats={[
        //   { icon: Icon.users("h-4 w-4"), text: "10–12 shortlisted" },
        //   { icon: Icon.target("h-4 w-4"), text: "4–5 finalists" },
        //   { icon: Icon.film("h-4 w-4"), text: "4-min live pitch" },
        //   { icon: Icon.trophy("h-4 w-4"), text: "₹1 Lakh award" },
        // ]}
      />

      <Panel icon={Icon.users("h-5 w-5")} title="Who can participate">
        <p className="text-[#6E5C54]">
          Open to transplant and HPB surgeons, physicians, fellows, residents, researchers, nurses, transplant coordinators,
          engineers, innovators, start-ups and multidisciplinary teams. Ideas may be at the concept, prototype, pilot or
          early implementation stage.
        </p>
      </Panel>

      <Panel icon={Icon.target("h-5 w-5")} title="Areas of innovation">
        <CheckGrid items={[
          "Surgical and clinical innovation",
          "Devices and medical technology",
          "AI and digital health",
          "Organ preservation & transplantation technology",
          "Transplant systems, workflow and access",
          "Education and simulation",
          "Research with a practical application",
        ]} />
      </Panel>

      <Panel icon={Icon.list("h-5 w-5")} title="What to submit">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {submitItems.map((s, i) => (
            <div key={s.t} className="relative rounded-2xl border border-[#EADFC6] bg-[#FDFaf3] p-5">
              <span className="absolute -top-3 left-5 grid h-7 w-7 place-items-center rounded-full bg-[#6E1A2B] text-sm font-bold text-[#FBF1DD]">{i + 1}</span>
              <p className="mt-2 font-semibold text-[#6E1A2B]">{s.t}</p>
              <p className="text-sm text-[#6E5C54]">{s.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[#6E5C54]">
          Your submission should explain the problem, your idea, the evidence supporting it, its potential impact and what you are seeking from the Shark Tank. Your ask could be funding, mentorship, clinical collaboration, multicentre validation, an industry or technology partnership, or regulatory support.
        </p>
      </Panel>

      <Panel icon={Icon.target("h-5 w-5")} title="Selection & live session">
        <p className="text-[#6E5C54]">
          Approximately 10–12 submissions will be shortlisted for further screening. From these, 4-5 finalists will be selected to pitch live at LTSICON 2026.
          </p>
          <p className="text-[#6E5C54]">Each finalist will have four minutes to pitch, followed by two minutes of rapid-fire questions from a multidisciplinary panel representing clinical practice, science, technology, industry, Venture Capitalist and innovation. The discussion will explore evidence, safety, feasibility, impact, scalability, implementation and the team’s ask.</p>
      </Panel>

      {/* Awards highlight */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#C9A227] to-[#8A6A12] p-6 text-white">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex items-start gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/20">{Icon.trophy("h-6 w-6")}</span>
          <div>
            <h4 className="font-serif text-xl font-bold">LTSICON Transplant Innovation Award</h4>
            <p className="mt-1 text-sm text-white/90">
              The winning idea will receive the LTSICON Transplant Innovation Award, comprising a cash prize of INR 1 Lakh and a structured mentorship package.
              </p>
               <p className="mt-1 text-sm text-white/90">Additional awards may include Best Clinical Innovation, Best Technology or AI Innovation, Young Innovator Award and Audience Choice Award.</p>
          </div>
        </div>
      </div>

      <Panel icon={Icon.shield("h-5 w-5")} title="Important submission guidance">
        <p className="text-[#6E5C54]">
          Submitting teams are responsible for meeting any applicable intellectual property, patient consent, institutional approval
          and conflict-of-interest requirements. Please do not include identifiable patient information unless you have the necessary permissions.
        </p>
      </Panel>

      <Cta href={FORMS.shark}>Have an idea that could advance liver transplantation?</Cta>
    </div>
  );
}

/* ------------------------------- Section ------------------------------- */
export default function Submissions() {
  const [tab, setTab] = useState("master");

  const tabs = [
    { k: "master", label: "Master Class Video", sub: "Showcase a technique", icon: Icon.film("h-6 w-6") },
    { k: "shark", label: "Shark Tank Proposal", sub: "Pitch an innovation", icon: Icon.bulb("h-6 w-6") },
  ];

  return (
    <section id="submissions" className="relative overflow-hidden bg-gradient-to-b from-[#FBF5E9] to-[#Ffffff] py-24 px-5 lg:px-10 xl:px-20 2xl:px-32">
      <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-[#C9A227]/10 blur-3xl" />
      <div className="relative mx-auto max-w-[1040px]">
        <div className="mx-auto mb-10 max-w-[760px] text-center">
          <span className="mb-4 inline-flex items-center justify-center gap-3 text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-[#8A6A12]">
            <span className="h-px w-8 bg-[#8A6A12]" />
            Call for Submissions
          </span>
          <h2 className="font-serif text-4xl font-bold text-[#6E1A2B] sm:text-5xl">Master Class &amp; Shark Tank</h2>
          <p className="mt-4 text-[#6E5C54]">Share your technique or pitch your innovation. Pick a track to view the guidelines and submit.</p>
        </div>

        {/* Tab cards */}
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {tabs.map((t) => {
            const active = tab === t.k;
            return (
              <button
                key={t.k}
                type="button"
                onClick={() => setTab(t.k)}
                className={`group flex cursor-pointer items-center gap-4 rounded-2xl border p-5 text-left transition ${
                  active
                    ? "border-transparent bg-gradient-to-br from-[#6E1A2B] to-[#8A2338] text-[#FBF1DD] shadow-[0_18px_40px_-20px_rgba(110,26,43,0.6)]"
                    : "border-[#EADFC6] bg-white text-[#6E1A2B] hover:-translate-y-0.5 hover:border-[#C9A227]"
                }`}
              >
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${active ? "bg-white/15 text-[#FBF1DD]" : "bg-[#FBF5E9] text-[#6E1A2B] ring-1 ring-[#EADFC6]"}`}>
                  {t.icon}
                </span>
                <span>
                  <span className="block font-serif text-lg font-bold">{t.label}</span>
                  <span className={`block text-sm ${active ? "text-[#F3E7C6]" : "text-[#8A6A12]"}`}>{t.sub}</span>
                </span>
              </button>
            );
          })}
        </div>

        {tab === "master" ? <MasterClass /> : <SharkTank />}
      </div>
    </section>
  );
}
