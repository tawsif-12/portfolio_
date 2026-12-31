import { test, expect } from '@playwright/test';

test('profile, images, project categories and real detail routes', async ({ page }) => {
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Md Towsif Bin Mannan');
  await expect(page.locator('.project-card')).toHaveCount(5);
  await page.getByRole('button',{name:'Full Stack',exact:true}).click();
  await expect(page.locator('.project-card')).toHaveCount(2);
  await expect(page.locator('.project-card').first()).toContainText('EduHelp');
  await page.getByRole('button',{name:'Mobile Development',exact:true}).click();
  await expect(page.locator('.project-card')).toHaveCount(1);
  await page.locator('.project-link').click();
  await expect(page).toHaveURL(/\/project\/4$/);
  await expect(page.locator('h1')).toContainText('Travello');
  await expect(page.getByRole('link',{name:'View source code'})).toHaveAttribute('href','https://github.com/tawsif-12/travel.git');
  await page.reload();
  await expect(page.locator('.detail-main-image')).toBeVisible();
  await page.getByRole('link',{name:'Back to selected work'}).click();
  await expect(page).toHaveURL(/\/#work$/);
  await page.goto('/certificate/4');
  await expect(page.locator('h1')).toContainText('Pandas Course');
  expect(await page.locator('.certificate-preview img').evaluate(img=>img.complete&&img.naturalWidth>0)).toBeTruthy();
  expect(errors).toEqual([]);
});

test('about statistics count up when scrolled into view',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/');
  const numbers=page.locator('.stats strong');
  const finalValues=['3.47','05','10+','2022'];
  await expect(numbers).toHaveText(finalValues);
  await page.locator('.stats').scrollIntoViewIfNeeded();
  await expect.poll(()=>numbers.allTextContents()).not.toEqual(finalValues);
  await expect(numbers).toHaveText(finalValues);
});

test('dock highlight moves to the active section link',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/');
  const indicator=page.locator('.dock-indicator');
  const home=page.locator('.dock [data-section="home"]');
  const work=page.locator('.dock [data-section="work"]');
  const alignedWith=async link=>{
    const [mark,target]=await Promise.all([indicator.boundingBox(),link.boundingBox()]);
    return Math.abs(mark.x-target.x)<1&&Math.abs(mark.width-target.width)<1;
  };
  await expect.poll(()=>alignedWith(home)).toBeTruthy();
  await work.click();
  await expect(work).toHaveClass(/active/);
  await expect.poll(()=>alignedWith(work)).toBeTruthy();
});

test('floating contact control reveals accessible contact links',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/');
  const toggle=page.locator('.contact-orbit-toggle');
  const links=page.locator('.contact-orbit-link');
  await page.evaluate(()=>window.scrollTo(0,document.querySelector('#work').offsetTop));
  await expect(toggle).toBeVisible();
  const visuals=await page.locator('.contact-orbit').evaluate(el=>({
    animation:getComputedStyle(el).animationName,
    glow:getComputedStyle(el,'::before').backgroundImage,
    button:el.querySelector('button').getBoundingClientRect().toJSON(),
    viewport:{width:innerWidth,height:innerHeight},
  }));
  expect(visuals.animation).toContain('contact-orbit-float');
  expect(visuals.glow).toContain('radial-gradient');
  expect(visuals.viewport.width-visuals.button.right).toBeLessThan(100);
  expect(visuals.viewport.height-visuals.button.bottom).toBeLessThan(80);
  await expect(toggle).toHaveAttribute('aria-expanded','false');
  await expect(links).toHaveCount(4);
  await expect(links.nth(0)).toHaveAttribute('href','https://wa.me/8801792237528');
  await expect(links.nth(1)).toHaveAttribute('href','https://linkedin.com/in/md-towsif-bin-mannan-976a651bb/');
  await expect(links.nth(2)).toHaveAttribute('href','mailto:tawsifmannan1212@gmail.com');
  await expect(links.nth(3)).toHaveAttribute('href','https://github.com/tawsif-12');
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('navigation',{name:'Contact options'})).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded','true');
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded','false');
  await expect(toggle).toBeFocused();
});

test('section navigation aligns the selected section beneath the fixed header',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.setViewportSize({width:1280,height:720});
  await page.goto('/');
  const experience=page.locator('#experience');
  await page.locator('.dock [data-section="experience"]').click();
  await expect.poll(()=>experience.evaluate(el=>{
    const header=document.querySelector('.header');
    return Math.abs(el.getBoundingClientRect().top-header.getBoundingClientRect().height);
  })).toBeLessThan(2);
});

test('menu, keyboard dismissal, accordions and resume download',async({page})=>{
  await page.goto('/');
  const menu=page.getByRole('button',{name:'Open navigation menu'});
  await menu.click();
  await expect(page.getByRole('dialog',{name:'Main navigation'})).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog',{name:'Main navigation'})).not.toBeVisible();
  await expect(menu).toBeFocused();
  await menu.click();
  await page.locator('#menu').getByRole('link',{name:'Skills'}).click();
  await expect(page).toHaveURL(/#skills$/);
  await expect(page.locator('#menu')).not.toBeVisible();
  await page.getByText('Programming Languages',{exact:true}).click();
  await expect(page.locator('.skill-row').filter({hasText:'Programming Languages'})).toHaveAttribute('open','');
  const downloadEvent=page.waitForEvent('download');
  await page.getByRole('link',{name:'Download résumé'}).click();
  const download=await downloadEvent;
  expect(download.suggestedFilename()).toBe('Towsif-Resume.pdf');
  const response=await page.request.get('/assets/Towsif-Resume.pdf');
  expect(response.ok()).toBeTruthy();
  expect((await response.body()).toString('ascii',0,8)).toContain('%PDF-1.4');
});

test('all detail pages resolve and load their primary image',async({page})=>{
  for(const type of ['project','certificate']) for(let id=1;id<=5;id++){
    await page.goto(`/${type}/${id}`);
    await expect(page.locator('h1')).not.toContainText('Nothing here');
    const image=page.locator(type==='project'?'.detail-main-image':'.certificate-preview img');
    await expect(image).toBeVisible();
    await expect.poll(()=>image.evaluate(i=>i.complete&&i.naturalWidth>0)).toBeTruthy();
  }
  await page.goto('/project/999');
  await expect(page.locator('h1')).toContainText('Nothing here');
});

test('responsive layout has no horizontal overflow',async({page})=>{
  for(const width of [320,360,390,600,768,820,1024,1280,1440,1920]){
    await page.setViewportSize({width,height:900});
    await page.goto('/');
    await page.evaluate(()=>document.fonts.ready);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`home at ${width}px`).toBeTruthy();
    await page.getByRole('button',{name:'Open navigation menu'}).click();
    expect(await page.evaluate(()=>document.querySelector('#menu').scrollWidth<=innerWidth),`menu at ${width}px`).toBeTruthy();
    await page.keyboard.press('Escape');
    await page.goto('/project/1');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`project at ${width}px`).toBeTruthy();
    await page.goto('/certificate/5');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`certificate at ${width}px`).toBeTruthy();
  }
});

test('small-screen hero flows without overlapping copy or buttons',async({page})=>{
  for(const viewport of [{width:320,height:568},{width:390,height:844},{width:768,height:1024},{width:1024,height:768},{width:844,height:390}]){
    await page.setViewportSize(viewport);
    await page.goto('/');
    await page.evaluate(()=>document.fonts.ready);
    const layout=await page.evaluate(()=>{
      const bounds=s=>document.querySelector(s).getBoundingClientRect();
      return {heading:bounds('.hero-heading').bottom,portraitTop:bounds('.portrait-scene').top,portraitBottom:bounds('.portrait-scene').bottom,copyTop:bounds('.hero-description').top,copyBottom:bounds('.hero-description').bottom,ctaTop:bounds('.hero-cta').top,menuSize:bounds('.menu-toggle').width};
    });
    expect(layout.portraitTop).toBeGreaterThanOrEqual(layout.heading);
    expect(layout.copyTop).toBeGreaterThanOrEqual(layout.portraitBottom);
    expect(layout.ctaTop).toBeGreaterThanOrEqual(layout.copyBottom);
    expect(layout.menuSize).toBeGreaterThanOrEqual(44);
    await page.locator('#rotating-role').evaluate(el=>el.textContent='Curious Problem Solver');
    expect(await page.locator('#rotating-role').evaluate(el=>el.getBoundingClientRect().right<=innerWidth)).toBeTruthy();
    await page.locator('.hero-cta').getByRole('link',{name:'View my work'}).click();
    await expect(page).toHaveURL(/#work$/);
  }
});

test('phone menu scrolls and stays usable in landscape with motion enabled',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.setViewportSize({width:390,height:568});
  await page.goto('/');
  await page.getByRole('button',{name:'Open navigation menu'}).click();
  await expect(page.locator('#menu')).toHaveAttribute('data-state','open');
  await page.mouse.move(180,400);
  await page.mouse.wheel(0,650);
  await expect.poll(()=>page.locator('#menu').evaluate(el=>el.scrollTop)).toBeGreaterThan(0);
  await page.setViewportSize({width:844,height:390});
  await page.locator('#menu a[href="/#contact"]').last().click();
  await expect(page.locator('#menu')).not.toBeVisible();
  await expect(page).toHaveURL(/#contact$/);
});

test('mobile hero follows the compact reference composition',async({page})=>{
  for(const viewport of [{width:390,height:844},{width:500,height:535},{width:320,height:568}]){
    await page.setViewportSize(viewport);
    await page.goto('/');
    await page.evaluate(()=>document.fonts.ready);
    await expect(page.locator('.header-actions > .button')).not.toBeVisible();
    await expect(page.locator('.dock')).not.toBeVisible();
    await expect(page.locator('.hero-availability')).not.toBeVisible();
    const composition=await page.evaluate(()=>({
      badgeTop:document.querySelector('.hero-heading .pill').getBoundingClientRect().top,
      copyBottom:document.querySelector('.hero-description').getBoundingClientRect().bottom,
      portraitTop:document.querySelector('.portrait-scene').getBoundingClientRect().top,
      headingBottom:document.querySelector('.hero-heading').getBoundingClientRect().bottom,
    }));
    expect(composition.badgeTop).toBeLessThan(90);
    expect(composition.copyBottom).toBeLessThan(viewport.height);
    expect(composition.portraitTop-composition.headingBottom).toBeLessThanOrEqual(1);
    await page.evaluate(()=>window.scrollTo(0,document.querySelector('#about').offsetTop+100));
    await expect(page.locator('.dock')).toBeVisible();
  }
});

test('motion-enabled portrait and routing run without browser errors',async({page})=>{
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/');
  await expect(page.locator('.portrait-pixels canvas')).toBeAttached();
  await page.waitForTimeout(1400);
  await page.locator('.portrait-scene').hover({position:{x:300,y:200}});
  await expect(page.locator('.portrait-pixels')).toHaveCSS('opacity','1');
  await page.getByRole('button',{name:'Open navigation menu'}).click();
  await page.locator('#menu').getByRole('link',{name:'Work',exact:false}).click();
  await expect(page).toHaveURL(/#work$/);
  await page.waitForTimeout(1200);
  expect(errors).toEqual([]);
});

test('text and controls scale continuously across intermediate widths',async({page})=>{
  const samples=[];
  for(const width of [360,500,900,1440]){
    await page.setViewportSize({width,height:1000});
    await page.goto('/');
    samples.push(await page.evaluate(()=>{
      const selectors=['.hero-description p:last-child','.hero-cta .button','.skill-row h3','.certificate-row h3','.education-list p','.tag','.menu nav a'];
      return selectors.map(selector=>parseFloat(getComputedStyle(document.querySelector(selector)).fontSize));
    }));
  }
  for(let i=1;i<samples.length;i++)for(let j=0;j<samples[i].length;j++){
    expect(samples[i][j],`element ${j} grows between sample ${i-1} and ${i}`).toBeGreaterThan(samples[i-1][j]);
  }
});

test('enlarged text reflows on phones without horizontal scrolling',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  for(const route of ['/','/project/1','/certificate/5']){
    await page.goto(route);
    await page.addStyleTag({content:'html { font-size: 200%; }'});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),route).toBeTruthy();
    await page.getByRole('button',{name:'Open navigation menu'}).click();
    expect(await page.locator('#menu').evaluate(el=>el.scrollWidth<=innerWidth)).toBeTruthy();
    await page.keyboard.press('Escape');
  }
});
