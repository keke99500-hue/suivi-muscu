/* =====================================================================
   Thème Raphaël — « Espace de pensée » : pages redessinées (chargé uniquement avec ce thème)
   Accueil = le Noyau (jauge du jour en anneau, satellites de données reliés au cœur)
   Rangs   = la Constellation (chaque catégorie est une étoile reliée au cœur)
   ===================================================================== */
(function(){
const R=Math.PI/180, pol=(r,a)=>[+(r*Math.cos(a*R)).toFixed(2),+(r*Math.sin(a*R)).toFixed(2)];
const ring=(r,frac,cls,w)=>{ const C=2*Math.PI*r; return `<circle r="${r}" class="${cls}" stroke-width="${w}" stroke-dasharray="${C.toFixed(1)}" style="--c:${C.toFixed(1)};--o:${(C*(1-Math.max(0,Math.min(1,frac)))).toFixed(1)}" transform="rotate(-90)"/>`; };
const ticks=(r,n,len)=>Array.from({length:n},(_,i)=>{ const [x1,y1]=pol(r,i*360/n), [x2,y2]=pol(r-(i%5?len:len*2),i*360/n); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; }).join("");
const glyphRing=(r,n,seed)=>typeof rpGlyph==="function"?Array.from({length:n},(_,i)=>`<path d="${rpGlyph(i,seed)}" transform="rotate(${(i*360/n).toFixed(1)}) translate(0 ${-r}) scale(.5)"/>`).join(""):"";
const L=(cls,body)=>`<div class="rx-l ${cls}"><svg viewBox="-120 -120 240 240">${body}</svg></div>`;
const core=(inner,frac,col)=>`<div class="rx-core">
  ${L("rx-breath",`<defs><radialGradient id="rxg"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#fff3d0"/><stop offset=".55" stop-color="rgba(255,190,90,.35)"/><stop offset="1" stop-color="rgba(80,170,255,0)"/></radialGradient></defs><circle r="118" fill="url(#rxg)" opacity=".35"/>`)}
  ${L("rx-spin s1",`<circle r="112" class="rx-hair"/><g class="rx-tick">${ticks(112,72,4)}</g>`)}
  ${L("rx-spin s2",`<g class="rx-gl">${glyphRing(98,48,3)}</g>`)}
  ${L("",`<circle r="86" class="rx-track" stroke-width="7"/>${ring(86,frac,"rx-prog",7)}`)}
  ${L("rx-spin s3",`<path class="rx-dia" d="M0,-74 L74,0 L0,74 L-74,0Z"/><path class="rx-dia t" d="M0,-66 L66,0 L0,66 L-66,0Z"/>`)}
  ${L("",`<circle r="58" fill="rgba(4,10,20,.78)" stroke="${col}" stroke-opacity=".5"/>${inner}`)}</div>`;


/* ---------- Compétences : chaque groupe possède 8 compétences (une par ancien rang), chacune en 3 maîtrises ---------- */
const SK_CLS=[["Compétence commune","#9fb3c8"],["Compétence extra","#6fd3ff"],["Compétence unique","#c99bff"],["Compétence ultime","#ffd77a"]];
const SK={
  pecs:["Poussée","Poussée renforcée","Torse de fer","Bouclier d'acier","Rempart vivant","Forteresse d'airain","Égide absolue","Aegis, Seigneur du Rempart"],
  epaules:["Soutien","Épaules solides","Épaules d'airain","Porteur de charges","Porteur du ciel","Pilier du monde","Voûte céleste","Uriel, Seigneur des Cieux"],
  dos:["Tirage","Dos tendu","Ailes dorsales","Envergure","Envergure du Dragon","Ailes de tempête","Colonne du Dragon","Veldora, Seigneur de la Tempête"],
  bras:["Bras renforcés","Bras d'acier","Membres d'acier","Bras de forge","Forge du Titan","Poings du Titan","Bras du Démon","Belzébuth, Seigneur des Bras"],
  biceps:["Traction simple","Flexion","Flexion renforcée","Poigne solide","Poigne du Colosse","Bras du Colosse","Force herculéenne","Hercule, Seigneur de la Force"],
  triceps:["Extension","Extension ferme","Poussée arrière","Piston","Piston d'acier","Marteau vivant","Frappe de la Forge","Héphaïstos, Seigneur du Marteau"],
  avantbras:["Prise ferme","Prise tenace","Poigne de fer","Étau","Étau implacable","Serre du Griffon","Prise du Néant","Gungnir, Seigneur de la Prise"],
  jambes:["Appui","Appui solide","Jambes de granit","Foulée lourde","Pas du Géant","Racines de pierre","Séisme","Gaïa, Seigneur de la Terre"],
  force:["Soulevé","Soulevé ferme","Force brute","Charge lourde","Briseur de limites","Arrache-montagne","Puissance démesurée","Ifrit, Seigneur de la Puissance"],
  tractions:["Ascension","Montée","Escalade éclair","Élan vertical","Envol vertical","Ailes célestes","Ascension divine","Michaël, Seigneur de l'Ascension"],
  pompes:["Endurance","Souffle","Souffle tenace","Rythme constant","Moteur infatigable","Cœur de fer","Cycle éternel","Ouroboros, Seigneur de l'Éternité"],
  abdos:["Gainage du centre","Centre ferme","Noyau d'acier","Plastron","Armure abdominale","Carapace","Noyau indestructible","Bastion, Seigneur du Noyau"],
  core:["Stabilité","Équilibre","Équilibre parfait","Ancrage","Immobilité absolue","Statue vivante","Axe du monde","Atlas, Seigneur de l'Équilibre"],
  cardio:["Course","Foulée","Accélération","Sprint","Pensée accélérée","Vent rapide","Vitesse de l'éclair","Hermès, Seigneur de la Vitesse"],
  skills:["Agilité","Souplesse","Acrobatie","Contrôle","Maîtrise du corps","Lévitation","Corps transcendé","Sophia, Seigneur de la Sagesse"],
  pas:["Marche","Pas réguliers","Pas infatigable","Voyageur","Vagabond éternel","Arpenteur des terres","Pèlerin du monde","Odyssée, Seigneur des Chemins"],
  regu:["Discipline","Constance","Volonté de fer","Rituel","Résolution absolue","Serment inflexible","Volonté du Roi","Chronos, Seigneur du Temps"]};
const skClass=t=>t>=6?3:t>=4?2:t>=2?1:0;
const skName=(id,t)=>t<0?"Non acquise":(SK[id]||[])[t]||"Compétence";
const skRank=(id,st)=>st<0?"Non acquise":skName(id,Math.floor(st/3))+" "+DIVS[st%3];
// Sceau propre à chaque groupe : glyphe, couleur, forme du cadre ; la classe ajoute les couches
const SG={pecs:["#ff8a5c",6,"M-7,-7 L7,-7 L7,0 C7,5 0,8 0,8 C0,8 -7,5 -7,0Z"],epaules:["#ffc35c",5,"M-8,6 C-8,-6 8,-6 8,6 M-4,6 C-4,-1 4,-1 4,6"],
  dos:["#5ce1ff",8,"M0,-2 C-4,-8 -9,-5 -9,2 C-6,0 -3,1 0,5 C3,1 6,0 9,2 C9,-5 4,-8 0,-2Z"],bras:["#ff5c7a",4,"M-6,7 L-6,-2 L-2,-7 L2,-7 L6,-2 L6,7Z M-6,1 L6,1"],
  biceps:["#ff6fae",5,"M-8,5 C-8,-4 -2,-8 2,-4 C5,-7 9,-4 8,0 C7,5 0,7 -8,5Z"],triceps:["#ff9f5c",4,"M-7,-7 L7,-7 L7,-1 L-7,-1Z M0,-1 L0,8"],
  avantbras:["#d9b07a",3,"M-6,7 L-4,-6 M0,7 L0,-8 M6,7 L4,-6 M-8,3 L8,3"],jambes:["#7bd88f",3,"M-9,7 L-3,-5 L0,0 L4,-8 L9,7Z"],
  force:["#ff4d4d",4,"M-9,0 L9,0 M-7,-6 L-7,6 M7,-6 L7,6 M-4.5,-3.5 L-4.5,3.5 M4.5,-3.5 L4.5,3.5"],tractions:["#9fd3ff",3,"M0,8 L0,-8 M-6,-2 L0,-8 L6,-2 M-6,4 L0,-2 L6,4"],
  pompes:["#5cffc8",8,"M0,0 C-3,-5 -9,-5 -9,0 C-9,5 -3,5 0,0 C3,-5 9,-5 9,0 C9,5 3,5 0,0Z"],abdos:["#ffd75c",4,"M-5,-7 L5,-7 L5,7 L-5,7Z M-5,-2.3 L5,-2.3 M-5,2.3 L5,2.3 M0,-7 L0,7"],
  core:["#b9a1ff",8,"M0,-9 L0,9 M-9,0 L9,0 M4.5,0 A4.5,4.5 0 1 1 -4.5,0 A4.5,4.5 0 1 1 4.5,0"],cardio:["#5cb8ff",6,"M2,-9 L-5,1 L0,1 L-2,9 L5,-1 L0,-1Z"],
  skills:["#e08bff",6,"M-9,0 C-4,-6 4,-6 9,0 C4,6 -4,6 -9,0Z M2.5,0 A2.5,2.5 0 1 1 -2.5,0 A2.5,2.5 0 1 1 2.5,0"],pas:["#a8ec70",5,"M-4,-7 C-1,-7 -1,-1 -4,-1 C-7,-1 -7,-7 -4,-7Z M4,1 C7,1 7,7 4,7 C1,7 1,1 4,1Z"],
  regu:["#ffe7a3",6,"M-6,-8 L6,-8 L0,0 L6,8 L-6,8 L0,0Z"]};
const pg=(n,r,o=0)=>Array.from({length:n},(_,i)=>pol(r,i*360/n-90+o).map(v=>v.toFixed(2)).join(",")).join(" ");
const mixc=(h,m,f)=>{ const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)), A=p(h), B=p(m); return "#"+A.map((v,i)=>Math.round(v+(B[i]-v)*f).toString(16).padStart(2,"0")).join(""); };
let sgN=0;
const tickRing=(r,n,l1,l2,every)=>{ let d=""; for(let i=0;i<n;i++){ const L=i%every?l1:l2, [x1,y1]=pol(r,i*360/n), [x2,y2]=pol(r-L,i*360/n); d+=`M${x1.toFixed(2)},${y1.toFixed(2)}L${x2.toFixed(2)},${y2.toFixed(2)}`; } return d; };
function sig(id,t,size,div){ const g=SG[id]||["#8aa6b8",6,"M-5,-5 L5,5 M5,-5 L-5,5"], on=t>=0, k=on?skClass(t):-1, n=g[1], small=size<40, u="sg"+(++sgN);
  const c=on?g[0]:"#4a5a6a", hi=mixc(c,"#ffffff",.55), lo=mixc(c,"#000000",.45), gold=k>=3?"#ffd77a":c, up=on&&t%2===1;
  const M=`url(#${u}m)`, ofs=n%2?0:180/n;
  let h=`<defs><radialGradient id="${u}b" cx=".5" cy=".38" r=".65"><stop offset="0" stop-color="${mixc(c,"#0a1420",.82)}"/><stop offset="1" stop-color="#03070d"/></radialGradient>
    <linearGradient id="${u}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${lo}"/></linearGradient><linearGradient id="${u}gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#ffd77a"/><stop offset="1" stop-color="#a8741c"/></linearGradient></defs>`;
  if(k>=2){ const sn=n<5?n*2:n, st=Array.from({length:sn*2},(_,i)=>pol(i%2?42:(k>=3?53:50),i*180/sn+ofs-90).map(v=>v.toFixed(2)).join(",")).join(" "); h+=`<polygon points="${st}" fill="${mixc(c,"#03070d",.72)}" stroke="${M}" stroke-width="${small?2.2:1.2}" stroke-linejoin="round"/>`; }
  if(k>=3) h+=`<g fill="url(#${u}gd)">${Array.from({length:n},(_,i)=>{ const a=i*360/n+ofs+180/n-90, [x1,y1]=pol(41,a-7), [x2,y2]=pol(41,a+7), [x3,y3]=pol(49,a); return `<path d="M${x1.toFixed(1)},${y1.toFixed(1)}L${x3.toFixed(1)},${y3.toFixed(1)}L${x2.toFixed(1)},${y2.toFixed(1)}Z"/>`; }).join("")}</g>`;
  h+=`<circle r="40" fill="url(#${u}b)"/>`;
  if(!on) h+=`<circle r="39" fill="none" stroke="${c}" stroke-width="1" stroke-dasharray="3 4"/>`;
  else { h+=`<circle r="40" fill="none" stroke="${M}" stroke-width="${small?2.4:1.6}"/>`;
    if(!small) h+=`<circle r="35.5" fill="none" stroke="${c}" stroke-opacity=".35" stroke-width=".6"/>`;
    if(k===0&&!small) h+=`<path d="${tickRing(40,4,0,5,1)}" stroke="${M}" stroke-width="2" transform="rotate(45)"/>`;
    if(k>=1){ const P=pg(n,44,ofs); h+=`<polygon points="${P}" fill="none" stroke="${M}" stroke-width="${small?2.6:1.8}" stroke-linejoin="round"/>`;
      if(!small) h+=P.split(" ").map(q=>`<circle cx="${q.split(",")[0]}" cy="${q.split(",")[1]}" r="2.2" fill="${M}" stroke="#03070d" stroke-width=".8"/>`).join(""); }
    if(up&&!small) h+=pg(n,29,ofs).split(" ").map(q=>{ const [x,y]=q.split(",").map(Number); return `<path d="M${x},${y-2.6} L${x+1.8},${y} L${x},${y+2.6} L${x-1.8},${y}Z" fill="${c}" opacity=".85"/>`; }).join(""); }
  if(k>=1&&!small) h+=`<circle r="25" fill="${c}" fill-opacity=".06" stroke="${c}" stroke-opacity=".3" stroke-width=".7"/>`;
  if(k>=3&&!small) h+=`<circle r="40" fill="none" stroke="url(#${u}gd)" stroke-width="1"/><circle r="37.5" fill="none" stroke="url(#${u}gd)" stroke-width=".5" stroke-opacity=".8"/>`;
  if(on&&t===7) h+=`<path d="M-11,-44 L-11,-52 L-5.5,-47 L0,-55 L5.5,-47 L11,-52 L11,-44 Z" fill="url(#${u}gd)" stroke="#03070d" stroke-width="1" stroke-linejoin="round"/>`;
  // glyphe gravé : ombre, métal, reflet
  const gs=`transform="scale(2.05)"`, GP=g[2];
  h+=`<g ${gs} fill="none" stroke-linejoin="round" stroke-linecap="round">
    ${on?`<path d="${GP}" stroke="#000" stroke-opacity=".55" stroke-width="2.6" transform="translate(0,.7)"/>`:""}
    <path d="${GP}" fill="${k>=2?c:"none"}" fill-opacity="${k>=3?.3:.16}" stroke="${on?M:c}" stroke-width="${small?2:1.5}" opacity="${on?1:.45}"/>
    ${on&&!small?`<path d="${GP}" stroke="#fff" stroke-opacity=".35" stroke-width=".35" transform="translate(-.25,-.35)"/>`:""}</g>`;
  if(on&&div!=null&&!small) h+=[0,1,2].map(d=>{ const x=(d-1)*7; return `<path d="M${x},33.5 L${x+2.6},36.5 L${x},39.5 L${x-2.6},36.5Z" fill="${d<=div?hi:"#03070d"}" stroke="${M}" stroke-width=".8"/>`; }).join("");
  // couches animées (HTML : seules transform/opacity bougent)
  let lay="";
  if(k>=1) lay+=`<span class="sg-g"></span>`;
  if(k>=2&&!small) lay+=`<svg class="sg-r" viewBox="-50 -50 100 100"><path d="${tickRing(38.5,60,1.6,3.6,5)}" stroke="${c}" stroke-opacity=".7" stroke-width=".7"/></svg>`;
  if(k>=3) lay+=`<svg class="sg-r2" viewBox="-50 -50 100 100"><circle r="48.5" fill="none" stroke="${gold}" stroke-width="${small?1.8:.9}" stroke-dasharray="${small?"6 10":"1.5 4 10 4"}" stroke-opacity=".8"/></svg>`;
  if(k>=1&&!small) lay+=`<span class="sg-sh"></span>`;
  return `<span class="sg k${k}" style="--c:${c};--g:${gold};width:${size}px;height:${size}px">${lay}<svg class="sg-m" viewBox="-50 -50 100 100" width="${size}" height="${size}">${h}</svg></span>`; }
window.RPSK=(id,step)=>step<0?null:{n:skName(id,Math.floor(step/3)),k:SK_CLS[skClass(Math.floor(step/3))]};
window.RPSG=(id,t,size,div)=>sig(id,t,size,div); window.RPRK=skRank;
// Fiche détaillée : les 8 compétences du groupe
function skDetail(id){ const c=CATS.find(x=>x.id===id), R=allRanks(), x=R[id];
  const head=`<div class="row" style="margin-bottom:12px">${sig(id,x.tier,76,x.step>=0?x.div:null)}<div class="grow"><div class="small mut" style="font-weight:800">${esc(c.name)}</div><div style="font-size:21px;font-weight:700;color:${x.tier>=0?SG[id][0]:"var(--mut)"}">${esc(skRank(id,x.step))}</div><div class="small" style="color:${x.tier>=0?SK_CLS[skClass(x.tier)][1]:"var(--mut)"}">${x.tier>=0?SK_CLS[skClass(x.tier)][0]:esc(c.desc||"")}</div></div></div>`;
  let body;
  if(c.composite) body=c.composite.map(sid=>{ const sc=CATS.find(k=>k.id===sid), sx=R[sid]; return `<button class="card row" style="width:100%;text-align:left;margin-bottom:8px" onclick="rankDetail('${sid}')">${sig(sid,sx.tier,40,sx.step>=0?sx.div:null)}<div class="grow"><b>${esc(sc.name)}</b><div class="small" style="color:${sx.tier>=0?SG[sid][0]:"var(--mut)"}">${esc(skRank(sid,sx.step))}</div></div></button>`; }).join("")+`<div class="note">La compétence ${esc(c.name)} suit la moyenne de ses trois sous-compétences.</div>`;
  else { const st=stepThs(c); body=SK[id].map((nm,i)=>`<div class="th-row ${i===x.tier?"cur":""}">${sig(id,i<=x.tier?i:-1,30)}<div style="min-width:0;flex:1"><b style="color:${i<=x.tier?SG[id][0]:"var(--mut)"};font-size:13px">${esc(nm)}</b><div style="font-size:10px;color:${SK_CLS[skClass(i)][1]}">${SK_CLS[skClass(i)][0]}</div></div>
      <div class="row" style="gap:4px">${[0,1,2].map(d=>{ const s2=i*3+d, ok=x.score>=st[s2]; return `<span class="small" style="text-align:center;min-width:40px;${s2===x.step?`color:${SG[id][0]};font-weight:800`:ok?"":"opacity:.45"}"><span style="font-size:9px;display:block;font-weight:800">${DIVS[d]}</span>${c.special==="steps"?fr(st[s2]):fr1(st[s2])}</span>`; }).join("")}</div></div>`).join("")+`<div class="small mut" style="text-align:right;margin-top:6px">en ${esc(c.unit)}</div>`; }
  modal(head+body+`<button class="btn sec" style="margin-top:14px" onclick="closeModal()">Fermer</button>`); }
function install(){ if(window._rdOrig) return; window._rdOrig=window.rankDetail; window.rankDetail=function(id){ return isRaph()?skDetail(id):window._rdOrig(id); }; }

/* ------------------------------ ACCUEIL : le Noyau ------------------------------ */
const ago=t=>{ const d=Math.floor((Date.now()-t)/864e5); return d<=0?"aujourd'hui":d===1?"hier":`il y a ${d} j`; };
// prochaine évolution la plus proche, parmi les compétences acquises
function nearest(){ const r=allRanks(); let best=null; topCats().forEach(c=>{ const x=r[c.id]; if(!x||x.step<0) return; const P=rankProg(c,x); if(P.nx==null) return; if(!best||P.pct>best.P.pct) best={c,x,P}; }); return best; }
function arc(r,f,c,w){ const L=2*Math.PI*r; return `<circle r="${r}" fill="none" stroke="${c}" stroke-opacity=".12" stroke-width="${w}"/><circle r="${r}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${(Math.min(1,f)*L).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90)" class="rx-arc"/>`; }
function home(){
  const T=todayScore(), G=gaugeOf(T.sc), g=globalRank(allRanks()), lv=levelOf(computeXP().total), k=todayKey(), d=dayTotals(k), c=calc();
  // palier franchi : mêmes effets que l'accueil classique
  const seenT=(S.gauge&&S.gauge.d===k)?S.gauge.t:0, tierUp=G.t>seenT;
  if(G.t!==seenT||!S.gauge||S.gauge.d!==k){ S.gauge={d:k,t:G.t}; afterRender.push(()=>saveMeta()); }
  if(tierUp) afterRender.push(()=>setTimeout(()=>{ if(S.settings.anim!=="reduced") rcBurst(innerWidth/2,innerHeight*.3,true); setTimeout(()=>rpSay(`Confirmation. Évolution détectée : tu es maintenant ${G.g.n}.`),900); },500));
  const L=homeLayout(), on=x=>!L.hidden.includes(x);
  const steps=num((S.steps||{})[k]), goal=num(S.settings.stepGoal)||10000, h=new Date().getHours();
  const hello=(S.settings.greet||"").trim()||(h<6?"Encore debout":h<12?"Bonjour":h<18?"Salut":"Bonsoir")+(S.settings.name?" "+S.settings.name:"");
  const sats=[
    ["Séances",T.nS+(S.current?1:0),"go('seance')"],["Séries",T.sets,"go('seance')"],["kcal",fr(Math.round(d.kcal)),"go('nutri')"],
    ["Pas",fr(steps),"stepsBox()"],["Niveau",lv.L,"go('rangs')"],["Série",streakWeeks()+" sem","go('prog')"]];
  const satHtml=sats.map(([kk,v,o],i)=>{ const a=-90+i*60+30, [x,y]=pol(41,a); return `<button class="rx-sat" style="--x:${x}%;--y:${(y*1.02).toFixed(1)}%;--i:${i}" onclick="${o}"><b>${esc(String(v))}</b><span>${kk}</span></button>`; }).join("");
  const links=sats.map((_,i)=>{ const [x,y]=pol(41,-90+i*60+30); return `<line x1="50%" y1="50%" x2="${50+x}%" y2="${50+y*1.02}%"/>`; }).join("");
  const pulses=sats.map((_,i)=>{ const [x,y]=pol(41,-90+i*60+30); return `<i style="--x:${x}%;--y:${(y*1.02).toFixed(1)}%;animation-delay:-${(i*.7).toFixed(1)}s"></i>`; }).join("");
  const wb=weekBounds(), dow=(new Date().getDay()+6)%7, days=Array.from({length:7},(_,i)=>{ const t=wb.start+i*864e5, kk=todayKey(new Date(t)), o=S.sessions.some(s=>todayKey(new Date(s.date))===kk); return `<div class="rx-day ${o?"on":""} ${kk===k?"now":""} ${i>dow?"fut":""}" style="--i:${i}"><i></i><span>${"LMMJVSD"[i]}</span></div>`; }).join("");
  const line=rpLine("home")||"Je suis à ton écoute.", last=S.sessions[0], n7=S.sessions.filter(s=>s.date>Date.now()-7*864e5).length, w=curWeight();
  // flux vital : calories, protéines, pas
  const fl=[["Énergie",c?d.kcal/c.target:0,"#ffb15c",c?`${fr(d.kcal)} / ${fr(c.target)} kcal`:"Calcule tes besoins","go('nutri')"],["Protéines",c?d.p/c.prot:0,"#6fd3ff",c?`${fr(Math.round(d.p))} / ${fr(c.prot)} g`:"—","go('nutri')"],["Pas",steps/goal,"#9fe870",`${fr(steps)} / ${fr(goal)}`,"stepsBox()"]];
  const flux=(on("nutrition")||on("steps"))?`<section class="rx-card rx-flux"><div class="rx-label"><span>Flux vital</span><span class="mut">${fl.filter(f=>f[1]>=1).length}/3 saturés</span></div>
    <div class="rx-flux-b"><svg viewBox="-50 -50 100 100" class="rx-rings">${arc(42,fl[0][1],fl[0][2],7)}${arc(32,fl[1][1],fl[1][2],7)}${arc(22,fl[2][1],fl[2][2],7)}<circle r="3" fill="#eaf6ff" opacity=".7"/></svg>
    <div class="rx-flux-l">${fl.map(f=>`<button onclick="${f[4]}" style="--k:${f[2]}"><i></i><span>${f[0]}</span><b>${f[3]}</b><em>${Math.round(Math.min(f[1],9.99)*100)} %</em></button>`).join("")}</div></div></section>`:"";
  // projection de Raphaël : évolution la plus proche
  const nb=nearest(), proj=nb?(()=>{ const {c:cc,x,P}=nb, ev=Math.floor(P.nx/3)>x.tier; return `<section class="rx-card rx-proj" onclick="go('rangs');setTimeout(()=>window.rxZoom&&rxZoom('${cc.id}'),350)" style="--k:${SG[cc.id]?SG[cc.id][0]:"#6fd3ff"}">
    <div class="rx-label"><span>Projection</span><span class="mut">${ev?"évolution imminente":"maîtrise proche"}</span></div>
    <div class="rx-proj-b">${sig(cc.id,x.tier,58,x.div)}<div><b>« ${esc(skName(cc.id,x.tier))} »</b><span>${ev?`→ « ${esc(skName(cc.id,Math.floor(P.nx/3)))} »`:`→ maîtrise ${DIVS[P.nx%3]}`}</span><u><s style="width:${P.pct.toFixed(0)}%"></s></u><small>${Math.round(P.pct)} % · ${esc(rankRem(cc,x,P))}</small></div></div></section>`; })():"";
  const progs=on("programs")?`<section><div class="rx-label"><span>Programmes</span><button class="rx-more" onclick="go('seance')">Tout voir ›</button></div><div class="rx-progs">${[...S.templates.map(t=>({...t,mine:true})),...BUILTIN].slice(0,8).map(t=>`<button class="rx-pg" onclick="startFrom('${t.id}')" style="${t.d?`--k:${DIFF[t.d].c}`:""}"><small>${t.mine?"Perso":esc(t.tag||"")}</small><b>${esc(t.name)}</b><span>${t.ex.length} exercices</span><i></i></button>`).join("")}</div></section>`:"";
  const mem=on("history")&&S.sessions.length?`<section><div class="rx-label"><span>Mémoire</span>${S.sessions.length>2?`<button class="rx-more" onclick="go('hist')">Tout voir ›</button>`:""}</div>${S.sessions.slice(0,3).map(se=>{ const v=vol(se); return `<button class="rx-mem" onclick="go('hist')"><i></i><div><b>${esc(se.name)}</b><span>${ago(se.date)} · ${se.exercises.length} exos${v?` · ${fr(v)} kg`:""}${se.duration?` · ${se.duration} min`:""}</span></div>${se.prs?`<em>${se.prs} record${se.prs>1?"s":""}</em>`:""}</button>`; }).join("")}</section>`:"";
  const wt=on("weight")&&w!=null?(()=>{ const ws=S.weights.slice(-12), mn=Math.min(...ws.map(x=>x.kg)), mx=Math.max(...ws.map(x=>x.kg)), sp=mx-mn||1, pts=ws.map((x,i)=>`${(ws.length>1?i/(ws.length-1)*100:50).toFixed(1)},${(26-(x.kg-mn)/sp*22).toFixed(1)}`).join(" "), dl=ws.length>1?w-ws[0].kg:0;
    return `<section class="rx-card rx-wt" onclick="progSeg='poids';go('prog')"><div class="rx-label"><span>Masse</span><span class="mut">${ws.length>1?(dl>0?"+":"")+fr1(dl)+" kg":""}</span></div><div class="rx-wt-b"><b>${fr1(w)}<small> kg</small></b><svg viewBox="0 0 100 30" preserveAspectRatio="none"><polyline points="${pts}"/></svg></div></section>`; })():"";
  return `<div class="rx">
  ${header(esc(hello),new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"}))}
  ${S.current?`<button class="rx-live" onclick="go('seance')"><i></i><div><b>Séance en cours</b><span>${esc(S.current.name)} · ${elapsed()} · +${fr(curXP())} XP</span></div><em>Reprendre ›</em></button>`:""}
  <section class="rx-nucleus${tierUp?" up":""}" style="--gc:${G.g.c}">
    <div class="rx-label"><span>Activité du jour</span><button onclick="gaugeInfo()">?</button></div>
    <div class="rx-stage">
      <svg class="rx-links">${links}</svg><div class="rx-pulses">${pulses}</div>
      ${core(`<g class="rx-ic" transform="translate(-17 -40) scale(.72)">${gaugeIcon(G.t,G.g.c,48).replace(/<svg[^>]*>|<\/svg>/g,"")}</g>
        <text y="12" class="rx-tn" fill="${G.g.c}">${esc(G.g.n)}</text><text y="30" class="rx-sc">${fr(T.sc)} pts</text>`,G.frac,G.g.c)}
      ${satHtml}
    </div>
    <div class="rx-next">${G.next?`Encore <b>${fr(G.toNext)} pts</b> pour <b style="color:${G.next.c}">${esc(G.next.n)}</b>`:`<b style="color:${G.g.c}">Palier maximal atteint</b>`}</div>
  </section>
  <section class="rx-voice" onclick="rpConsult()">
    <div class="rx-voice-h"><i></i><b>RAPHAËL</b><span>· pensée accélérée</span></div>
    <p class="rx-type" style="--n:${Math.min(160,line.length)}">${esc(rpFmt(line))}</p>
    <em>Toucher pour le consulter ›</em>
  </section>
  ${S.current?"":`<section class="rx-acts">
    <button class="rx-main" onclick="go('seance')"><span class="rx-shine"></span><b>S'entraîner</b><small>Programmes et séance libre</small></button>
    ${last?`<button class="rx-sec" onclick="repeatLast()"><b>Refaire</b><small>${esc(last.name)}</small></button>`:`<button class="rx-sec" onclick="startWorkout()"><b>Séance libre</b><small>Exos au choix</small></button>`}
  </section>`}
  ${proj}${flux}
  ${on("week")?`<section class="rx-card rx-week"><div class="rx-label"><span>Semaine</span><span class="mut">${n7} séance${n7>1?"s":""} · ${streakWeeks()} sem. d'affilée</span></div><div class="rx-days">${days}</div></section>`:""}
  ${wt}${progs}${mem}
  <section class="rx-xp" onclick="go('rangs')"><div class="rx-label"><span>Niveau ${lv.L}</span><span class="mut">${fr(lv.into)} / ${fr(lv.need)} XP</span></div><div class="rx-stream"><i style="width:${(lv.into/lv.need*100).toFixed(1)}%"></i></div></section>
  <button class="rx-custom" onclick="setTab='home';go('reglages')">Personnaliser l'accueil</button>
  </div>`; }

/* ------------------------------ SÉANCE ------------------------------ */
const estMin=t=>Math.round(t.ex.reduce((a,e)=>a+(isCardio(e[0])?e[1]*25:isMinEx(e[0])?e[1]*6:e[1]*2.6),0)+5);
function progRow(t,mine){ const A=analyzeProgram(t.ex,t.ty||"fullbody"), G=gradeOf(A.total), dc=t.d?DIFF[t.d].c:"#7fd4ff";
  return `<div class="rx-pc" style="--k:${dc}"><div class="rx-pc-h"><div class="rx-gr" style="--g:${G[1]}"><b>${G[0]}</b><small>${A.total}</small></div>
    <div class="rx-pc-t"><b>${esc(t.name)}</b><span>${t.d?`<i style="color:${dc}">${DIFF[t.d].n}</i> · `:""}${t.ex.length} exos · ${t.ex.reduce((a,e)=>a+e[1],0)} séries · ≈ ${estMin(t)} min</span></div>
    <button class="rx-go" onclick="startFrom('${t.id}')">Lancer</button></div>
    <div class="rx-pc-ex">${t.ex.map(e=>`<span>${esc(e[0])}<em>×${e[1]}</em></span>`).join("")}</div>
    <div class="rx-pc-f">${mine?`<button onclick="editTpl('${t.id}')">Modifier</button><button class="bad" onclick="confirmBox('Supprimer ce programme ?','delTpl(\\'${t.id}\\')')">Supprimer</button>`:`<button onclick="dupTpl('${t.id}')">Copier et modifier</button>`}<button onclick="progAnalysisModal('${t.id}')">Analyse ›</button></div></div>`; }
function seance(){
  if(S.current) return workout();
  const tags=["Tous","Street","Défis","PPL","Full body","Upper / Lower","Cardio","Perso"], last=S.sessions[0];
  const list=progFilter==="Perso"?[]:BUILTIN.filter(b=>progFilter==="Tous"||b.tag===progFilter).slice().sort((a,b)=>progFilter==="Tous"?0:a.d-b.d);
  const groups={}; list.forEach(t=>(groups[t.tag]=groups[t.tag]||[]).push(t));
  // recommandation : le meilleur programme pas fait récemment
  const recent=new Set(S.sessions.slice(0,3).map(x=>x.name)), pool=[...S.templates,...BUILTIN].filter(t=>!recent.has(t.name));
  const rec=pool.map(t=>({t,sc:analyzeProgram(t.ex,t.ty||"fullbody").total+(S.templates.includes(t)?15:0)})).sort((a,b)=>b.sc-a.sc)[0];
  const rest=last?Math.floor((Date.now()-last.date)/864e5):null;
  return `<div class="rx">${header("Séance","Choisis ton programme ou improvise")}
  <section class="rx-voice rx-adv"><div class="rx-voice-h"><i></i><b>RAPHAËL</b><span>· analyse</span></div>
    <p>${last?`Dernière séance ${rest<=0?"aujourd'hui":rest===1?"hier":`il y a ${rest} jours`} : « ${esc(last.name)} ». `:"Aucune donnée d'entraînement. "}${rec?`Je propose « <b>${esc(rec.t.name)}</b> ».`:""}</p>
    ${rec?`<button class="rx-adv-b" onclick="startFrom('${rec.t.id}')">Lancer la proposition ›</button>`:""}</section>
  <section class="rx-acts">
    <button class="rx-main" onclick="startWorkout()"><span class="rx-shine"></span><b>Séance libre</b><small>Tu choisis tes exos</small></button>
    ${last?`<button class="rx-sec" onclick="repeatLast()"><b>Refaire</b><small>${esc(last.name)}</small></button>`:`<button class="rx-sec" onclick="newTpl()"><b>Créer</b><small>Ton programme</small></button>`}
  </section>
  <div class="rx-chips">${tags.map(g=>`<button class="${progFilter===g?"on":""}" onclick="progFilter='${g}';animateNext=true;render()">${g}</button>`).join("")}</div>
  ${(progFilter==="Tous"||progFilter==="Perso")?`<section><div class="rx-label"><span>Mes programmes</span><button class="rx-more" onclick="newTpl()">＋ Créer</button></div>${S.templates.map(t=>progRow(t,true)).join("")||`<p class="rx-empty">Crée le tien, copie un programme type, ou enregistre une séance depuis l'historique.</p>`}</section>`:""}
  ${Object.entries(groups).map(([g,l])=>`<section><div class="rx-label"><span>${g==="Street"?"Street workout":esc(g)}</span><span class="mut">${l.length}</span></div>${l.map(t=>progRow(t,false)).join("")}</section>`).join("")}</div>`; }
function workout(){
  const c=S.current, done=c.exercises.reduce((a,e)=>a+e.sets.filter(x=>x.done).length,0), total=c.exercises.reduce((a,e)=>a+e.sets.length,0), rest=S.profile.rest||90, f=total?done/total:0, C=2*Math.PI*44;
  const fi=c.exercises.findIndex(e=>e.sets.some(x=>!x.done));
  const ex=c.exercises.map((e,i)=>exBlock(e,i).replace('<div class="ex">',`<div class="ex rx-ex${i===fi?" focus":""}${e.sets.length&&e.sets.every(x=>x.done)?" fin":""}" style="--i:${i}"><span class="rx-ex-n">${String(i+1).padStart(2,"0")}</span>`)).join("");
  return `<div class="rx rx-wo">
  <div class="rx-hud">
    <div class="rx-hud-r"><svg viewBox="-50 -50 100 100"><circle r="44" class="bg"/><circle r="44" class="fg" stroke-dasharray="${(f*C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90)"/><circle r="48" class="tk"/></svg><div><b>${done}</b><small>/ ${total}</small></div></div>
    <div class="rx-hud-i"><h1 contenteditable="true" spellcheck="false" onblur="renameCur(this.innerText)" onkeydown="if(event.key==='Enter'){event.preventDefault();this.blur()}">${esc(c.name)}</h1>
      <button class="rx-date" onclick="pickWkDate()">${wkDateLbl()}</button>
      <div class="rx-hud-s"><div><b id="elapsed">${elapsed()}</b><span>durée</span></div><div><b>${vol(c)?fr(vol(c)):sessKm(c)?fr1(sessKm(c)):"—"}</b><span>${sessKm(c)&&!vol(c)?"km":"kg"}</span></div><div><b class="xp">+${fr(curXP())}</b><span>XP</span></div></div></div>
  </div>
  <button class="rx-end" onclick="finishWorkout()">Terminer la séance</button>
  <div class="rx-chips rx-rest"><span>Repos</span>${[30,45,60,90,120,180].map(x=>`<button class="${rest===x?"on":""}" onclick="setRest(${x})">${x<60?x+"s":x%60?Math.floor(x/60)+"m"+(x%60):(x/60)+"min"}</button>`).join("")}</div>
  ${ex||`<p class="rx-empty" style="text-align:center;padding:20px 0">Ajoute ton premier exercice.</p>`}
  <button class="rx-add" onclick="pickerTarget='workout';openPicker()">＋ Ajouter un exercice</button>
  <button class="rx-abort" onclick="confirmBox('Abandonner la séance ? Rien ne sera enregistré.','cancelWorkout()')">Abandonner</button></div>`; }
/* ------------------------------ PROGRÈS / NUTRITION / RÉGLAGES ------------------------------ */
function prog(){ const now=Date.now(), wk=weekBounds(), inW=(a,b)=>S.sessions.filter(x=>x.date>=a&&x.date<b);
  const cur=inW(wk.start,now+1), prev=inW(wk.start-7*864e5,wk.start), vC=cur.reduce((a,x)=>a+vol(x),0), vP=prev.reduce((a,x)=>a+vol(x),0), d=vP?Math.round((vC-vP)/vP*100):null;
  const pr30=S.sessions.filter(x=>x.date>now-30*864e5).reduce((a,x)=>a+(x.prs||0),0), n30=S.sessions.filter(x=>x.date>now-30*864e5).length;
  const ana=`<section class="rx-card rx-ana"><div class="rx-label"><span>Analyse</span><span class="mut">semaine en cours</span></div>
    <div class="rx-ana-g"><div><b>${fr(vC)}<small> kg</small></b><span>volume${d!=null?` <i class="${d>=0?"up":"dn"}">${d>=0?"+":""}${d} %</i>`:""}</span></div><div><b>${n30}</b><span>séances / 30 j</span></div><div><b>${pr30}</b><span>records / 30 j</span></div></div></section>`;
  return `<div class="rx rx-page">${viewProg().replace(/(<\/header>)/,"$1"+ana)}</div>`; }
function nutri(){ const c=calc();
  // analyse sur 7 jours : énergie par jour face à l'objectif, adhérence protéines
  const ds=Array.from({length:7},(_,i)=>{ const d=new Date(); d.setDate(d.getDate()-6+i); const k=todayKey(d), t=dayTotals(k); return {k,t,l:"LMMJVSD"[(d.getDay()+6)%7],now:k===nutDay}; });
  const logged=ds.filter(x=>x.t.kcal>0), avg=logged.length?logged.reduce((a,x)=>a+x.t.kcal,0)/logged.length:0, pAvg=logged.length?logged.reduce((a,x)=>a+x.t.p,0)/logged.length:0;
  const mx=Math.max(c?c.target*1.25:1,...ds.map(x=>x.t.kcal));
  const top=c?`<section class="rx-card rx-nw"><div class="rx-label"><span>Analyse · 7 jours</span><span class="mut">${logged.length}/7 jours notés</span></div>
    <div class="rx-nw-g"><div class="rx-nw-b"><i class="tg" style="bottom:${(c.target/mx*100).toFixed(1)}%"></i>${ds.map(x=>`<div class="${x.now?"now":""}${c&&x.t.kcal>c.target*1.08?" over":""}"><s style="height:${(x.t.kcal/mx*100).toFixed(1)}%"></s><span>${x.l}</span></div>`).join("")}</div>
    <div class="rx-nw-s"><div><b>${fr(Math.round(avg))}</b><span>kcal / jour</span></div><div><b>${c.prot?Math.round(pAvg/c.prot*100):0} %</b><span>protéines</span></div></div></div></section>`:"";
  return `<div class="rx rx-page">${viewNutri().replace(/(<\/header>)/,"$1"+top)}</div>`; }
function reglages(){ return `<div class="rx rx-page rx-set">${viewSettings()}</div>`; }

/* ------------------------------ RANGS : l'Arbre des compétences ------------------------------ */
// 5 domaines reliés au noyau ; chaque domaine porte ses compétences et une compétence ultime de domaine
const DOM=[
  {id:"haut",n:"Haut du corps",u:"Titan Primordial",a:-90,k:["pecs","epaules","dos","bras"],ic:"M-6,4 L0,-6 L6,4Z"},
  {id:"perf",n:"Performance",u:"Tempête Éternelle",a:-18,k:["tractions","pompes","cardio","skills"],ic:"M-2,-7 L3,-1 L-1,0 L2,7 L-4,-1 L0,-2Z"},
  {id:"bas",n:"Bas du corps",u:"Colosse Tellurique",a:54,k:["jambes","force"],ic:"M-6,6 L-2,-6 L2,-6 L6,6Z"},
  {id:"tronc",n:"Tronc",u:"Cœur Inébranlable",a:126,k:["abdos","core"],ic:"M-5,-6 L5,-6 L5,6 L-5,6Z M-5,0 L5,0"},
  {id:"vie",n:"Discipline",u:"Roi du Temps",a:198,k:["pas","regu"],ic:"M0,-6 A6,6 0 1 1 -.1,-6 M0,-3 L0,0 L3,2"}];
let rxPos={};
function domStat(d,r){ const xs=d.k.map(id=>r[id]).filter(Boolean), on=xs.filter(x=>x.step>=0); const avg=xs.reduce((a,x)=>a+Math.max(0,x.step+1),0)/(xs.length*24); const minT=xs.length&&on.length===xs.length?Math.min(...xs.map(x=>x.tier)):-1; return {on:on.length,n:xs.length,avg,minT,ult:minT>=6}; }
const segOf=cur=>`<div class="seg rx-seg" style="margin-bottom:14px">${[["moi","Compétences"],["defis","Épreuves"],["potes","Alliés"]].map(([k,l])=>`<button class="${cur===k?"on":""}" onclick="rangsSeg='${k}';animateNext=true;render()${k==="potes"?";loadPotes(true)":""}">${l}</button>`).join("")}</div>`;
function rangs(){
  if(rangsSeg==="defis") return defis();
  if(rangsSeg==="potes") return `<div class="rx">${header("Rangs")}${segOf("potes")}<div class="rx-potes">${viewPotes()}</div></div>`;
  const r=allRanks(), g=globalRank(r), cats=topCats(), byId=Object.fromEntries(cats.map(c=>[c.id,c]));
  const seg=segOf("moi");
  const gT=g.step>=0?TIERS[g.tier]:null, frac=g.step>=0&&g.step<TIERS.length*3-1?(g.avg-g.step):1;
  rxPos={}; let edges="", hubs="", nodes="", guide="";
  const P=(rr,a)=>{ const [x,y]=pol(rr,a); return [50+x,50+y]; };
  [14,23,32,41].forEach((rr,i)=>guide+=`<circle cx="50" cy="50" r="${rr}" class="gd${i%2?" d":""}"/>`);
  DOM.forEach((d,di)=>{ const [hx,hy]=P(23,d.a), st=domStat(d,r), lit=st.on>0; rxPos["g:"+d.id]={x:hx,y:hy,d};
    edges+=`<path class="e0${lit?" lit":""}" d="M50,50 Q${P(12,d.a+14).join(",")} ${hx.toFixed(2)},${hy.toFixed(2)}"/>`;
    hubs+=`<button class="rx-hub${lit?" on":""}${st.ult?" ult":""}" data-id="g:${d.id}" style="--x:${hx.toFixed(2)}%;--y:${hy.toFixed(2)}%;--p:${(st.avg*100).toFixed(1)};--i:${di}" onclick="rxZoom('g:${d.id}')"><svg viewBox="-12 -12 24 24"><circle r="10.5" class="hb"/><circle r="10.5" class="hp" pathLength="100" transform="rotate(-90)"/><path d="${d.ic}" class="hi"/></svg><b>${d.n}</b><small>${st.on}/${st.n}</small></button>`;
    const m=d.k.length; d.k.forEach((id,j)=>{ const c=byId[id]; if(!c) return; const a=d.a+(j-(m-1)/2)*(m>2?20:24), rr=m>2?(j%2?44:35.5):41, [x,y]=P(rr,a), xr=r[id], o=xr.step>=0, k=o?SK_CLS[skClass(xr.tier)]:null; rxPos[id]={x,y,c};
      edges+=`<path class="e1${o?" lit":""}" style="${o?`stroke:${k[1]}`:""}" d="M${hx.toFixed(2)},${hy.toFixed(2)} Q${P(33,(a+d.a)/2).join(",")} ${x.toFixed(2)},${y.toFixed(2)}"/>`;
      if(j<m-1){ const [x2,y2]=P(m>2?((j+1)%2?44:35.5):41,d.a+(j+1-(m-1)/2)*(m>2?20:24)); edges+=`<path class="e2" d="M${x.toFixed(2)},${y.toFixed(2)} Q${P(42,a+(m>2?10:12)).join(",")} ${x2.toFixed(2)},${y2.toFixed(2)}"/>`; }
      nodes+=`<button class="rx-node${o?" on":""}${o&&xr.tier>=6?" ult":""}" data-id="${id}" style="--x:${x.toFixed(2)}%;--y:${y.toFixed(2)}%;--k:${o?SG[id][0]:"#4a5a6a"};--i:${di*4+j}" onclick="rxZoom('${id}')"><span class="rx-em">${sig(id,o?xr.tier:-1,30)}</span><b>${esc(c.name)}</b><small>${o?esc(skName(id,xr.tier)):"Non acquise"}</small></button>`; }); });
  const book=cats.filter(c=>r[c.id].step>=0).sort((a,b)=>r[b.id].step-r[a.id].step).map(c=>{ const x=r[c.id], k=SK_CLS[skClass(x.tier)], Pr=rankProg(c,x);
    return `<button class="rx-row" style="--k:${SG[c.id][0]}" onclick="window.scrollTo({top:0,behavior:'smooth'});setTimeout(()=>rxZoom('${c.id}'),250)">${sig(c.id,x.tier,34,x.div)}<div><b>${esc(skName(c.id,x.tier))}</b><span>${k[0]} · ${esc(c.name)}</span></div><em>${DIVS[x.div]}</em><u><s style="width:${Pr.pct.toFixed(0)}%"></s></u></button>`; }).join("");
  const unseen=CATS.filter(c=>r[c.id].step>=0&&S.seen[c.id]===undefined);
  return `<div class="rx">${header("Rangs")}${seg}
  ${unseen.length?`<button class="rx-reveal" onclick="revealAll()"><i></i>Analyse en attente : révéler ${unseen.length} compétence${unseen.length>1?"s":""}</button>`:""}
  <section class="rx-net">
    <div class="rx-label"><span>Arbre des compétences</span><span class="mut">${g.n}/${cats.length} acquises</span></div>
    <div class="rx-sky" id="rxSky"><div class="rx-zoom" id="rxZoom">
      <svg class="rx-web" viewBox="0 0 100 100" preserveAspectRatio="none">${guide}${edges}</svg>
      <div class="rx-gcore">${core(gT?`<text y="-2" class="rx-tn" fill="${gT.c}">${esc(rankName(g.step))}</text><text y="18" class="rx-sc">${fr(g.power)} pts</text>`:`<text y="6" class="rx-tn" fill="#8aa6b8">Non classé</text>`,frac,gT?gT.c:"#8aa6b8")}</div>
      ${hubs}${nodes}</div>
      <div class="rx-legend">${SK_CLS.map(k=>`<span style="--k:${k[1]}">${k[0].replace("Compétence ","")}</span>`).join("")}</div>
      <div class="rx-panel" id="rxPanel"></div></div>
    <div class="rx-next">${g.step>=0&&g.step<TIERS.length*3-1?`Maîtrise globale <b>${Math.round(frac*100)} %</b> vers <b style="color:${TIERS[Math.floor((g.step+1)/3)].c}">${esc(rankName(g.step+1))}</b>`:""}</div>
  </section>
  ${synth(r,cats)}
  ${book?`<section><div class="rx-label"><span>Grimoire</span></div><div class="rx-book">${book}</div></section>`:""}
  ${typeof xpCard==="function"?xpCard(false):""}</div>`; }
function synth(r,cats){
  const cnt=[0,0,0,0]; let acq=0; cats.forEach(c=>{ const x=r[c.id]; if(x&&x.step>=0){ cnt[skClass(x.tier)]++; acq++; } });
  const cls=`<div class="rx-cls">${SK_CLS.map((k,i)=>`<div style="--k:${k[1]}"><b>${cnt[i]}</b><span>${k[0].replace("Compétence ","")}</span></div>`).join("")}<div style="--k:#5a6f80"><b>${cats.length-acq}</b><span>À acquérir</span></div></div>`;
  const doms=DOM.map(d=>{ const st=domStat(d,r); return `<button class="rx-dom" onclick="window.scrollTo({top:0,behavior:'smooth'});setTimeout(()=>rxZoom('g:${d.id}'),250)"><svg viewBox="-12 -12 24 24"><path d="${d.ic}"/></svg><div><b>${d.n}</b><u><s style="width:${(st.avg*100).toFixed(0)}%"></s></u></div><em>${Math.round(st.avg*100)} %</em></button>`; }).join("");
  const near=cats.map(c=>{ const x=r[c.id]; if(!x||x.step<0) return null; const P=rankProg(c,x); return P.nx==null?null:{c,x,P}; }).filter(Boolean).sort((a,b)=>b.P.pct-a.P.pct).slice(0,3)
    .map(({c,x,P})=>{ const ev=Math.floor(P.nx/3)>x.tier; return `<button class="rx-near" style="--k:${SG[c.id][0]}" onclick="window.scrollTo({top:0,behavior:'smooth'});setTimeout(()=>rxZoom('${c.id}'),250)">${sig(c.id,x.tier,38,x.div)}<div><b>${esc(skName(c.id,x.tier))}</b><span>${ev?`évolue en « ${esc(skName(c.id,Math.floor(P.nx/3)))} »`:`maîtrise ${DIVS[P.nx%3]}`}</span></div><em>${Math.round(P.pct)} %</em></button>`; }).join("");
  return `<section class="rx-card"><div class="rx-label"><span>Synthèse</span><span class="mut">par classe</span></div>${cls}</section>
  <section class="rx-card"><div class="rx-label"><span>Domaines</span><span class="mut">maîtrise moyenne</span></div>${doms}</section>
  ${near?`<section class="rx-card"><div class="rx-label"><span>Évolutions imminentes</span></div>${near}</section>`:""}`; }
/* ------------------------------ ÉPREUVES (défis) ------------------------------ */
function defis(){
  S.defSeen=S.defSeen||{};
  const st=DEFIS.map(D=>({D,s:defiState(D)})), got=st.reduce((a,x)=>a+x.s.l,0), max=DEFIS.length*3;
  if(defiChanges().length) afterRender.push(()=>setTimeout(()=>{ const L=$("#rkLayer"); if(rkQueue.length||(L&&L.innerHTML.trim())) return; const p=defiChanges(); if(p.length) playRanks(p); },350));
  const open=st.filter(x=>x.s.nx!=null&&!(x.D.secret&&!x.s.l)).sort((a,b)=>(b.s.pct+(b.D.ex?8:0))-(a.s.pct+(a.D.ex?8:0)));
  const F=open[0], owned=st.filter(x=>x.s.l>0).sort((a,b)=>b.s.l-a.s.l);
  const lvd=l=>[1,2,3].map(i=>`<i class="${l>=i?"on g"+i:""}"></i>`).join("");
  const C=2*Math.PI*46;
  const hero=F?`<section class="rx-trial" style="--h:${F.D.h}">
      <div class="rx-label"><span>Prochaine épreuve</span><span class="mut">${DEF_LVN[F.s.l]}</span></div>
      <div class="rx-trial-s"><svg viewBox="-50 -50 100 100" class="rx-trial-r"><circle r="46" class="bg"/><circle r="46" class="fg" stroke-dasharray="${(F.s.pct/100*C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90)"/><circle r="49" class="tk"/></svg>
        <div class="rx-trial-o">${relic(F.D,Math.min(3,F.s.l+1),132,{ghost:true})}</div><b class="rx-trial-p">${Math.round(F.s.pct)} %</b></div>
      <h2>${esc(F.D.n())}</h2><p class="rx-trial-a">《Annonce》 ${esc(defiRem(F.D,F.s))}.</p><p class="rx-trial-t">${esc(F.D.tag)}</p>
      <button class="rx-main" onclick="${F.D.ex?`defiGo('${F.D.id}')`:"go('seance')"}"><span class="rx-shine"></span><b>${F.D.ex?"Relever l'épreuve":"Lancer une séance"}</b><small>${F.D.ex?esc(F.D.ex):"Chaque série compte"}</small></button></section>`
    :`<section class="rx-trial" style="--h:45"><h2>Toutes les épreuves sont accomplies</h2><p class="rx-trial-t">Il ne reste rien à analyser.</p></section>`;
  const shelf=owned.length?`<div class="rx-titles">${owned.map(({D,s})=>`<button style="--h:${D.h}" onclick="defiDetail('${D.id}')">${relic(D,s.l,64,{small:true})}<b>${esc(D.n())}</b><span class="rx-lv">${lvd(s.l)}</span></button>`).join("")}</div>`:`<p class="rx-empty">Aucun titre pour l'instant. Le premier est le plus dur à obtenir.</p>`;
  const list=st.filter(x=>x.s.l<3).sort((a,b)=>(a.D.secret&&!a.s.l)-(b.D.secret&&!b.s.l)||b.s.pct-a.s.pct).map(({D,s})=>D.secret&&!s.l
    ?`<div class="rx-q secret"><span class="rx-q-i">?</span><div><b>Épreuve scellée</b><span>Conditions inconnues. Continue à t'entraîner.</span></div></div>`
    :`<button class="rx-q" style="--h:${D.h}" onclick="defiDetail('${D.id}')"><span class="rx-q-i">${relic(D,s.l,44,{small:true})}</span><div><b>${esc(D.n())}</b><span>${esc(defiRem(D,s))}</span><u><s style="width:${s.pct}%"></s></u></div><span class="rx-lv">${lvd(s.l)}</span></button>`).join("");
  return `<div class="rx">${header("Rangs")}${segOf("defis")}${hero}
  <div class="rx-wk">${weeklyCard()}</div>
  <section class="rx-card"><div class="rx-label"><span>Titres</span><span class="mut">${got} / ${max} niveaux</span></div><div class="rx-ticks">${st.flatMap(x=>[1,2,3].map(i=>`<i class="${x.s.l>=i?"g"+i:""}"></i>`)).join("")}</div>${shelf}</section>
  <section><div class="rx-label"><span>Épreuves en cours</span><span class="mut">${st.filter(x=>x.s.l<3).length}</span></div>${list}</section></div>`; }
function domPanel(d){ const r=allRanks(), st=domStat(d,r);
  const rows=d.k.map(id=>{ const c=CATS.find(k=>k.id===id), x=r[id], o=x&&x.step>=0, k=o?SK_CLS[skClass(x.tier)]:["","#5a6f80"]; return `<button class="rx-pr" style="--k:${k[1]}" onclick="rxZoom('${id}')"><b>${esc(c.name)}</b><span>${o?esc(skName(id,x.tier)):"Non acquise"}</span><em>${o?DIVS[x.div]:"—"}</em></button>`; }).join("");
  return `<div class="rx-p-k">Domaine · ${st.on}/${st.n} compétences</div><div class="rx-p-n">${esc(d.n)}</div>${rows}
   <div class="rx-ultd ${st.ult?"on":""}"><small>Compétence ultime de domaine</small><b>« ${esc(d.u)} »</b><span>${st.ult?"Éveillée":`S'éveille quand toutes ses compétences sont ultimes · maîtrise ${Math.round(st.avg*100)} %`}</span></div>`; }
window.rxZoom=function(id){ const p=rxPos[id], z=document.getElementById("rxZoom"), pan=document.getElementById("rxPanel"), sky=document.getElementById("rxSky"); if(!p||!z) return;
  const hub=id.startsWith("g:"), sc=hub?1.7:2.2;
  z.style.transform=`scale(${sc}) translate(${(50-p.x).toFixed(2)}%,${(50-p.y-14).toFixed(2)}%)`; sky.classList.add("zoomed");
  z.querySelectorAll(".rx-node,.rx-hub").forEach(n=>n.classList.toggle("sel",n.dataset.id===id||(hub&&p.d.k.includes(n.dataset.id))));
  if(hub){ pan.style.setProperty("--k","#ffd77a"); pan.innerHTML=`<button class="rx-x" onclick="rxUnzoom()">✕</button>${domPanel(p.d)}`; requestAnimationFrame(()=>pan.classList.add("on")); haptic(8); return; }
  const c=p.c, x=allRanks()[id], o=x.step>=0, P=o?rankProg(c,x):null, k=o?SK_CLS[skClass(x.tier)]:["Non acquise","#6f8ea4"];
  const nxt=o&&P.nx!=null&&Math.floor(P.nx/3)>x.tier?skName(id,Math.floor(P.nx/3)):null;
  const subs=c.composite?c.composite.map(sid=>{ const sc2=CATS.find(k=>k.id===sid), sx=allRanks()[sid]; return `<span>${esc(sc2.name)} · ${sx?esc(skRank(sid,sx.step)):"—"}</span>`; }).join(""):(c.src||[]).slice(0,4).map(s=>`<span>${esc(s[0])}</span>`).join("");
  const chain=SK[id].map((nm,i)=>`<i class="${o&&x.tier>=i?"on":""}" style="--c:${SK_CLS[skClass(i)][1]}"></i>`).join("");
  pan.style.setProperty("--k",SG[id]?SG[id][0]:k[1]);
  pan.innerHTML=`<button class="rx-x" onclick="rxUnzoom()">✕</button><div class="rx-p-k">${k[0]} · ${esc(c.name)}</div>
    <div class="rx-p-hd">${sig(id,o?x.tier:-1,54,o?x.div:null)}<div class="rx-p-n">${o?`« ${esc(skName(id,x.tier))} »`:"Compétence non acquise"}</div></div><div class="rx-chain">${chain}</div>
    ${o?`<div class="rx-p-g"><div><small>Maîtrise</small><b>${DIVS[x.div]} / III</b></div><div><small>Record</small><b>${c.special==="steps"?fr(x.score):fr1(x.score)} <i>${esc(c.unit)}</i></b></div><div><small>Prochain</small><b>${P.nx!=null?(Math.floor(P.nx/3)>x.tier?"Évolution":DIVS[P.nx%3]):"Max"}</b></div></div>
      <u class="rx-p-bar"><s style="width:${P.pct.toFixed(0)}%"></s></u><div class="rx-p-t">${P.nx==null?"Maîtrise absolue":`${Math.round(P.pct)} % · ${esc(rankRem(c,x,P))}`}${nxt?`<br>Évolution : <b>« ${esc(nxt)} »</b>`:""}</div>`:`<div class="rx-p-t">${esc(c.desc||"")}</div>`}
    ${subs?`<div class="rx-p-ex">${subs}</div>`:""}<button class="rx-p-btn" onclick="rankDetail('${id}')">Tous les paliers ›</button>`;
  requestAnimationFrame(()=>pan.classList.add("on")); haptic(8); };
window.rxUnzoom=function(){ const z=document.getElementById("rxZoom"), pan=document.getElementById("rxPanel"), sky=document.getElementById("rxSky"); if(!z) return;
  z.style.transform=""; sky.classList.remove("zoomed"); pan.classList.remove("on"); z.querySelectorAll(".sel").forEach(n=>n.classList.remove("sel")); };

window.RPV={home,rangs,install,seance,prog,nutri,reglages};
if(typeof render==="function"){ install(); render(); }
})();
