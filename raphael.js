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

/* ------------------------------ RANGS : le Réseau des compétences ------------------------------ */
let rxPos={};
function rangs(){
  const r=allRanks(), g=globalRank(r), cats=topCats(), n=cats.length;
  const seg=`<div class="seg" style="margin-bottom:14px"><button class="on" onclick="rangsSeg='moi';animateNext=true;render()">Mes rangs</button><button onclick="rangsSeg='defis';animateNext=true;render()">Défis</button><button onclick="rangsSeg='potes';animateNext=true;render();loadPotes(true)">Potes</button></div>`;
  const gT=g.step>=0?TIERS[g.tier]:null, frac=g.step>=0&&g.step<TIERS.length*3-1?(g.avg-g.step):1;
  rxPos={}; const pos=cats.map((c,i)=>{ const [x,y]=pol(39,-90+i*360/n); const p={c,x:50+x,y:50+y}; rxPos[c.id]=p; return p; });
  const on=p=>r[p.c.id].step>=0;
  const lines=pos.map((p,i)=>{ const q=pos[(i+1)%n]; return `<line class="rim${on(p)&&on(q)?" lit":""}" x1="${p.x.toFixed(2)}" y1="${p.y.toFixed(2)}" x2="${q.x.toFixed(2)}" y2="${q.y.toFixed(2)}"/>`; }).join("")
    +pos.filter(on).map(p=>`<line class="spoke" style="stroke:${SK_CLS[skClass(r[p.c.id].tier)][1]}" x1="50" y1="50" x2="${p.x.toFixed(2)}" y2="${p.y.toFixed(2)}"/>`).join("");
  const nodes=pos.map((p,i)=>{ const x=r[p.c.id], o=x.step>=0, k=o?SK_CLS[skClass(x.tier)]:null;
    return `<button class="rx-node ${o?"on":""}" data-id="${p.c.id}" style="--x:${p.x.toFixed(2)}%;--y:${p.y.toFixed(2)}%;--k:${o?k[1]:"#4a5a6a"};--i:${i}" onclick="rxZoom('${p.c.id}')">
      <span class="rx-em">${o?emblem(x.tier,30,false,x.div):""}</span><b>${esc(p.c.name)}</b><small>${o?esc(skName(p.c.id,x.tier)):"Non acquise"}</small></button>`; }).join("");
  const book=cats.filter(c=>r[c.id].step>=0).sort((a,b)=>r[b.id].step-r[a.id].step).map(c=>{ const x=r[c.id], k=SK_CLS[skClass(x.tier)], P=rankProg(c,x);
    return `<button class="rx-row" style="--k:${k[1]}" onclick="rxZoom('${c.id}');window.scrollTo({top:0,behavior:'smooth'})"><i></i><div><b>${esc(skName(c.id,x.tier))}</b><span>${k[0]} · ${esc(c.name)}</span></div><em>${esc(rankName(x.step))}</em><u><s style="width:${P.pct.toFixed(0)}%"></s></u></button>`; }).join("");
  return `<div class="rx">${header("Rangs")}${seg}
  <section class="rx-net">
    <div class="rx-label"><span>Réseau des compétences</span><span class="mut">${g.n}/${n} acquises</span></div>
    <div class="rx-sky" id="rxSky"><div class="rx-zoom" id="rxZoom">
      <svg class="rx-web" viewBox="0 0 100 100" preserveAspectRatio="none">${lines}</svg>
      <div class="rx-gcore">${core(gT?`<text y="-2" class="rx-tn" fill="${gT.c}">${esc(rankName(g.step))}</text><text y="18" class="rx-sc">${fr(g.power)} pts</text>`:`<text y="6" class="rx-tn" fill="#8aa6b8">Non classé</text>`,frac,gT?gT.c:"#8aa6b8")}</div>
      ${nodes}</div>
      <div class="rx-panel" id="rxPanel"></div></div>
    <div class="rx-next">${g.step>=0&&g.step<TIERS.length*3-1?`Maîtrise globale : <b>${Math.round(frac*100)} %</b> vers <b style="color:${TIERS[Math.floor((g.step+1)/3)].c}">${esc(rankName(g.step+1))}</b>`:""} · touche une compétence</div>
  </section>
  ${book?`<section><div class="rx-label"><span>Grimoire</span></div><div class="rx-book">${book}</div></section>`:""}
  ${typeof xpCard==="function"?xpCard(false):""}</div>`; }
// zoom sur une compétence du réseau + fiche de détail
window.rxZoom=function(id){ const p=rxPos[id], z=document.getElementById("rxZoom"), pan=document.getElementById("rxPanel"), sky=document.getElementById("rxSky"); if(!p||!z) return;
  const c=CATS.find(k=>k.id===id), x=allRanks()[id], o=x.step>=0, P=o?rankProg(c,x):null, k=o?SK_CLS[skClass(x.tier)]:["Non acquise","#6f8ea4"];
  const nxt=o&&P.nx!=null&&skClass(Math.floor(P.nx/3))>skClass(x.tier)?skName(id,Math.floor(P.nx/3)):null;
  z.style.transform=`scale(2.1) translate(${(50-p.x).toFixed(2)}%,${(50-p.y-12).toFixed(2)}%)`; sky.classList.add("zoomed");
  z.querySelectorAll(".rx-node").forEach(n=>n.classList.toggle("sel",n.dataset.id===id));
  const ex=(c.src||[]).slice(0,4).map(s=>`<span>${esc(s[0])}</span>`).join("");
  pan.style.setProperty("--k",k[1]);
  pan.innerHTML=`<button class="rx-x" onclick="rxUnzoom()">✕</button><div class="rx-p-k">${k[0]} · ${esc(c.name)}</div>
    <div class="rx-p-n">${o?`« ${esc(skName(id,x.tier))} »`:"Compétence non acquise"}</div>
    ${o?`<div class="rx-p-g"><div><small>Rang</small><b>${esc(rankName(x.step))}</b></div><div><small>Record</small><b>${c.special==="steps"?fr(x.score):fr1(x.score)} <i>${esc(c.unit)}</i></b></div><div><small>Prochain</small><b>${P.nx!=null?esc(rankName(P.nx)):"Max"}</b></div></div>
      <u class="rx-p-bar"><s style="width:${P.pct.toFixed(0)}%"></s></u><div class="rx-p-t">${P.nx==null?"Maîtrise absolue":`${Math.round(P.pct)} % · ${esc(rankRem(c,x,P))}`}${nxt?`<br>Prochaine évolution : <b>« ${esc(nxt)} »</b>`:""}</div>`:`<div class="rx-p-t">${esc(c.desc||"")}</div>`}
    ${ex?`<div class="rx-p-ex">${ex}</div>`:""}<button class="rx-p-btn" onclick="rankDetail('${id}')">Tous les paliers ›</button>`;
  requestAnimationFrame(()=>pan.classList.add("on")); haptic(8); };
window.rxUnzoom=function(){ const z=document.getElementById("rxZoom"), pan=document.getElementById("rxPanel"), sky=document.getElementById("rxSky"); if(!z) return;
  z.style.transform=""; sky.classList.remove("zoomed"); pan.classList.remove("on"); z.querySelectorAll(".rx-node.sel").forEach(n=>n.classList.remove("sel")); };

window.RPV={home,rangs};
if(typeof render==="function") render();
})();
