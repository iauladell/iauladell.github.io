const root=document.documentElement,btn=document.getElementById('theme');
const label=()=>btn.textContent=root.dataset.theme==='dark'?'Light mode':'Dark mode';
label();btn.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.theme=root.dataset.theme}catch(e){}label()};
// project filters
const fs=document.querySelectorAll('.filters button');
fs.forEach(b=>b.onclick=()=>{fs.forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('.proj').forEach(p=>p.hidden=b.dataset.f!=='all'&&!p.dataset.t.split(' ').includes(b.dataset.f))});
// relations between projects and skills
const sc=document.querySelector('.schema');
if(sc){const svg=sc.querySelector('svg'),NS='http://www.w3.org/2000/svg',links=[];
sc.querySelectorAll('[data-to]').forEach(n=>n.dataset.to.split(' ').forEach(id=>{const p=document.createElementNS(NS,'path');svg.append(p);links.push([n,document.getElementById(id),p])}));
const draw=()=>{const o=sc.getBoundingClientRect();links.forEach(([a,b,p])=>{let r=a.getBoundingClientRect(),s=b.getBoundingClientRect();if(r.left>s.left)[r,s]=[s,r];const x1=r.right-o.left,y1=r.top+r.height/2-o.top,x2=s.left-o.left,y2=s.top+s.height/2-o.top,m=(x1+x2)/2;p.setAttribute('d',`M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`)})};
draw();new ResizeObserver(draw).observe(sc);document.fonts&&document.fonts.ready.then(draw);
const hi=(n,on)=>links.forEach(([a,b,p])=>{if(a===n||b===n){p.classList.toggle('on',on);a.classList.toggle('on',on);b.classList.toggle('on',on)}});
sc.querySelectorAll('.node').forEach(n=>{for(const[e,v]of[['mouseenter',1],['mouseleave',0],['focus',1],['blur',0]])n.addEventListener(e,()=>hi(n,!!v))})}
