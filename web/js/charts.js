// Charts + animations: count-up numbers, drawn lines, growing bars, donut, hover tooltips
function animate(){const v=$("#view");v.classList.remove("in");void v.offsetWidth;v.classList.add("in");
document.querySelectorAll("[data-count]").forEach(e=>{const t=+e.dataset.count,p=e.dataset.pre||"",t0=performance.now();
(function f(n){const k=Math.min(1,(n-t0)/1100);e.textContent=p+Math.round(t*(1-Math.pow(1-k,3))).toLocaleString("en-US");k<1&&requestAnimationFrame(f)})(t0)});
requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelectorAll("[data-w]").forEach(e=>e.style.width=e.dataset.w+"%")))}
const tip=document.body.appendChild(Object.assign(document.createElement("div"),{id:"tip"}));
addEventListener("mousemove",e=>{const t=e.target.closest&&e.target.closest("[data-tip]");tip.style.opacity=t?1:0;if(t){tip.textContent=t.dataset.tip;tip.style.left=e.clientX+14+"px";tip.style.top=e.clientY+14+"px"}});
function lineChart(sel,S){const W=760,H=250,L=40,B=26,T=10,mx=Math.max(1,...S.flatMap(s=>s.a))*1.1,x=i=>L+i*(W-L-10)/23,y=v=>T+(H-T-B)*(1-v/mx);
let s="<defs>"+S.map((q,j)=>`<linearGradient id="ag${j}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${q.c}" stop-opacity=".35"/><stop offset="1" stop-color="${q.c}" stop-opacity="0"/></linearGradient>`).join("")+"</defs>";
for(let g=0;g<=4;g++){const v=mx*g/4;s+=`<line x1="${L}" x2="${W-10}" y1="${y(v)}" y2="${y(v)}" stroke="#1f2c3a" stroke-dasharray="3 4"/><text x="${L-6}" y="${y(v)+4}" fill="#7d8b99" font-size="10" text-anchor="end">${Math.round(v)}</text>`}
for(let i=0;i<24;i+=4)s+=`<text x="${x(i)}" y="${H-8}" fill="#7d8b99" font-size="10" text-anchor="middle">${String(i).padStart(2,"0")}:00</text>`;
S.forEach((q,j)=>{const p=q.a.map((v,i)=>x(i)+","+y(v)).join(" ");s+=`<polygon class="area" fill="url(#ag${j})" points="${L},${y(0)} ${p} ${x(23)},${y(0)}"/><polyline class="ln" pathLength="1" fill="none" stroke="${q.c}" stroke-width="2.5" stroke-linejoin="round" points="${p}"/>`});
S.forEach(q=>q.a.forEach((v,i)=>s+=`<circle class="dot" cx="${x(i)}" cy="${y(v)}" r="7" fill="${q.c}" data-tip="${q.n} · ${String(i).padStart(2,"0")}:00 · ${v}"/>`));
$(sel).innerHTML=s}
function donut(P,mid,sub){const t=P.reduce((a,p)=>a+p.v,0)||1;let o=0;
return `<div class="dn"><svg viewBox="0 0 120 120" width="190"><g transform="rotate(-90 60 60)">${P.map((p,i)=>{const f=p.v/t*100,r=`<circle class="seg" style="animation-delay:${i*200}ms" cx="60" cy="60" r="42" fill="none" stroke="${p.c}" stroke-width="14" pathLength="100" stroke-dasharray="${Math.max(f-.6,0)} ${100-Math.max(f-.6,0)}" stroke-dashoffset="${-o}" data-tip="${p.n}: ${fm(p.v)} (${f.toFixed(1)}%)"/>`;o+=f;return r}).join("")}</g><text x="60" y="62" text-anchor="middle" font-size="19" font-weight="700" fill="#e6edf3">${mid}</text><text x="60" y="76" text-anchor="middle" font-size="7" fill="#7d8b99">${sub}</text></svg>
<div>${P.map(p=>`<div class="lg"><i style="background:${p.c}"></i>${p.n} <b>${fm(p.v)}</b></div>`).join("")}</div></div>`}
const hbars=I=>{const m=Math.max(1,...I.map(i=>i.v));return I.map(i=>`<div class="hb"><span>${i.l}</span><div class="meter"><i data-w="${i.v/m*100}" style="background:${i.c||"var(--acc)"}"></i></div><b>${fm(i.v)}</b></div>`).join("")};
