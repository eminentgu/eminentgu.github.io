import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium, devices } from 'playwright';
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
  await deck.locator(`.record-face[data-record="${id}"][data-phase=rest]`).waitFor();
  assert.equal(await deck.locator('.record-face').count(), 1);
}

test('desktop: cards crossfade, controls stay fixed and the dragged lens selects a record', async t => {
  const page = await openPage(t, { viewport: { width: 1366, height: 900 } });
  const deck = page.locator('#publications-detail');
  const next = deck.getByRole('button', { name: /^Next card/ });
  // Observe the running transition in Chromium, before a screenshot or a slow CI frame can miss it.
  await deck.evaluate(el => {
    el.addEventListener('animationstart', e => {
      if (e.animationName !== 'record-enter') return;
      const faces = [...el.querySelectorAll('.record-face')];
      window.cardDirection = el.querySelector('.record-stack').dataset.direction;
      window.cardFrames = faces.map(face => ({
        name: face.getAnimations()[0]?.animationName,
        transforms: face.getAnimations()[0]?.effect.getKeyframes().map(k => k.transform),
        duration: face.getAnimations()[0]?.effect.getTiming().duration,
        offset: getComputedStyle(face).getPropertyValue('--entry-offset').trim(),
        body: Boolean(face.querySelector('.record-content dl')), inert: face.inert,
      }));
    });
  });
  const previous = deck.getByRole('button', { name: /^Previous card/ });
  assert.match(await next.getAttribute('aria-label'), /DMMPT/);
  assert.match(await previous.getAttribute('aria-label'), /CAMEL/);
  assert.equal(await deck.locator('.deck-tools, .deck-position').count(), 0);
  const alignDeck = () => deck.evaluate(el => {
    window.scrollTo({ top: scrollY + el.getBoundingClientRect().top - (innerHeight / 2 - 120), behavior: 'instant' });
  });
  await alignDeck();
  const [left, main, right] = await Promise.all([previous.boundingBox(), deck.locator('.record-stack').boundingBox(), next.boundingBox()]);
  assert(left.x + left.width < main.x && right.x > main.x + main.width);
  const viewportCenter = (await page.evaluate(() => innerHeight)) / 2;
  for (const arrow of [left, right]) {
    assert(Math.abs(arrow.y + arrow.height / 2 - viewportCenter) < 1);
  }
  await page.evaluate(() => window.scrollBy({ top: 80, behavior: 'instant' }));
  assert(Math.abs((await next.boundingBox()).y - right.y) < 1);
  await next.click();
  await settled(deck, 'pub1');
  assert.equal(new URL(page.url()).hash, '#pub1');
  assert(Math.abs((await next.boundingBox()).y - right.y) < 1);
  const frames = await page.evaluate(() => window.cardFrames);
  assert.deepEqual(frames.map(f => [f.name, f.body, f.inert]), [
    ['record-leave', true, true], ['record-enter', true, false],
  ]);
  assert(frames.every(frame => frame.duration <= 160));
  assert(frames.every(frame => frame.transforms.every(transform => !transform?.includes('rotate'))));
  assert(frames[1].transforms.some(Boolean), JSON.stringify(frames[1]));
  assert.equal(frames[1].offset, '4px');
  await deck.focus();
  await page.keyboard.press('ArrowLeft');
  await settled(deck, 'pub-aaai2026');
  assert.equal(await page.evaluate(() => window.cardDirection), 'backward');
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
  assert.match(await deck.locator('.record-face > .surface-glass').evaluate(el => getComputedStyle(el).backdropFilter), /blur|url/);
  for (const selector of ['.portfolio-header .surface-glass', '#publications-detail .record-arrow[data-side=next] > .surface-glass', '#publications-detail .record-face > .surface-glass', '#publications-detail .record-titlebar > .surface-glass']) {
    await page.locator(selector + '[data-rim]').waitFor({ state: 'attached' });
    assert.equal(await page.locator(selector).evaluate(el => el.hasAttribute('data-within')), false);
  }
  assert.equal(await page.locator('#experience-detail').getAttribute('data-entry'), 'work-amber');
});

test('mobile: a browser touch swipe turns the work card and nested controls stay independent', async t => {
  const page = await openPage(t, devices['Pixel 7'], '?lang=zh#work-amber');
  const deck = page.locator('#experience-detail');
  const systems = deck.locator('.amber-switch').getByRole('radio');
  await systems.nth(1).tap();
  assert.equal(await systems.nth(1).getAttribute('aria-checked'), 'true');
  assert.equal(await deck.getAttribute('data-entry'), 'work-amber');
  const heading = deck.locator('h3');
  await heading.scrollIntoViewIfNeeded();
  const box = await heading.boundingBox();
  const touch = await page.context().newCDPSession(page);
  const y = box.y + box.height / 2;
  const x = box.x + box.width * .8;
  await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  for (const dx of [15, 40, 70, 100]) {
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x - dx, y }] });
  }
  await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await settled(deck, 'work-novoai');
  assert.equal(new URL(page.url()).hash, '#work-novoai');
  await deck.evaluate(el => {
    window.scrollTo({ top: scrollY + el.getBoundingClientRect().top - (innerHeight / 2 - 120), behavior: 'instant' });
  });
  const viewportCenter = (await page.evaluate(() => innerHeight)) / 2;
  const [deckBox, stackBox] = await Promise.all([deck.boundingBox(), deck.locator('.record-stack').boundingBox()]);
  assert(Math.abs(deckBox.width - stackBox.width) < 1);
  assert(await deck.locator('.record-arrow[data-side=next] svg').isVisible());
  const previous = deck.getByRole('button', { name: /^上一张卡片/ });
  const next = deck.getByRole('button', { name: /^下一张卡片/ });
  for (const side of [previous, next]) {
    const box = await side.boundingBox();
    assert(box.width >= 44 && box.height >= 44);
    assert(Math.abs(box.y + box.height / 2 - viewportCenter) < 1);
    assert.equal(await side.evaluate(el => getComputedStyle(el.querySelector('.surface-glass')).backgroundColor), 'rgba(0, 0, 0, 0)');
  }
  await previous.tap();
  await settled(deck, 'work-amber');
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
});

test('reduced motion, rapid input and search preserve exactly one current card', async t => {
  const page = await openPage(t, { reducedMotion: 'reduce' });
  const deck = page.locator('#publications-detail');
  const next = deck.getByRole('button', { name: /^Next card/ });
  await next.click();
  await settled(deck, 'pub1');
  assert.equal(await deck.evaluate(el => el.getAnimations({ subtree: true }).filter(a => a.animationName?.startsWith('record-')).length), 0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await next.dblclick();
  await settled(deck, 'pub-quest');
  const search = page.locator('#publications input[type=search]');
  await search.fill('no-match-qa-000');
  assert.equal(await deck.count(), 0);
  await search.fill('AAAI');
  await settled(deck, 'pub-aaai2026');
  assert.equal(await deck.locator('.record-arrow').count(), 0);
});
