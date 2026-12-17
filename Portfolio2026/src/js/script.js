/* drippy splash: droplets fall, paint drips fill the screen, then drain away */
(function(){const s=document.getElementById('splash');if(matchMedia('(prefers-reduced-motion:reduce)').matches){s.remove();return}
const C=['#ff3fb0','#3fe0ff','#8a4fff','#ffd23f','#3fffa0','#ff7a3f'],R=Math.random;let h='';
for(let i=0;i<14;i++)h+=`<b class="col" style="left:${(i*7.2-2).toFixed(1)}vw;--c:${C[i%6]};--d:${(.35+R()*.3).toFixed(2)}s;--w:${(9+R()*4).toFixed(1)}vw;--h:${(115+R()*30)|0}vh"></b>`;
for(let i=0;i<18;i++)h+=`<i class="dr" style="left:${(R()*100).toFixed(1)}vw;--c:${C[i%6]};--s:${(10+R()*16)|0}px;--d:${(R()*.6).toFixed(2)}s"></i>`;
s.insertAdjacentHTML('afterbegin',h);
function end(){s.classList.add('out');setTimeout(()=>s.remove(),500)}
document.getElementById('skip').onclick=end;setTimeout(end,3600)})();


/* ===== EDIT YOUR CONTENT HERE. Empty values show a dashed placeholder. ===== */
const SITE={
  about:{portrait:'',bio:'',interests:'',next:''},
  contact:[{label:'Email',url:'',text:''},{label:'LinkedIn',url:'',text:''},{label:'GitHub or other link',url:'',text:''}],
  learning:[{title:'',text:''},{title:'',text:''},{title:'',text:''},{title:'',text:''},{title:'',text:''}]
};
const PROJECTS=[
 {id:'pokemon',title:'Website for Pokémon lovers',blurb:'A website made to entertain Pokémon fans.',note:'Unofficial fan project, not affiliated with Pokémon.',f:{}},
 {id:'beginner',title:'My early beginner project',blurb:'Where I started and what I was learning.',f:{}},
 {id:'quiz',title:'Quiz website',blurb:'Planned for the end of year one.',f:{}},
 {id:'next',title:'Next project',blurb:'Still to be chosen. A placeholder for now.',f:{}}
];
const FIELDS=[['overview','Overview'],['goal','Goal'],['audience','Audience'],['role','My contribution'],['process','Process'],['tools','Tools and technologies'],['challenges','Challenges'],['outcome','Outcome'],['lessons','What I learned']];
/* ========================================================================== */
const $=s=>document.querySelector(s),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ph=t=>`<span class="ph">✎ ${t}</span>`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sc=$('#sc'),far=$('#far'),mid=$('#mid'),detail=$('#detail'),SECS=['home','projects','learning','about','contact'];
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* richer trees: tiered pines with shaded sides, and round oaks with light and shadow */
function pine(i,h,x){const T=[[2,32,14],[18,54,20],[38,74,26],[56,90,31]].reverse();
 return `<svg class="tr" style="left:${x}%;height:${h}vh" viewBox="0 0 60 104"><rect class="tk" x="26" y="86" width="8" height="18"/><g class="c${i%4}">${T.map(([t,b,f])=>`<path d="M30 ${t}L${30+f} ${b}L${30-f} ${b}Z"/><path class="sh" d="M30 ${t}L${30+f} ${b}L30 ${b}Z"/><path class="hl" d="M30 ${t}L${30-f*.55} ${t+(b-t)*.55}L30 ${t+(b-t)*.4}Z"/>`).join('')}</g></svg>`}
function oak(i,h,x){const B=[[30,26,17],[17,38,14],[43,38,14],[30,40,16],[22,22,12],[40,22,12]];
 return `<svg class="tr" style="left:${x}%;height:${h}vh" viewBox="0 0 60 90"><rect class="tk" x="27" y="44" width="6" height="46"/><path class="tk" d="M30 70L16 52M30 66L44 48" stroke="var(--trunk)" stroke-width="3"/><g class="c${i%4}">${B.map(([cx,cy,r])=>`<circle class="sh" cx="${cx+2}" cy="${cy+4}" r="${r}"/><circle cx="${cx}" cy="${cy}" r="${r}"/><circle class="hl" cx="${cx-r*.3}" cy="${cy-r*.35}" r="${r*.5}"/>`).join('')}</g></svg>`}
function forest(n,h0,h1){let s='';for(let i=0;i<n;i++){const h=h0+rnd()*(h1-h0),x=(i+rnd()*.7)/n*100;s+=i%3===2?oak(i,h*.9,x):pine(i,h,x)}return s}
far.innerHTML=forest(28,38,64);mid.insertAdjacentHTML('afterbegin',forest(20,50,82));
$('#rays').innerHTML=[...Array(16)].map((_,i)=>`<polygon points="-5,-38 0,-${i%2?52:64} 5,-38" fill="#ffc233" transform="rotate(${i*22.5})"/>`).join('');
let st='';for(let i=0;i<140;i++)st+=`${Math.round(rnd()*innerWidth)}px ${Math.round(rnd()*innerHeight*.6)}px 0 ${rnd()<.2?1:0}px #fff,`;
$('#stars').style.boxShadow=st.slice(0,-1);

/* big tree canopy with shading and twinkling lights */
function blobs(n,X,Y,RX,RY,R0,RR){let o='';for(let i=0;i<n;i++){const a=rnd()*6.283,d=Math.sqrt(rnd()),cx=X+Math.cos(a)*d*RX,cy=Y+Math.sin(a)*d*RY,r=R0+rnd()*RR;o+=`<circle cx="${cx+5|0}" cy="${cy+9|0}" r="${r|0}" fill="#000" opacity=".25"/><circle cx="${cx|0}" cy="${cy|0}" r="${r|0}" style="fill:var(--k${i%5})"/><circle cx="${cx-r*.28|0}" cy="${cy-r*.32|0}" r="${r*.45|0}" fill="#fff" opacity=".14"/>`}return o}
$('#canopy').innerHTML=blobs(42,250,165,215,100,36,30);$('#oc').innerHTML=blobs(30,200,105,175,60,36,28);

/* campfire stones */
let sb='',sf='';for(let i=0;i<8;i++){const a=i*Math.PI/4,x=110+Math.cos(a)*54,y=140+Math.sin(a)*15,s=`<ellipse cx="${x|0}" cy="${y|0}" rx="11" ry="7" fill="#5c5680"/><ellipse cx="${x|0}" cy="${y-2|0}" rx="9" ry="4.6" fill="#9a94bd"/>`;if(y<140)sb+=s;else sf+=s}
$('#stBack').innerHTML=sb;$('#stFront').innerHTML=sf;

/* content */
const A=SITE.about;
$('#aboutBody').innerHTML=`<p>${A.bio?esc(A.bio):ph('Write a short, warm bio here')}</p><p><b>Interests:</b> ${A.interests?esc(A.interests):ph('Add your interests')}</p><p><b>What I hope to do next:</b> ${A.next?esc(A.next):ph('Add what you hope to do next')}</p>`;
$('#portrait').innerHTML=A.portrait?`<img src="${esc(A.portrait)}" alt="Portrait of Senna">`:'Add portrait';
if(A.portrait)$('#pic').innerHTML=`<img src="${esc(A.portrait)}" alt="" style="width:100%;height:100%;object-fit:cover">`;
const CAPS=['#d9453b','#e07a2f','#d95f93','#5f77d9'];
const shroom=c=>`<svg viewBox="0 0 200 240" aria-hidden="true"><ellipse cx="100" cy="230" rx="76" ry="9" fill="#000" opacity=".28"/><path d="M76 126C72 170 66 200 60 228C80 238 122 238 142 228C136 200 130 170 126 126Z" fill="url(#stem)"/><path d="M12 128C12 58 52 12 100 12S188 58 188 128C188 140 170 144 150 140C130 136 70 136 50 140C30 144 12 140 12 128Z" fill="${c}"/><path d="M12 128C12 140 30 144 50 140C70 136 130 136 150 140C170 144 188 140 188 128C188 116 160 112 100 112S12 116 12 128Z" fill="#000" opacity=".2"/><ellipse cx="62" cy="48" rx="30" ry="14" fill="#fff" opacity=".22" transform="rotate(-28 62 48)"/><g fill="#f6efe0"><circle cx="58" cy="70" r="13"/><circle cx="112" cy="40" r="10"/><circle cx="148" cy="76" r="14"/><circle cx="92" cy="92" r="9"/><circle cx="36" cy="104" r="8"/><circle cx="170" cy="112" r="7"/><circle cx="128" cy="108" r="6"/></g><path d="M44 230l6-26 6 24M146 228l9-22 3 22M96 232l-2-14" stroke="#3aa35a" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`;
$('#cards').innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="stem" x1="0" x2="1"><stop offset="0" stop-color="#f6efe0"/><stop offset=".6" stop-color="#e6dbc6"/><stop offset="1" stop-color="#c9bea8"/></linearGradient></defs></svg>`+PROJECTS.map((p,i)=>`<a class="shroom" href="#project-${p.id}" data-proj="${p.id}" data-c="${CAPS[i]}" style="--cap:${CAPS[i]}" aria-label="Open project ${i+1}: ${esc(p.title)}">${shroom(CAPS[i])}<span class="lbl">${i+1}. ${esc(p.title)}</span></a>`).join('');
$('#trail').innerHTML=SITE.learning.map((l,i)=>`<div class="stone"><h3>${l.title?esc(l.title):'Milestone '+(i+1)}</h3>${l.text?`<p>${esc(l.text)}</p>`:`<p>${ph('Add a subject, skill or experiment')}</p>`}</div>`).join('');
$('#clist').innerHTML=SITE.contact.map(c=>`<li><b>${c.label}:</b> ${c.url?`<a href="${esc(c.url)}">${esc(c.text||c.url)}</a>`:ph('Add your '+c.label.toLowerCase())}</li>`).join('');

/* flora and fireflies live in the track, so they stay on their spot while you walk past */
let flW=0;
function flora(){const w=$('#track').scrollWidth;if(Math.abs(w-flW)<40)return;flW=w;seed=11;let h='',f='';const cols=['#ff7ac8','#ffd36e','#8ee8ff','#c59bff','#ff9a6e'];
 for(let x=50;x<w-30;x+=70+rnd()*110){const t=rnd(),y=1.5+rnd()*9,c=cols[(rnd()*5)|0],s=`left:${x|0}px;bottom:calc(var(--bar) + ${y.toFixed(1)}vh)`;
  h+=t<.4?`<svg class="pl" style="${s}" width="${54+rnd()*40|0}" viewBox="0 0 60 36"><circle class="b1" cx="16" cy="24" r="14"/><circle class="b1" cx="46" cy="24" r="13"/><circle class="b2" cx="32" cy="18" r="17"/></svg>`
   :t<.75?`<svg class="pl" style="${s}" width="18" viewBox="0 0 20 40"><path d="M10 40V14" stroke="#2f7a4a" stroke-width="2"/><circle cx="10" cy="10" r="8" fill="${c}"/><circle cx="10" cy="10" r="3" fill="#fff3b0"/></svg>`
   :`<svg class="pl mu" style="${s}" width="28" viewBox="0 0 30 30"><path d="M3 16a12 12 0 0 1 24 0Z" fill="${c}"/><rect x="12" y="16" width="6" height="11" rx="3" fill="#f3e6d3"/><circle cx="10" cy="12" r="2" fill="#fff"/><circle cx="19" cy="10" r="1.6" fill="#fff"/></svg>`;
  if(rnd()<.6)f+=`<i class="fy" style="left:${x+rnd()*90-20|0}px;bottom:calc(var(--bar) + ${(7+rnd()*28).toFixed(1)}vh);--x:${(rnd()-.5)*30|0}px;--y:${(rnd()-.5)*24|0}px;--t:${3+rnd()*4}s;--d:-${rnd()*5}s"></i>`}
 $('#flora').innerHTML=h+f}

/* parallax, progress, poster rustle */
let max=1,last=0,vel=0,r=0;const poster=$('#poster');
function size(){flora();max=Math.max(1,sc.scrollWidth-sc.clientWidth);far.style.width=innerWidth+max*.15+'px';mid.style.width=innerWidth+max*.4+'px'}
function onScroll(){const s=sc.scrollLeft;far.style.transform=`translateX(${-s*.15}px)`;mid.style.transform=`translateX(${-s*.4}px)`;
 $('#barfill').style.width=s/max*100+'%';$('#cue').classList.toggle('gone',s>60||s>max-60);vel=s-last;last=s;
 const mx=s+sc.clientWidth*.4;let cur='home';SECS.forEach(id=>{if($('#'+id).offsetLeft<=mx)cur=id});
 document.querySelectorAll('#bar a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+cur))}
sc.addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',()=>{size();onScroll()});
(function loop(){r+=(Math.max(-14,Math.min(14,vel*.25))-r)*.15;vel*=.85;poster.style.setProperty('--r',r.toFixed(2));requestAnimationFrame(loop)})();
sc.addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;const p=e.target.closest('.panel,.in');if(p&&p.scrollHeight>p.clientHeight+2)return;sc.scrollLeft+=e.deltaY;e.preventDefault()},{passive:false});
addEventListener('keydown',e=>{if(!detail.hidden){if(e.key==='Escape')goBack();return}
 if(/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
 if(e.key==='ArrowRight')sc.scrollBy({left:320,behavior:reduce?'auto':'smooth'});
 if(e.key==='ArrowLeft')sc.scrollBy({left:-320,behavior:reduce?'auto':'smooth'})});

/* routing: #home #projects #learning #about #contact #project-<id> */
let navigated=false,opener=null;
function goto(id,instant){const el=document.getElementById(id);if(!el)return;sc.scrollTo({left:Math.max(0,el.offsetLeft-(id==='home'?0:innerWidth*.03)),behavior:instant||reduce?'auto':'smooth'})}
function route(first){const h=location.hash.slice(1);
 if(h.startsWith('project-')){const p=PROJECTS.find(x=>'project-'+x.id===h);if(p){openProj(p);return}}
 const was=!detail.hidden;closeProj();if(!was&&SECS.includes(h))goto(h,first)}
function openProj(p){const i=PROJECTS.indexOf(p),pv=PROJECTS[i-1],nx=PROJECTS[i+1];
 $('#dbody').innerHTML=`<h1 id="d-h">${i+1}. ${esc(p.title)}</h1><p>${esc(p.blurb)}</p>${p.note?`<p><b>${esc(p.note)}</b></p>`:''}
 <div class="shots" aria-label="Screenshots"><div>Add screenshot 1</div><div>Add screenshot 2</div><div>Add screenshot 3</div></div>
 <div class="dgrid">${FIELDS.map(([k,l])=>`<section><h2>${l}</h2><p>${p.f[k]?esc(p.f[k]):ph('Add '+l.toLowerCase())}</p></section>`).join('')}</div>
 <div class="dnav">${pv?`<a href="#project-${pv.id}">← ${esc(pv.title)}</a>`:'<span></span>'}${nx?`<a href="#project-${nx.id}">${esc(nx.title)} →</a>`:''}</div>`;
 detail.hidden=false;detail.scrollTop=0;sc.inert=true;$('#bar').inert=true;$('#cue').hidden=true;$('#back').focus()}
function closeProj(){if(detail.hidden)return;detail.hidden=true;sc.inert=false;$('#bar').inert=false;$('#cue').hidden=false;if(opener){const o=opener;o.classList.remove('poof');o.classList.add('regrow');setTimeout(()=>o.classList.remove('regrow'),900)}(opener&&document.contains(opener)?opener:sc).focus({preventScroll:true})}
let busy=false;const GREENS=['#2a8a48','#3aa35a','#1f6b3a','#f6efe0'];
function tx(cols,mid){if(reduce){mid();return}
 const t=document.createElement('div'),R=Math.random;t.className='tx';t.setAttribute('aria-hidden','true');let h='';
 for(let i=0;i<14;i++)h+=`<b class="col" style="left:${(i*7.2-2).toFixed(1)}vw;--c:${cols[i%cols.length]};--d:${(.05+R()*.25).toFixed(2)}s;--w:${(9+R()*4).toFixed(1)}vw;--h:${(115+R()*30)|0}vh"></b>`;
 for(let i=0;i<16;i++)h+=`<i class="dr" style="left:${(R()*100).toFixed(1)}vw;--c:${cols[i%cols.length]};--s:${(10+R()*16)|0}px;--d:${(R()*.3).toFixed(2)}s"></i>`;
 t.innerHTML=h;document.body.appendChild(t);setTimeout(mid,980);setTimeout(()=>t.remove(),2000)}
function poofIt(a){a.classList.add('poof');if(reduce)return;const b=a.querySelector('svg').getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height*.4;
 for(let i=0;i<14;i++){const p=document.createElement('i'),z=10+Math.random()*26,g=Math.random()*6.283,d=40+Math.random()*90;p.className='puff';
  p.style.cssText=`left:${cx}px;top:${cy}px;width:${z}px;height:${z}px;--c:${i%3?'#f6efe0':a.dataset.c};--dx:${Math.cos(g)*d}px;--dy:${Math.sin(g)*d-20}px`;document.body.appendChild(p);setTimeout(()=>p.remove(),800)}}
function goBack(){if(busy)return;busy=true;tx(GREENS,()=>{if(navigated)history.back();else{history.replaceState(null,'','#projects');route()}busy=false})}
$('#back').onclick=goBack;
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();if(busy)return;
 if(a.dataset.proj){busy=true;navigated=true;opener=a;poofIt(a);setTimeout(()=>tx([a.dataset.c,'#f6efe0',a.dataset.c,'#3aa35a'],()=>{history.pushState(null,'',a.hash);route();busy=false}),reduce?0:380);return}
 navigated=true;
 if(a.closest('#detail')){if(opener)opener.classList.remove('poof');opener=document.querySelector(`[data-proj="${a.hash.slice(9)}"]`);if(opener)opener.classList.add('poof');history.replaceState(null,'',a.hash)}
 else if(a.hash!==location.hash)history.pushState(null,'',a.hash);
 route()});
addEventListener('popstate',()=>route());

/* theme: night / day / auto (follows local time) */
const modes=['night','day','auto'];let mode='night';try{mode=localStorage.getItem('senna-mode')||'night'}catch(e){}
function applyMode(){const hr=new Date().getHours(),t=mode==='auto'?(hr>=19||hr<7?'night':'day'):mode;
 document.documentElement.dataset.theme=t;$('#mode').textContent={night:'🌙',day:'☀️',auto:'🕒'}[mode];$('#mode').setAttribute('aria-label','Theme: '+mode+'. Change theme')}
$('#mode').onclick=()=>{mode=modes[(modes.indexOf(mode)+1)%3];try{localStorage.setItem('senna-mode',mode)}catch(e){}applyMode()};applyMode();

/* butterfly cursor */
if(matchMedia('(pointer:fine)').matches&&!reduce){let tx=0,ty=0,x=0,y=0,rot=0;const c=$('#cur');
 addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY});
 (function f(){x+=(tx-x)*.18;y+=(ty-y)*.18;rot+=((tx-x)*.4-rot)*.2;c.style.transform=`translate(${x}px,${y}px) rotate(${rot}deg)`;requestAnimationFrame(f)})()}

/* owl: eyes follow the pointer, head turns when tapped */
const say=(el,t)=>{const s=el.querySelector('.say');if(t)s.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),2800)};
const owl=$('#owl'),pups=[...document.querySelectorAll('.pu')];
addEventListener('pointermove',e=>{const b=owl.getBoundingClientRect(),dx=e.clientX-(b.left+b.width/2),dy=e.clientY-(b.top+b.height*.35),d=Math.hypot(dx,dy)||1,k=Math.min(1,d/250)*3.5;pups.forEach(p=>p.style.transform=`translate(${dx/d*k}px,${dy/d*k}px)`)});
const hints=['Hoo! Projects come first. Follow the path.','Hoo! The learning trail has a campfire.','Psst… a wanted poster is pinned to the big tree.','Hoo! The lantern at the end is for wishes.'];let hi=0;
owl.onclick=()=>say(owl,hints[hi++%hints.length]);
$('#fire').onclick=e=>{const f=e.currentTarget;f.classList.toggle('big');say(f)};
$('#lbtn').onclick=e=>{$('#lant').classList.toggle('on');say(e.currentTarget)};
poster.onclick=()=>{goto('about');$('#aboutPanel').focus({preventScroll:true})};

size();onScroll();route(true);