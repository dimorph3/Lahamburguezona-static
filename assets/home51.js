const ingredients=document.querySelector('#ingredients');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const phone=matchMedia('(max-width:740px)');
const groupButtons=[...document.querySelectorAll('[data-ingredient-group]')];
let groupIndex=0,timer=null,inView=false,paused=false;
const pauseButton=document.querySelector('.ingredient-pause');
function stopGroups(){clearTimeout(timer);timer=null;}
function showGroup(index){groupIndex=index;document.querySelectorAll('.mobile-ingredient-group').forEach((g,i)=>g.classList.toggle('active',i===index));groupButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));}
function scheduleGroup(){stopGroups();if(!inView||paused||motion.matches||!phone.matches)return;timer=setTimeout(()=>{showGroup((groupIndex+1)%4);scheduleGroup();},4200);}
function playIngredients(){if(!ingredients)return;stopGroups();paused=false;pauseButton.textContent='Pause animation';showGroup(0);if(!motion.matches){ingredients.classList.remove('is-entering');void ingredients.offsetWidth;ingredients.classList.add('is-entering');}scheduleGroup();}
groupButtons.forEach(b=>b.addEventListener('click',()=>{paused=true;stopGroups();showGroup(Number(b.dataset.ingredientGroup));pauseButton.textContent='Play animation';}));
pauseButton?.addEventListener('click',()=>{paused=!paused;pauseButton.textContent=paused?'Play animation':'Pause animation';if(paused)stopGroups();else scheduleGroup();});
const observed=ingredients.querySelector('.layers');
if(observed&&'IntersectionObserver'in window){new IntersectionObserver(entries=>{entries.forEach(e=>{inView=e.isIntersecting;if(inView&&!paused)playIngredients();else stopGroups();});},{threshold:.45}).observe(observed);}
document.querySelector('.replay-ingredients')?.addEventListener('click',playIngredients);
motion.addEventListener('change',()=>{stopGroups();scheduleGroup();});
phone.addEventListener('change',()=>{if(inView)playIngredients()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopGroups();else scheduleGroup();});

const heroCombos=[
 ['z1.webp','TREAT YOURSELF',22,'La HamburgueZona + Papazotas + Cocorozona.'],
 ['z2.webp','PLAY IT SAFE',19,'La HamburgueZona + Papazotas + soda.'],
 ['z3.webp','KEEP IT SIMPLE',17,'La HamburgueZona + Papazotas.'],
 ['z4.webp','NO REGRETS',25,'La HamburgueZona + Papazotas Atascadas + soda.'],
 ['z5.webp','MENOS REGRET',28,'La HamburgueZona + Papazotas Atascadas + Cocorozona.']
];

const one=q=>document.querySelector(q);
heroCombos.push(['burger.webp','La HamburgueZona',13,'Our signature burger, served solo.']);
document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
 const [src,name,price,desc]=heroCombos[b.dataset.pick];
 one('#meal').src='assets/images/'+src;one('#meal').alt=desc;
 one('#name').innerHTML=name+' <b>$'+price+'</b>';one('#desc').textContent=desc;
 document.querySelectorAll('[data-pick]').forEach(t=>t.setAttribute('aria-pressed',String(b===t)))
});
one('#toggle').onclick=()=>one('#toggle').setAttribute('aria-expanded',String(one('#nav').classList.toggle('open')));
function close(){one('#nav').classList.remove('open');one('#toggle').setAttribute('aria-expanded','false')}
one('#nav').onclick=close;document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
if(new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Los_Angeles'}).format(new Date())>'2027-01-08')one('#opening').remove();
const gallery=one('#gallery'),slides=[...gallery.children];
function move(){gallery.scrollTo({left:gallery.scrollLeft>gallery.clientWidth/2?0:gallery.scrollWidth,behavior:motion.matches?'instant':'smooth'})}
one('#next').onclick=one('#prev').onclick=move;
gallery.onscroll=()=>one('#cap').textContent=gallery.scrollLeft>gallery.clientWidth/2?'02 / 02 · Mirrors, pool & bar':'01 / 02 · The dining room';
if(location.hash==='#bar-drinks')one('#bar-drinks details').open=true;
document.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>{
 one('.photo').style.setProperty('--halo','url(images/'+heroCombos[b.dataset.pick][0]+')');one('.photo').classList.toggle('solo',b.dataset.pick==='5')
}));
function barVisible(){const r=one('#bar').getBoundingClientRect();document.querySelectorAll('.food').forEach(a=>a.hidden=r.top<innerHeight*.5&&r.bottom>innerHeight*.5)}
window.addEventListener('scroll',barVisible,{passive:true});barVisible();
const links48=[...document.querySelectorAll('.shortcuts a')];
let active48;
function category48(){
 const current=links48.filter(a=>a.hash!=="#bar"&&one(a.hash).getBoundingClientRect().top<170).pop();
 if(current===active48)return;
 active48=current;
 links48.forEach(a=>a.classList.toggle('active',a===current));
 const strip=one('.shortcuts');
 if(current)strip.scrollLeft=current.offsetLeft-(strip.clientWidth-current.offsetWidth)/2;
 else strip.scrollLeft=0;
}
window.addEventListener('scroll',category48,{passive:true});category48();

const rail=one('#burgers .list48');
function step51(dir){
 const end=rail.scrollWidth-rail.clientWidth;
 const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
 rail.scrollTo({left:dir>0&&rail.scrollLeft>=end-2?0:dir<0&&rail.scrollLeft<2?end:rail.scrollLeft+dir*step,behavior:motion.matches?'instant':'smooth'});
}
one('#back51').onclick=()=>step51(-1);
one('#next51').onclick=()=>step51(1);
one('a[href="#extras"]').onclick=()=>one('#extras details').open=true;
if(location.hash==='#extras')one('#extras details').open=true;
rail.addEventListener('scroll',()=>{
 const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
 one('#count51').textContent=(1+Math.round(rail.scrollLeft/step))+' / '+rail.children.length;
},{passive:true});
