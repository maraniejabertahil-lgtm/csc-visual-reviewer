import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

interface HeaderProps {
  path: string;
  nextMockNumber: number;
  dark: boolean;
  onToggleTheme: () => void;
  onNavigate: (to: string) => void;
  onStartMock: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Lectures', to: '/lectures' },
  { label: 'Cheat Sheets', to: '/cheat-sheets' },
  { label: 'Practice Q&A', to: '/practice' },
  { label: 'Mock Exam', to: '/mock' },
];

export function PHHeader({ path, nextMockNumber, dark, onToggleTheme, onNavigate, onStartMock }: HeaderProps) {
  const [open, setOpen] = useState(false);

  const isActive = (to: string) =>
    to === '/' ? path === '/' : path === to || path.startsWith(`${to}/`);

  const currentLabel =
    NAV_ITEMS.find((i) => isActive(i.to))?.label ||
    (path.startsWith('/lectures') ? 'Lectures' : 'CSC Reviewer');

  const go = (to: string) => {
    setOpen(false);
    onNavigate(to);
  };

  return (
    <header className="ph-site-header">
      <div className="flex flex-col items-center">
        <button type="button" onClick={() => go('/')} className="ph-brand">
          <span className="ph-brand__mark" aria-hidden="true">
            <span className="p">P</span>
            <span className="h">H</span>
          </span>
          <span className="ph-brand__name">Exam Result</span>
        </button>
        <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#02344d] dark:text-[#a6e5ff] mb-2.5">
          CSC Visual Reviewer · Prof &amp; Sub-Prof
        </p>
      </div>

      <nav className="ph-nav" aria-label="Main">
        {/* Mobile header bar (under 780px) */}
        <div className="flex md:hidden items-center justify-between gap-2 px-1 py-0.5">
          <span className="text-white font-bold text-[15px] px-2.5 truncate">{currentLabel}</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="min-w-[40px] min-h-[40px] rounded-full border border-white/25 bg-white/10 text-white flex items-center justify-center"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-full border border-white/28 bg-white/12 text-white text-sm font-bold"
            >
              <span>{open ? 'Close' : 'Menu'}</span>
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Desktop floating pill nav */}
        <ul className="hidden md:flex items-center justify-center gap-2 list-none m-0 px-1 py-0">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <button
                type="button"
                onClick={() => go(item.to)}
                aria-current={isActive(item.to) ? 'page' : undefined}
                className="ph-nav__link"
              >
                {item.label}
              </button>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onStartMock();
              }}
              className="ml-1 px-4 min-h-[38px] rounded-full text-xs font-bold bg-[#a6e5ff] text-[#091936] hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Start Mock #{nextMockNumber}
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 flex items-center justify-center cursor-pointer"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </li>
        </ul>

        {/* Mobile dropdown */}
        {open && (
          <ul className="md:hidden list-none m-0 pt-2 pb-1 px-0.5 space-y-1 border-t border-white/15 mt-1.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <button
                  type="button"
                  onClick={() => go(item.to)}
                  aria-current={isActive(item.to) ? 'page' : undefined}
                  className="ph-nav__link w-full justify-start min-h-[46px] px-4 text-[15.5px] rounded-[14px]"
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="pt-1">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onStartMock();
                }}
                className="w-full min-h-[46px] rounded-[14px] text-sm font-bold bg-[#a6e5ff] text-[#091936]"
              >
                Start Mock #{nextMockNumber}
              </button>
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
}

export function PHFooter({ onNavigate }: { onNavigate: (to: string) => void }) {
  return (
    <footer className="max-w-[960px] w-full mx-auto px-4 py-8 mt-6 border-t border-slate-300/70 dark:border-slate-800 text-center text-xs text-[#4b5563] dark:text-slate-400 leading-relaxed">
      <p className="font-bold tracking-wide text-[#091936] dark:text-[#a6e5ff] mb-1">
        Verified · Accessible · Independent
      </p>
      <p>
        Independent site, not affiliated with PRC, CSC, or any Philippine government agency. Always verify official results directly at{' '}
        <a href="https://online.prc.gov.ph" rel="noopener noreferrer" target="_blank" className="text-[#02344d] dark:text-[#a6e5ff] font-semibold underline">
          online.prc.gov.ph
        </a>{' '}
        or{' '}
        <a href="https://www.csc.gov.ph" rel="noopener noreferrer" target="_blank" className="text-[#02344d] dark:text-[#a6e5ff] font-semibold underline">
          csc.gov.ph
        </a>
        .
      </p>
      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-semibold">
        <button type="button" onClick={() => onNavigate('/about')} className="hover:text-[#02344d] dark:hover:text-[#a6e5ff]">About</button>
        <span>·</span>
        <button type="button" onClick={() => onNavigate('/privacy')} className="hover:text-[#02344d] dark:hover:text-[#a6e5ff]">Privacy</button>
        <span>·</span>
        <button type="button" onClick={() => onNavigate('/terms')} className="hover:text-[#02344d] dark:hover:text-[#a6e5ff]">Terms</button>
        <span>·</span>
        <button type="button" onClick={() => onNavigate('/disclaimer')} className="hover:text-[#02344d] dark:hover:text-[#a6e5ff]">Disclaimer</button>
        <span>·</span>
        <a href="mailto:contact@phexamresult.com" className="hover:text-[#02344d] dark:hover:text-[#a6e5ff]">Contact</a>
      </div>
    </footer>
  );
}
