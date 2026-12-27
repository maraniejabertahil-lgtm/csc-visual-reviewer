import { useEffect, useState } from 'react';

interface HeaderProps {
  path: string;
  nextMockNumber: number;
  dark: boolean;
  onToggleTheme: () => void;
  onNavigate: (to: string) => void;
  onStartMock: () => void;
}

const MAIN_SITE_URL = 'https://phexamresult.com/';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Lectures', to: '/lectures' },
  { label: 'Cheat Sheets', to: '/cheat-sheets' },
  { label: 'Practice Q&A', to: '/practice' },
  { label: 'Mock Exam', to: '/mock' },
];

export function PHHeader({
  path,
  nextMockNumber,
  dark,
  onToggleTheme,
  onNavigate,
  onStartMock,
}: HeaderProps) {
  void nextMockNumber;
  void dark;
  void onToggleTheme;
  void onStartMock;

  const [open, setOpen] = useState(false);

  const isActive = (to: string) =>
    to === '/' ? path === '/' : path === to || path.startsWith(`${to}/`);

  const currentLabel =
    NAV_ITEMS.find((i) => isActive(i.to))?.label ||
    (path.startsWith('/lectures') ? 'Lectures' : 'Home');

  const go = (to: string) => {
    setOpen(false);
    onNavigate(to);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className="hdr-shell">
      <header className="site-header">
        <a className="brand" href={MAIN_SITE_URL}>
          <span className="brand__mark" aria-hidden="true">
            <span className="p">P</span>
            <span className="h">H</span>
          </span>
          <span className="brand__name">Exam Result</span>
        </a>

        <nav className={`nav${open ? ' is-open' : ''}`} id="main-nav" aria-label="Main">
          <div className="nav__bar">
            <span className="nav__current">{currentLabel}</span>
            <button
              type="button"
              className="nav__toggle"
              aria-expanded={open}
              aria-controls="main-nav-list"
              onClick={() => setOpen((o) => !o)}
            >
              <span>{open ? 'Close' : 'Menu'}</span>
              <svg className="ic-open" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              <svg className="ic-close" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <ul className="nav__list" id="main-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <a
                  className="nav__link"
                  href={item.to}
                  aria-current={isActive(item.to) ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.to);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a className="nav__link" href={MAIN_SITE_URL}>
                ← Main Site
              </a>
            </li>
          </ul>
        </nav>
      </header>
    </div>
  );
}

export function PHFooter({ onNavigate }: { onNavigate: (to: string) => void }) {
  const go = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <footer className="ph-footer">
      <p className="ft-pillars">Verified &middot; Accessible &middot; Independent</p>
      Independent site, not affiliated with PRC, CSC, or any Philippine government agency. Always verify official results directly at{' '}
      <a href="https://online.prc.gov.ph" rel="noopener noreferrer" target="_blank">
        online.prc.gov.ph
      </a>{' '}
      or{' '}
      <a href="https://www.csc.gov.ph" rel="noopener noreferrer" target="_blank">
        csc.gov.ph
      </a>
      . <br />
      <a href={MAIN_SITE_URL}>Main Site</a> &middot;{' '}
      <a href="/about" onClick={(e) => go(e, '/about')}>
        About
      </a>{' '}
      &middot;{' '}
      <a href="/privacy" onClick={(e) => go(e, '/privacy')}>
        Privacy
      </a>{' '}
      &middot;{' '}
      <a href="/terms" onClick={(e) => go(e, '/terms')}>
        Terms
      </a>{' '}
      &middot;{' '}
      <a href="/disclaimer" onClick={(e) => go(e, '/disclaimer')}>
        Disclaimer
      </a>{' '}
      &middot; <a href="mailto:contact@phexamresult.com">Contact</a>
    </footer>
  );
}
