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

/* ------------------------------ RANGS : la Constellation ------------------------------ */
function rangs(){
  const r=allRanks(), g=globalRank(r), cats=topCats(), n=cats.length;
  const seg=`<div class="seg" style="margin-bottom:14px"><button class="on" onclick="rangsSeg='moi';animateNext=true;render()">Mes rangs</button><button onclick="rangsSeg='defis';animateNext=true;render()">Défis</button><button onclick="rangsSeg='potes';animateNext=true;render();loadPotes(true)">Potes</button></div>`;
  const gT=g.step>=0?TIERS[g.tier]:null, frac=g.step>=0&&g.step<TIERS.length*3-1?(g.avg-g.step):1;
  const pos=cats.map((c,i)=>{ const ring=i%2?33:44, a=-90+i*360/n+(i%2?8:0); const [x,y]=pol(ring,a); return {c,x:50+x,y:50+y*1.08}; });
  const lines=pos.map(p=>{ const x=r[p.c.id]; return `<line class="${x.step>=0?"on":""}" x1="50%" y1="50%" x2="${p.x.toFixed(1)}%" y2="${p.y.toFixed(1)}%" style="${x.step>=0?`stroke:${TIERS[x.tier].c}`:""}"/>`; }).join("")
    +pos.map((p,i)=>{ const q=pos[(i+2)%n]; return `<line class="w" x1="${p.x.toFixed(1)}%" y1="${p.y.toFixed(1)}%" x2="${q.x.toFixed(1)}%" y2="${q.y.toFixed(1)}%"/>`; }).join("");
  const stars=pos.map((p,i)=>{ const x=r[p.c.id], on=x.step>=0, T=on?TIERS[x.tier]:null;
    return `<button class="rx-star ${on?"on":""}" style="--x:${p.x.toFixed(1)}%;--y:${p.y.toFixed(1)}%;--i:${i};--c:${on?T.c:"#5a6a7a"}" onclick="rankDetail('${p.c.id}')">
      <span class="rx-em">${on?emblem(x.tier,34,false,x.div):`<i class="rx-dot"></i>`}</span><b>${esc(p.c.name)}</b><small>${on?esc(rankName(x.step)):"—"}</small></button>`; }).join("");
  const pul=pos.filter(p=>r[p.c.id].step>=0).map((p,i)=>`<i style="--x:${(p.x-50).toFixed(1)}%;--y:${(p.y-50).toFixed(1)}%;--c:${TIERS[r[p.c.id].tier].c};animation-delay:-${(i*.55).toFixed(2)}s"></i>`).join("");
  const next=CATS.filter(c=>!c.composite&&!c.special&&r[c.id].has).map(c=>({c,x:r[c.id],P:rankProg(c,r[c.id])})).filter(o=>o.P.nx!=null).sort((a,b)=>b.P.pct-a.P.pct).slice(0,3);
  const nx=next.map((o,i)=>`<button class="rx-evo" style="--i:${i};--c:${TIERS[Math.floor(o.P.nx/3)].c}" onclick="rankDetail('${o.c.id}')"><div><b>${esc(o.c.name)}</b><span>${esc(rankName(o.x.step))} → <em>${esc(rankName(o.P.nx))}</em></span></div><div class="rx-evo-bar"><i style="width:${o.P.pct.toFixed(0)}%"></i></div><small>${Math.round(o.P.pct)} % · ${esc(rankRem(o.c,o.x,o.P))}</small></button>`).join("");
  return `<div class="rx">${header("Rangs")}${seg}
  <section class="rx-const">
    <div class="rx-label"><span>Constellation</span><span class="mut">${g.n}/${n} étoiles allumées</span></div>
    <div class="rx-sky"><svg class="rx-links c">${lines}</svg><div class="rx-pulses c">${pul}</div>
      <div class="rx-gcore">${core(gT?`<text y="-4" class="rx-tn" fill="${gT.c}">${esc(rankName(g.step))}</text><text y="16" class="rx-sc">${fr(g.power)} pts</text>`:`<text y="6" class="rx-tn" fill="#8aa6b8">Non classé</text>`,frac,gT?gT.c:"#8aa6b8")}</div>
      ${stars}</div>
    <div class="rx-next">${g.step>=0&&g.step<TIERS.length*3-1?`Moyenne de tes étoiles : <b>${Math.round(frac*100)} %</b> vers <b style="color:${TIERS[Math.floor((g.step+1)/3)].c}">${esc(rankName(g.step+1))}</b>`:"Touche une étoile pour voir ses paliers"}</div>
  </section>
  ${nx?`<section><div class="rx-label"><span>Évolutions imminentes</span><span class="mut">prévision de Raphaël</span></div>${nx}</section>`:""}
  ${typeof xpCard==="function"?xpCard(false):""}
  </div>`; }

window.RPV={home,rangs};
if(typeof render==="function") render();
})();
