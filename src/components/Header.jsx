import { useEffect, useRef, useState } from 'react';
import Logo from '../../public/logo.svg';
import itlogo from '../../public/logo-r.png';
import { openRegister } from './RegisterModal.jsx';
import { getCurrentUser, onAuthChange } from '../lib/serverAuth.js';
import ProfileMenu from './ProfileMenu.jsx';

// Items in the "Register" dropdown. `action: 'register'` opens the registration
// flow; the rest scroll to their section on the page.
const registerMenu = [
  { label: 'Conference Registration', action: 'register' },
  { label: 'Accommodation', href: '#accommodation' },
  { label: 'Master Class Video', href: '#submissions' },
  { label: 'Shark Tank Proposal', href: '#submissions' },
  { label: 'Liver Transplant Pathology', href: '#liver-transplant-pathology' },
];

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#organizer', label: 'Organizer' },
  { href: '#committee', label: 'Committee' },
  // { href: '#faculty', label: 'Faculty' },
  { href: '#program', label: 'Program' },
  { href: '#abstracts', label: 'Abstracts' },
  { href: '#venue', label: 'Venue' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(() => getCurrentUser());

  useEffect(() => onAuthChange(() => setUser(getCurrentUser())), []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E7D9BB] bg-[rgba(251,245,233,0.92)] px-5 py-2 backdrop-blur lg:px-10 xl:px-20 2xl:px-32">
      <div className="mx-auto flex items-center justify-between">
        <a href="#home" className="flex items-center">
          <img src={itlogo} alt="LTSICON Chennai 2026" className="h-12 w-auto sm:h-16 lg:h-16" />
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-[#6E1A2B] md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="relative pb-1 transition hover:text-[#8A6A12]">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="#abstracts" className="inline-flex items-center rounded-full border border-[#6E1A2B] px-3.5 py-2 text-sm font-semibold text-[#6E1A2B] transition hover:-translate-y-0.5 hover:bg-[#6E1A2B] hover:text-white">
            Abstract Submission
          </a>
          <RegisterDropdown />
          {user ? <ProfileMenu user={user} /> : null}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-[#E7D9BB] text-[#6E1A2B] md:hidden"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-5 w-5">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>}
          </svg>
        </button>
         <a href="#home" className="flex items-center">
          <img src={Logo} alt="LTSICON Chennai 2026" className="h-12 w-auto sm:h-16 lg:h-16" />
        </a>
      </div>

      {open && (
        <nav className="mt-4 flex max-h-[calc(100vh-90px)] flex-col gap-1 overflow-y-auto overscroll-contain border-t border-[#E7D9BB] pb-4 pt-4 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#6E1A2B] transition hover:bg-[#F3E7C6]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#abstracts"
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex items-center justify-center rounded-full border border-[#6E1A2B] px-4 py-2.5 text-sm font-semibold text-[#6E1A2B] transition hover:bg-[#6E1A2B] hover:text-white"
          >
            Abstract Submission
          </a>

          {/* Register group */}
          <p className="mt-4 px-3 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#8A6A12]">Register</p>
          <div className="mt-1 flex flex-col gap-1">
            {registerMenu.map((item) => (
              item.action === 'register' ? (
                <button key={item.label} type="button"
                  onClick={() => { setOpen(false); openRegister(); }}
                  className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#6E1A2B] transition hover:bg-[#F3E7C6]">
                  {item.label}
                </button>
              ) : (
                <a key={item.label} href={item.href} onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#6E1A2B] transition hover:bg-[#F3E7C6]">
                  {item.label}
                </a>
              )
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

// Themed "Register" dropdown button for the desktop header.
function RegisterDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded-full bg-[#6E1A2B] px-4 py-2 text-sm font-semibold text-[#FBF1DD] transition hover:-translate-y-0.5 hover:bg-[#4A1220]"
      >
        Register
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}><path d="m6 9 6 6 6-6" /></svg>
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-[#E7D9BB] bg-[#FBF5E9] py-2 shadow-[0_18px_50px_-20px_rgba(110,26,43,0.5)]">
          {registerMenu.map((item) => (
            item.action === 'register' ? (
              <button
                key={item.label}
                type="button"
                onClick={() => { setOpen(false); openRegister(); }}
                className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm font-medium text-[#6E1A2B] transition hover:bg-[#F3E7C6]"
              >
                {item.label}
                <span className="text-[#C9A227]">›</span>
              </button>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between px-4 py-2.5 text-sm font-medium text-[#6E1A2B] transition hover:bg-[#F3E7C6]"
              >
                {item.label}
                <span className="text-[#C9A227]">›</span>
              </a>
            )
          ))}
        </div>
      )}
    </div>
  );
}
