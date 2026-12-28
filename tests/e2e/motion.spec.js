import { test, expect } from '@playwright/test';

// 1.5.0 (AN-1…AN-5, CLAUDE.md "Animations"): sheets slide in and out, one press
// effect, the + menu grows out of its button, switches glide across a re-render,
// the Budget percentages are there from the first frame. The animations are
// paused at a given moment instead of being raced, so a busy machine is no issue.
test.use({ viewport: { width: 393, height: 852 } });

const boot = async (page, { motion = true, hash = '#dashboard' } = {}) => {
  await page.emulateMedia({ reducedMotion: motion ? 'no-preference' : 'reduce' });
  await page.goto('/');
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem('stackd_v1_setup_done', '1');
    localStorage.setItem('stackd_v1_homeWidgets', '[]');
  });
  await page.reload();
  await page.waitForFunction(() => !!window.Store && !!window.Components && !!window.Views);
  await page.waitForSelector('#splash-screen', { state: 'detached' });
  await page.evaluate((to) => {
    const S = window.Store;
    S.dispatch('SET_CURRENCY', 'EUR');
    S.batch(() => {
      S.dispatch('ADD_ACCOUNT', { name: 'Main', openingBalance: 900, openingDate: '2020-01-01' });
      const accountId = S.getState().accounts[0].id;
      S.dispatch('SAVE_BUDGET', { categoryId: 'cat_groceries', amount: 100, startDate: '', endDate: null, isCumulative: false });
      S.dispatch('ADD_TRANSACTION', { type: 'expense', amount: 80, accountId, categoryId: 'cat_groceries', date: S._todayYMD() });
    });
    location.hash = to;
  }, hash);
  await page.waitForFunction((v) => window.Store.getState().activeView === v, hash.slice(1));
  await page.waitForTimeout(motion ? 500 : 50); // the page change itself
};

// What moves on an element right after `act`, read in the next frame.
const moving = (page, selector) => page.evaluate((sel) => new Promise((ok) => {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const el = document.querySelector(sel);
    ok(el ? el.getAnimations().map(a => ({ name: a.animationName || a.transitionProperty, ms: a.effect.getComputedTiming().duration })) : null);
  }));
}), selector);

test.describe('sheets', () => {
  test('slide up from the bottom, solid, and slide down again', async ({ page }) => {
    await boot(page, { hash: '#transactions' });
    const start = await page.evaluate(() => new Promise((ok) => {
      document.querySelector('.period-label').click();
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const sheet = document.querySelector('#period-sheet .modal-content');
        const a = sheet.getAnimations().find(x => x.animationName === 'sheet-up');
        if (!a) { ok(null); return; }
        a.pause(); a.currentTime = 0;
        const top = Math.round(sheet.getBoundingClientRect().top);
        const opacity = getComputedStyle(sheet.parentElement).opacity;
        a.play();
        ok({ top, opacity, ms: a.effect.getComputedTiming().duration });
      }));
    }));
    expect(start).toEqual({ top: 852, opacity: '1', ms: 300 });
    await expect(page.locator('#period-sheet')).toHaveClass(/is-settled/);

    // the sheet redraws its content while open: no second slide
    await page.click('#period-sheet [data-k="u-year"]');
    expect(await moving(page, '#period-sheet .modal-content')).toEqual([]);

    // the exit is on screen, not a jump
    await page.evaluate(() => document.querySelector('#period-sheet').click());
    expect(await moving(page, '#period-sheet .modal-content')).toEqual([{ name: 'transform', ms: 250 }]);
    await expect(page.locator('#period-sheet')).toHaveCount(0);
  });

  test('a half-swiped sheet still slides away', async ({ page }) => {
    await boot(page);
    await page.evaluate(() => window.Components.Modal.show({ title: 'A', content: 'x', saveText: 'Ok' }));
    await expect(page.locator('#active-modal')).toHaveClass(/is-settled/);
    await page.evaluate(() => {
      document.querySelector('#active-modal .modal-content').style.transform = 'translateY(0)'; // what the swipe leaves behind
      window.Components.Modal.hide();
    });
    expect(await moving(page, '#active-modal .modal-content')).toEqual([{ name: 'transform', ms: 250 }]);
  });

  test('a sheet that replaces another keeps the page dimmed', async ({ page }) => {
    await boot(page);
    await page.evaluate(() => window.Components.Modal.show({ title: 'A', content: 'x', saveText: 'Ok' }));
    expect((await moving(page, '#active-modal')).map(a => a.name)).toEqual(['sheet-fade']);
    await page.evaluate(() => {
      window.Components.Modal.hide();
      window.Components.Modal.show({ title: 'B', content: 'y', saveText: 'Ok' });
    });
    expect(await moving(page, '#active-modal')).toEqual([]);
    expect((await moving(page, '#active-modal .modal-content')).map(a => a.name)).toEqual(['sheet-up']);
  });

  test('the repeat sheet does not slide again when a choice redraws it', async ({ page }) => {
    await boot(page);
    await page.evaluate(() => window.Components.RecurringSettingsModal.show({ onSave() {} }));
    await expect(page.locator('#recurring-settings-modal')).toHaveClass(/is-settled/);
    await page.click('#rs-toggle-on');
    expect(await moving(page, '#recurring-settings-modal .modal-content')).toEqual([]);
    await expect(page.locator('#recurring-settings-modal .modal-content')).toBeVisible();
  });

  test('a closed sheet lets taps through at once', async ({ page }) => {
    await boot(page);
    await page.evaluate(() => window.Components.Modal.show({ title: 'A', content: 'x', saveText: 'Ok' }));
    await expect(page.locator('#active-modal')).toHaveClass(/is-settled/);
    const under = await page.evaluate(() => {
      window.Components.Modal.hide();
      const el = document.elementFromPoint(196, 60);
      return !!el && !el.closest('.modal-backdrop');
    });
    expect(under).toBe(true);
  });

  test('a second Enter on the button that closed a sheet does nothing', async ({ page }) => {
    await boot(page);
    await page.evaluate(() => {
      window.__saved = 0;
      window.Components.Modal.show({ title: 'A', content: 'x', saveText: 'Ok', onSave: (close) => { window.__saved++; close(); } });
    });
    await expect(page.locator('#active-modal')).toHaveClass(/is-settled/);
    await page.focus('#modal-save-btn');
    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');
    await expect(page.locator('#active-modal')).toHaveCount(0);
    expect(await page.evaluate(() => window.__saved)).toBe(1);
  });

  test('a picker opened twice leaves no hidden copy behind', async ({ page }) => {
    await boot(page);
    await page.evaluate(() => {
      const list = () => window.Components.ListPicker.show({ title: 'L', items: [{ value: 'a', label: 'A' }], selectedValue: 'a', onSelect() {} });
      const freq = () => window.Components.FrequencyPicker.show({ interval: 1, frequency: 'month', onSelect() {} });
      const icon = () => window.Components.IconPicker.show({ onSelect() {} });
      [list, freq, icon].forEach((open) => { open(); open(); });
    });
    for (const id of ['active-list-picker', 'active-freq-picker', 'active-icon-picker']) await expect(page.locator('[id="' + id + '"]')).toHaveCount(1);
  });

  test('a button can take the focus in the moment its sheet opens', async ({ page }) => {
    await boot(page);
    const got = await page.evaluate(() => {
      const sheet = window.Components._bankSheet('focus-probe', '<h2 id="focus-probe-title">A</h2><button type="button" class="btn btn-primary" id="focus-probe-ok">Ok</button>');
      void getComputedStyle(sheet.querySelector('.btn')).color;
      sheet.classList.add('open');
      sheet.querySelector('.btn').focus({ preventScroll: true });
      return document.activeElement.id;
    });
    expect(got).toBe('focus-probe-ok');
  });

  test('the second tap of a double tap does not close a sheet that is arriving', async ({ page }) => {
    await boot(page);
    // held half-way up, so the tap really lands while it slides
    await page.evaluate(() => new Promise((ok) => {
      window.Components.Modal.show({ title: 'A', content: 'x', saveText: 'Ok' });
      requestAnimationFrame(() => requestAnimationFrame(() => {
        window.__up = document.querySelector('#active-modal .modal-content').getAnimations()[0];
        window.__up.pause(); window.__up.currentTime = 60; ok();
      }));
    }));
    await page.mouse.click(196, 60);
    await expect(page.locator('#active-modal')).toHaveClass(/open/);
    await page.evaluate(() => window.__up.play());
    await expect(page.locator('#active-modal')).toHaveClass(/is-settled/);
    await page.mouse.click(196, 60); // once it has arrived, a tap outside closes it
    await expect(page.locator('#active-modal')).toHaveCount(0);
  });
});

test('the + menu grows out of its button, tiles follow, the + turns into an x', async ({ page }) => {
  await boot(page);
  const open = await page.evaluate(() => new Promise((ok) => {
    const fab = document.querySelector('#nav-fab-toggle');
    fab.click();
    requestAnimationFrame(() => {
      const menu = document.querySelector('#nav-action-menu');
      const delays = [...menu.querySelectorAll('.menu-action-item')].map(t => t.getAnimations()[0].effect.getTiming().delay);
      const run = menu.getAnimations().map(a => [a.transitionProperty, a.effect.getComputedTiming().duration]).sort();
      document.getAnimations().forEach((a) => { try { a.finish(); } catch (e) { /* endless */ } });
      const m = menu.getBoundingClientRect();
      const f = fab.getBoundingClientRect();
      const [x, y] = getComputedStyle(menu).transformOrigin.split(' ').map(parseFloat);
      ok({ delays, run, dx: Math.abs(m.left + x - f.left - f.width / 2), dy: Math.abs(m.top + y - f.top - f.height / 2), turn: getComputedStyle(fab).transform });
    });
  }));
  expect(open.delays).toEqual([40, 80, 120, 160, 200]);
  expect(open.run).toEqual([['opacity', 150], ['transform', 250]]);
  expect(open.dx).toBeLessThanOrEqual(1);
  expect(open.dy).toBeLessThanOrEqual(1);
  expect(open.turn).toMatch(/^matrix\(0\.707/);
});

test('a switch glides to its new side although the page is drawn again', async ({ page }) => {
  await boot(page, { hash: '#settings' });
  const glide = await page.evaluate(() => new Promise((ok) => {
    const before = document.getElementById('toggle-hide-balances');
    before.click();
    setTimeout(() => {
      const now = document.getElementById('toggle-hide-balances');
      const a = document.getAnimations().find(x => x.effect.pseudoElement === '::before' && x.effect.target === now.nextElementSibling && !x.transitionProperty);
      ok({ redrawn: now !== before, on: now.checked, frames: a ? a.effect.getKeyframes().map(k => k.transform) : null });
    }, 0);
  }));
  expect(glide.redrawn).toBe(true);
  expect(glide.on).toBe(true);
  expect(glide.frames).toEqual(['matrix(1, 0, 0, 1, 0, 0)', 'matrix(1, 0, 0, 1, 22, 0)']);
});

test.describe('press', () => {
  const pressed = async (page, selector) => {
    const box = await page.locator(selector).first().boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(260);
    const look = await page.locator(selector).first().evaluate(el => ({ scale: getComputedStyle(el).scale, opacity: getComputedStyle(el).opacity }));
    await page.mouse.move(2, 2);
    await page.mouse.up(); // let go elsewhere: no click
    return look;
  };

  test('everything you tap shrinks: tabs, rows, buttons; swipe rows do not', async ({ page }) => {
    await boot(page, { hash: '#settings' });
    expect((await pressed(page, '.nav-item[data-view="budget"]')).scale).toBe('0.9');
    expect((await pressed(page, '#btn-manage-accounts')).scale).toBe('0.98');
    expect((await pressed(page, '#btn-open-purchases')).scale).toBe('0.98');
    await page.evaluate(() => { location.hash = '#transactions'; });
    await page.waitForSelector('#history-list .swipe-content');
    await page.waitForTimeout(500);
    expect((await pressed(page, '.period-label')).scale).toBe('0.96');
    expect((await pressed(page, '#history-list .swipe-content')).scale).toBe('none');
  });

  test('reduced motion: a press dims, nothing slides', async ({ page }) => {
    await boot(page, { motion: false, hash: '#settings' });
    expect(await pressed(page, '.nav-item[data-view="budget"]')).toEqual({ scale: 'none', opacity: '0.7' });
    await page.evaluate(() => window.Components.Modal.show({ title: 'A', content: 'x', saveText: 'Ok' }));
    await expect(page.locator('#active-modal .modal-content')).toBeVisible();
    expect(await moving(page, '#active-modal .modal-content')).toEqual([]);
    await page.evaluate(() => window.Components.Modal.hide());
    await expect(page.locator('#active-modal .modal-content')).not.toBeInViewport({ timeout: 200 }); // off screen at once
  });
});

test('Budget: the percentage is readable from the first frame', async ({ page }) => {
  await boot(page);
  const first = await page.evaluate(() => new Promise((ok) => {
    location.hash = '#budget';
    const look = () => {
      const label = document.querySelector('.budget-list.is-entering .bdg-bar-label');
      if (!label) { requestAnimationFrame(look); return; }
      const ink = label.getAnimations()[0];
      ink.pause(); ink.currentTime = 0;
      const probe = document.createElement('i');
      probe.style.color = 'var(--text-secondary)';
      label.parentElement.appendChild(probe);
      ok({ text: label.textContent, opacity: getComputedStyle(label).opacity, onTrack: getComputedStyle(label).color === getComputedStyle(probe).color, delay: ink.effect.getTiming().delay });
    };
    look();
  }));
  expect(first).toEqual({ text: '80%', opacity: '1', onTrack: true, delay: 0 });
});
