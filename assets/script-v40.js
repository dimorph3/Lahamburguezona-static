const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
function closeMenu() {
  nav?.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
  toggle?.setAttribute('aria-label', 'Open menu');
}
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });


const ingredients=document.querySelector('.ingredient-section');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const phone=matchMedia('(max-width:700px)');
const groupButtons=[...document.querySelectorAll('[data-ingredient-group]')];
let groupIndex=0,timer=null,inView=false,paused=false;
const pauseButton=document.querySelector('.ingredient-pause');
function stopGroups(){clearTimeout(timer);timer=null;}
function showGroup(index){groupIndex=index;document.querySelectorAll('.mobile-ingredient-group').forEach((g,i)=>g.classList.toggle('active',i===index));groupButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));}
function scheduleGroup(){stopGroups();if(!inView||paused||motion.matches||!phone.matches)return;timer=setTimeout(()=>{showGroup((groupIndex+1)%4);scheduleGroup();},4200);}
function playIngredients(){if(!ingredients)return;stopGroups();paused=false;pauseButton.textContent='Pause animation';showGroup(0);if(!motion.matches){ingredients.classList.remove('is-entering');void ingredients.offsetWidth;ingredients.classList.add('is-entering');}scheduleGroup();}
groupButtons.forEach(b=>b.addEventListener('click',()=>{paused=true;stopGroups();showGroup(Number(b.dataset.ingredientGroup));pauseButton.textContent='Play animation';}));
pauseButton?.addEventListener('click',()=>{paused=!paused;pauseButton.textContent=paused?'Play animation':'Pause animation';if(paused)stopGroups();else scheduleGroup();});
const observed=phone.matches?document.querySelector('.mobile-burger-diagram'):document.querySelector('.ingredient-diagram');
if(observed&&'IntersectionObserver'in window){new IntersectionObserver(entries=>{entries.forEach(e=>{inView=e.isIntersecting;if(inView)playIngredients();else stopGroups();});},{threshold:.45}).observe(observed);}
document.querySelector('.replay-ingredients')?.addEventListener('click',playIngredients);
motion.addEventListener('change',()=>{stopGroups();scheduleGroup();});
phone.addEventListener('change',scheduleGroup);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopGroups();else scheduleGroup();});

const filters=[...document.querySelectorAll('[data-filter]')];
function filterMenu(category){
 filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===category)));
 document.querySelectorAll('#menu [data-category]').forEach(el=>{el.hidden=category!=='all'&&!el.dataset.category.split(' ').includes(category);});
 document.querySelectorAll('#menu .menu-group-title').forEach(el=>el.hidden=category!=='all');
 const count=[...document.querySelectorAll('#menu article')].filter(el=>!el.hidden).length;
 document.querySelector('#menu-result-count').textContent=category==='extras'?'Make it yours. Add your extras.':`${count} ${count===1?'favorite':'favorites'}. Find your craving.`;
}
filters.forEach(b=>b.addEventListener('click',()=>filterMenu(b.dataset.filter)));
document.querySelectorAll('a[href="#menu"]').forEach(a=>a.addEventListener('click',()=>filterMenu('all')));

const comboStories=["The full trio: our stacked burger, golden fries and pink Cocorozona. You earned this\u2026 no te hagas.", "Big burger. Golden fries. Cold soda. Playing it safe never tasted this good.", "Our stacked burger and golden fries. Straight to the good stuff. Sin pensarlo tanto.", "Loaded burger energy meets Papazotas Atascadas, with a soda to wash it down. Ya vali\u00f3 la dieta.", "Our burger, Papazotas Atascadas and pink Cocorozona. Aqu\u00ed no se viene uno a limitar."];
const heroCombos=[
 ['z1.webp','TREAT YOURSELF',22,'La HamburgueZona + Papazotas + Cocorozona.'],
 ['z2.webp','PLAY IT SAFE',19,'La HamburgueZona + Papazotas + soda.'],
 ['z3.webp','KEEP IT SIMPLE',17,'La HamburgueZona + Papazotas.'],
 ['z4.webp','NO REGRETS',25,'La HamburgueZona + Papazotas Atascadas + soda.'],
 ['z5.webp','MENOS REGRET',28,'La HamburgueZona + Papazotas Atascadas + Cocorozona.']
];
document.querySelectorAll('[data-hero-combo]').forEach(button=>button.addEventListener('click',()=>{
 const i=Number(button.dataset.heroCombo),c=heroCombos[i],photo=document.querySelector('.packaging-photo img');
 document.querySelector('.hero-combo-story').hidden=false;
 document.querySelector('.hero-combo-story').textContent=comboStories[i];
 photo.src='assets/images/'+c[0];photo.alt='Combo #'+(i+1)+': '+c[3];
 photo.classList.remove('combo-photo-enter');void photo.offsetWidth;photo.classList.add('combo-photo-enter');
 document.querySelector('.packaging-offer>span').textContent='COMBO #'+(i+1)+' · '+c[1];
 document.querySelector('.packaging-offer>strong').textContent='$'+c[2];
 document.querySelector('.packaging-offer p').textContent=c[3];
 document.querySelector('#hero-combo-caption').textContent=c[1];
 document.querySelector('.packaging-photo figcaption span:last-child').textContent='0'+(i+1)+' / 05';
 document.querySelectorAll('[data-hero-combo]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
}));

// New-arrival links keep the menu entry point while selecting the requested category.
document.querySelectorAll('[data-menu-jump]').forEach(a=>a.addEventListener('click',()=>filterMenu(a.dataset.menuJump)));
const bar37=document.getElementById('bar');
if(bar37){
 const updateBar=()=>{const r=bar37.getBoundingClientRect();document.body.classList.toggle('inbar',r.top<innerHeight*.5&&r.bottom>innerHeight*.5)};
 window.addEventListener('scroll',updateBar,{passive:true});updateBar();
 const date37=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Los_Angeles'}).format(new Date());
 if(date37>'2027-01-08')document.querySelectorAll('.night37,main>.notice37').forEach(el=>el.remove());
}
const solo=document.querySelector('#solo38');
if(solo){
 const controls=[...document.querySelectorAll('[data-hero-combo]')];
 const offer=document.querySelector('.packaging-offer');
 const heroPhoto=document.querySelector('.packaging-photo');
 controls.forEach(b=>b.addEventListener('click',()=>solo.setAttribute('aria-pressed','false')));
 solo.onclick=()=>{
  const photo=heroPhoto.querySelector('img');
  photo.src='assets/images/burger.webp';photo.alt='La HamburgueZona on a black plate';
  heroPhoto.querySelector('figcaption').innerHTML='<span id="hero-combo-caption">LA HAMBURGUEZONA</span><span>$13</span>';
  offer.innerHTML='<span>LA HAMBURGUEZONA</span><strong>$13</strong><p>Our signature burger. Make it a combo below.</p>';
  document.querySelector('.hero-combo-story').hidden=true;
  controls.forEach(b=>b.setAttribute('aria-pressed','false'));solo.setAttribute('aria-pressed','true');
 };
}
