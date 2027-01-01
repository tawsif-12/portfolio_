import './style.css';
import './responsive.css';
import './fluid.css';
import './motion.css';
import './admin.css';
import { initAdmin } from './admin.js';
import { initPageMotion, transitionPage } from './motion.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import baseContent from './content.json';

gsap.registerPlugin(ScrollTrigger);
history.scrollRestoration = 'manual';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const contentKey = 'towsif-portfolio-content-v1';
let content = JSON.parse(localStorage.getItem(contentKey) || JSON.stringify(baseContent));
content.site = {name:'Md Towsif Bin Mannan', role:'AI/ML Enthusiast — Full Stack Web Developer', heroIntro:'Computer Science & Engineering undergraduate at AUST.', heroDescription:'I build data-driven dashboards, healthcare-focused ML models, and full-stack web applications.', aboutTitle:'Hello, I’m Towsif. Curiosity is my starting point.', aboutLead:'An AUST CSE undergraduate working at the intersection of AI, data, and useful software.', ...(content.site || {})};
const baseProjectIds=new Set((content.projects||[]).map(project=>project.id));
(baseContent.projects||[]).forEach(project=>{if(!baseProjectIds.has(project.id))content.projects.push(project);});
content.projects=content.projects.filter(project=>!['RAG Lab','PHP Invoice Calculator'].includes(project.title));
baseContent.projects?.forEach(baseProject=>{
  const current=content.projects.find(project=>project.id===baseProject.id);
  if(current && baseProject.id>=6) current.images=baseProject.images;
});
const site = content.site;
content.activities = [
  {title:'Assistant Head of Operations', organization:'AUST Programming and Informatics Club', period:'July 2026 — Present', description:'Assist in coordinating operational activities, technical initiatives, and programming-related events of the club. Support competitive programming and problem-solving initiatives within AUST.', highlights:['Coordinate club operations and technical initiatives','Support programming events and problem-solving activities','Help organize competitive programming programs']},
  {title:'Team Lead', organization:'Team Broilers', period:'Hackathons & competitions', description:'Led a team in multiple hackathons and competitions, coordinating project development, task distribution, and collaborative problem-solving.', highlights:['DS2S Hackathon 2026 — 1st in Bangladesh, 4th among Bangladesh, India & Vietnam','AUST CSE Carnival 8.0 — Champion','BUET Mechathon — 2nd Runner-Up']},
  {title:'Head of Football', organization:'AUST Sports Club', period:'March 2025 — September 2025', description:'Led football-related activities and coordinated team operations and events at AUST Sports Club.', highlights:['Managed team communication and planning','Coordinated participation in university-level sporting activities','Built leadership and team-management experience']},
  {title:'Football Captain', organization:'AUST CSE · Intra & Inter-Department Tournaments', period:'Tournament Leadership', description:'Served as captain in AUST intra-department and inter-department football tournaments, leading the team through preparation, match strategy, and on-field coordination.', highlights:['Led the team to win the championship trophy','Managed match strategy and player coordination','Built team spirit, discipline, and leadership through sport']}
];
const email = content.email || 'tawsifmannan1212@gmail.com';
const github = content.github || 'https://github.com/tawsif-12';
const linkedin = content.linkedin || 'https://linkedin.com/in/md-towsif-bin-mannan-976a651bb/';
const whatsapp = 'https://wa.me/8801792237528';
const asset = name => /^(data:|https?:\/\/)/i.test(String(name || '')) ? name : `/assets/${name}`;
const escape = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const external = (href, label, cls = '') => `<a class="${cls}" href="${escape(href)}" target="_blank" rel="noopener noreferrer">${label}<span aria-hidden="true">↗</span></a>`;
const marker = (number, label, extra='') => `<div class="section-label"><span><i></i> (${number}) ${label}</span>${extra ? `<span>${extra}</span>`:''}</div>`;
const arrowIcon = '<svg class="arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M9 5h10v10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const tags = items => items.map(t=>`<span class="tag">${escape(t)}</span>`).join('');
const areaIcon = kind => {
  const shapes = {
    brain:'<path d="M9 4a3 3 0 0 1 5.7 1.3A3.4 3.4 0 0 1 17 11a3 3 0 0 1-2.3 4.7A3.2 3.2 0 0 1 9 15a3.2 3.2 0 0 1-5.7.7A3 3 0 0 1 1 11a3.4 3.4 0 0 1 2.3-5.7A3 3 0 0 1 9 4Z"/><path d="M9 4v11M5 8h4m2 1h4m-4 4h3"/>',
    chart:'<path d="M3 18V9m6 9V5m6 13v-7m6 7V2"/><path d="M2 18h20"/>',
    stack:'<path d="m12 3 8 4-8 4-8-4 8-4Z"/><path d="m4 11 8 4 8-4M4 15l8 4 8-4"/>',
    agents:'<circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="m9 11 6-4m-6 6 6 4"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M4 4l3 3"/>',
    research:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><path d="M12 1v3m0 14v5M1 12h3m14 0h5"/>'
  };
  return `<span class="area-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${shapes[kind]}</svg></span>`;
};
const logo = `<span class="brand-icon" aria-hidden="true"><svg viewBox="0 0 100 100" role="presentation"><path d="M18 18h33v57L29 95V39H18V18Zm39 0h25L57 43V18Z"/></svg></span><span>towsif<span class="brand-dot">.</span></span>`;
const navItems = [['home','Home'],['about','About'],['skills','Skills'],['work','Work'],['experience','Experience'],['achievements','Achievements'],['contact','Contact']];
const projectNames = ['Bangladesh Election','Mobile Sales Analytics','EduHelp','Travello','CorruptionWatch','FlameSeek','CampusOS','TransferX','Guidia'];
const projectCaptions = ['Turning election data into a clearer picture.','From raw sales data to meaningful decisions.','Making learning a little more accessible.','A world of possibilities. In your pocket.','Building for a more transparent tomorrow.','Evidence-driven fire monitoring from satellite data.','A live campus portal with a tool-calling AI assistant.','A relational database for football transfers and contracts.','A calm digital companion for safer everyday technology.'];
const achievementImages = {
  1:['1796373951705.jpeg','1796373946844.jpeg','1796373947222.jpeg','1796373951955.jpeg'],
  2:['1792174940818.jpeg','1784007998195.jpeg','1792174940432.jpeg'],
  3:['1790962352680.jpeg','1790962352591.jpeg','1790962352628.jpeg'],
  4:['1775763697374 (1).jpeg','1775763701014.jpeg','1775763711668.jpeg']
};
const achievementDetails = {
  1:{title:'iLearn Launching Ceremony',category:'BdREN · GIZ Bangladesh · DS2S',summary:'Represented AUST and shared a student testimonial on how micro-credentials benefit students.',story:['On 1 December 2026, I had the privilege of representing Ahsanullah University of Science and Technology at the launching ceremony of iLearn, a national micro-credential learning platform developed by BdREN in partnership with GIZ Bangladesh under the DS2S project.','Along with my team, I was invited to share a student testimonial on “How Micro-Credentials Benefit Students.” Micro-credentials give students the freedom to explore beyond coursework, discover new interests, and build practical skills at their own pace.','The platform launches with ten courses across Artificial Intelligence, Data, Digital Entrepreneurship, and Faculty Development. I am grateful to BdREN and GIZ Bangladesh for creating this opportunity and inviting us to share our experiences.']},
  2:{title:'DS2S Hackathon 2026',category:'Inclusive & Ethical Technology · Digital Literacy Platform for Senior Citizens',summary:'Winner from Bangladesh, 1st among Bangladeshi teams, and 4th overall across Bangladesh, India, and Vietnam.',story:['Our team from Ahsanullah University of Science and Technology was recognized as the Winner from Bangladesh at the DS2S Hackathon 2026. Our project achieved 1st place among all participating teams from Bangladesh and was ranked 4th overall among teams from Bangladesh, India, and Vietnam.','I worked alongside Asmita Guha Thakurta and Irfan Zahir on “Inclusive and Ethical Technology: Digital Literacy Platform for Senior Citizens.” Our vision was to make technology less intimidating and more accessible for senior citizens.','We were honored to receive the award from our Vice-Chancellor and represent AUST on an international platform. Special thanks to our mentor Tamanna Tabassum for her guidance and support.','The journey continued at the DS2S Final Showcase in Hanoi, Vietnam, held on 13–14 October 2026, where we presented our work and connected with teams and stakeholders from Bangladesh, India, Vietnam, and Germany.']},
  3:{title:'AI Build Hackathon Winner',category:'AUST CSE Carnival 8.0 · Team Broilers',summary:'Champions of the first onsite AI Hackathon at AUST CSE Carnival.',story:['I’m excited to share that our team, Broilers, became the champion of the AI Hackathon at the latest AUST CSE Carnival. Leading the team through a six-hour challenge made this experience especially meaningful.','We had to understand the problem, explore ideas, make decisions quickly, and turn our solution into something that worked — all against the clock. Six hours, limited Codex tokens, and endless brainstorming pushed us to make better use of our tools, our time, and each other’s strengths.','AI helped us build, but deciding what to build, questioning the output, and bringing everything together took teamwork and persistence. Every iteration helped us move closer to a better solution.','Seeing that effort turn into a championship was an unforgettable feeling. The ideas we reconsidered, the problems we worked through, and the determination to keep going all contributed to the result.','I’m grateful to my teammates for their dedication and to the organizers for the opportunity to challenge ourselves. My first onsite AI hackathon gave me a championship — and even more motivation to keep building.']},
  4:{title:'BUET Mechathon 2026',category:'VAPOR-ADR · Team Broilers',summary:'2nd Runner-Up with Team Broilers for a space-debris engineering solution.',story:['Excited to share that our team, Broilers, achieved 2nd Runner-Up at BUET Mechathon with our project, VAPOR-ADR — Variable Adaptive Propulsion Orbital Removal System. The project focuses on one of the most critical challenges in space engineering: space debris.','This was my first time participating in a competition at another university. From brainstorming to presenting our ideas, the entire experience was incredibly enriching. Competing alongside talented teams and learning from them made the journey even more meaningful.','I’m proud to be part of Team Broilers and deeply grateful to Abdullah Al Rabbie, Irfan Zahir, Abrar Ahmad Chy, the organizers, and everyone who supported us. This achievement motivates me to keep pushing forward toward many more challenges and opportunities.']},
  5:{title:'Legal AI Hackathon',category:'Artificial Intelligence',summary:'Top 20 finalist with Team CourtCoders.',story:['A practical AI challenge focused on building technology that can make complex legal information more accessible and useful.']},
  6:{title:'IEEE BECITHCON 2026',category:'Research · Healthcare AI',summary:'Research paper accepted for presentation: Stroke Risk Prediction Under Class Imbalance.',story:['This research explores comparative and explainable machine learning approaches for stroke risk prediction under class imbalance, with a focus on responsible healthcare AI.']},
  7:{title:'AUST CSE Carnival 6.0',category:'Competitive Programming',summary:'Ranked 13th with Team Broilers.',story:['An early competitive programming milestone that strengthened my foundations in algorithms, data structures, and collaborative problem-solving.']}
};
const adminAchievements = Array.isArray(content.achievements) ? content.achievements : [];
adminAchievements.forEach(item => {
  const id = Number(item.id);
  if (!id || !achievementDetails[id]) return;
  if (item.title) achievementDetails[id].title = item.title;
  if (item.category) achievementDetails[id].category = item.category;
  if (item.summary) achievementDetails[id].summary = item.summary;
  if (item.story) achievementDetails[id].story = String(item.story).split(/\n+/).map(value => value.trim()).filter(Boolean);
  if (Array.isArray(item.images)) achievementImages[id] = item.images;
});
let lenis;
let menuOpen = false;
let previousFocus;
let renderCleanup = [];
let projectFilter = 'All';
let menuAnimation;
let settleMenu;
let pendingAnchor=null;

function updateDockIndicator(){
 const active=document.querySelector('.dock [data-section].active');
 const indicator=document.querySelector('.dock-indicator');
 if(!active||!indicator)return;
 indicator.style.width=`${active.getBoundingClientRect().width}px`;
 indicator.style.transform=`translateX(${active.offsetLeft}px)`;
}

function shell() {
  document.querySelector('#app').innerHTML = `
    <header class="header"><a class="brand" href="/#home" aria-label="Towsif home">${logo}</a>
      <div class="header-status"><i></i> OPEN TO OPPORTUNITIES <span>DHAKA <time id="local-time"></time></span></div>
      <div class="header-actions"><a class="button small" href="/#contact">Let’s connect <span>↗</span></a><button class="menu-toggle" aria-label="Open navigation menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button></div>
    </header>
    <dialog class="menu" id="menu" aria-label="Main navigation"><div class="menu-layout"><nav>${navItems.map(([id,title],i)=>`<a href="/#${id}"><small>0${i}</small><span>${title}</span><span class="menu-arrow">↗</span></a>`).join('')}</nav><div class="menu-contact"><span class="eyebrow">SAY HELLO</span><a href="mailto:${email}">${email} ↗</a><span class="eyebrow">ELSEWHERE</span><div class="social-links">${external(github,'GitHub')}${external(linkedin,'LinkedIn')}</div><span class="eyebrow">BASED IN</span><p>Dhaka, Bangladesh<br>Curious minds welcome.</p><a class="button accent" href="/#contact">Let’s build something ↗</a></div></div><div class="menu-bottom"><span>CODE. DATA. POSSIBILITY.</span><span>© ${new Date().getFullYear()} TOWSIF</span></div></dialog>
    <main id="main"></main>
    <nav class="dock" aria-label="Section navigation"><span class="dock-indicator" aria-hidden="true"></span><a href="/#home" data-section="home" class="active" aria-label="Home">T.</a><a href="/#about" data-section="about">About</a><a href="/#work" data-section="work">Work</a><a href="/#experience" data-section="experience">Experience</a><a href="/#contact" data-section="contact">Contact</a>${external(github,'GitHub')}</nav>
    <div class="contact-orbit" data-open="false">
      <nav class="contact-orbit-links" id="contact-orbit-links" aria-label="Contact options" inert>
        <a class="contact-orbit-link" href="${whatsapp}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"></circle><path d="M8.7 8.9c.3-.4.7-.4 1-.1l1 1c.2.2.2.5 0 .8l-.5.6c.6 1 1.3 1.7 2.3 2.2l.6-.5c.2-.2.6-.2.8 0l1 1c.3.3.2.7-.1 1-.5.5-1.2.7-1.8.5-2.6-.8-4.6-2.8-5.4-5.4-.2-.7 0-1.4.5-1.9Z"></path></svg></a>
        <a class="contact-orbit-link" href="${linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"><span class="logo-linkedin" aria-hidden="true">in</span></a>
        <a class="contact-orbit-link" href="mailto:${email}" aria-label="Email" title="Email"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="4" y="6.5" width="16" height="11" rx="1.5"></rect><path d="m5 8 7 5 7-5"></path></svg></a>
        <a class="contact-orbit-link" href="${github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><svg class="logo-github" aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 0 1 1.2-3.2c-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C16.5 5.6 17.5 6 17.5 6c.6 1.6.2 2.9.1 3.2a4.7 4.7 0 0 1 1.2 3.2c0 4.6-2.8 5.7-5.5 6 .4.3.8 1 .8 2v2.7c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z" /></svg></a>
      </nav>
      <button class="contact-orbit-toggle" type="button" aria-label="Open contact options" aria-expanded="false" aria-controls="contact-orbit-links">
        <span class="contact-orbit-pencil" aria-hidden="true">↗</span><span class="contact-orbit-close" aria-hidden="true">×</span>
      </button>
    </div>
    <div class="toast" role="status" aria-live="polite"></div>
    <div class="splash-screen" aria-label="Loading Towsif portfolio">
      <div class="splash-panel splash-panel-left"></div>
      <div class="splash-panel splash-panel-right"></div>
      <div class="splash-content">${logo}<span class="splash-rule" aria-hidden="true"></span><span class="splash-caption">CODE. DATA. POSSIBILITY.</span></div>
    </div>`;
  requestAnimationFrame(updateDockIndicator);
  document.fonts.ready.then(updateDockIndicator);
  const dockResize=new ResizeObserver(updateDockIndicator);
  document.querySelectorAll('.dock a').forEach(a=>dockResize.observe(a));
  window.addEventListener('resize',updateDockIndicator,{passive:true});
  const updateClock = () => {
    document.querySelector('#local-time').textContent = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dhaka',hour:'2-digit',minute:'2-digit'}).format(new Date()) + ' GMT+6';
  };
  updateClock(); setInterval(updateClock, 60000);
  window.addEventListener('scroll',()=>document.querySelector('.header').classList.toggle('scrolled',window.scrollY>50),{passive:true});
  document.querySelector('.menu-toggle').addEventListener('click',()=>{setContactOpen(false);toggleMenu(!menuOpen);});
  document.querySelector('#menu').setAttribute('data-lenis-prevent', '');
  document.querySelector('#menu').addEventListener('cancel', e=>{e.preventDefault();toggleMenu(false);});
  const contactOrbit=document.querySelector('.contact-orbit');
  const contactToggle=contactOrbit.querySelector('.contact-orbit-toggle');
  const contactLinks=contactOrbit.querySelector('.contact-orbit-links');
  const setContactOpen=open=>{
    contactOrbit.dataset.open=String(open);
    contactToggle.setAttribute('aria-expanded',String(open));
    contactToggle.setAttribute('aria-label',open?'Close contact options':'Open contact options');
    contactLinks.inert=!open;
  };
  contactToggle.addEventListener('click',()=>setContactOpen(contactOrbit.dataset.open!=='true'));
  contactLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setContactOpen(false)));
  document.addEventListener('click',e=>{if(!contactOrbit.contains(e.target))setContactOpen(false);});
  document.addEventListener('keydown',e=>{
    if(menuOpen && e.key==='Escape'){e.preventDefault();toggleMenu(false);return;}
    if(e.key==='Escape' && contactOrbit.dataset.open==='true'){setContactOpen(false);contactToggle.focus();return;}
    if(menuOpen && e.key==='Tab') {
      const nodes = [document.querySelector('.menu-toggle'),...document.querySelectorAll('#menu a')];
      const first=nodes[0],last=nodes.at(-1);
      if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus();}
    }
  });
  document.addEventListener('click', async e=>{
    const anchor=e.target.closest('a');
    if(!anchor || anchor.target==='_blank' || anchor.hasAttribute('download') || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const url=new URL(anchor.href,location.origin);
    if(url.origin!==location.origin || !['http:','https:'].includes(url.protocol)) return;
    if(url.pathname==='/' || /^\/(project|certificate|achievement)\/\d+$/.test(url.pathname)) {
      e.preventDefault();
      if(document.querySelector('#menu').open){const closed=await toggleMenu(false);if(!closed)return;}
      const changed=url.pathname!==location.pathname;
      const update=()=>{
        history.pushState({},'',url.pathname+url.hash);
        if(changed)render();
        if(url.hash) scrollToSection(url.hash); else {window.scrollTo(0,0);lenis?.scrollTo(0,{immediate:true});}
      };
      if(changed){await transitionPage(update);document.querySelector('main h1')?.focus({preventScroll:true});}
      else update();
    }
  });
  window.addEventListener('popstate',async()=>{if(document.querySelector('#menu').open)await toggleMenu(false);await transitionPage(()=>{render();if(location.hash)scrollToSection(location.hash);});});
}

function toggleMenu(open) {
  const menu=document.querySelector('#menu');
  const button=document.querySelector('.menu-toggle');
  const words=menu.querySelectorAll('nav a > span:not(.menu-arrow), nav small');
  const contact=menu.querySelectorAll('.menu-contact > *, .menu-bottom');
  menuAnimation?.kill();
  settleMenu?.(false);
  menuOpen=open;
  button.setAttribute('aria-expanded',String(open));
  button.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');
  const finishClose=()=>{
    menu.close();menu.dataset.state='closed';document.body.classList.remove('menu-open');
    document.querySelector('main').inert=false;document.querySelector('.dock').inert=false;
    lenis?.start();previousFocus?.focus({preventScroll:true});
    gsap.set([menu,...words,...contact],{clearProps:'clipPath,transform,opacity,visibility'});
  };
  if(open){
    const wasClosed=!menu.open;
    if(wasClosed){previousFocus=document.activeElement;menu.show();menu.scrollTop=0;}
    document.body.classList.add('menu-open');document.querySelector('main').inert=true;document.querySelector('.dock').inert=true;lenis?.stop();
    menu.querySelector('a').focus({preventScroll:true});
    if(reducedMotion){menu.dataset.state='open';return Promise.resolve(true);}
    menu.dataset.state='opening';
    if(wasClosed){gsap.set(menu,{clipPath:'circle(0% at 96% 4%)'});gsap.set(words,{yPercent:125,opacity:0});gsap.set(contact,{y:20,opacity:0});}
    return new Promise(resolve=>{
      settleMenu=resolve;
      menuAnimation=gsap.timeline({onComplete:()=>{menu.dataset.state='open';gsap.set(menu,{clearProps:'clipPath'});settleMenu=null;resolve(true);}})
        .to(menu,{clipPath:'circle(150% at 96% 4%)',duration:.85,ease:'power3.inOut'})
        .to(words,{yPercent:0,opacity:1,duration:.7,stagger:.035,ease:'power3.out'},.25)
        .to(contact,{y:0,opacity:1,duration:.6,stagger:.035,ease:'power2.out'},.5);
    });
  }
  if(!menu.open)return Promise.resolve(true);
  if(reducedMotion){finishClose();return Promise.resolve(true);}
  menu.dataset.state='closing';
  return new Promise(resolve=>{
    settleMenu=resolve;
    menuAnimation=gsap.timeline({onComplete:()=>{finishClose();settleMenu=null;resolve(true);}})
      .to(words,{yPercent:-115,opacity:0,duration:.25,stagger:{each:.012,from:'end'},ease:'power2.in'},0)
      .to(contact,{opacity:0,y:-12,duration:.2},0)
      .fromTo(menu,{clipPath:'circle(150% at 96% 4%)'},{clipPath:'circle(0% at 96% 4%)',duration:.6,ease:'power3.inOut'},.1);
  });
}

function moveToPendingAnchor(){
 const target=pendingAnchor;
 if(!target?.isConnected){pendingAnchor=null;return;}
 if(lenis)lenis.scrollTo(target,{force:true,onComplete:()=>{if(pendingAnchor===target)pendingAnchor=null;}});
 else {target.scrollIntoView({behavior:'instant'});pendingAnchor=null;}
}
async function scrollToSection(hash) {
 const target=document.getElementById(hash.slice(1));
 if(!target)return;
 pendingAnchor=target;
 await document.fonts.ready;
 if(document.readyState!=='complete')await new Promise(resolve=>window.addEventListener('load',resolve,{once:true}));
 if(pendingAnchor!==target)return;
 ScrollTrigger.refresh();
 requestAnimationFrame(moveToPendingAnchor);
}

function footer(){return `<footer><a class="brand" href="/#home">${logo}</a><span>© ${new Date().getFullYear()} Md Towsif Bin Mannan. All rights reserved.</span><a class="text-link" href="/#home">Back to top ↑</a></footer>`;}
function projectCard(p, index) {
  const displayName=projectNames[p.id-1]||p.title;
  const caption=projectCaptions[p.id-1]||p.description;
  return `<article class="project-card project-${p.id}" data-category="${escape(p.category)}" style="--card-index:${index}">
    <a href="/project/${p.id}" class="project-link" aria-label="View ${escape(p.title)}">
      <div class="project-topline"><span>0${p.id} / 05</span><span>${escape(p.category)}</span><span>${p.year}</span></div>
      <div class="project-art ${p.id===4?'mobile-art':''}">${p.id===4?p.images.map((img,i)=>`<div class="phone phone-${i}"><img src="${asset(img)}" alt="Travello application screen ${i+1}" loading="lazy" /></div>`).join(''):`<div class="browser-frame"><div class="browser-toolbar"><span>● ● ●</span><span>LIVE PREVIEW</span><span>↗</span></div><img src="${asset(p.images[0])}" alt="${escape(p.title)} screenshot" loading="lazy" width="1200" height="700" /></div>`}</div>
      <div class="project-info"><div><span class="eyebrow">${p.tags.slice(0,3).join(' · ')}</span><h3>${projectNames[p.id-1]}<span>↗</span></h3><p>${projectCaptions[p.id-1]}</p></div><span class="round-arrow" aria-hidden="true">↗</span></div>
    </a></article>`;
}

function selectedWorkCard(p, index) {
  return `<a class="selected-work-card selected-work-card-${index + 1}" href="/project/${p.id}" aria-label="View ${escape(p.title)}"><span class="selected-work-hook" aria-hidden="true"></span><div class="selected-work-card-top"><span>PROJECT · STUDIO</span><span>#0${index + 1}</span></div><div class="selected-work-image"><img src="${asset(p.images[0])}" alt="${escape(p.title)} screenshot" loading="lazy" /></div><div class="selected-work-card-copy"><h3>${escape(projectNames[p.id - 1])}</h3><p>${escape(p.category)}</p><span class="selected-work-arrow" aria-hidden="true">↗</span></div><div class="selected-work-detail"><span class="detail-kicker">PROJECT · ${escape(p.year)}</span><h3>${escape(projectNames[p.id - 1])}</h3><p>${escape(p.description)}</p><div class="detail-tags">${p.tags.slice(0,2).map(tag=>`<span>${escape(tag)}</span>`).join('')}</div><span class="detail-link">VIEW PROJECT ↗</span></div></a>`;
}

function selectedWorkSection() {
  return `<section class="selected-work-new" id="selected-work"><div class="section-inner"><div class="selected-work-header"><div><span class="selected-work-eyebrow"><i></i> SELECTED WORK · THE PROJECTS</span><h2>Meet the work<br><span>behind the build.</span></h2></div><div><p>Different questions, shared curiosity. A small collection of projects built through data, design, and code.</p><span class="selected-work-status"><i></i> ${String(content.projects.length).padStart(2,'0')} PROJECTS · ONE JOURNEY</span></div></div><div class="selected-work-stage"><div class="selected-work-wire" aria-hidden="true"></div><div class="selected-work-track">${content.projects.map(selectedWorkCard).join('')}</div></div></div></section>`;
}

function achievementsSection() {
  const ds2sStory=[
    'Excited to share a milestone that means a lot to us! Our team from Ahsanullah University of Science and Technology has been recognized as the Winner from Bangladesh at the Digital Skills to Succeed in Asia (DS2S) Hackathon 2026.',
    'Our project achieved 1st place among all participating teams from Bangladesh and was ranked 4th overall among teams from Bangladesh, India, and Vietnam.',
    'I had the privilege of working alongside Asmita Guha Thakurta and Irfan Zahir on our project, “Inclusive and Ethical Technology: Digital Literacy Platform for Senior Citizens.” Our vision was simple: make technology less intimidating and more accessible for senior citizens by creating a digital literacy platform that is inclusive, ethical, and easy to use.',
    'Knowing that our work could contribute to reducing the digital divide made this experience incredibly rewarding. We were honored to receive the award from our Vice-Chancellor and proud to represent AUST on an international platform.',
    'A special note of gratitude to our mentor, Tamanna Tabassum Ma’am, whose guidance was invaluable throughout this journey. Thank you for introducing us to this opportunity, believing in our potential, challenging us to think bigger, and supporting us every step of the way.',
    'The journey continued beyond Bangladesh at the DS2S Final Showcase in Hanoi, Vietnam, held on 13–14 October 2026. We showcased our project alongside teams and stakeholders from Bangladesh, India, Vietnam, and Germany, exchanged ideas, visited National Economics University, and learned how technology can create a more inclusive future.',
    'This journey was more than presenting a project. It was about learning from others, building connections across borders, and understanding how student-led innovations can contribute to meaningful social change.'
  ];
  const items=[['01','iLEARN LAUNCHING CEREMONY','Represented AUST and shared a student testimonial on how micro-credentials benefit students.','BdREN · GIZ Bangladesh · DS2S'],['02','DS2S HACKATHON 2026','Winner from Bangladesh · 1st among Bangladeshi teams · 4th overall across Bangladesh, India & Vietnam. Team Broilers represented AUST at the Hanoi regional showcase.','Inclusive & Ethical Technology · Digital Literacy Platform for Senior Citizens',ds2sStory],['03','AI BUILD HACKATHON WINNER','Champion with Team Broilers at AUST CSE Carnival 8.0','AUST CSE CARNIVAL 8.0 · AI BUILD HACKATHON'],['04','BUET MECHATHON 2026','2nd Runner-Up with Team Broilers','National Hackathon']];
  return `<div class="section-inner"><div class="achievement-intro">${marker('03','ACHIEVEMENTS','MILESTONES / COMPETITIONS / RESEARCH')}<h2 class="reveal">Proof of<br><span class="accent-text">the journey.</span></h2><p>Competitions, research, and team wins that have shaped how I learn, build, and lead.</p></div><div class="achievement-card-list">${items.map(([number,title,detail,type,story])=>{const images=achievementImages[Number(number)]||[];return `<a class="achievement-card" href="/achievement/${Number(number)}" aria-label="Open ${escape(title)} achievement"><div class="achievement-card-top"><span>${number} / ${String(items.length).padStart(2,'0')}</span><span>${type}</span></div><div class="achievement-card-art ${images.length?'has-image':''}">${images.length?`<img src="${asset(images[0])}" alt="${escape(title)}" loading="lazy" />`:`<span>${number==='02'?'DS2S / HANOI SHOWCASE':'ACHIEVEMENT IMAGE'}</span><b>${number}</b>`}</div><div class="achievement-card-info"><div><span class="eyebrow">${type}</span><h3>${title}</h3><p>${detail}</p></div><span class="achievement-arrow">↗</span></div></a>`;}).join('')}</div></div>`;
}

function renderHome() {
 const skills=[['AI, ML & Data Analytics','Building models, dashboards, and explanations that turn complex data into decisions.',['Machine Learning','Data Analytics','Power BI','DAX','Power Query','Data Visualization','Healthcare AI'],'01'],['Frontend & Mobile','Thoughtful interfaces for the web and cross-platform applications.',['React.js','Next.js','Flutter','Tailwind CSS','Framer Motion'],'02'],['Programming Languages','The tools behind practical products and reliable problem solving.',['Python','C++','C','JavaScript','TypeScript','PHP','Java','Dart','SQL'],'03'],['Backend & Databases','Structured foundations for full-stack applications and data systems.',['Node.js','Express.js','Laravel','PostgreSQL','MySQL','MongoDB','Firebase','SQL Server'],'04'],['Tools & Platforms','A practical toolkit from automation and collaboration to deployment.',['n8n','Git','GitHub Actions','GitHub Projects','Docker','Render','VS Code','Cloudinary'],'05']];
 document.querySelector('main').innerHTML=`
 <section class="hero" id="home" aria-labelledby="hero-title">
   <div class="hero-glow"></div><div class="hero-grid"></div>
   <div class="hero-heading"><span class="pill"><i></i> CSE Student, AUST <span class="pill-divider">·</span> Building with curiosity</span><h1 id="hero-title"><span class="first-name">Md Towsif</span> Bin Mannan</h1><div class="hero-role" aria-label="AI, ML and Data Science Enthusiast"><span id="rotating-role">AI & Data Enthusiast</span></div></div>
   <div class="portrait-scene"><img class="hero-portrait" src="${asset('portrait.png')}" alt="Md Towsif Bin Mannan" fetchpriority="high" /><div class="portrait-pixels" aria-hidden="true"></div><div class="pixel-friend" aria-hidden="true"><span>Hi!</span><svg viewBox="0 0 9 11"><path d="M3 0h3v2H5v1h3v2h1v3H7v3H5V8H4v3H2V8H0V5h1V3h2z" fill="currentColor"/><path d="M4 1h1v1H4z" fill="#0b0b0c"/></svg></div></div>
   <div class="hero-availability"><span class="pill"><i></i> Open to opportunities</span><span class="handwritten">let’s make an impact ↘</span></div>
   <div class="hero-description"><p>Computer Science student. <br>Driven by data. Inspired by possibility.</p><p>I build thoughtful applications and explore AI & machine learning to turn complex problems into real-world impact.</p></div>
   <div class="hero-stack"><div class="stack-icons"><span>Py</span><span>⚛</span><span>▥</span></div><p><strong>Code. Data. Possibility.</strong><br>Python, React & Power BI.<br>Always learning. Always building.</p></div>
   <div class="hero-cta"><a class="button" href="#contact">↗ &nbsp; Get in touch</a><a class="text-link" href="#work">View my work ↓</a></div>
   <div class="hero-bottom"><a href="#about">↓ SCROLL TO EXPLORE</a><span>PORTFOLIO ’${String(new Date().getFullYear()).slice(2)}</span><span>DHAKA, BD — OPEN TO THE WORLD</span></div>
 </section>
 <section class="about dark rounded-section" id="about">
  <div class="marquee" aria-hidden="true"><div>${Array(4).fill('<span>Developer</span><b>✳</b><span>Data enthusiast</span><b>✳</b><span>Problem solver</span><b>✳</b>').join('')}</div></div>
  <div class="section-inner">${marker('01','ABOUT ME','A CURIOUS MIND. A BUILDER AT HEART.')}
  <div class="about-grid"><div class="about-photo reveal"><img src="${asset('about-speaking.png')}" alt="Md Towsif Bin Mannan presenting at a learning event" loading="eager" fetchpriority="high" decoding="async" /><span class="photo-mark">t.</span><div class="photo-caption"><span>MD TOWSIF BIN MANNAN</span><span>DHAKA, BANGLADESH</span></div></div>
  <div class="about-copy"><h2 class="reveal">Hello, I’m Towsif.<br>Curiosity is my<br><span class="accent-text">starting point.</span></h2><p class="lead reveal">An AUST CSE undergraduate working at the intersection of AI, data, and useful software.</p><div class="about-columns reveal"><p>From building Power BI dashboards to developing modern web apps, I enjoy every step of the problem-solving process. I love working with data, discovering patterns, and making technology useful.</p><p>My goal is to become a skilled data and AI professional who builds intelligent systems with real impact. I’m constantly learning, improving my development skills, and exploring better questions.</p></div><div class="about-highlights reveal"><span class="eyebrow">BEYOND THE BUILD</span><div class="tags"><span class="tag">Hackathon Winner</span><span class="tag">Club Executive</span><span class="tag">Active Sportsperson</span><span class="tag">Team Lead</span></div></div><div class="button-row">${external(github,'Explore my GitHub','button light')}<a href="/assets/Md%20Towsif%20Bin%20Mannan%20CV.docx" class="text-link" download>Download résumé ↓</a></div></div></div>
  <div class="stats reveal">${[['3.499','CGPA / 4.00','B.Sc. in Computer Science & Engineering'],['09','PROJECTS','Across AI, data, web & mobile'],['2023','THE JOURNEY','Started my CSE journey at AUST']].map(([n,l,t])=>`<div><strong>${n}</strong><span class="stat-pixels" aria-hidden="true"></span><span class="eyebrow">${l}</span><p>${t}</p></div>`).join('')}</div></div>
 </section>
 <section class="skills section-inner" id="skills">${marker('02','MY TOOLKIT','THOUGHTFUL SOLUTIONS, FROM DATA TO DESIGN.')}<div class="section-heading"><h2 class="reveal">Different tools.<br>One <span class="muted">curious mind.</span></h2><p>Exploring the intersection of intelligent systems, useful data, and beautifully built experiences.</p></div><div class="skill-list">${skills.map(([title,desc,items,num])=>`<details class="skill-row" ${num==='01'?'open':''}><summary><span class="row-number">${num}</span><h3>${title}</h3><p>${desc}</p><span class="expand-icon">+</span></summary><div class="skill-detail"><div class="tags">${tags(items)}</div></div></details>`).join('')}</div></section>
 <section class="work dark rounded-section" id="work"><div class="section-inner">${marker('03','SELECTED WORK','IDEAS, BUILT INTO REALITY.')}<div class="section-heading"><h2 class="reveal">Selected<br><span class="accent-text thin">works</span><sup>${String(content.projects.length).padStart(2,'0')}</sup></h2><p>Data stories, thoughtful platforms, and experiences for the everyday. A selection of things I’ve built and learned from.</p></div><div class="filters" role="group" aria-label="Filter projects">${['All','AI & Data Science','Full Stack','Mobile Development'].map(f=>`<button class="filter ${f==='All'?'active':''}" data-filter="${f}" aria-pressed="${f==='All'}">${f}</button>`).join('')}</div><div id="project-list" class="project-list">${content.projects.map(projectCard).join('')}</div><p class="work-note">EVERY PROJECT, A NEW QUESTION. EVERY BUILD, A STEP FORWARD.</p></div></section>
 <section class="experience section-inner" id="experience">${marker('04','BEYOND THE CODE','PEOPLE. COMMUNITY. SHARED MOMENTUM.')}<div class="section-heading"><h2 class="reveal">Experience &<br><span class="muted">leadership.</span></h2><p>Good things happen when people come together. Here’s how I help make that happen.</p></div><div class="experience-list">${content.activities.map((a,i)=>`<details class="experience-row"><summary><span class="row-number">${a.period}</span><h3>${a.title}</h3><span class="organization">${a.organization}</span><span class="expand-icon">+</span></summary><div class="experience-detail"><p>${a.description}</p><ul>${a.highlights.map(h=>`<li>${h}</li>`).join('')}</ul></div></details>`).join('')}</div>
 <div class="education"><div><span class="eyebrow accent-text">THE FOUNDATION</span><h3>Always<br>learning.</h3></div><div class="education-list">${[['2022 — Present','B.Sc. in Computer Science & Engineering','Ahsanullah University of Science & Technology','CGPA 3.499 / 4.00 · Focus on AI, ML & Data Science'],['2020 — 2022','Higher Secondary Certificate','Chattogram College','GPA 5.00 · Science · Scholarship recipient'],['2015 — 2020','Secondary School Certificate','Chittagong Govt High School','GPA 5.00 · Scholarship recipient']].map(([y,d,s,g])=>`<article><span class="eyebrow">${y}</span><h4>${d}</h4><p>${s}</p><span class="education-grade">${g}</span></article>`).join('')}</div></div></section>
 <section class="achievements dark rounded-section" id="achievements"><div class="section-inner">${marker('05','MILESTONES','A LITTLE PROOF OF THE JOURNEY.')}<div class="section-heading"><h2 class="reveal">Learning.<br><span class="accent-text">Recognized.</span></h2><p>From an early love of ICT to exploring machine learning. Small milestones, lasting motivation.</p></div><div class="certificate-list">${content.certificates.map((c,i)=>`<a class="certificate-row" href="/certificate/${c.id}"><span class="row-number">0${i+1}</span><div><h3>${c.title}</h3><p>${c.issuer}</p></div><span>${c.year}</span><span class="round-arrow">↗</span></a>`).join('')}</div></div></section>
 <section class="contact section-inner" id="contact">${marker('06','SAY HELLO','A GOOD CONVERSATION IS A GOOD START.')}<div class="contact-heading"><h2 class="reveal">Have something<br>in mind? <a href="mailto:${email}">Let’s talk<span>↗</span></a></h2><div class="contact-star" aria-hidden="true">✳</div></div><div class="contact-grid"><div><span class="eyebrow">LET’S BUILD SOMETHING MEANINGFUL.</span><a class="email-link" href="mailto:${email}">${email} ↗</a><button class="copy-email text-link">Copy email <span>⧉</span></button></div><div><span class="eyebrow">FIND ME ELSEWHERE</span><div class="social-links">${external(github,'GitHub')}${external(linkedin,'LinkedIn')}</div></div><div><span class="eyebrow">CURRENTLY IN</span><p>Dhaka, Bangladesh</p><span class="availability-dot"><i></i> Open to opportunities</span></div></div></section>
 ${footer()}`;
 const hiddenSections=content.settings?.hiddenSections||[];
 hiddenSections.forEach(id=>document.getElementById(id)?.remove());
 const legacyWork=document.querySelector('#work'); if(legacyWork){legacyWork.className='achievements-from-work dark rounded-section';legacyWork.innerHTML=achievementsSection();const achievementTitles=Object.fromEntries(adminAchievements.map(item=>[item.id,item.title]));legacyWork.querySelectorAll('.achievement-card-info h3').forEach(heading=>{const id=heading.closest('.achievement-card')?.getAttribute('href')?.split('/').pop();heading.textContent=achievementTitles[id]||heading.textContent;});legacyWork.insertAdjacentHTML('beforebegin',selectedWorkSection());}
 const heroTitle=document.querySelector('#hero-title'); if(heroTitle) heroTitle.textContent=site.name;
 const heroRole=document.querySelector('#rotating-role'); if(heroRole) heroRole.textContent=site.role;
 const heroDescription=document.querySelector('.hero-description'); if(heroDescription){heroDescription.children[0].textContent=site.heroIntro;heroDescription.children[1].textContent=site.heroDescription;}
 const aboutTitle=document.querySelector('.about-copy h2'); if(aboutTitle) aboutTitle.textContent=site.aboutTitle;
 const aboutLead=document.querySelector('.about-copy .lead'); if(aboutLead) aboutLead.textContent=site.aboutLead;
 const aboutGrid=document.querySelector('#about .about-grid');
 if(aboutGrid) aboutGrid.insertAdjacentHTML('afterend',`<div class="areas-work reveal"><div class="areas-work-head"><span class="eyebrow">AREAS I WORK IN</span><span class="areas-mark" aria-hidden="true">✳</span></div><div class="areas-work-list"><article><span class="area-number">01</span><div><h3>AI, Machine Learning & Research</h3><p>Python, PyTorch, Scikit-learn, NLP, healthcare AI</p></div></article><article><span class="area-number">02</span><div><h3>Data Analytics & Visualization</h3><p>Power BI, DAX, Power Query, data modeling, KPI design</p></div></article><article><span class="area-number">03</span><div><h3>Full-Stack Application Development</h3><p>React.js, Next.js, Node.js, Express.js, Laravel, SQL</p></div></article><article><span class="area-number">04</span><div><h3>LLMs & AI Agents</h3><p>LangGraph, LangChain, Groq, MCP, HITL</p></div></article><article><span class="area-number">05</span><div><h3>RAG & Information Retrieval</h3><p>FAISS, ChromaDB, embeddings, semantic search</p></div></article><article><span class="area-number">06</span><div><h3>Machine Learning & Research</h3><p>PyTorch, Scikit-learn, NLP, multimodal AI</p></div></article></div></div>`);
 document.querySelectorAll('.areas-work-list article').forEach((card,i)=>card.insertAdjacentHTML('afterbegin',areaIcon(['brain','chart','stack','agents','search','research'][i])));
 const achievementSection=document.querySelector('#achievements .section-inner');
 const toolsMarkup=['Python','React','Power BI','TypeScript','Flutter','GitHub','MongoDB','Figma'].map(tool=>`<span class="tag">${tool}</span>`).join('');
 document.querySelector('.skill-list').insertAdjacentHTML('afterend',`<div class="toolbox"><span class="eyebrow">MY TOOLBOX</span><div class="toolbox-window"><div class="toolbox-track"><div class="toolbox-group">${toolsMarkup}</div><div class="toolbox-group" aria-hidden="true">${toolsMarkup}</div></div></div></div>`);
 let filtering=false;
 document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',async()=>{
  if(filtering)return;
  filtering=true;
  projectFilter=button.dataset.filter;
  document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
  const filtered=content.projects.filter(p=>projectFilter==='All'||p.category===projectFilter);
  const list=document.querySelector('#project-list');
  if(!reducedMotion)await gsap.to(list,{opacity:0,y:12,duration:.18,ease:'power2.in'});
  if(!list.isConnected)return;
  ScrollTrigger.getAll().filter(trigger=>trigger.trigger?.closest('#project-list')).forEach(trigger=>trigger.kill());
  list.innerHTML=filtered.map(projectCard).join('');
  gsap.set(list,{clearProps:'opacity,transform'});
  if(!reducedMotion)gsap.from(list.children,{opacity:0,y:35,duration:.65,stagger:.08,ease:'power3.out'});
  filtering=false;
  ScrollTrigger.refresh();
 }));
 document.querySelector('.copy-email').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(email);toast('Email address copied.');}catch{toast('Please copy: '+email);}
 });
 document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>ScrollTrigger.refresh()));
 initHero();
}

function renderProject(id) {
 const p=content.projects.find(p=>p.id===id);
 if(!p)return renderNotFound();
 document.title=`${p.title} — Towsif`;
 document.querySelector('main').innerHTML=`<section class="detail-hero section-inner"><a class="back-link" href="/#work">← Back to selected work</a>${marker(`0${p.id} / 05`,'CASE STUDY',p.category.toUpperCase())}<h1>${projectNames[p.id-1]}<span class="accent-text">.</span></h1><p class="detail-subtitle">${projectCaptions[p.id-1]}</p><div class="project-meta"><div><span class="eyebrow">DISCIPLINE</span><p>${p.category}</p></div><div><span class="eyebrow">YEAR</span><p>${p.year}</p></div><div><span class="eyebrow">BUILT WITH</span><p>${p.tags.slice(0,3).join(' · ')}</p></div><div><span class="eyebrow">EXPLORE</span>${p.code?external(p.code,'View source code','text-link'):external(p.live,'View live demo','text-link')}</div></div></section><section class="detail-gallery dark rounded-section"><div class="section-inner"><img class="detail-main-image" src="${asset(p.images[0])}" alt="${escape(p.title)} screenshot" /><div class="detail-about"><h2>About<br>the project.</h2><div><h3>${p.title}</h3><p>${p.about}</p><div class="tags">${tags(p.stack)}</div></div></div>${p.images.length>1?`<h3 class="gallery-title">A closer look.</h3><div class="gallery-grid">${p.images.slice(1).map((img,i)=>`<a href="${asset(img)}" target="_blank" rel="noopener noreferrer" aria-label="Open project screenshot ${i+2}"><img src="${asset(img)}" alt="${escape(p.title)} — screen ${i+2}" loading="lazy" /></a>`).join('')}</div>`:''}</div></section><section class="next-project section-inner"><span class="eyebrow">KEEP EXPLORING</span><a href="/project/${id===5?1:id+1}"><h2>${projectNames[id===5?0:id]}</h2><span>↗</span></a><a class="text-link" href="/#work">View all projects ↗</a></section>${footer()}`;
}

function renderCertificate(id) {
 const c=content.certificates.find(c=>c.id===id);
 if(!c)return renderNotFound();
 document.title=`${c.title} — Towsif`;
 document.querySelector('main').innerHTML=`<section class="detail-hero certificate-hero section-inner"><a class="back-link" href="/#achievements">← Back to achievements</a>${marker(`0${id}`,'CERTIFICATION',c.year)}<h1>${c.title}<span class="accent-text">.</span></h1><p class="detail-subtitle">${c.issuer}</p></section><section class="detail-gallery dark rounded-section"><div class="section-inner"><a href="${asset(c.image)}" target="_blank" rel="noopener noreferrer" class="certificate-preview" aria-label="Open full-size certificate"><img src="${asset(c.image)}" alt="${escape(c.title)} certificate" /></a><div class="detail-about"><h2>About this<br>milestone.</h2><div><p>${c.about}</p><h3>What I learned</h3><ul>${c.skills.map(s=>`<li>${s}</li>`).join('')}</ul><div class="tags">${tags(c.topics)}</div></div></div></div></section><section class="next-project section-inner"><span class="eyebrow">THE JOURNEY CONTINUES</span><a href="/#achievements"><h2>More milestones.</h2><span>↗</span></a></section>${footer()}`;
}

function renderAchievement(id) {
 const a={...achievementDetails[id],...(id===2?{title:'DS2S International Hackathon Winner'}:{})}; const images=achievementImages[id]||[];
 if(!a)return renderNotFound();
 document.title=`${a.title} — Towsif`;
 document.querySelector('main').innerHTML=`<section class="detail-hero achievement-detail-hero section-inner"><a class="back-link" href="/#work">← Back to achievements</a>${marker(`0${id}`,'ACHIEVEMENT',a.category)}<h1>${a.title}<span class="accent-text">.</span></h1><p class="detail-subtitle">${a.summary}</p></section><section class="detail-gallery dark rounded-section"><div class="section-inner">${images.length?`<div class="achievement-detail-gallery">${images.map((image,index)=>`<a href="${asset(image)}" target="_blank" rel="noopener noreferrer"><img src="${asset(image)}" alt="${escape(a.title)} — photo ${index+1}" /></a>`).join('')}</div>`:`<div class="achievement-detail-placeholder"><span>PHOTOS CAN BE ADDED FROM THE ADMIN PANEL</span></div>`}<div class="detail-about achievement-detail-copy"><h2>The full<br>story.</h2><div>${a.story.map(paragraph=>`<p>${escape(paragraph)}</p>`).join('')}<div class="tags"><span class="tag">${escape(a.category)}</span><span class="tag">Md Towsif Bin Mannan</span></div></div></div></div></section>${footer()}`;
}

function renderNotFound(){document.title='Page not found — Towsif';document.querySelector('main').innerHTML=`<section class="not-found section-inner"><span class="eyebrow">404 / A SMALL DETOUR</span><h1>Nothing here.<br>Plenty to explore.</h1><a class="button" href="/">Back to home ↗</a></section>${footer()}`;}
function toast(message){const t=document.querySelector('.toast');t.textContent=message;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3500);}

function initHero(){
 if(reducedMotion)return;
 const roles=['AI & Data Enthusiast','Creative Developer','Curious Problem Solver'];let role=0;
 const timer=setInterval(()=>{
  const el=document.querySelector('#rotating-role');if(!el)return;
  gsap.to(el,{y:-15,opacity:0,duration:.35,onComplete:()=>{el.textContent=roles[++role%roles.length];gsap.fromTo(el,{y:20,opacity:0},{y:0,opacity:1,duration:.55,ease:'power2.out'});}});
 },3800);renderCleanup.push(()=>clearInterval(timer));
 const scene=document.querySelector('.portrait-scene');
 import('./portrait.js').then(({initPortrait})=>{if(scene.isConnected){const cleanup=initPortrait(scene);renderCleanup.push(cleanup);}}).catch(()=>{});
 gsap.from('.hero-heading',{y:24,opacity:0,duration:1,ease:'power3.out'});
 gsap.from('.hero-portrait',{y:35,opacity:0,duration:1.3,delay:.15,ease:'power3.out'});
}

function initSplash(){
 const splash=document.querySelector('.splash-screen');
 if(!splash)return;
 if(reducedMotion){splash.remove();return;}
 document.body.classList.add('splash-active');
 const content=splash.querySelector('.splash-content');
 const rule=splash.querySelector('.splash-rule');
 gsap.set(content,{autoAlpha:0,y:0,clipPath:'circle(0% at 50% 50%)'});
 gsap.set(rule,{scaleX:0});
 gsap.timeline({defaults:{ease:'power3.inOut'},onComplete:()=>{document.body.classList.remove('splash-active');splash.remove();}})
  .to(rule,{scaleX:1,duration:.75})
  .to(content,{autoAlpha:1,clipPath:'circle(150% at 50% 50%)',duration:.9,ease:'power3.out'},'+=.08')
  .to(content,{autoAlpha:0,duration:.85,ease:'power2.in'},'+=.3')
  .to(splash,{'--splash-hole':'150%',duration:.85,ease:'power4.inOut'},'<');
}

function initAnimations(){
 const hero=document.querySelector('.hero');
 document.body.classList.toggle('hero-visible',!!hero);
 if(hero){
  const heroObserver=new IntersectionObserver(([entry])=>document.body.classList.toggle('hero-visible',entry.isIntersecting),{rootMargin:'-70px 0px 0px 0px'});
  heroObserver.observe(hero);
  renderCleanup.push(()=>heroObserver.disconnect());
 }
 if(!reducedMotion){
  renderCleanup.push(initPageMotion(document.querySelector('main')));
  const stats=document.querySelector('.stats');
  if(stats)ScrollTrigger.create({trigger:stats,start:'top 85%',once:true,onEnter:()=>{
   stats.querySelectorAll('strong').forEach(el=>{
    const original=el.textContent;
    const match=original.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if(!match)return;
    const [,number,suffix]=match;
    const target=Number(number);
    const decimals=number.includes('.')?number.length-number.indexOf('.')-1:0;
    const paddedWidth=number.startsWith('0')&&number.length>1?number.split('.')[0].length:0;
    const counter={value:0};
    const format=value=>`${decimals?value.toFixed(decimals):Math.round(value).toString().padStart(paddedWidth,'0')}${suffix}`;
    el.textContent=format(0);
    const tween=gsap.to(counter,{value:target,duration:1.6,ease:'power2.out',onUpdate:()=>{el.textContent=format(counter.value);},onComplete:()=>{el.textContent=original;}});
    renderCleanup.push(()=>tween.kill());
   });
  }});
 }
 const sections=[...document.querySelectorAll('main > section[id]')];
 let scrollFrame=0;
 const updateSection=()=>{
  scrollFrame=0;
  const line=innerHeight*.25;
  const current=sections.find(section=>{const box=section.getBoundingClientRect();return box.top<=line&&box.bottom>line;});
  if(!current)return;
  const sectionId=({skills:'about',achievements:'experience'})[current.id]||current.id;
  document.querySelectorAll('.dock [data-section]').forEach(a=>{const active=a.dataset.section===sectionId;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
  updateDockIndicator();
  document.querySelector('.header').classList.toggle('on-dark',current.classList.contains('dark'));
 };
 const scheduleSection=()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(updateSection);};
 window.addEventListener('scroll',scheduleSection,{passive:true});
 window.addEventListener('resize',scheduleSection,{passive:true});
 updateSection();
 renderCleanup.push(()=>{cancelAnimationFrame(scrollFrame);window.removeEventListener('scroll',scheduleSection);window.removeEventListener('resize',scheduleSection);});
 ScrollTrigger.refresh();
}

function render(){
 pendingAnchor=null;
 gsap.killTweensOf(document.querySelectorAll('main *'));
 renderCleanup.forEach(fn=>fn());renderCleanup=[];
 ScrollTrigger.getAll().forEach(t=>t.kill());
 document.querySelector('.header').classList.remove('on-dark');
 document.title='Towsif — Developer & Data Enthusiast';
 const match=location.pathname.match(/^\/(project|certificate|achievement)\/(\d+)\/?$/);
 if(match) {match[1]==='project'?renderProject(Number(match[2])):match[1]==='certificate'?renderCertificate(Number(match[2])):renderAchievement(Number(match[2]));}
 else if(location.pathname==='/' || location.pathname==='/index.html')renderHome();else renderNotFound();
 document.body.classList.toggle('detail-page',!!match);
 document.querySelector('main h1')?.setAttribute('tabindex','-1');
 window.scrollTo(0,0);lenis?.scrollTo(0,{immediate:true});initAnimations();
}

if(location.pathname==='/admin'){
  initAdmin({onSave:saved=>{localStorage.setItem(contentKey,JSON.stringify(saved));window.location.href='/';}});
} else {
shell();
ScrollTrigger.addEventListener('refresh',()=>{if(pendingAnchor)requestAnimationFrame(moveToPendingAnchor);});
window.addEventListener('wheel',()=>{pendingAnchor=null;},{passive:true});
window.addEventListener('touchstart',()=>{pendingAnchor=null;},{passive:true});
if(!reducedMotion){lenis=new Lenis({duration:1.05,smoothWheel:true,anchors:false});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(time=>lenis.raf(time*1000));gsap.ticker.lagSmoothing(0);}
render();
initSplash();
if(location.hash)requestAnimationFrame(()=>scrollToSection(location.hash));
}
