const { chromium } = require('@playwright/test');
const fs = require('fs');

const chapters = [
  {
    file: 'chapter-01-basics.png',
    number: '01',
    title: 'Playwright Basics',
    steps: ['Navigate', 'Assert title', 'Run test'],
    accent: '#1f7a5a',
  },
  {
    file: 'chapter-02-annotations.png',
    number: '02',
    title: 'Test Annotations',
    steps: ['skip', 'fixme', 'slow', 'fail'],
    accent: '#a15c00',
  },
  {
    file: 'chapter-03-codegen.png',
    number: '03',
    title: 'Codegen',
    steps: ['Record', 'Generate', 'Refine'],
    accent: '#3b6fb6',
  },
  {
    file: 'chapter-04-browser-context-page.png',
    number: '04',
    title: 'Browser / Context / Page',
    steps: ['Browser', 'Context', 'Page'],
    accent: '#7a4aa3',
  },
  {
    file: 'chapter-05-locators.png',
    number: '05',
    title: 'Locator Commands',
    steps: ['Locate', 'Interact', 'Assert'],
    accent: '#b13b47',
  },
];

(async () => {
  fs.mkdirSync('docs/images', { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 } });

  for (const chapter of chapters) {
    const steps = chapter.steps
      .map((step, index) => `<div class="step"><span>${index + 1}</span><strong>${step}</strong></div>`)
      .join('<div class="arrow">→</div>');

    await page.setContent(`<!doctype html>
      <style>
        * { box-sizing: border-box; }
        body { margin: 0; width: 960px; height: 540px; font-family: Georgia, serif; color: #17211c; background: #f4f1ea; }
        .top { height: 24px; background: ${chapter.accent}; }
        .content { height: 516px; padding: 64px 72px; }
        .number { color: ${chapter.accent}; font-size: 24px; font-weight: 700; }
        h1 { margin: 12px 0 50px; font-size: 58px; line-height: 1.05; }
        .flow { display: flex; align-items: center; gap: 18px; }
        .step { width: 210px; height: 150px; border: 2px solid #17211c; background: #fff; display: flex; flex-direction: column; justify-content: space-between; padding: 20px; }
        .step span { color: ${chapter.accent}; font: 700 24px Georgia, serif; }
        .step strong { font-size: 25px; }
        .arrow { font-size: 36px; color: ${chapter.accent}; }
      </style>
      <div class="top"></div>
      <div class="content">
        <div class="number">CHAPTER ${chapter.number}</div>
        <h1>${chapter.title}</h1>
        <div class="flow">${steps}</div>
      </div>`);

    await page.screenshot({ path: `docs/images/${chapter.file}`, omitBackground: false });
  }

  await browser.close();
})();
