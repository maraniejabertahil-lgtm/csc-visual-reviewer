import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
let esbuild;
try {
  esbuild = require('esbuild');
} catch {
  esbuild = require('vite/node_modules/esbuild');
}

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SITE_URL = (process.env.SITE_URL || 'https://phexamresult.com/cscreviewer').replace(/\/+$/, '');

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function loadProjectData() {
  const entryTmp = path.join(DIST, '.prerender-entry.ts');
  const bundleTmp = path.join(DIST, '.prerender-data.mjs');
  fs.writeFileSync(
    entryTmp,
    `export { ALL_LESSONS, BOOK_PARTS, CHEAT_SHEETS, SUBJECT_LABELS, TOTAL_CHAPTERS } from '../src/data/toc';
export { FULL_LECTURES } from '../src/data/lectures';
export { QUESTION_BANK } from '../src/data/questions';`,
    'utf8'
  );
  await esbuild.build({
    entryPoints: [entryTmp],
    outfile: bundleTmp,
    bundle: true,
    platform: 'node',
    format: 'esm',
    logLevel: 'silent',
  });
  const data = await import(pathToFileURL(bundleTmp).href);
  fs.unlinkSync(entryTmp);
  fs.unlinkSync(bundleTmp);
  return data;
}

const templateHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

function buildPageHtml({ routePath, title, description, bodyHtml, noindex = false, canonicalUrl = null }) {
  const cleanRoute = routePath === '/' ? '/' : `${routePath.replace(/^\/+/, '').replace(/\/+$/, '')}/`;
  const canonical = canonicalUrl || `${SITE_URL}${cleanRoute === '/' ? '/' : `/${cleanRoute}`}`;

  const headerHtml = `<header class="hdr-shell">
  <div class="site-header">
    <a class="brand" href="https://phexamresult.com/">
      <span class="brand__mark"><span class="p">P</span><span class="h">H</span></span>
      <span class="brand__name">Exam Result</span>
    </a>
    <nav class="nav" aria-label="Main navigation">
      <ul class="nav__list">
        <li><a class="nav__link" href="/">Home</a></li>
        <li><a class="nav__link" href="/lectures/">Lectures</a></li>
        <li><a class="nav__link" href="/cheat-sheets/">Cheat Sheets</a></li>
        <li><a class="nav__link" href="/practice/">Practice Q&amp;A</a></li>
        <li><a class="nav__link" href="/mock/">Mock Exam</a></li>
        <li><a class="nav__link" href="https://phexamresult.com/">&larr; Main Site</a></li>
      </ul>
    </nav>
  </div>
</header>`;

  const footerHtml = `<footer class="ph-footer">
  <div class="ft-pillars">Verified &middot; Accessible &middot; Independent</div>
  <p>
    Official sources: <a href="https://online.prc.gov.ph" rel="noopener noreferrer" target="_blank">online.prc.gov.ph</a>
    &middot; <a href="https://www.csc.gov.ph" rel="noopener noreferrer" target="_blank">csc.gov.ph</a>
  </p>
  <p>
    <a href="https://phexamresult.com/">PH Exam Result</a> &middot; <a href="https://phexamresult.com/about/">About</a> &middot; <a href="https://phexamresult.com/mission/">Editorial Standards</a> &middot; <a href="https://phexamresult.com/privacy-policy/">Privacy Policy</a> &middot; <a href="https://phexamresult.com/terms/">Terms</a> &middot; <a href="https://phexamresult.com/disclaimer/">Disclaimer</a> &middot; <a href="https://phexamresult.com/contact/">Contact</a><br />
    &copy; 2026 PH Exam Result &middot; Published by Abih M.
  </p>
</footer>`;

  const shellHtml = `<div class="min-h-screen flex flex-col">${headerHtml}<main class="wrap flex-1">${bodyHtml}</main>${footerHtml}</div>`;

  let out = templateHtml;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${esc(description)}" />`
  );
  const robotsTag = noindex ? '  <meta name="robots" content="noindex, follow" />\n' : '';
  out = out.replace('</head>', `${robotsTag}  <link rel="canonical" href="${esc(canonical)}" />\n  </head>`);
  out = out.replace('<div id="root"></div>', `<div id="root">${shellHtml}</div>`);
  return out;
}

function writeRoute(routePath, html) {
  const rel = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  const target = rel ? path.join(DIST, rel, 'index.html') : path.join(DIST, 'index.html');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html, 'utf8');
}

const data = await loadProjectData();
const {
  ALL_LESSONS,
  BOOK_PARTS,
  CHEAT_SHEETS,
  FULL_LECTURES,
  QUESTION_BANK,
  SUBJECT_LABELS,
  TOTAL_CHAPTERS,
} = data;

const allUrls = [];

// 1. Home
writeRoute(
  '/',
  buildPageHtml({
    routePath: '/',
    title: 'PH Exam Result | CSC Visual Reviewer (Prof & Sub-Prof)',
    description: `Free visual reviewer for the Philippine Civil Service Exam: ${ALL_LESSONS.length} lessons, ${CHEAT_SHEETS.length} cheat sheets, ${QUESTION_BANK.length} explained practice questions, and 15 timed mock exams.`,
    bodyHtml: `<article class="edcard">
    <h1>CSC Visual Reviewer: Lessons, Cheat Sheets &amp; Mock Exams</h1>
    <p>Hi! I built this free Civil Service Exam visual reviewer for Filipino applicants preparing for either the Professional or Sub-Professional CSE-PPT. Instead of hunting through messy answer-only PDFs, you can read ${ALL_LESSONS.length} step-by-step lessons across ${BOOK_PARTS.length} parts and ${TOTAL_CHAPTERS} chapters, review ${CHEAT_SHEETS.length} quick cheat sheets, test yourself on ${QUESTION_BANK.length} explained practice items, and sit through 15 randomized timed mock exams aimed at the 80.00% passing mark.</p>
    <h2>How I Suggest Using This Reviewer</h2>
    <p>Every topic starts with plain everyday explanations and visual diagrams before moving into timed practice. If math without a calculator slows you down, start with fractions, percentages, ratios, and word problems in Part 1, then move into English grammar, Filipino, analytical logic, clerical drills, and the 1987 Constitution plus R.A. 6713. No account or email is needed, and your study progress saves right in your browser.</p>
    <h2>Five Study Parts Covered</h2>
    <ul>
      ${BOOK_PARTS.map(
        (p) =>
          `<li><strong>Part ${p.number}: ${esc(p.title)}</strong> (${esc(p.levelLabel)}): ${esc(p.subtitle)}</li>`
      ).join('\n      ')}
    </ul>
    <h2>Start Studying Free</h2>
    <p>Pick the study mode that fits your schedule today, whether you want 10 quiet minutes with a cheat sheet or a full countdown mock test. You can also visit <a href="https://phexamresult.com/">PH Exam Result</a> for official exam advisories, the <a href="https://phexamresult.com/tools/csc-checker/">CSC Score Checker</a>, and post-exam guides.</p>
    <p><a href="/lectures/">Open Full Reviewer Book</a> · <a href="/cheat-sheets/">View ${CHEAT_SHEETS.length} Cheat Sheets</a> · <a href="/practice/">Practice ${QUESTION_BANK.length} Q&amp;A</a> · <a href="/mock/">Start Timed Mock Exam</a></p>
  </article>`,
  })
);
allUrls.push('/');

// 2. Lectures Index
writeRoute(
  '/lectures',
  buildPageHtml({
    routePath: '/lectures',
    title: `CSC Reviewer Book (${ALL_LESSONS.length} Lessons) — PH Exam Result`,
    description: `Complete ${ALL_LESSONS.length}-lesson Civil Service Exam reviewer across ${BOOK_PARTS.length} parts and ${TOTAL_CHAPTERS} chapters with diagrams and quick memory boxes.`,
    bodyHtml: `<article class="edcard">
    <h1>CSC Visual Reviewer Book (${ALL_LESSONS.length} Lessons)</h1>
    ${BOOK_PARTS.map(
      (part) => `
      <section>
        <h2>Part ${part.number}: ${esc(part.title)}</h2>
        <p>${esc(part.subtitle)}</p>
        ${part.chapters
          .map(
            (ch) => `
          <h3>Chapter ${ch.number}: ${esc(ch.title)}</h3>
          <ul>
            ${ch.lessons
              .map(
                (l) =>
                  `<li><a href="/lectures/${esc(l.id)}/">${esc(l.code)} — ${esc(l.title)}</a> (${l.readMinutes} min)</li>`
              )
              .join('\n            ')}
          </ul>`
          )
          .join('\n')}
      </section>`
    ).join('\n')}
  </article>`,
  })
);
allUrls.push('/lectures/');

// 3. Individual Lessons (all 94)
for (let _li = 0; _li < ALL_LESSONS.length; _li++) {
  const lesson = ALL_LESSONS[_li];
  const _prev = _li > 0 ? ALL_LESSONS[_li - 1] : null;
  const _next = _li + 1 < ALL_LESSONS.length ? ALL_LESSONS[_li + 1] : null;
  const full = FULL_LECTURES[lesson.id];
  const title = `${lesson.code} ${lesson.title} — CSC Visual Reviewer`;
  const description = full
    ? full.preview.slice(0, 155)
    : `Lesson ${lesson.code}: ${lesson.title} (${SUBJECT_LABELS[lesson.subject] || 'CSC Reviewer'}).`;

  let bodyHtml = `<article class="edcard">
    <p><a href="/lectures/">← Back to Reviewer Book</a> · Lesson ${esc(lesson.code)} · ${esc(SUBJECT_LABELS[lesson.subject] || 'Reviewer')}</p>
    <h1>${esc(lesson.title)}</h1>
    <p style="font-size:13px;color:#526477;margin:4px 0 12px">By <strong>Abih M.</strong> &middot; PH Exam Result &middot; Updated December 2026 &middot; Official reference: <a href="https://www.csc.gov.ph" rel="noopener noreferrer" target="_blank">csc.gov.ph</a></p>`;

  if (full) {
    bodyHtml += `<p>${esc(full.preview)}</p>`;
    for (const sec of full.sections) {
      bodyHtml += `<section>
      <h2>${esc(sec.heading)}</h2>
      ${sec.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n      ')}
      ${sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
      ${sec.diagram ? `<pre>${esc(sec.diagram)}</pre>` : ''}
    </section>`;
    }
    bodyHtml += `<section>
      <h2>${esc(full.cheatBox.title)}</h2>
      <ul>${full.cheatBox.lines.map((line) => `<li>${esc(line)}</li>`).join('')}</ul>
    </section>`;
  } else {
    bodyHtml += `<p>Study outline for Lesson ${esc(lesson.code)}: ${esc(lesson.title)}.</p>`;
  }
  const _navParts = [];
  if (_prev) _navParts.push(`<a href="/lectures/${esc(_prev.id)}/">&larr; Previous: ${esc(_prev.code)} ${esc(_prev.title)}</a>`);
  if (_next) _navParts.push(`<a href="/lectures/${esc(_next.id)}/">Next: ${esc(_next.code)} ${esc(_next.title)} &rarr;</a>`);
  if (_navParts.length) bodyHtml += `<nav aria-label="Lesson navigation" style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:20px;padding-top:14px;border-top:1px solid #d9e2ec">${_navParts.join('')}</nav>`;
  bodyHtml += `</article>`;

  writeRoute(
    `/lectures/${lesson.id}`,
    buildPageHtml({ routePath: `/lectures/${lesson.id}`, title, description, bodyHtml })
  );
  allUrls.push(`/lectures/${lesson.id}/`);
}

// 4. Cheat Sheets
writeRoute(
  '/cheat-sheets',
  buildPageHtml({
    routePath: '/cheat-sheets',
    title: 'CSC Exam Cheat Sheets (6 Visual Sheets) — PH Exam Result',
    description:
      'Printable quick-review Civil Service Exam cheat sheets covering fractions, percentages, English grammar, Filipino, logic, filing, and R.A. 6713.',
    bodyHtml: `<article class="edcard">
    <h1>6 Quick-Review CSC Cheat Sheets</h1>
    ${CHEAT_SHEETS.map(
      (cs) => `
      <section>
        <h2>${esc(cs.title)}</h2>
        <p>${esc(cs.subtitle)}</p>
        ${cs.groups
          .map(
            (g) => `
          <h3>${esc(g.heading)}</h3>
          <ul>${g.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>`
          )
          .join('\n')}
      </section>`
    ).join('\n')}
  </article>`,
  })
);
allUrls.push('/cheat-sheets/');

// 5. Practice Q&A
writeRoute(
  '/practice',
  buildPageHtml({
    routePath: '/practice',
    title: `CSC Practice Q&A (${QUESTION_BANK.length} Explained Questions) — PH Exam Result`,
    description: `Practice ${QUESTION_BANK.length} Civil Service Exam questions with worked solutions, diagrams, why every wrong choice fails, and memory tips.`,
    bodyHtml: `<article class="edcard">
    <h1>CSC Practice Q&amp;A (${QUESTION_BANK.length} Explained Questions)</h1>
    ${QUESTION_BANK.map(
      (q, i) => `
      <section>
        <h2>Q${i + 1} (${esc(SUBJECT_LABELS[q.subject] || q.subject)}): ${esc(q.topic)}</h2>
        ${q.passage ? `<blockquote>${esc(q.passage)}</blockquote>` : ''}
        <p>${esc(q.prompt)}</p>
        <ol type="A">${q.choices.map((c) => `<li>${esc(c)}</li>`).join('')}</ol>
        <p><strong>Answer:</strong> ${'ABCD'[q.correctIndex]}) ${esc(q.choices[q.correctIndex])} — ${esc(q.explanationTitle)}</p>
        <p>${esc(q.plainIntro)}</p>
        ${q.visualDiagram ? `<pre>${esc(q.visualDiagram)}</pre>` : ''}
        <ul>${q.steps.map((s) => `<li><strong>${esc(s.label)}:</strong> ${esc(s.detail)}</li>`).join('')}</ul>
        <ul>${q.wrongChoices.map((w) => `<li><strong>Why ${'ABCD'[w.choiceIndex]} is wrong:</strong> ${esc(w.reason)}</li>`).join('')}</ul>
        <p><strong>Memory Rule:</strong> ${esc(q.memoryRule)}</p>
        ${q.relatedLessonId ? `<p><a href="/lectures/${esc(q.relatedLessonId)}/">Read Lesson ${esc(q.relatedLessonId)}</a></p>` : ''}
      </section>`
    ).join('\n')}
  </article>`,
  })
);
allUrls.push('/practice/');

// 6. Mock & Legal Pages (full crawlable content for search visitors & AdSense reviewers)
const staticPages = [
  {
    routePath: '/mock',
    title: 'Timed CSC Mock Exam Simulator (15 Slots) | PH Exam Result',
    description:
      'Practice under real Civil Service Exam pacing with 15 randomized mock slots, shuffled choices, and subject-by-subject score breakdowns.',
    bodyHtml: `<article class="edcard">
    <h1>Timed Mock CSC Exam Simulator</h1>
    <p>Reading lessons helps you understand the rules, but sitting under a ticking clock is a completely different test. I built this simulator with 15 separate mock slots so you can track how your speed and accuracy improve from your first try right up to exam week.</p>
    <h2>How the Timing Mirrors the Real Exam</h2>
    <p>The Civil Service Commission gives Professional examinees 3 hours and 10 minutes for 170 items (roughly 67 seconds per question), while Sub-Professional examinees get 2 hours and 40 minutes for 165 items (about 58 seconds per question). Each short mock run scales your countdown timer proportionally so you feel the same steady pace without needing three free hours every night.</p>
    <ul>
      <li>Choose Professional or Sub-Professional level before starting.</li>
      <li>Pick 12, 20, or 30 items per session depending on how much time you have.</li>
      <li>Question order and A/B/C/D choices shuffle automatically every time, so you can't memorize letter positions.</li>
      <li>Flag tricky items and jump back to them before submitting.</li>
      <li>Target the real 80.00% passing mark and inspect your subject-by-subject breakdown right after finishing.</li>
    </ul>
    <h2>Best Way to Use Your Results</h2>
    <p>After each timed run, don't just look at the final percentage. Open every missed question, check which wrong choice caught you, and click straight back into the linked lesson to shore up the rule behind it. You can also test weighted OCSERGS estimates anytime with the <a href="https://phexamresult.com/tools/csc-checker/">CSC Score Checker</a>.</p>
    <p><a href="/lectures/">Review All ${ALL_LESSONS.length} Lessons</a> · <a href="/practice/">Practice Untimed Q&amp;A</a> · <a href="/cheat-sheets/">Open Quick Cheat Sheets</a></p>
  </article>`,
  },
  {
    routePath: '/about',
    title: 'About CSC Visual Reviewer | PH Exam Result',
    description:
      'Why I built a free, independent Philippine Civil Service Exam visual reviewer with lessons, cheat sheets, practice drills, and mock timers.',
    bodyHtml: `<article class="edcard">
    <h1>About CSC Visual Reviewer</h1>
    <p>Hi! I run <a href="https://phexamresult.com/">PH Exam Result</a> as an independent solo project in the Philippines, and CSC Visual Reviewer is the free study section I built for Civil Service examinees. Too many applicants spend scarce time and money digging through scanned handouts full of bare letter keys with zero explanation of why an answer works.</p>
    <h2>What I Put Inside for Free</h2>
    <p>Everything in this reviewer opens cleanly on a phone, iPad, or laptop without requiring a login, email address, or review-center fee:</p>
    <ul>
      <li><strong>${ALL_LESSONS.length} illustrated lessons</strong> organized into ${BOOK_PARTS.length} parts and ${TOTAL_CHAPTERS} chapters, covering math without a calculator, English grammar and reading, Filipino, analytical logic, clerical ability, the 1987 Constitution, and R.A. 6713.</li>
      <li><strong>${CHEAT_SHEETS.length} condensed cheat sheets</strong> built for fast last-week recall before exam morning.</li>
      <li><strong>${QUESTION_BANK.length} untimed practice drills</strong> with worked solutions and honest explanations for why all three wrong choices fail.</li>
      <li><strong>15 timed mock exam slots</strong> that shuffle choices and track your scores privately inside your browser.</li>
    </ul>
    <h2>How I Keep Study Notes Accurate</h2>
    <p>I align topics with the official Civil Service Exam coverage published by the Civil Service Commission (CSC) and remind readers to confirm filing deadlines, room assignments, and official results directly at <a href="https://www.csc.gov.ph" rel="noopener noreferrer" target="_blank">csc.gov.ph</a>. Spot a typo or a math slip? Email me anytime at <a href="mailto:contact@phexamresult.com">contact@phexamresult.com</a> (contact [at] phexamresult.com) and I'll fix it fast.</p>
  </article>`,
  },
  {
    routePath: '/privacy',
    title: 'Privacy Policy | CSC Visual Reviewer | PH Exam Result',
    description:
      'How PH Exam Result handles browser storage, technical logs, and Google AdSense advertising cookies on the CSC Visual Reviewer.',
    bodyHtml: `<article class="edcard">
    <h1>Privacy Policy</h1>
    <p>Your study progress belongs strictly on your own device. I don't ask for your name, email address, password, or phone number on CSC Visual Reviewer, and there are no user accounts, login walls, or hidden personal tracking profiles anywhere on this reviewer.</p>
    <h2>What Stays Saved in Your Browser</h2>
    <p>Your completed lessons, bookmarked questions, missed items, dark or light theme preference, and mock exam scores stay locally inside your browser's storage (<code>localStorage</code>). Clearing your browser site data wipes that saved progress immediately, and I can't view, recover, or export your study history from a server.</p>
    <h2>Server Logs &amp; Advertising Cookies</h2>
    <p>Like most websites, my hosting provider (Cloudflare) handles standard technical request details such as IP address, browser user agent, and requested URLs to deliver pages reliably and block automated abuse. When advertising is active through partners such as Google AdSense, third-party vendors including Google may use cookies to serve ads based on your visits to this site and other websites across the internet. You can review or turn off personalized ads anytime via <a href="https://myadcenter.google.com/" rel="noopener noreferrer" target="_blank">Google My Ad Center</a> or read <a href="https://policies.google.com/technologies/ads" rel="noopener noreferrer" target="_blank">Google's Advertising Policy</a>.</p>
    <h2>Main Site Policies &amp; How to Reach Me</h2>
    <p>Because CSC Visual Reviewer operates as part of PH Exam Result, the main <a href="https://phexamresult.com/privacy-policy/">PH Exam Result Privacy Policy</a> applies across every page here as well. If you have questions about privacy, browser data cleanup, or anything else, email me at <a href="mailto:contact@phexamresult.com">contact@phexamresult.com</a> (contact [at] phexamresult.com).</p>
  </article>`,
  },
  {
    routePath: '/terms',
    title: 'Terms of Use | CSC Visual Reviewer | PH Exam Result',
    description:
      'Simple, plain-English terms of use for studying with the free CSC Visual Reviewer hosted on PH Exam Result.',
    bodyHtml: `<article class="edcard">
    <h1>Terms of Use</h1>
    <p>Welcome to CSC Visual Reviewer on PH Exam Result. All study notes, step-by-step diagrams, condensed cheat sheets, and practice items are published free of charge for your personal study, family review, and classroom reference while preparing for the Philippine Civil Service Exam (CSE-PPT Professional or Sub-Professional).</p>
    <h2>Personal Study vs. Republishing</h2>
    <p>Feel free to bookmark lessons, print cheat sheets for your own study desk, or share direct page links with classmates and review buddies. Please don't scrape, mirror, repackage, or resell these written lessons, visual diagrams, or question explanations as paid PDF reviewers, mobile apps, or competing websites without my written permission.</p>
    <h2>No Pass Guarantee &amp; Official Rule Changes</h2>
    <p>I double-check every math formula, grammar explanation, and constitutional note carefully, though small typos can still happen. Official test formats, passing thresholds, room schedules, and application requirements can also change at any time by order of the Civil Service Commission. Your timed mock percentages here are review estimates only and don't guarantee passing any government exam. Always check official rules and filing updates directly on <a href="https://www.csc.gov.ph" rel="noopener noreferrer" target="_blank">csc.gov.ph</a>.</p>
    <h2>Updates &amp; Feedback</h2>
    <p>I update lessons and terms from time to time as new practice items or study tools are added. If you spot a broken link, math correction, or permission question, reach me at <a href="mailto:contact@phexamresult.com">contact@phexamresult.com</a> (contact [at] phexamresult.com).</p>
  </article>`,
  },
  {
    routePath: '/disclaimer',
    title: 'Independent Study Disclaimer | CSC Visual Reviewer | PH Exam Result',
    description:
      'Clear educational disclaimer stating PH Exam Result and CSC Visual Reviewer are independent and not affiliated with CSC or PRC.',
    bodyHtml: `<article class="edcard">
    <h1>Independent Study Disclaimer</h1>
    <p>PH Exam Result and CSC Visual Reviewer are independent educational projects run by a solo Filipino creator to make exam preparation clearer and easier to access on mobile phones. I am <strong>not</strong> affiliated with, endorsed by, sponsored by, or officially connected to the Civil Service Commission (CSC), the Professional Regulation Commission (PRC), the Supreme Court, DOST-SEI, or any Philippine government agency.</p>
    <h2>Original Study Material Only</h2>
    <p>Every practice question, timed mock item, step-by-step explanation, and visual diagram in this reviewer was originally written for study practice and modeled around publicly known CSC exam coverage. None of the questions come from leaked, confidential, or copyrighted government test booklets, and studying here never replaces reading official government advisories.</p>
    <h2>Verify Every Official Requirement Direct with the Agency</h2>
    <p>Although I work carefully to keep legal references (including the 1987 Philippine Constitution and Republic Act No. 6713), OCSERGS score weights, and exam pacing advice accurate, official government issuances always govern. For filing windows, room assignments, valid ID policies, OCSERGS ratings, and official lists of passers, rely directly on <a href="https://www.csc.gov.ph" rel="noopener noreferrer" target="_blank">csc.gov.ph</a> or <a href="https://online.prc.gov.ph" rel="noopener noreferrer" target="_blank">online.prc.gov.ph</a>.</p>
    <p>If you catch outdated details or a factual error on any lesson page, please let me know at <a href="mailto:contact@phexamresult.com">contact@phexamresult.com</a> (contact [at] phexamresult.com) so I can update it promptly.</p>
  </article>`,
  },
];

const LEGACY_LEGAL_CANON = {
  '/about': 'https://phexamresult.com/about/',
  '/privacy': 'https://phexamresult.com/privacy-policy/',
  '/terms': 'https://phexamresult.com/terms/',
  '/disclaimer': 'https://phexamresult.com/disclaimer/',
};
for (const pg of staticPages) {
  const canon = LEGACY_LEGAL_CANON[pg.routePath] || null;
  writeRoute(pg.routePath, buildPageHtml({ ...pg, noindex: Boolean(canon), canonicalUrl: canon }));
  if (!canon) allUrls.push(`${pg.routePath}/`);
}

// 7. sitemap.xml & robots.txt (Repo 2 child sitemap)
const todayIso = new Date().toISOString().slice(0, 10);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map((u) => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${todayIso}</lastmod></url>`)
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(
  path.join(DIST, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: https://phexamresult.com/sitemap.xml\n`,
  'utf8'
);

console.log(`Pre-rendered ${allUrls.length} HTML routes + sitemap.xml + robots.txt`);
