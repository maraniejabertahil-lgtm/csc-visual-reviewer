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
const SITE_URL = (process.env.SITE_URL || 'https://reviewer.phexamresult.com').replace(/\/+$/, '');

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
export { QUESTION_BANK } from '../src/data/questions';
`,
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
  const cleanRoute = routePath === '/' ? '/' : routePath.replace(/\/+$/, '');
  const canonical = `${SITE_URL}${cleanRoute === '/' ? '/' : cleanRoute}`;

  const headerHtml = `
<header class="hdr-shell">
  <div class="site-header">
    <a class="brand" href="/">
      <span class="brand__mark"><span class="p">P</span><span class="h">H</span></span>
      <span class="brand__name">Exam Result</span>
    </a>
    <nav class="nav" aria-label="Main navigation">
      <ul class="nav__list">
        <li><a class="nav__link" href="/">Home</a></li>
        <li><a class="nav__link" href="/lectures">Lectures</a></li>
        <li><a class="nav__link" href="/cheat-sheets">Cheat Sheets</a></li>
        <li><a class="nav__link" href="/practice">Practice Q&amp;A</a></li>
        <li><a class="nav__link" href="/mock">Mock Exam</a></li>
      </ul>
    </nav>
  </div>
</header>`;

  const footerHtml = `
<footer class="ph-footer">
  <div class="ft-pillars">Verified &middot; Accessible &middot; Independent</div>
  <p>
    Official sources: <a href="https://online.prc.gov.ph" rel="noopener noreferrer" target="_blank">online.prc.gov.ph</a>
    &middot; <a href="https://www.csc.gov.ph" rel="noopener noreferrer" target="_blank">csc.gov.ph</a>
  </p>
  <p>
    <a href="/about">About</a> &middot; <a href="/privacy">Privacy</a> &middot; <a href="/terms">Terms</a> &middot; <a href="/disclaimer">Disclaimer</a> &middot; <a href="mailto:contact@phexamresult.com">Contact</a>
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
  SUBJECT_LABELS,
  TOTAL_CHAPTERS,
  FULL_LECTURES,
  QUESTION_BANK,
} = data;

const allUrls = [];

// 1. Home page (/)
const homeBody = `
<section class="hero">
  <span class="eyebrow">CSE-PPT Professional &amp; Sub-Professional</span>
  <h1>CSC Visual Reviewer — Plain-English Lessons, Cheat Sheets &amp; Mock Exams</h1>
  <p>Study ${ALL_LESSONS.length} illustrated plain-English lessons across ${BOOK_PARTS.length} parts and ${TOTAL_CHAPTERS} chapters, ${CHEAT_SHEETS.length} visual cheat sheets, ${QUESTION_BANK.length} step-by-step practice questions, and 15 randomized timed mock exams.</p>
</section>
<section class="edcard">
  <h2>All ${ALL_LESSONS.length} Visual Lessons</h2>
  ${BOOK_PARTS.map(
    (part) => `
    <h3>Part ${part.number}: ${esc(part.title)}</h3>
    <p>${esc(part.subtitle)} (${esc(part.levelLabel)})</p>
    <ul>
      ${part.chapters
        .flatMap((ch) =>
          ch.lessons.map(
            (l) => `<li><a href="/lectures/${esc(l.id)}">${esc(l.code)} ${esc(l.title)}</a></li>`
          )
        )
        .join('\n      ')}
    </ul>`
  ).join('\n')}
</section>`;

writeRoute(
  '/',
  buildPageHtml({
    routePath: '/',
    title: 'PH Exam Result — CSC Visual Reviewer (Prof & Sub-Prof)',
    description: `Free plain-English visual reviewer for the Philippine Civil Service Exam: ${ALL_LESSONS.length} lessons, ${CHEAT_SHEETS.length} cheat sheets, ${QUESTION_BANK.length} practice Q&A, and 15 timed mock exams.`,
    bodyHtml: homeBody,
  })
);
allUrls.push('/');

// 2. Lectures TOC (/lectures)
writeRoute(
  '/lectures',
  buildPageHtml({
    routePath: '/lectures',
    title: `Table of Contents (${ALL_LESSONS.length} CSC Lessons) — PH Exam Result`,
    description: `Complete ${ALL_LESSONS.length}-lesson Civil Service Exam reviewer across ${BOOK_PARTS.length} parts and ${TOTAL_CHAPTERS} chapters with plain-English diagrams.`,
    bodyHtml: `<article class="edcard">
    <h1>CSC Visual Reviewer Table of Contents (${ALL_LESSONS.length} Lessons)</h1>
    ${BOOK_PARTS.map(
      (part) => `
      <section>
        <h2>Part ${part.number}: ${esc(part.title)}</h2>
        <p>${esc(part.subtitle)} (${esc(part.levelLabel)})</p>
        ${part.chapters
          .map(
            (ch) => `
          <h3>Chapter ${ch.number}: ${esc(ch.title)}</h3>
          <ul>
            ${ch.lessons
              .map(
                (l) =>
                  `<li><a href="/lectures/${esc(l.id)}">${esc(l.code)} — ${esc(l.title)}</a> (${l.readMinutes} min read)</li>`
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
allUrls.push('/lectures');

// 3. All 94 Lecture Pages (/lectures/<id>)
ALL_LESSONS.forEach((meta, idx) => {
  const lec = FULL_LECTURES[meta.id];
  if (!lec) return;
  const prev = idx > 0 ? ALL_LESSONS[idx - 1] : null;
  const next = idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1] : null;
  const bodyHtml = `
  <article class="edcard">
    <p><a href="/lectures">&larr; All ${ALL_LESSONS.length} Lessons</a> &middot; ${esc(lec.subjectLabel)} &middot; Lesson ${esc(lec.code)}</p>
    <h1>${esc(lec.code)} ${esc(lec.title)}</h1>
    <p>${esc(lec.preview)}</p>
    ${lec.sections
      .map(
        (sec) => `
      <section>
        <h2>${esc(sec.heading)}</h2>
        ${(sec.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join('\n        ')}
        ${sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
        ${
          sec.diagram
            ? `<figure>${sec.diagramLabel ? `<figcaption>${esc(sec.diagramLabel)}</figcaption>` : ''}<pre>${esc(sec.diagram)}</pre></figure>`
            : ''
        }
      </section>`
      )
      .join('\n')}
    <aside>
      <h2>${esc(lec.cheatBox.title)}</h2>
      <ul>${lec.cheatBox.lines.map((ln) => `<li>${esc(ln)}</li>`).join('')}</ul>
    </aside>
    <nav aria-label="Lesson navigation">
      ${prev ? `<a href="/lectures/${esc(prev.id)}">&larr; ${esc(prev.code)} ${esc(prev.title)}</a>` : ''}
      ${next ? `<a href="/lectures/${esc(next.id)}">${esc(next.code)} ${esc(next.title)} &rarr;</a>` : ''}
    </nav>
  </article>`;
  const routePath = `/lectures/${meta.id}`;
  writeRoute(
    routePath,
    buildPageHtml({
      routePath,
      title: `${lec.code} ${lec.title} — CSC Visual Reviewer`,
      description: lec.preview,
      bodyHtml,
    })
  );
  allUrls.push(routePath);
});

// 4. Cheat Sheets (/cheat-sheets)
writeRoute(
  '/cheat-sheets',
  buildPageHtml({
    routePath: '/cheat-sheets',
    title: '6 CSC Exam Cheat Sheets — PH Exam Result',
    description:
      'High-yield Philippine Civil Service Exam cheat sheets covering no-calculator math, English grammar, Filipino wastong gamit, logic, clerical indexing, and Philippine laws.',
    bodyHtml: `<article class="edcard">
    <h1>${CHEAT_SHEETS.length} High-Yield CSC Exam Cheat Sheets</h1>
    ${CHEAT_SHEETS.map(
      (cs) => `
      <section>
        <h2>${esc(cs.title)}</h2>
        <p>${esc(cs.subtitle)}</p>
        ${cs.groups
          .map(
            (g) => `<h3>${esc(g.heading)}</h3><ul>${g.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>`
          )
          .join('')}
      </section>`
    ).join('\n')}
  </article>`,
  })
);
allUrls.push('/cheat-sheets');

// 5. Practice Q&A (/practice)
writeRoute(
  '/practice',
  buildPageHtml({
    routePath: '/practice',
    title: `${QUESTION_BANK.length} Practice Q&A with Visual Explanations — CSC Visual Reviewer`,
    description: `Practice ${QUESTION_BANK.length} Civil Service Exam questions with plain-English explanations, diagrams, why every wrong choice fails, and memory rules.`,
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
        ${q.relatedLessonId ? `<p><a href="/lectures/${esc(q.relatedLessonId)}">Read Lesson ${esc(q.relatedLessonId)}</a></p>` : ''}
      </section>`
    ).join('\n')}
  </article>`,
  })
);
allUrls.push('/practice');

// 6. Mock & Legal Pages
const staticPages = [
  {
    routePath: '/mock',
    title: 'Timed CSC Mock Exam Simulator (15 Slots) — PH Exam Result',
    description:
      'Practice under real Civil Service Exam pacing with 15 randomized mock slots and instant subject-by-subject score breakdowns.',
    bodyHtml:
      '<article class="edcard"><h1>Timed Mock CSC Exam Simulator</h1><p>15 randomized mock slots with shuffled questions and choices, proportional Professional (170 items / 3h 10m) and Sub-Professional (165 items / 2h 40m) pacing, and an 80.00% passing mark.</p></article>',
  },
  {
    routePath: '/about',
    title: 'About CSC Visual Reviewer — PH Exam Result',
    description: 'About the free plain-English Philippine Civil Service Exam Visual Reviewer by PH Exam Result.',
    bodyHtml:
      '<article class="edcard"><h1>About CSC Visual Reviewer</h1><p>PH Exam Result builds free, independent plain-English study guides, visual diagrams, cheat sheets, and mock exam drills for Philippine Civil Service Exam takers.</p></article>',
  },
  {
    routePath: '/privacy',
    title: 'Privacy Policy — CSC Visual Reviewer',
    description: 'Privacy policy for the PH Exam Result CSC Visual Reviewer.',
    bodyHtml:
      '<article class="edcard"><h1>Privacy Policy</h1><p>Study progress and mock exam history stay locally in your browser via localStorage. Advertising cookies, when enabled, follow Google AdSense policies.</p></article>',
  },
  {
    routePath: '/terms',
    title: 'Terms of Use — CSC Visual Reviewer',
    description: 'Terms of use for the PH Exam Result CSC Visual Reviewer.',
    bodyHtml:
      '<article class="edcard"><h1>Terms of Use</h1><p>Original plain-English study materials are provided free for personal Civil Service Exam review.</p></article>',
  },
  {
    routePath: '/disclaimer',
    title: 'Disclaimer — CSC Visual Reviewer',
    description: 'Independent educational disclaimer for the PH Exam Result CSC Visual Reviewer.',
    bodyHtml:
      '<article class="edcard"><h1>Disclaimer</h1><p>PH Exam Result is an independent educational resource and is not affiliated with the Civil Service Commission (CSC) or the Professional Regulation Commission (PRC).</p></article>',
  },
];

for (const pg of staticPages) {
  writeRoute(pg.routePath, buildPageHtml(pg));
  allUrls.push(pg.routePath);
}

// 7. sitemap.xml & robots.txt
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(
  path.join(DIST, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  'utf8'
);

console.log(`Pre-rendered ${allUrls.length} HTML routes + sitemap.xml + robots.txt`);
