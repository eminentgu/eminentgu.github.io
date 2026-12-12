import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium, devices, webkit } from 'playwright';
import { preview } from 'vite';

let server, browser, base;
before(async () => {
  base = process.env.CARD_E2E_URL;
  if (!base) {
    server = await preview({ preview: { host: '127.0.0.1', port: 0 }, logLevel: 'error' });
    base = 'http://127.0.0.1:' + server.httpServer.address().port;
  }
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  if (server) await new Promise(resolve => server.httpServer.close(resolve));
});

async function openPage(t, options = {}, query = '?lang=en#publications') {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  t.after(async () => { await context.close(); assert.deepEqual(errors, []); });
  await page.goto(new URL(query, base).href);
  await page.locator('.record-index .choice-row[data-ready]').first().waitFor();
  return page;
}

async function settled(deck, id) {
  const face = deck.locator(`.record-stack[data-current] .record-face[data-record="${id}"]`);
  await face.waitFor();
  await deck.page().waitForFunction(({ deckId, record }) => {
    const rail = document.getElementById(deckId).querySelector('.record-track');
    const active = rail.querySelector('[data-current]');
    const card = active.getBoundingClientRect();
    const frame = rail.getBoundingClientRect();
    return active.querySelector('.record-face').dataset.record === record &&
      Math.abs(card.left + card.width / 2 - frame.left - frame.width / 2) < 2;
  }, { deckId: await deck.getAttribute('id'), record: id });
  assert.equal(await deck.locator('.record-face:not([aria-hidden])').count(), 1);
}

test('desktop: centered slides reveal both neighbors and respond to keyboard, wheel, preview and tabs', async t => {
  const page = await openPage(t, { viewport: { width: 1366, height: 900 } });
  const deck = page.locator('#publications-detail');
  await settled(deck, 'pub-aaai2026');
  await page.waitForFunction(() => {
    const warm = document.querySelector('#publications-detail .record-face[data-record="pub1"]');
    const image = warm?.querySelector('.record-figure img');
    const laterImage = document.querySelector('#publications-detail .record-face[data-record="pub-quest"] .record-figure img');
    if (!warm?.querySelector('.record-rows') || !image?.complete || !image.naturalWidth ||
      !laterImage?.complete || !laterImage.naturalWidth) return false;
    image.dataset.testPreloaded = 'true';
    return true;
  });
  assert.equal(await deck.locator('.record-face[data-record="pub-camel"]').count(), 2);
  assert.equal(await deck.locator('.record-arrow').count(), 0);
  const rail = deck.locator('.record-track');
  const neighbors = await rail.evaluate(el => {
    const viewport = el.getBoundingClientRect();
    const active = el.querySelector('[data-current]');
    return [
      active.previousElementSibling.getBoundingClientRect().right - viewport.left,
      viewport.right - active.nextElementSibling.getBoundingClientRect().left,
    ];
  });
  assert.ok(neighbors.every(width => width > 30), String(neighbors));
  const inTransit = await rail.evaluate(el => {
    const active = el.querySelector('[data-current]');
    const neighbor = active.nextElementSibling;
    const left = el.scrollLeft;
    el.style.scrollSnapType = 'none';
    el.scrollBy({ left: (neighbor.offsetLeft - active.offsetLeft) * .6, behavior: 'instant' });
    const image = neighbor.querySelector('.record-figure img');
    const details = neighbor.querySelector('.record-rows');
    const panel = el.getBoundingClientRect();
    const figure = image.getBoundingClientRect();
    const content = neighbor.querySelector('.record-face').getBoundingClientRect();
    const result = {
      beforeSelection: !neighbor.hasAttribute('data-current'),
      imageVisible: image.complete && image.naturalWidth > 0 &&
        getComputedStyle(image).visibility === 'visible' && figure.left < panel.right && figure.right > panel.left,
      detailsVisible: getComputedStyle(details).visibility === 'visible',
      fullHeight: content.bottom <= neighbor.getBoundingClientRect().bottom + 1,
    };
    el.scrollTo({ left, behavior: 'instant' });
    el.style.removeProperty('scroll-snap-type');
    return result;
  });
  assert.deepEqual(inTransit, { beforeSelection: true, imageVisible: true, detailsVisible: true, fullHeight: true });
  const firstHeight = (await rail.boundingBox()).height;
  await deck.press('ArrowRight');
  await settled(deck, 'pub1');
  assert.ok(Math.abs((await rail.boundingBox()).height - firstHeight) < 1);
  assert.equal(await deck.locator('.record-stack[data-current] .record-figure img').getAttribute('data-test-preloaded'), 'true');
  assert.equal(new URL(page.url()).hash, '#pub1');
  await deck.press('ArrowLeft');
  await settled(deck, 'pub-aaai2026');

  const preview = rail.getByRole('button', { name: /View DMMPT/ });
  // Click the visible sliver without Playwright scrolling the full button into view.
  const button = await preview.boundingBox();
  const frame = await rail.boundingBox();
  await page.mouse.click((button.x + frame.x + frame.width) / 2, frame.y + 100);
  await settled(deck, 'pub1');
  await rail.hover({ position: { x: 450, y: 80 } });
  await page.mouse.wheel(-640, 0);
  await settled(deck, 'pub-aaai2026');
  await rail.evaluate(el => el.scrollTo({ left: 0, behavior: 'instant' }));
  await settled(deck, 'pub-camel');
  await deck.press('ArrowRight');
  await settled(deck, 'pub-aaai2026');
  const row = page.locator('#publications .record-index .choice-row').first();
  await row.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const tabs = row.getByRole('radio');
  const first = await tabs.nth(0).boundingBox(), second = await tabs.nth(1).boundingBox();
  await page.mouse.move(first.x + first.width / 2, first.y + first.height / 2);
  await page.mouse.down();
  await row.locator('.lg-tab-lens[data-pressed]').waitFor({ state: 'attached' });
  await page.mouse.move(second.x + second.width / 2, second.y + second.height / 2, { steps: 8 });
  await page.mouse.up();
  await settled(deck, 'pub1');
  assert.equal(await tabs.nth(1).getAttribute('aria-checked'), 'true');
  assert.match(await deck.locator('[data-current] .record-face > .surface-glass').evaluate(el => getComputedStyle(el).backdropFilter), /blur|url/);
  for (const selector of ['.portfolio-header .surface-glass', '#publications-detail [data-current] .record-face > .surface-glass', '#publications-detail [data-current] .record-titlebar > .surface-glass']) {
    await page.locator(selector + '[data-rim]').waitFor({ state: 'attached' });
    assert.equal(await page.locator(selector).evaluate(el => el.hasAttribute('data-within')), false);
  }
  assert.equal(await page.locator('#experience-detail').getAttribute('data-entry'), 'work-amber');
});

test('the carousel stays hidden until a delayed figure loads', async t => {
  const context = await browser.newContext();
  t.after(() => context.close());
  const page = await context.newPage();
  let release;
  const imageGate = new Promise(resolve => { release = resolve; });
  await page.route('**/fig_dmmpt.webp', async route => {
    await imageGate;
    await route.continue();
  });
  const deck = page.locator('#publications-detail');
  try {
    await page.goto(new URL('?lang=en#publications', base).href, { waitUntil: 'domcontentloaded' });
    await deck.getByRole('status').waitFor({ timeout: 8000 });
    assert.equal(await deck.getAttribute('aria-busy'), 'true');
    assert.equal(await deck.locator('.record-track').isVisible(), false);
  } finally {
    release();
  }
  await settled(deck, 'pub-aaai2026');
  assert.equal(await deck.getAttribute('aria-busy'), 'false');
  const figure = deck.locator('[data-slide="pub1"] .record-figure img');
  assert.ok(await figure.evaluate(img => img.complete && img.naturalWidth > 0));
});

test('mobile: a browser touch swipe turns the work card and nested controls stay independent', async t => {
  const page = await openPage(t, devices['Pixel 7'], '?lang=zh#work-amber');
  const deck = page.locator('#experience-detail');
  const systems = deck.locator('.amber-switch').getByRole('radio');
  await systems.nth(1).tap();
  assert.equal(await systems.nth(1).getAttribute('aria-checked'), 'true');
  assert.equal(await deck.getAttribute('data-entry'), 'work-amber');
  const heading = deck.locator('[data-current] h3');
  await heading.scrollIntoViewIfNeeded();
  const box = await heading.boundingBox();
  const touch = await page.context().newCDPSession(page);
  const y = box.y + box.height / 2;
  const x = box.x + box.width * .92;
  await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  for (const dx of [22, 65, 120, 170, 205, 238]) {
    await page.waitForTimeout(20);
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x - dx, y }] });
  }
  await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await settled(deck, 'work-novoai');
  assert.equal(new URL(page.url()).hash, '#work-novoai');
  await page.reload();
  await settled(deck, 'work-novoai');
  await deck.locator('.record-track').evaluate(rail => rail.scrollBy({
    left: rail.children[1].offsetLeft - rail.children[0].offsetLeft,
    behavior: 'instant',
  }));
  await settled(deck, 'work-ximalaya');
  assert.equal(new URL(page.url()).hash, '#work-ximalaya');
  assert.equal(await deck.locator('.record-arrow').count(), 0);
  await page.locator('#experience .record-index').getByRole('radio', { name: /Amber Group/ }).tap();
  await settled(deck, 'work-amber');
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
});

test('reduced motion, rapid input and search preserve exactly one current card', async t => {
  const page = await openPage(t, { reducedMotion: 'reduce' });
  const deck = page.locator('#publications-detail');
  await settled(deck, 'pub-aaai2026');
  await deck.press('ArrowRight');
  await settled(deck, 'pub1');
  assert.equal(await deck.locator('.record-face:not([aria-hidden])').count(), 1);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await deck.press('ArrowRight');
  await deck.press('ArrowRight');
  await settled(deck, 'pub-quest');
  const search = page.locator('#publications input[type=search]');
  await search.fill('no-match-qa-000');
  assert.equal(await deck.count(), 0);
  await search.fill('AAAI');
  await settled(deck, 'pub-aaai2026');
  assert.equal(await deck.locator('.record-arrow').count(), 0);
});

test('Web3: mobile swipe syncs investment tabs and preserves the loupe and route', async t => {
  const context = await browser.newContext(devices['Pixel 7']);
  t.after(() => context.close());
  const page = await context.newPage();
  await page.goto(new URL('?lang=en#web3', base).href);
  const deck = page.locator('#project-detail');
  const track = deck.locator('.record-track[data-ready]');
  await track.waitFor();
  const ready = await track.locator('img[data-rail-image]').evaluateAll(images =>
    images.every(image => image.complete && image.naturalWidth > 0));
  assert.equal(ready, true);
  const app = page.locator('.web-edition');
  assert.match(await app.evaluate(el => getComputedStyle(el).backgroundImage), /cat-lines\.svg/);

  const heading = deck.locator('#project-name');
  await heading.scrollIntoViewIfNeeded();
  const box = await heading.boundingBox();
  const touch = await page.context().newCDPSession(page);
  const y = box.y + box.height / 2;
  const x = box.x + box.width * .91;
  await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  for (const dx of [22, 65, 120, 170, 205, 238]) {
    await page.waitForTimeout(20);
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x - dx, y }] });
  }
  await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });

  await deck.locator('[data-current][data-slide="FortyTwo"]').waitFor();
  assert.equal(await page.locator('.project-index').getByRole('radio', { name: 'FortyTwo' }).getAttribute('aria-checked'), 'true');
  const loupe = deck.getByRole('button', {name: 'Magnify photo'});
  await loupe.tap();
  assert.equal(await loupe.getAttribute('aria-pressed'), 'true');
  assert.equal(new URL(page.url()).hash, '#web3');
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
});

test('mouse drag snaps the deck and the three collections align at narrow and wide sizes', async t => {
  const page = await openPage(t, { viewport: { width: 1440, height: 900 } });
  const papers = page.locator('#publications-detail');
  await settled(papers, 'pub-aaai2026');
  const heading = papers.locator('[data-current] h3');
  await heading.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const box = await heading.boundingBox();
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 235, y, { steps: 12 });
  await page.mouse.up();
  await settled(papers, 'pub1');

  for (const route of ['#publications', '#web3']) {
    await page.goto(new URL('?lang=en' + route, base).href);
    await page.locator('.record-track[data-ready]').first().waitFor();
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => document.fonts.ready);
      for (const rail of await page.locator('.record-track').all()) {
        const metrics = await rail.evaluate(el => Array.from(el.children, slide => {
          const rect = slide.getBoundingClientRect();
          return [rect.height, slide.querySelector('header').getBoundingClientRect().bottom,
            slide.querySelector('.project-notes a')?.getBoundingClientRect().bottom ?? 0];
        }));
        for (const row of metrics) assert.ok(row.every((v, i) => Math.abs(v - metrics[0][i]) <= 1), JSON.stringify(metrics));
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
  }
});

test('glass stays clear across both pages, including nested selectors and adjacent slides', async t => {
  const page = await openPage(t, devices['Pixel 7']);
  for (const hash of ['publications', 'web3']) {
    await page.goto(new URL('?lang=en#' + hash, base).href);
    await page.locator('.record-track[data-ready]').first().waitFor();
    const problems = await page.evaluate(() => {
      const elements = document.querySelectorAll('.portfolio-header, .lg-glass, .record-stack, .lg-segmented-thumb');
      return Array.from(elements).flatMap(el => {
        const css = getComputedStyle(el);
        const filter = css.backdropFilter || css.webkitBackdropFilter || '';
        const blur = css.getPropertyValue('--lg-blur').trim();
        const frosted = [...filter.matchAll(/blur\(([^)]+)\)/g)].some(m => parseFloat(m[1]) !== 0);
        const tinted = !el.closest('.photo-inspector') && css.backgroundColor !== 'rgba(0, 0, 0, 0)';
        return frosted || tinted || (el.matches('.lg-glass') && blur !== '0px') ||
          (el.matches('.record-stack') && css.opacity !== '1')
          ? [{ element: el.className, blur, filter, fill: css.backgroundColor, opacity: css.opacity }] : [];
      });
    });
    assert.deepEqual(problems, []);
  }
});

test('iPhone WebKit draws the clear header lens over changing page content', async t => {
  const safari = await webkit.launch();
  t.after(() => safari.close());
  const page = await safari.newPage(devices['iPhone 13']);
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(new URL('?lang=en', base).href);
  for (const nav of ['.site-nav', '.web-nav', '.site-nav']) {
    const header = page.locator('.portfolio-header ' + nav);
    await header.waitFor();
    await page.locator('main[data-glisse-backdrop]').waitFor();
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    const canvas = header.locator(':scope > .surface-glass > .lg-drawn > canvas');
    await canvas.waitFor();
    const lens = header.locator(':scope > .surface-glass');
    assert.equal(await lens.evaluate(el => getComputedStyle(el).getPropertyValue('--lg-blur').trim()), '0px');
    assert.equal(await lens.evaluate(el => getComputedStyle(el).backgroundColor), 'rgba(0, 0, 0, 0)');
    const before = await canvas.evaluate(el => el.toDataURL());
    await page.evaluate(() => window.scrollTo({ top: 136, behavior: 'instant' }));
    await page.waitForFunction(previous => {
      const el = document.querySelector('.portfolio-header .wrap > .surface-glass canvas');
      return el && el.width > 0 && el.toDataURL() !== previous && scrollY > 100;
    }, before);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (nav === '.web-nav') await header.locator('a[href="#hero"]').tap();
    else if (await page.locator('#hero').count() && new URL(page.url()).hash === '') {
      await header.locator('.menu-toggle').tap();
      await header.locator('nav[data-open="true"]').waitFor();
      await header.locator('.menu-toggle').tap();
      await header.locator('a[href="#web3"]').tap();
    }
  }
  assert.deepEqual(errors, []);
});

test('bilingual decks line up the content, media, and actions with the section edges', async t => {
  const page = await openPage(t, { reducedMotion: 'reduce' });
  for (const lang of ['en', 'zh']) {
    for (const hash of ['publications', 'web3']) {
      await page.goto(new URL('?lang=' + lang + '#' + hash, base).href);
      await page.locator('.record-track[data-ready]').first().waitFor();
      if (hash === 'publications') await page.locator('#experience .record-track[data-ready]').waitFor();
      for (const width of [320, 390, 560, 768, 820, 821, 920, 1280, 1600]) {
        await page.setViewportSize({ width, height: 900 });
        await page.evaluate(async () => {
          await document.fonts.ready;
          await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
        });
        const issues = await page.evaluate(() => {
          const problems = [];
          const compare = (elements, props, label) => {
            const boxes = Array.from(elements, el => el.getBoundingClientRect());
            for (const prop of props) {
              const values = boxes.map(box => box[prop]);
              if (Math.max(...values) - Math.min(...values) > 1.5) problems.push([label, prop, values]);
            }
          };
          const rails = document.querySelectorAll('.record-track[data-ready]');
          if (!rails.length || document.documentElement.scrollWidth > innerWidth) problems.push('missing rail or overflow');
          for (const rail of rails) {
            const section = rail.closest('section');
            const current = rail.querySelector('[data-current]');
            const aligned = [current, ...section.querySelectorAll('.section-head, .record-index, .project-index, .web-intro')];
            if (section.matches('.web-hero')) {
              aligned.push(...document.querySelectorAll('.web-profile, .credentials, .web-certs, .web-return-bar'));
            }
            compare(aligned, ['left', 'right'], section.className);
            compare(rail.children, ['top', 'bottom'], 'card');
            for (const selector of ['h3', '.record-content', '.record-figure', '.project-header h2', '.project-description', '.project-image']) {
              compare(rail.querySelectorAll(selector), ['top'], selector);
            }
            for (const selector of ['.reader-links', '.project-notes > div:last-child']) {
              compare(rail.querySelectorAll(selector), ['bottom'], selector);
            }
            for (const face of rail.querySelectorAll('.record-face, .project-feature')) {
              if (face.scrollHeight > face.clientHeight + 2 || face.scrollWidth > face.clientWidth + 2) {
                problems.push(['clipped content', face.parentElement.dataset.slide]);
              }
            }
          }
          return problems;
        });
        assert.deepEqual(issues, [], JSON.stringify({ lang, hash, width, issues }));
      }
    }
  }
});
