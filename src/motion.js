import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Preserve semantic text and inline emphasis while giving every word a clipping mask.
function splitWords(element, restore) {
  const html = element.innerHTML;
  const label = element.getAttribute('aria-label');
  element.setAttribute('aria-label', element.innerText.replace(/\s+/g,' ').trim());
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while(walker.nextNode()) nodes.push(walker.currentNode);
  for(const node of nodes) {
    const fragment = document.createDocumentFragment();
    for(const word of node.textContent.split(/(\s+)/)) {
      if(!word.trim()) { fragment.append(document.createTextNode(word)); continue; }
      const mask = document.createElement('span');
      mask.className = 'motion-word'; mask.setAttribute('aria-hidden','true');
      const inner = document.createElement('span'); inner.textContent = word;
      mask.append(inner); fragment.append(mask);
    }
    node.replaceWith(fragment);
  }
  restore.push(()=>{element.innerHTML=html;if(label===null)element.removeAttribute('aria-label');else element.setAttribute('aria-label',label);});
  return element.querySelectorAll('.motion-word > span');
}

export function initPageMotion(root) {
  if(reduced()) return ()=>{};
  const restore=[];
  const context=gsap.context(()=>{
    root.querySelectorAll('.about-copy h2, .section-heading h2, .contact-heading h2, .detail-hero h1, .detail-about h2, .next-project h2').forEach(heading=>{
      const words=splitWords(heading,restore);
      const entry=heading.closest('.detail-hero');
      gsap.from(words,{yPercent:110,rotation:2,opacity:0,duration:.9,stagger:.055,ease:'power3.out',delay:entry?0.12:0,
        ...(entry?{}:{scrollTrigger:{trigger:heading,start:'top 90%',once:true}})});
    });
    root.querySelectorAll('.section-label, .section-heading > p, .about-copy .lead, .about-columns > p, .about-copy .button-row, .contact-grid > div, .detail-about > div, .gallery-title').forEach(el=>{
      gsap.from(el,{y:30,opacity:0,duration:.85,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 91%',once:true}});
    });
    const photo=root.querySelector('.about-photo');
    if(photo){
      gsap.fromTo(photo,{clipPath:'circle(0% at 50% 100%)'},{clipPath:'circle(150% at 50% 100%)',duration:1.4,ease:'power3.inOut',scrollTrigger:{trigger:photo,start:'top 86%',once:true}});
      gsap.from(photo.querySelector('img'),{scale:1.12,y:30,duration:1.5,ease:'power3.out',scrollTrigger:{trigger:photo,start:'top 86%',once:true}});
    }
    const highlight=root.querySelector('.highlight');
    if(highlight)gsap.to(highlight,{'--highlight-progress':'100%',color:'#ffffff',duration:1,ease:'power2.inOut',scrollTrigger:{trigger:highlight,start:'top 78%',once:true}});
    root.querySelectorAll('.skill-list, .experience-list, .education-list, .certificate-list, .achievement-grid, .achievement-card-list, .stats').forEach(list=>{
      gsap.from(list.children,{y:35,opacity:0,duration:.75,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:list,start:'top 90%',once:true}});
    });
    root.querySelectorAll('.project-card').forEach(card=>{
      gsap.from(card,{y:70,opacity:0,clipPath:'inset(8% 0 8% 0 round 26px)',duration:1,ease:'power3.out',scrollTrigger:{trigger:card,start:'top 88%',once:true}});
      const image=card.querySelector('.browser-frame, .phone');
      if(image) gsap.from(image,{scale:.9,opacity:0,duration:1.15,ease:'power3.out',scrollTrigger:{trigger:card,start:'top 82%',once:true}});
    });
    root.querySelectorAll('.areas-work-list article').forEach((card,i)=>{
      gsap.from(card,{y:45,opacity:0,scale:.96,duration:.75,delay:i*.06,ease:'power3.out',scrollTrigger:{trigger:card,start:'top 88%',once:true}});
      const icon=card.querySelector('.area-icon');
      if(icon) gsap.from(icon,{y:18,rotate:-8,opacity:0,duration:.8,delay:i*.06+.12,ease:'back.out(1.5)',onComplete:()=>gsap.set(icon,{clearProps:'transform,opacity'}),scrollTrigger:{trigger:card,start:'top 84%',once:true}});
    });
    const selectedWork=root.querySelector('.selected-work-new');
    if(selectedWork){
      gsap.from(selectedWork.querySelector('.selected-work-header'),{y:35,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:selectedWork,start:'top 82%',once:true}});
      gsap.from(selectedWork.querySelectorAll('.selected-work-card'),{y:55,opacity:0,rotate:0,stagger:.08,duration:.85,ease:'back.out(1.4)',scrollTrigger:{trigger:selectedWork,start:'top 74%',once:true}});
    }
    root.querySelectorAll('.detail-main-image, .certificate-preview, .gallery-grid a').forEach(el=>{
      gsap.from(el,{clipPath:'inset(12% 4% 12% 4% round 20px)',y:40,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}});
    });
    if(root.querySelector('.detail-hero'))gsap.from('.back-link, .detail-subtitle, .project-meta > div',{y:25,opacity:0,stagger:.08,duration:.75,delay:.15,ease:'power3.out'});
    const media=gsap.matchMedia();
    media.add('(min-width: 1025px) and (min-height: 701px)',()=>{
      const cards=[...root.querySelectorAll('.project-card')];
      cards.slice(0,-1).forEach((card,i)=>gsap.to(card,{scale:.955,transformOrigin:'50% 10%',ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top 90%',end:'top 85px',scrub:true,invalidateOnRefresh:true}}));
    });
    restore.push(()=>media.revert());
  },root);
  const accordionCleanup=initAccordions(root);
  return ()=>{accordionCleanup();context.revert();restore.reverse().forEach(fn=>fn());};
}

function initAccordions(root) {
  const cleanups=[];
  root.querySelectorAll('details').forEach(details=>{
    const summary=details.querySelector('summary');const panel=summary.nextElementSibling;
    let tween;let expanded=details.open;
    const click=e=>{
      e.preventDefault();expanded=!expanded;tween?.kill();
      const start=details.getBoundingClientRect().height;
      details.open=true;
      gsap.set(details,{height:'auto'});
      const end=expanded?details.getBoundingClientRect().height:summary.getBoundingClientRect().height;
      tween=gsap.fromTo(details,{height:start,overflow:'hidden'},{height:end,duration:.45,ease:'power3.inOut',onComplete:()=>{details.open=expanded;gsap.set(details,{clearProps:'height,overflow'});ScrollTrigger.refresh();}});
      gsap.to(panel,{opacity:expanded?1:0,duration:.25});
    };
    summary.addEventListener('click',click);
    cleanups.push(()=>{summary.removeEventListener('click',click);tween?.kill();gsap.killTweensOf(panel);gsap.set(details,{clearProps:'height,overflow'});gsap.set(panel,{clearProps:'opacity'});});
  });
  return ()=>cleanups.forEach(fn=>fn());
}

let wipe;
let transitioning=false;
export async function transitionPage(update) {
  if(reduced()){update();return;}
  if(transitioning)return;
  transitioning=true;
  if(!wipe){wipe=document.createElement('div');wipe.className='route-wipe';wipe.setAttribute('aria-hidden','true');wipe.textContent='t.';document.body.append(wipe);}
  wipe.classList.add('is-active');
  try{
    await gsap.fromTo(wipe,{y:0,yPercent:100,autoAlpha:1},{yPercent:0,duration:.4,ease:'power3.inOut'});
    update();
    await gsap.to(wipe,{yPercent:-100,duration:.55,ease:'power3.inOut',delay:.05});
  }finally{gsap.set(wipe,{autoAlpha:0});wipe.classList.remove('is-active');transitioning=false;}
}
