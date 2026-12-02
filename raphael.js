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


/* ---------- Compétences : chaque catégorie possède sa compétence, qui évolue avec le rang ---------- */
const SK_CLS=[["Compétence commune","#9fb3c8"],["Compétence extra","#6fd3ff"],["Compétence unique","#c99bff"],["Compétence ultime","#ffd77a"]];
const SK={
  bras:["Bras renforcés","Membres d'acier","Forge du Titan","Belzébuth, Seigneur des Bras"],
  biceps:["Traction simple","Flexion renforcée","Poigne du Colosse","Atlas, Seigneur de la Force"],
  triceps:["Extension","Poussée renforcée","Piston d'acier","Héphaïstos, Seigneur du Marteau"],
  avantbras:["Prise ferme","Poigne de fer","Étau implacable","Gungnir, Seigneur de la Prise"],
  pecs:["Poussée","Poussée renforcée","Bouclier d'acier","Aegis, Seigneur du Rempart"],
  epaules:["Soutien","Épaules d'airain","Porteur du ciel","Uriel, Seigneur des Cieux"],
  dos:["Tirage","Ailes dorsales","Envergure du Dragon","Veldora, Seigneur de la Tempête"],
  jambes:["Appui","Jambes de granit","Pas du Géant","Gaïa, Seigneur de la Terre"],
  force:["Soulevé","Force brute","Briseur de limites","Raphaël, Seigneur de la Puissance"],
  tractions:["Ascension","Escalade éclair","Envol vertical","Michaël, Seigneur de l'Ascension"],
  pompes:["Endurance","Souffle tenace","Moteur infatigable","Ouroboros, Seigneur de l'Éternité"],
  abdos:["Gainage du centre","Noyau d'acier","Armure abdominale","Bastion, Seigneur du Noyau"],
  core:["Stabilité","Équilibre parfait","Immobilité absolue","Atlas, Seigneur de l'Équilibre"],
  cardio:["Course","Accélération","Pensée accélérée","Hermès, Seigneur de la Vitesse"],
  skills:["Agilité","Acrobatie","Maîtrise du corps","Raphaël, Seigneur de la Sagesse"],
  pas:["Marche","Pas infatigable","Vagabond éternel","Odyssée, Seigneur des Chemins"],
  regu:["Discipline","Volonté de fer","Résolution absolue","Chronos, Seigneur du Temps"]};
const skClass=t=>t>=6?3:t>=4?2:t>=2?1:0;
const skName=(id,t)=>(SK[id]||["Compétence","Compétence avancée","Compétence unique","Compétence ultime"])[skClass(t)];
window.RPSK=(id,step)=>step<0?null:{n:skName(id,Math.floor(step/3)),k:SK_CLS[skClass(Math.floor(step/3))]};

/* ------------------------------ ACCUEIL : le Noyau ------------------------------ */
function home(){
  const T=todayScore(), G=gaugeOf(T.sc), g=globalRank(allRanks()), lv=levelOf(computeXP().total), d=dayTotals(todayKey());
  const steps=num((S.steps||{})[todayKey()]), h=new Date().getHours();
  const hello=(S.settings.greet||"").trim()||(h<6?"Encore debout":h<12?"Bonjour":h<18?"Salut":"Bonsoir")+(S.settings.name?" "+S.settings.name:"");
  const sats=[
    ["Séances",T.nS,"go('seance')"],["Séries",T.sets,"go('seance')"],["kcal",fr(Math.round(d.kcal)),"go('nutri')"],
    ["Pas",fr(steps),"stepsBox()"],["Niveau",lv.L,"go('rangs')"],["Rang",g.step>=0?rankName(g.step):"—","go('rangs')"]];
  const satHtml=sats.map(([k,v,on],i)=>{ const a=-90+i*60+30, [x,y]=pol(41,a); return `<button class="rx-sat" style="--x:${x}%;--y:${(y*1.02).toFixed(1)}%;--i:${i}" onclick="${on}"><b>${esc(String(v))}</b><span>${k}</span></button>`; }).join("");
  const links=sats.map((_,i)=>{ const [x,y]=pol(41,-90+i*60+30); return `<line x1="50%" y1="50%" x2="${50+x}%" y2="${50+y*1.02}%"/>`; }).join("");
  const pulses=sats.map((_,i)=>{ const [x,y]=pol(41,-90+i*60+30); return `<i style="--x:${x}%;--y:${(y*1.02).toFixed(1)}%;animation-delay:-${(i*.7).toFixed(1)}s"></i>`; }).join("");
  // semaine : 7 losanges
  const wb=weekBounds(), days=Array.from({length:7},(_,i)=>{ const t=wb.start+i*864e5, k=todayKey(new Date(t)), on=S.sessions.some(s=>todayKey(new Date(s.date))===k), now=k===todayKey(); return `<div class="rx-day ${on?"on":""} ${now?"now":""}" style="--i:${i}"><i></i><span>${"LMMJVSD"[i]}</span></div>`; }).join("");
  const line=rpLine("home")||"Je suis à ton écoute.";
  const last=S.sessions[0];
  return `<div class="rx">
  ${header(esc(hello))}
  <section class="rx-nucleus" style="--gc:${G.g.c}">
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
  <section class="rx-acts">
    <button class="rx-main" onclick="${S.current?"go('seance')":"startWorkout()"}"><span class="rx-shine"></span><b>${S.current?"Reprendre la séance":"Lancer une séance"}</b><small>${S.current?esc(S.current.name):"L'analyse commence dès la première série"}</small></button>
    ${last&&!S.current?`<button class="rx-sec" onclick="cloneFrom(S.sessions[0]);go('seance')"><b>Refaire</b><small>${esc(last.name)}</small></button>`:""}
  </section>
  <section class="rx-week"><div class="rx-label"><span>Cette semaine</span><span class="mut">${S.sessions.filter(s=>s.date>=wb.start).length} séance(s)</span></div><div class="rx-days">${days}</div></section>
  <section class="rx-xp" onclick="go('rangs')"><div class="rx-label"><span>Niveau ${lv.L}</span><span class="mut">${fr(lv.into)} / ${fr(lv.need)} XP</span></div><div class="rx-stream"><i style="width:${(lv.into/lv.need*100).toFixed(1)}%"></i></div></section>
  </div>`; }

/* ------------------------------ RANGS : l'Arbre des compétences ------------------------------ */
// 5 domaines reliés au noyau ; chaque domaine porte ses compétences et une compétence ultime de domaine
const DOM=[
  {id:"haut",n:"Haut du corps",u:"Aegis, Seigneur du Rempart",a:-90,k:["pecs","epaules","dos","bras"],ic:"M-6,4 L0,-6 L6,4Z"},
  {id:"perf",n:"Performance",u:"Hermès, Seigneur de la Tempête",a:-18,k:["tractions","pompes","cardio","skills"],ic:"M-2,-7 L3,-1 L-1,0 L2,7 L-4,-1 L0,-2Z"},
  {id:"bas",n:"Bas du corps",u:"Gaïa, Seigneur de la Terre",a:54,k:["jambes","force"],ic:"M-6,6 L-2,-6 L2,-6 L6,6Z"},
  {id:"tronc",n:"Tronc",u:"Bastion, Seigneur du Noyau",a:126,k:["abdos","core"],ic:"M-5,-6 L5,-6 L5,6 L-5,6Z M-5,0 L5,0"},
  {id:"vie",n:"Discipline",u:"Chronos, Seigneur du Temps",a:198,k:["pas","regu"],ic:"M0,-6 A6,6 0 1 1 -.1,-6 M0,-3 L0,0 L3,2"}];
let rxPos={};
function domStat(d,r){ const xs=d.k.map(id=>r[id]).filter(Boolean), on=xs.filter(x=>x.step>=0); const avg=xs.reduce((a,x)=>a+Math.max(0,x.step+1),0)/(xs.length*24); const minT=xs.length&&on.length===xs.length?Math.min(...xs.map(x=>x.tier)):-1; return {on:on.length,n:xs.length,avg,minT,ult:minT>=6}; }
function rangs(){
  const r=allRanks(), g=globalRank(r), cats=topCats(), byId=Object.fromEntries(cats.map(c=>[c.id,c]));
  const seg=`<div class="seg" style="margin-bottom:14px"><button class="on" onclick="rangsSeg='moi';animateNext=true;render()">Mes rangs</button><button onclick="rangsSeg='defis';animateNext=true;render()">Défis</button><button onclick="rangsSeg='potes';animateNext=true;render();loadPotes(true)">Potes</button></div>`;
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
      nodes+=`<button class="rx-node${o?" on":""}${o&&xr.tier>=6?" ult":""}" data-id="${id}" style="--x:${x.toFixed(2)}%;--y:${y.toFixed(2)}%;--k:${o?k[1]:"#4a5a6a"};--i:${di*4+j}" onclick="rxZoom('${id}')"><span class="rx-em">${o?emblem(xr.tier,28,false,xr.div):""}</span><b>${esc(c.name)}</b><small>${o?esc(skName(id,xr.tier)):"Non acquise"}</small></button>`; }); });
  const book=cats.filter(c=>r[c.id].step>=0).sort((a,b)=>r[b.id].step-r[a.id].step).map(c=>{ const x=r[c.id], k=SK_CLS[skClass(x.tier)], Pr=rankProg(c,x);
    return `<button class="rx-row" style="--k:${k[1]}" onclick="window.scrollTo({top:0,behavior:'smooth'});setTimeout(()=>rxZoom('${c.id}'),250)"><i></i><div><b>${esc(skName(c.id,x.tier))}</b><span>${k[0]} · ${esc(c.name)}</span></div><em>${esc(rankName(x.step))}</em><u><s style="width:${Pr.pct.toFixed(0)}%"></s></u></button>`; }).join("");
  return `<div class="rx">${header("Rangs")}${seg}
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
  ${book?`<section><div class="rx-label"><span>Grimoire</span></div><div class="rx-book">${book}</div></section>`:""}
  ${typeof xpCard==="function"?xpCard(false):""}</div>`; }
function domPanel(d){ const r=allRanks(), st=domStat(d,r);
  const rows=d.k.map(id=>{ const c=CATS.find(k=>k.id===id), x=r[id], o=x&&x.step>=0, k=o?SK_CLS[skClass(x.tier)]:["","#5a6f80"]; return `<button class="rx-pr" style="--k:${k[1]}" onclick="rxZoom('${id}')"><b>${esc(c.name)}</b><span>${o?esc(skName(id,x.tier)):"Non acquise"}</span><em>${o?esc(rankName(x.step)):"—"}</em></button>`; }).join("");
  return `<div class="rx-p-k">Domaine · ${st.on}/${st.n} compétences</div><div class="rx-p-n">${esc(d.n)}</div>${rows}
   <div class="rx-ultd ${st.ult?"on":""}"><small>Compétence ultime de domaine</small><b>« ${esc(d.u)} »</b><span>${st.ult?"Éveillée":`S'éveille quand toutes ses compétences sont ultimes · maîtrise ${Math.round(st.avg*100)} %`}</span></div>`; }
window.rxZoom=function(id){ const p=rxPos[id], z=document.getElementById("rxZoom"), pan=document.getElementById("rxPanel"), sky=document.getElementById("rxSky"); if(!p||!z) return;
  const hub=id.startsWith("g:"), sc=hub?1.7:2.2;
  z.style.transform=`scale(${sc}) translate(${(50-p.x).toFixed(2)}%,${(50-p.y-14).toFixed(2)}%)`; sky.classList.add("zoomed");
  z.querySelectorAll(".rx-node,.rx-hub").forEach(n=>n.classList.toggle("sel",n.dataset.id===id||(hub&&p.d.k.includes(n.dataset.id))));
  if(hub){ pan.style.setProperty("--k","#ffd77a"); pan.innerHTML=`<button class="rx-x" onclick="rxUnzoom()">✕</button>${domPanel(p.d)}`; requestAnimationFrame(()=>pan.classList.add("on")); haptic(8); return; }
  const c=p.c, x=allRanks()[id], o=x.step>=0, P=o?rankProg(c,x):null, k=o?SK_CLS[skClass(x.tier)]:["Non acquise","#6f8ea4"];
  const nxt=o&&P.nx!=null&&skClass(Math.floor(P.nx/3))>skClass(x.tier)?skName(id,Math.floor(P.nx/3)):null;
  const subs=c.composite?c.composite.map(sid=>{ const sc2=CATS.find(k=>k.id===sid), sx=allRanks()[sid]; return `<span>${esc(sc2.name)} · ${sx&&sx.step>=0?esc(rankName(sx.step)):"—"}</span>`; }).join(""):(c.src||[]).slice(0,4).map(s=>`<span>${esc(s[0])}</span>`).join("");
  const chain=[0,1,2,3].map(i=>`<i class="${o&&skClass(x.tier)>=i?"on":""}" style="--c:${SK_CLS[i][1]}" title="${esc(SK[id]?SK[id][i]:"")}"></i>`).join("");
  pan.style.setProperty("--k",k[1]);
  pan.innerHTML=`<button class="rx-x" onclick="rxUnzoom()">✕</button><div class="rx-p-k">${k[0]} · ${esc(c.name)}</div>
    <div class="rx-p-n">${o?`« ${esc(skName(id,x.tier))} »`:"Compétence non acquise"}</div><div class="rx-chain">${chain}</div>
    ${o?`<div class="rx-p-g"><div><small>Rang</small><b>${esc(rankName(x.step))}</b></div><div><small>Record</small><b>${c.special==="steps"?fr(x.score):fr1(x.score)} <i>${esc(c.unit)}</i></b></div><div><small>Prochain</small><b>${P.nx!=null?esc(rankName(P.nx)):"Max"}</b></div></div>
      <u class="rx-p-bar"><s style="width:${P.pct.toFixed(0)}%"></s></u><div class="rx-p-t">${P.nx==null?"Maîtrise absolue":`${Math.round(P.pct)} % · ${esc(rankRem(c,x,P))}`}${nxt?`<br>Évolution : <b>« ${esc(nxt)} »</b>`:""}</div>`:`<div class="rx-p-t">${esc(c.desc||"")}</div>`}
    ${subs?`<div class="rx-p-ex">${subs}</div>`:""}<button class="rx-p-btn" onclick="rankDetail('${id}')">Tous les paliers ›</button>`;
  requestAnimationFrame(()=>pan.classList.add("on")); haptic(8); };
window.rxUnzoom=function(){ const z=document.getElementById("rxZoom"), pan=document.getElementById("rxPanel"), sky=document.getElementById("rxSky"); if(!z) return;
  z.style.transform=""; sky.classList.remove("zoomed"); pan.classList.remove("on"); z.querySelectorAll(".sel").forEach(n=>n.classList.remove("sel")); };

window.RPV={home,rangs};
if(typeof render==="function") render();
})();
