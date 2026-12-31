import { test, expect } from '@playwright/test';

test.use({ reducedMotion: 'no-preference' });

test('menu animates both directions and survives a rapid reversal',async({page})=>{
  await page.goto('/');
  const toggle=page.locator('.menu-toggle'),menu=page.locator('#menu');
  await toggle.click();
  await expect(menu).toHaveAttribute('data-state','opening');
  await expect.poll(()=>menu.evaluate(el=>getComputedStyle(el).clipPath)).not.toBe('none');
  await toggle.click();
  await expect(menu).toHaveAttribute('data-state','closing');
  await toggle.click();
  await expect(menu).toHaveAttribute('data-state','open');
  await expect(page.locator('#menu nav a').first()).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveAttribute('data-state','closed');
  await expect(toggle).toBeFocused();
  expect(await page.locator('main').evaluate(el=>el.inert)).toBe(false);
});

test('about reveals resolve without tool image previews',async({page})=>{
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto('/');
  const photo=page.locator('.about-photo');
  expect(await photo.evaluate(el=>getComputedStyle(el).clipPath)).toContain('0%');
  await photo.scrollIntoViewIfNeeded();
  await expect.poll(()=>photo.evaluate(el=>getComputedStyle(el).clipPath)).toContain('150%');
  await page.locator('.about-copy .highlight').scrollIntoViewIfNeeded();
  await expect.poll(()=>page.locator('.highlight').evaluate(el=>getComputedStyle(el).getPropertyValue('--highlight-progress'))).toBe('100%');
  const skill=page.locator('.skill-row summary').first();
  await skill.scrollIntoViewIfNeeded();
  await skill.hover({position:{x:120,y:30}});
  await expect(page.locator('.skill-preview')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('page wipe completes, detail content reveals and history navigation cleans up',async({page})=>{
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto('/');
  await page.locator('.project-link').first().click();
  await expect(page.locator('.route-wipe')).toHaveClass(/is-active/);
  await expect(page).toHaveURL(/\/project\/1$/);
  await expect(page.locator('.route-wipe')).not.toHaveClass(/is-active/);
  await expect(page.locator('h1')).toContainText('Bangladesh Election');
  await expect(page.locator('.detail-hero .motion-word')).not.toHaveCount(0);
  await expect(page.locator('.skill-preview')).toHaveCount(0);
  await page.goBack();
  await expect(page.locator('.hero')).toBeVisible();
  await expect(page.locator('.route-wipe')).not.toHaveClass(/is-active/);
  await expect(page.locator('.skill-preview')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('accordions animate and reduced motion retains usable content',async({page})=>{
  await page.goto('/');
  const details=page.locator('.skill-row').nth(2);
  await details.locator('summary').click();
  await expect(details).toHaveAttribute('open','');
  await expect.poll(()=>details.evaluate(el=>el.style.height)).toBe('');
  await expect(details.locator('.tags')).toBeVisible();
  await details.locator('summary').click();
  await expect(details).not.toHaveAttribute('open','');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.reload();
  await expect(page.locator('.motion-word')).toHaveCount(0);
  await page.locator('.menu-toggle').click();
  await expect(page.locator('#menu')).toHaveAttribute('data-state','open');
  await page.keyboard.press('Escape');
  await expect(page.locator('#menu')).not.toBeVisible();
  await expect(page.locator('.about-copy h2')).toBeVisible();
});

test('touch navigation preserves the mobile layout and skips cursor-only previews',async({browser})=>{
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'no-preference'});
  await page.goto('http://localhost:5173/');
  await page.locator('.menu-toggle').tap();
  await expect(page.locator('#menu')).toHaveAttribute('data-state','open');
  await page.locator('#menu nav a[href="/#about"]').tap();
  await expect(page.locator('#menu')).not.toBeVisible();
  await expect(page).toHaveURL(/#about$/);
  await expect(page.locator('.about-photo')).toBeVisible();
  await expect(page.locator('.skill-preview')).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  await page.close();
});
