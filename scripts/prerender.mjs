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

function buildPageHtml({ routePath, title, description, bodyHtml }) {
  const cleanRoute = routePath === '/' ? '/' : `${routePath.replace(/^\/+/, '').replace(/\/+$/, '')}/`;
  const canonical = `${SITE_URL}${cleanRoute === '/' ? '/' : `/${cleanRoute}`}`;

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
    <a href="https://phexamresult.com/">Main Site</a> &middot; <a href="/about/">About</a> &middot; <a href="/privacy/">Privacy</a> &middot; <a href="/terms/">Terms</a> &middot; <a href="/disclaimer/">Disclaimer</a> &middot; <a href="mailto:contact@phexamresult.com">Contact</a>
  </p>
</footer>`;

  const shellHtml = `<div class="min-h-screen flex flex-col">${headerHtml}<main class="wrap flex-1">${bodyHtml}</main>${footerHtml}</div>`;

  let out = templateHtml;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${esc(description)}" />`
  );
  out = out.replace('</head>', `  <link rel="canonical" href="${esc(canonical)}" />\n  </head>`);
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
    title: 'PH Exam Result — CSC Visual Reviewer (Prof & Sub-Prof)',
    description: `Free visual reviewer for the Philippine Civil Service Exam: ${ALL_LESSONS.length} lessons, ${CHEAT_SHEETS.length} cheat sheets, ${QUESTION_BANK.length} explained practice questions, and 15 timed mock exams.`,
    bodyHtml: `<article class="edcard">
    <h1>CSC Visual Reviewer: Lessons, Cheat Sheets &amp; Mock Exams</h1>
    <p>Study ${ALL_LESSONS.length} illustrated lessons across ${BOOK_PARTS.length} parts and ${TOTAL_CHAPTERS} chapters, ${CHEAT_SHEETS.length} quick cheat sheets, ${QUESTION_BANK.length} explained practice items, and 15 randomized timed mock exams built for the 80.00% passing mark.</p>
    <h2>Study Parts</h2>
    <ul>
      ${BOOK_PARTS.map(
        (p) =>
          `<li><strong>Part ${p.number}: ${esc(p.title)}</strong> (${esc(p.levelLabel)}) — ${esc(p.subtitle)}</li>`
      ).join('\n      ')}
    </ul>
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
for (const lesson of ALL_LESSONS) {
  const full = FULL_LECTURES[lesson.id];
  const title = `${lesson.code} ${lesson.title} — CSC Visual Reviewer`;
  const description = full
    ? full.preview.slice(0, 155)
    : `Lesson ${lesson.code}: ${lesson.title} (${SUBJECT_LABELS[lesson.subject] || 'CSC Reviewer'}).`;

  let bodyHtml = `<article class="edcard">
    <p><a href="/lectures/">← Back to Reviewer Book</a> · Lesson ${esc(lesson.code)} · ${esc(SUBJECT_LABELS[lesson.subject] || 'Reviewer')}</p>
    <h1>${esc(lesson.title)}</h1>`;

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
    title: 'Timed CSC Mock Exam Simulator (15 Slots) — PH Exam Result',
    description:
      'Practice under real Civil Service Exam pacing with 15 randomized mock slots, shuffled choices, and subject-by-subject score breakdowns.',
    bodyHtml: `<article class="edcard">
    <h1>Timed Mock CSC Exam Simulator</h1>
    <p>Reading lessons helps you understand the rules, but sitting under a ticking clock is a completely different test. This simulator gives you 15 separate mock slots so you can track how your speed and accuracy improve from your first try to exam week.</p>
    <h2>How the Timing Mirrors the Real Exam</h2>
    <p>The Civil Service Commission gives Professional examinees 3 hours and 10 minutes for 170 items (roughly 67 seconds per question), while Sub-Professional examinees get 2 hours and 40 minutes for 165 items (about 58 seconds per question). Each short mock run scales your countdown timer proportionally so you feel the same pace without needing three free hours every night.</p>
    <ul>
      <li>Choose Professional or Sub-Professional level before starting.</li>
      <li>Pick 12, 20, or 30 items per session depending on how much time you have.</li>
      <li>Question order and A/B/C/D choices shuffle automatically every time, so you can't memorize letter positions.</li>
      <li>Flag tricky items and jump back to them before submitting.</li>
      <li>Target the real 80.00% passing mark and inspect your subject-by-subject breakdown right after finishing.</li>
    </ul>
    <h2>Best Way to Use Your Results</h2>
    <p>After each timed run, don't just look at the final percentage. Open every missed question, check which wrong trap caught you, and click back into the linked lesson. Retake a fresh slot a few days later and aim to cut down careless rushing errors.</p>
    <p><a href="/lectures/">Review All ${ALL_LESSONS.length} Lessons</a> · <a href="/practice/">Practice Untimed Q&amp;A</a> · <a href="/cheat-sheets/">Open Quick Cheat Sheets</a></p>
  </article>`,
  },
  {
    routePath: '/about',
    title: 'About CSC Visual Reviewer — PH Exam Result',
    description:
      'Why PH Exam Result built a free, independent Philippine Civil Service Exam visual reviewer with lessons, cheat sheets, practice drills, and mock timers.',
    bodyHtml: `<article class="edcard">
    <h1>About CSC Visual Reviewer</h1>
    <p>CSC Visual Reviewer is the free study arm of <a href="https://phexamresult.com/">PH Exam Result</a>. We built it for Filipino applicants who don't have money for review centers and don't want to drown in scanned PDFs full of answers without explanations.</p>
    <h2>What You Can Use Here for Free</h2>
    <p>Every tool on this reviewer works straight from a phone, iPad, or laptop without requiring an account or login:</p>
    <ul>
      <li><strong>${ALL_LESSONS.length} illustrated lessons</strong> organized into ${BOOK_PARTS.length} parts and ${TOTAL_CHAPTERS} chapters, covering math without a calculator, English grammar and reading, Filipino, analytical logic, clerical ability, the 1987 Constitution, and R.A. 6713.</li>
      <li><strong>${CHEAT_SHEETS.length} condensed cheat sheets</strong> for quick review during the last week before exam day.</li>
      <li><strong>${QUESTION_BANK.length} untimed practice drills</strong> with worked solutions and honest explanations for why all three wrong choices fail.</li>
      <li><strong>15 timed mock exam slots</strong> that shuffle choices and track your progress privately in your browser.</li>
    </ul>
    <h2>How We Keep It Accurate</h2>
    <p>We align topics with the official Civil Service Exam coverage published by the Civil Service Commission (CSC) and remind every reader to confirm exam dates, room assignments, and official results directly at <a href="https://www.csc.gov.ph" rel="noopener noreferrer" target="_blank">csc.gov.ph</a>. Spot a typo or a math slip? Email us anytime at <a href="mailto:contact@phexamresult.com">contact@phexamresult.com</a> and we'll fix it right away.</p>
  </article>`,
  },
  {
    routePath: '/privacy',
    title: 'Privacy Policy — CSC Visual Reviewer | PH Exam Result',
    description:
      'How PH Exam Result handles browser storage, analytics, and Google AdSense advertising cookies on the CSC Visual Reviewer.',
    bodyHtml: `<article class="edcard">
    <h1>Privacy Policy</h1>
    <p>Your study progress belongs on your device. This reviewer does not ask for your name, email address, password, or phone number, and we do not maintain user accounts.</p>
    <h2>What Stays on Your Device</h2>
    <p>Your completed lessons, bookmarked questions, missed items, theme choice, and mock exam scores are saved only inside your browser's local storage (<code>localStorage</code>). Clearing your browser data resets that progress, and we can't see or export it from our servers.</p>
    <h2>Logs, Analytics, and Advertising Cookies</h2>
    <p>Like most websites, our hosting provider (Cloudflare) processes basic technical information such as IP address, browser type, and requested URLs to keep pages fast and protect against abuse. We may also display ads through third-party partners including Google AdSense. Google and its partners use cookies to serve ads based on your visits to this site and other websites. You can manage personalized ad settings anytime through <a href="https://myadcenter.google.com/" rel="noopener noreferrer" target="_blank">Google My Ad Center</a>.</p>
    <h2>Full Site Policies &amp; Contact</h2>
    <p>Because CSC Visual Reviewer operates as part of PH Exam Result, the full <a href="https://phexamresult.com/policies/">PH Exam Result Privacy Policy</a> also applies here. If you have questions about privacy or want to report a problem, contact us at <a href="mailto:contact@phexamresult.com">contact@phexamresult.com</a>.</p>
  </article>`,
  },
  {
    routePath: '/terms',
    title: 'Terms of Use — CSC Visual Reviewer | PH Exam Result',
    description:
      'Simple terms of use for studying with the free CSC Visual Reviewer hosted on PH Exam Result.',
    bodyHtml: `<article class="edcard">
    <h1>Terms of Use</h1>
    <p>Welcome to the CSC Visual Reviewer on PH Exam Result. Everything here is free for personal study, classroom reference, and self-review while preparing for the Philippine Civil Service Exam (CSE-PPT).</p>
    <h2>Personal Use vs. Copying</h2>
    <p>You're welcome to bookmark pages, share direct links with classmates or review groups, and print cheat sheets for your own study desk. Please don't scrape, repackage, or resell our lessons, diagrams, or question explanations as a paid PDF or competing website without written permission.</p>
    <h2>Accuracy &amp; Updates</h2>
    <p>We review every formula, grammar note, and law summary carefully, though human errors can still happen. Test formats, passing requirements, and filing rules can also be updated by the Civil Service Commission at any time. Always confirm official announcements, deadlines, and results on <a href="https://www.csc.gov.ph" rel="noopener noreferrer" target="_blank">csc.gov.ph</a>.</p>
    <h2>Changes &amp; Questions</h2>
    <p>We may update these terms as new study tools or features are added to PH Exam Result. For permission requests, corrections, or feedback, email <a href="mailto:contact@phexamresult.com">contact@phexamresult.com</a>.</p>
  </article>`,
  },
  {
    routePath: '/disclaimer',
    title: 'Disclaimer — CSC Visual Reviewer | PH Exam Result',
    description:
      'Independent educational disclaimer clarifying PH Exam Result is not affiliated with the CSC or PRC.',
    bodyHtml: `<article class="edcard">
    <h1>Independent Study Disclaimer</h1>
    <p>PH Exam Result and the CSC Visual Reviewer are independent educational resources built to help Filipino examinees prepare with clearer explanations. We are <strong>not</strong> affiliated with, endorsed by, or officially connected to the Civil Service Commission (CSC), the Professional Regulation Commission (PRC), or any other Philippine government agency.</p>
    <h2>Practice Questions Are Original</h2>
    <p>Every practice question, diagram, and mock exam item in this reviewer is newly written for study purposes and modeled after publicly known exam subjects. None of these items come from leaked, confidential, or copyrighted Civil Service Exam test booklets.</p>
    <h2>Always Check Official Sources</h2>
    <p>While we work hard to keep legal references (such as the 1987 Constitution and R.A. 6713) and exam pacing details accurate, official advisories always take priority. For exam schedules, room assignments, filing fees, ID rules, and official lists of passers, go straight to <a href="https://www.csc.gov.ph" rel="noopener noreferrer" target="_blank">csc.gov.ph</a> (for CSC exams) or <a href="https://online.prc.gov.ph" rel="noopener noreferrer" target="_blank">online.prc.gov.ph</a> (for PRC board exams).</p>
    <p>If you spot outdated information or a mistake in any lesson, please let us know at <a href="mailto:contact@phexamresult.com">contact@phexamresult.com</a> so we can correct it promptly.</p>
  </article>`,
  },
];

for (const pg of staticPages) {
  writeRoute(pg.routePath, buildPageHtml(pg));
  allUrls.push(`${pg.routePath}/`);
}

// 7. sitemap.xml & robots.txt
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`).join('\n')}
</urlset>`;

fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(
  path.join(DIST, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  'utf8'
);

console.log(`Pre-rendered ${allUrls.length} HTML routes + sitemap.xml + robots.txt`);
