/* Thème F1 : l'ingénieur de course à la radio (répliques, consultation, feux de départ, paliers). Chargé seulement quand le thème est actif.
   Parodie à usage perso : aucun logo, nom de marque ou livrée réelle, visuels originaux. */
function packF1(){ return {
  id:"f", key:"f1", name:"RADIO", title:"Ton ingénieur", aria:"Parler à ton ingénieur", cls:"th-f1", world:"f1", worldHtml:f1WorldHtml, trans:"f1-trans", burst:"f1-burst",
  avatar:f1Avatar, line:f1Line, answer:f1Answer, Q:F1_Q, setLines:f1SetLines, rest:F1_REST, voice:F1_VOICE, lore:F1_LORE, gauge:()=>F1_GAUGE, gaugeIcon:f1GaugeIcon, annonce:f1Annonce,
  intro:f1Intro, introSel:".f1-intro", introDelay:5900, views:F1V,
  toastP:m=>/impossible|Indique|Ajoute|erreur|Erreur|échou|Hors ligne|Pas de|Aucun/.test(m)?"Drapeau jaune :":/record|terminé|appliqué|enregistr|ajouté|C'est parti|Sauvegard|copié|Nouveau/.test(m)?"Radio :":"Stand :",
  tierSay:n=>`Tu remontes : ${n}. Bon rythme, on garde ce mode.`,
  timerIcon:"PIT", timerEnd:"Sortie des stands. Push, push.",
  recordSay:["Meilleur tour. Violet partout. Énorme.","Secteur violet. On l'a, ce temps.","Record du tour. Ça, c'est du pilotage."], recordK:"Meilleur tour", recordT:"Tour le plus rapide",
  repK:"Drapeau à damier", repT:"Debrief de course", repHead:"Le mot de ton ingénieur", bullet:"▸", prsTxt:"Meilleur tour. Secteur violet.", downTxt:"Course difficile. On analyse et on revient plus forts.",
  repFin:(c,hit)=>c.duration>=75?"Course longue. Hydratation, repas, sommeil. Dans cet ordre.":hit.length?`Laisse ${hit[0]} récupérer 48 h avant le prochain Grand Prix.`:"Bonne course. Retour au garage, on recharge.",
  weekK:"Championnat", weekT:"La manche de la semaine dernière", weekBtn:"Copy",
  weekFin:(ok,n,wk)=>ok?"On prend des points chaque semaine. Garde ce rythme, le titre se joue comme ça.":`On perd des points. Objectif : ${n} Grands Prix cette semaine${wk?`, dont un pour ${wk.c.name}`:""}.`,
  conSub:"Ingénieur de course · Canal radio ouvert", conHello:`<span class="p">RADIO</span> Je t'écoute. De quoi tu as besoin ?`, think:"Lecture de la télémétrie",
  tile:{cls:"f1",d:"Course de nuit : feux de départ, livrée rouge et carbone, écuries en rangs, et ton ingénieur à la radio",cap:"« Radio check. Cinq sur cinq. »"}
}; }

// Remarques par page
function f1Line(where){
  const d=rpDaysSince(), h=new Date().getHours();
  if(where==="hello"){ const hi=h<6?"Radio check. Il est tard, même le paddock dort.":h<12?"Radio check. Les mécanos sont prêts.":h<18?"Radio check, cinq sur cinq.":"Course de nuit. Les projecteurs sont allumés.";
    return d==null?`${hi} Aucun tour au compteur. On sort la voiture.`:d===0?`${hi} Grand Prix déjà couru aujourd'hui. Bon boulot.`:d>=4?`${hi} ${d} jours au garage. Les pneus refroidissent.`:`${hi} Touche la radio si tu as besoin de moi.`; }
  if(where==="home"){ if(d==null) return "Pas encore de Grand Prix. La voiture est sur chandelles.";
    if(d>=4) return `${d} jours sans rouler. On perd le rythme, il faut ressortir.`;
    if(d===0) return jPick(["Course terminée. Repas, sommeil, on prépare la suivante.","Bon Grand Prix aujourd'hui. On récupère."]);
    const st=streakWeeks(); return st>1?`${st} semaines dans les points sans interruption. Régularité de champion.`:"Voiture prête, pneus chauds. Il ne manque que toi."; }
  if(where==="seance"){ if(S.current) return jPick(["On est en course. Concentration.","Rythme correct. On reste dans la fenêtre.","Mode push. Je veux du rythme."]);
    const N=rpNeglected(); if(N.never.length&&S.sessions.length){ const c=jPick(N.never).c; return `${c.name} : jamais travaillé. Ajoute « ${c.src[0][0]} » à la stratégie.`; }
    if(N.old&&N.old.days>=6) return `${N.old.c.name} : rien depuis ${N.old.days} jours. On a un trou dans la stratégie.`;
    return "Choisis ta stratégie. Programme ou improvisation, mais on part à fond."; }
  if(where==="rangs"){ const nx=rpNextRank(), wk=rpWeakest();
    if(nx&&(!wk||Math.random()<.6)) return `${nx.c.name} : ${Math.round(nx.P.pct)} % vers ${rankName(nx.P.nx)}. ${rankRem(nx.c,nx.x,nx.P)}. Le transfert approche.`;
    if(wk) return `Point faible : ${wk.c.name} (${rankName(wk.x.step)}). C'est là qu'on perd du temps.`;
    return "Aucun contrat pour l'instant. Fais une séance, les écuries regardent."; }
  if(where==="prog"){ const p=rpProgress(); if(p.length) return `${p[0].n} : +${p[0].p} % en 30 jours. La voiture évolue bien.`;
    return "Pas assez de données télémétrie. Reviens après quelques courses."; }
  if(where==="nutri"){ const n=rpNutri(); if(!n.ok) return "Remplis ton profil. Sans données, pas de stratégie carburant."; if(!n.k) return "Réservoir vide. Rien n'est noté aujourd'hui.";
    if(n.p>=n.pt) return `Protéines OK (${n.p} g). Le moteur est bien alimenté.`;
    return `Il manque ${n.pt-n.p} g de protéines et ${Math.max(0,n.kt-n.k)} kcal. Fais le plein.`; }
  return null; }
// Consultation
var F1_Q=[["quoi","Stratégie du jour"],["semaine","Ma semaine"],["faible","Où je perds du temps"],["rang","Prochain transfert"],["records","Mes meilleurs tours"],["nutri","Carburant du jour"],["qui","Tu es qui ?"]];
function f1Answer(k){
  if(k==="qui") return "RADIO\nTon ingénieur de course. Je regarde la télémétrie, tu pilotes.\nJe te dis quand pousser, quand rentrer aux stands, et quand on a fait un bon tour.";
  if(!S.sessions.length&&k!=="nutri") return "PAS DE DONNÉES\nAucune course enregistrée. Fais un premier Grand Prix, après on parle stratégie.";
  if(k==="quoi"){ const N=rpNeglected(), d=rpDaysSince(); let t="STRATÉGIE\n";
    if(d===0) t+="Tu as déjà couru aujourd'hui. Récupération, on repart demain.\n";
    if(N.old) t+=`${N.old.c.name} : rien depuis ${N.old.days} jour${N.old.days>1?"s":""}. Mets « ${N.old.c.src[0][0]} » au programme.`;
    if(N.never.length) t+=`\nJamais travaillé : ${N.never.slice(0,3).map(x=>x.c.name).join(", ")}.`;
    return t.trim()==="STRATÉGIE"?"STRATÉGIE\nTout est travaillé. Choisis ta séance et pousse.":t; }
  if(k==="semaine"){ const w=rpWeek(); const dv=w.pv&&w.v?Math.round((w.v/w.pv-1)*100):null;
    return `CLASSEMENT\nCette semaine : ${w.n} Grand${w.n>1?"s":""} Prix, ${fr(w.v)} kg.\nSemaine d'avant : ${w.pn} Grand${w.pn>1?"s":""} Prix, ${fr(w.pv)} kg.${dv!=null?`\nVolume : ${dv>=0?"+":""}${dv} %.`:""}\n${w.n>=w.pn&&w.n>0?"On marque des points. Continue.":"On perd du terrain. Il faut rouler plus."}`; }
  if(k==="faible"){ const wk=rpWeakest(); if(!wk) return "RIEN\nAucun contrat pour l'instant."; const c=wk.c, P=rankProg(c,wk.x);
    return `SECTEUR LENT\n${c.name} (${rankName(wk.x.step)}). C'est là qu'on perd le plus de temps.\n${P.nx!=null?`Prochain : ${rankName(P.nx)}. ${rankRem(c,wk.x,P)}.`:""}${c.src?`\nTravaille « ${c.src[0][0]} ».`:""}`; }
  if(k==="rang"){ const nx=rpNextRank(); if(!nx) return "RIEN\nAucun transfert en vue pour l'instant.";
    return `TRANSFERT\n${nx.c.name} : ${Math.round(nx.P.pct)} % vers ${rankName(nx.P.nx)}.\n${rankRem(nx.c,nx.x,nx.P)}.\n${nx.P.pct>=80?"Le contrat est presque signé.":nx.P.pct>=50?"Les discussions avancent. Continue.":"Encore du travail avant qu'ils appellent."}`; }
  if(k==="records"){ const r=rpRecent(); return r.length?`MEILLEURS TOURS (30 JOURS)\n${r.map(x=>"▸ "+x).join("\n")}\nDu violet partout. Bon travail.`:"RIEN\nAucun meilleur tour en 30 jours. Ajoute un peu de charge."; }
  if(k==="nutri"){ const n=rpNutri(); if(!n.ok) return "PROFIL VIDE\nMets ton poids, ta taille et ton objectif dans Nutrition. Je calcule le carburant après.";
    return `CARBURANT\nCalories : ${fr(n.k)} / ${fr(n.kt)} kcal.\nProtéines : ${n.p} / ${n.pt} g.\n${!n.k?"Rien n'est noté. On ne roule pas à vide.":n.p>=n.pt?"Protéines OK. Le moteur tourne bien.":`Encore ${n.pt-n.p} g de protéines. Fais le plein.`}`; }
  return ""; }
// Pendant la séance : chaque série est un tour
function f1SetLines(e,kind){ return kind==="fatigue"?`Tes reps baissent sur ${e.name}. Gestion des pneus : allonge l'arrêt et repars.`:kind==="last"?jPick([`Dernier tour sur ${e.name}. Tout ce qui reste.`,"Dernier tour. Mode qualif.","Un tour et c'est le drapeau à damier."]):jPick(["Bon tour. Continue.","Copy. Tour propre.","Rythme correct. On garde ça.","Secteur vert. Bien."]); }
var F1_REST=["Box box. Arrêt aux stands en cours.","Pneus neufs dans 30 secondes. Prépare-toi.","Moitié de l'arrêt. Respire.","On te relâche bientôt. Reste concentré."];
// Messages vides
var F1_VOICE=[["Rien pour l'instant.","Rien à la télémétrie."],["Pas encore de données sur cet exo.","Pas de télémétrie sur cet exo. Fais un tour."],["Pas encore de données","Pas de télémétrie"],["Termine une séance pour voir ta progression.","Termine un Grand Prix pour voir ta progression."],["Termine une séance avec des exos classés pour obtenir tes premiers rangs.","Fais une séance avec des exos classés pour signer ton premier contrat."],["Pas encore de séance enregistrée.","Aucun Grand Prix couru."],["Pas encore d'aliment récent.","Aucun plein récent."],["Aucune séance pour l'instant.","Aucun Grand Prix."],["Aucun exercice.","Aucun exercice."]];
var F1_LORE=["Violet dans les trois secteurs.","Meilleur tour de la course. Énorme.","Tu as battu ton propre temps de référence.","Ce tour-là, on le garde dans les données."];
// Apparition : feux de départ
function f1Intro(force){
  if(!rpOn()) return; const k=todayKey(); let seen=""; try{ seen=localStorage.getItem("f1Intro")||""; }catch(_){}
  if(!force&&seen===k) return; try{ localStorage.setItem("f1Intro",k); }catch(_){}
  document.querySelectorAll(".f1-intro").forEach(x=>x.remove());
  const d=document.createElement("div"); d.className="f1-intro"; const T=[];
  const close=()=>{ T.forEach(clearTimeout); d.classList.add("out"); setTimeout(()=>d.remove(),350); }; d.onclick=close;
  const h=new Date().getHours();
  d.innerHTML=`${f1Floor()}<div class="f1-gantry">${[0,1,2,3,4].map(i=>`<div class="f1-pod" style="--k:${i}"><i></i><i></i></div>`).join("")}</div>
    <div class="f1-go">Lights out</div><div class="f1-sweep"></div>
    <div class="f1-lt">${f1Avatar(true)}<div><span class="f1-tag">RADIO · CANAL 1</span><h4>Ton ingénieur</h4><p>${h<12?"Radio check.":h<18?"Cinq sur cinq.":"Course de nuit."} Pneus chauds, voiture prête. On va chercher la victoire.</p></div></div>`;
  document.body.appendChild(d);
  [0,1,2,3,4].forEach(i=>T.push(setTimeout(()=>haptic(18),300+i*500))); T.push(setTimeout(()=>haptic([40,30,80]),3000));
  T.push(setTimeout(()=>{ if(d.isConnected) close(); },5700)); }
// Jauge du jour : position sur la grille, de P20 au Grand Chelem
var F1_GAUGE=[
  {min:0,n:"P20",c:"#8a8f98",t:["Fond de grille. La voiture est encore au garage.","Aucun tour aujourd'hui. Les mécanos attendent.","Pneus sous les couvertures. Il faut sortir."]},
  {min:1,n:"P15",c:"#e9e9e9",t:["On a quitté les stands. C'est un début.","Premiers tours. On chauffe les pneus.","Ça roule. On remonte doucement."]},
  {min:120,n:"P10",c:"#ffd400",t:["Dans les points. Bien.","Premier point au classement. On continue.","Top 10. Le rythme est là."]},
  {min:260,n:"P6",c:"#ff3b30",t:["P6. On attaque la voiture devant.","Bon rythme, l'écart se réduit.","On double. Garde ce mode."]},
  {min:420,n:"P3",c:"#3fd46a",t:["Podium. Superbe course.","P3. On a le champagne.","Sur la boîte. Reste concentré."]},
  {min:650,n:"P2",c:"#2f8cff",t:["P2. Le leader est dans le DRS.","Plus qu'une voiture devant.","Écart d'une seconde. Push now."]},
  {min:950,n:"P1",c:"#b04dff",t:["P1. Tu mènes la course.","En tête. Meilleur tour en prime.","Victoire en vue. On ne lâche rien."]},
  {min:1300,n:"Grand Chelem",c:"#ffcf3a",t:["Pole, victoire, meilleur tour, toute la course en tête. Parfait.","Grand Chelem. Journée historique.","Rien à ajouter. Course parfaite."]}
];
function f1GaugeIcon(i,c,size){
  const s='stroke="'+c+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"', f='fill="'+c+'"';
  const tyre=(band)=>`<circle cx="24" cy="24" r="17" ${s}/><circle cx="24" cy="24" r="9" ${s}/>${band?`<circle cx="24" cy="24" r="13" stroke="${c}" stroke-width="1.4" fill="none" stroke-dasharray="${band}"/>`:""}<circle cx="24" cy="24" r="2.4" ${f}/>`;
  const I=[
    `<ellipse cx="24" cy="14" rx="14" ry="5" ${s}/><path d="M10,14 L10,22 C10,25 16,27 24,27 C32,27 38,25 38,22 L38,14" ${s}/><path d="M10,26 L10,34 C10,37 16,39 24,39 C32,39 38,37 38,34 L38,26" ${s} opacity=".6"/>`,
    tyre("4 3"),
    tyre("20 6"),
    tyre(""),
    `<path d="M4,40 L4,28 L16,28 L16,18 L32,18 L32,24 L44,24 L44,40Z" ${s}/><path d="M24,22 L24,28 M10,32 L10,36 M38,28 L38,34" ${s}/>`,
    `<circle cx="24" cy="27" r="15" ${s}/><path d="M20,6 L28,6 M24,6 L24,12 M24,27 L31,20" ${s}/><path d="M37,12 L40,9" ${s}/>`,
    `<path d="M15,8 L33,8 L33,18 C33,25 29,29 24,29 C19,29 15,25 15,18Z" ${s}/><path d="M15,12 L9,12 C9,18 11,21 15,21 M33,12 L39,12 C39,18 37,21 33,21 M24,29 L24,36 M16,40 L32,40 L30,36 L18,36Z" ${s}/>`,
    `<path d="M10,44 L10,6" ${s}/><path d="M10,7 L40,7 L40,27 L10,27" ${s}/><path d="M10,7 L17.5,7 L17.5,12 L10,12Z M25,7 L32.5,7 L32.5,12 L25,12Z M17.5,12 L25,12 L25,17 L17.5,17Z M32.5,12 L40,12 L40,17 L32.5,17Z M10,17 L17.5,17 L17.5,22 L10,22Z M25,17 L32.5,17 L32.5,22 L25,22Z M17.5,22 L25,22 L25,27 L17.5,27Z M32.5,22 L40,22 L40,27 L32.5,27Z" ${f}/>`
  ];
  return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">${I[Math.max(0,Math.min(7,i))]}</svg>`; }
// Sol : grille de départ en perspective (emplacements, ligne de départ, vibreurs)
function f1Floor(){
  const V=[200,-40], L=(x)=>`M${x},300 L${(V[0]+(x-V[0])*.08).toFixed(1)},0`;
  const rails=[-400,-160,40,200,360,560,800].map(x=>`<path d="${L(x)}" stroke="rgba(255,255,255,${x===200?.05:.08})" stroke-width="${x===200?6:1}"/>`).join("");
  const slot=(y,left)=>{ const k=y/300, cx=200+(left?-1:1)*120*k, w=70*k, h=3*k+1; return `<path d="M${(cx-w/2).toFixed(1)},${(y-10*k).toFixed(1)} L${(cx-w/2).toFixed(1)},${y} L${(cx+w/2).toFixed(1)},${y} L${(cx+w/2).toFixed(1)},${(y-10*k).toFixed(1)}" stroke="rgba(255,255,255,.22)" stroke-width="${(h*.7).toFixed(1)}" fill="none"/>`; };
  const slots=[60,95,140,200,275].map((y,i)=>slot(y,i%2===0)).join("");
  return `<div class="f1-floor"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="f1fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="1"/><stop offset=".35" stop-color="#000" stop-opacity="0"/></linearGradient>
    <linearGradient id="f1tm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0b0e"/><stop offset="1" stop-color="#16171b"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#f1tm)"/>${rails}${slots}
    <path d="M-400,300 L170,0 L230,0 L800,300" fill="none" stroke="rgba(225,10,23,.5)" stroke-width="1.5"/>
    <rect width="400" height="300" fill="url(#f1fg)"/></svg></div>`; }
// Décor : nuit de course (lumières floues du circuit, tracé avec secteur violet, grille au sol, traînées)
function f1WorldHtml(lite){
  let seed=5; const rnd=()=>{ seed=(seed*9301+49297)%233280; return seed/233280; };
  const bk=Array.from({length:lite?7:13},(_,i)=>{ const sz=40+rnd()*120, red=rnd()<.3; return `<i class="f1-bk" style="left:${(rnd()*100-10).toFixed(1)}%;top:${(rnd()*48).toFixed(1)}%;width:${sz.toFixed(0)}px;height:${sz.toFixed(0)}px;--c:${red?"rgba(255,40,50,.55)":"rgba(255,236,210,.45)"};--d:${(4+rnd()*5).toFixed(1)}s;animation-delay:-${(rnd()*6).toFixed(1)}s"></i>`; }).join("");
  const T="M30,150 L178,150 C196,150 206,142 212,128 L238,66 C244,50 236,38 220,38 L186,38 C172,38 166,48 158,58 C150,68 138,70 128,62 L102,42 C90,32 74,34 66,46 L34,100 C22,120 16,150 30,150Z";
  const map=`<svg viewBox="0 0 260 180"><path d="${T}" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="9" stroke-linejoin="round"/>
    <path d="${T}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="${T}" pathLength="100" fill="none" stroke="#a855f7" stroke-width="2.4" stroke-linejoin="round" stroke-dasharray="20 80" stroke-dashoffset="-38" opacity=".9"/>
    <path d="${T}" pathLength="100" fill="none" stroke="#e10a17" stroke-width="2.4" stroke-linejoin="round" stroke-dasharray="6 94" stroke-dashoffset="-2"/>
    <path d="M70,144 L70,156" stroke="#fff" stroke-width="2"/>
    <g font-family="Barlow Condensed,sans-serif" font-style="italic" font-weight="700" font-size="8" fill="rgba(255,255,255,.35)"><text x="110" y="166">S1</text><text x="246" y="92">S2</text><text x="96" y="30">S3</text></g></svg>`;
  const sl=[[58,"",3.2],[63,"r",4.1],[71,"",2.6],[76,"",3.8],[83,"r",5.2],[90,"",3]].slice(0,lite?3:6).map(([y,c,d],i)=>`<i class="f1-sl ${c}" style="top:${y}%;--d:${d}s;animation-delay:-${(i*1.3).toFixed(1)}s"></i>`).join("");
  return `${bk}<div class="f1-map">${map}</div>${f1Floor()}${sl}<div class="f1-grain"></div><div class="f1-vig"></div>`; }
// Monoplace générique (vue de profil, dessin original), en livrée d'écurie
function f1Car(t,opt){ opt=opt||{}; const L=F1_LIV[t], id="c"+(opt.id||t), n=opt.num!=null?String(opt.num):"";
  const wheel=(cx,cy,r)=>`<g class="f1-wh" style="transform-origin:${cx}px ${cy}px"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#121317"/><circle cx="${cx}" cy="${cy}" r="${r-1.2}" fill="none" stroke="#2a2c32" stroke-width="1"/>
      <circle cx="${cx}" cy="${cy}" r="${(r*.8).toFixed(1)}" fill="none" stroke="${opt.tyre||"#e10a17"}" stroke-width="1.4" stroke-dasharray="${(r*.8*2*Math.PI/6-3).toFixed(1)} 3"/><circle cx="${cx}" cy="${cy}" r="${(r*.66).toFixed(1)}" fill="url(#${id}rim)" stroke="#000" stroke-opacity=".6" stroke-width=".8"/>
      ${[0,1,2,3,4].map(i=>{ const a=(i*72-90)*Math.PI/180; return `<path d="M${cx},${cy} L${(cx+r*.6*Math.cos(a)).toFixed(1)},${(cy+r*.6*Math.sin(a)).toFixed(1)}" stroke="#55595f" stroke-width="2.2" stroke-linecap="round"/>`; }).join("")}
      <circle cx="${cx}" cy="${cy}" r="${(r*.2).toFixed(1)}" fill="${L.a}"/><circle cx="${cx}" cy="${cy}" r="${(r*.09).toFixed(1)}" fill="#0c0d10"/></g>`;
  const BODY="M58,92 L54,80 C58,72 72,68 96,66 C130,62 160,56 180,46 L186,34 C190,31 204,30 210,33 L214,44 C220,52 228,56 236,58 C262,61 300,66 330,72 C350,76 370,81 388,86 L391,90 L382,92 C350,90 320,88 300,90 L280,94 L64,94Z";
  return `<svg viewBox="0 18 400 92" ${opt.cls?`class="${opt.cls}"`:""}><defs>
      <linearGradient id="${id}bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L.b}"/><stop offset="1" stop-color="${L.b2}"/></linearGradient>
      <linearGradient id="${id}sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
      <radialGradient id="${id}rim" cx=".5" cy=".38" r=".62"><stop offset="0" stop-color="#3c4048"/><stop offset="1" stop-color="#121318"/></radialGradient>
      <linearGradient id="${id}cf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2c32"/><stop offset="1" stop-color="#0c0d10"/></linearGradient>
      <clipPath id="${id}cl"><path d="${BODY}"/></clipPath></defs>
    <ellipse cx="206" cy="104.5" rx="200" ry="4" fill="#000" opacity=".7"/>
    <path d="M50,54 L62,76" stroke="#1b1c21" stroke-width="5" stroke-linecap="round"/>
    <path d="M10,24 L44,22 L46,30 L42,64 L24,70 L14,64Z" fill="url(#${id}cf)"/><path d="M10,24 L44,22 L45,27 L11,30Z" fill="${L.s}"/><path d="M12,33 L45,31 L45,37 L13,39Z" fill="url(#${id}bd)"/><path d="M14,58 L40,55" stroke="${L.a}" stroke-width="1.4"/>
    <path d="M22,82 L58,86 L60,97 L28,96Z" fill="#0b0c0f"/>
    <path d="M60,96 L300,95 L308,98 L64,100Z" fill="#0a0b0d"/>
    <path d="${BODY}" fill="url(#${id}bd)"/>
    <g clip-path="url(#${id}cl)">
      <path d="M40,82 C120,74 230,68 400,84 L400,100 L40,100Z" fill="${L.s}"/>
      <path d="M40,79 C120,71 230,65 400,81 L400,83.4 C230,67.4 120,73.4 40,81.4Z" fill="${L.a}"/>
      <path d="M150,58 C170,52 182,44 186,34 L210,33 C204,46 186,58 160,64Z" fill="${L.s2}" opacity=".9"/>
      <path d="M199,61.5 C203,59.6 210,59.4 214,61 L212.6,74.4 C208.6,76 203.4,76.4 198.6,75.6Z" fill="#050506" opacity=".82"/><path d="M199,61.5 C203,59.6 210,59.4 214,61" stroke="#fff" stroke-opacity=".22" stroke-width=".7" fill="none"/>
      <path d="M268,63.5 C230,62 180,65 110,73" stroke="#fff" stroke-opacity=".35" stroke-width="1" fill="none"/>
      <path d="${BODY}" fill="url(#${id}sh)"/></g>
    <path d="M196,28.6 L206,28.6 L206,31 L196,31Z" fill="${L.a}" stroke="#000" stroke-opacity=".4" stroke-width=".4"/>
    <path d="M212,46 C218,53 226,57 236,59" stroke="#050506" stroke-width="3" fill="none"/>
    <g transform="translate(211 37) scale(.22)">${f1Helmet(t,id+"h").replace('<ellipse cx="54" cy="87" rx="34" ry="3.2" fill="#000" opacity=".55"/>',"")}</g>
    <path d="M241,58.5 C238,47 229,42.5 219,42.5 C213.5,42.5 209.5,44.5 207.5,47" fill="none" stroke="#18191d" stroke-width="3.4" stroke-linecap="round"/><path d="M240,57 C237.5,47.5 229.5,43.6 220,43.6" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width=".8"/>
    <path d="M249,57 L257,52.5 L259.5,55 L252,58.5Z" fill="#111216"/><path d="M252,57.6 L250,61" stroke="#111216" stroke-width="1.2"/>
    ${n?`<text x="312" y="80" font-family="Barlow Condensed,sans-serif" font-weight="900" font-style="italic" font-size="12" fill="${L.a}" stroke="#000" stroke-opacity=".35" stroke-width=".5">${n}</text>`:""}
    <path d="M286,76 L322,79 M288,84 L322,80" stroke="#1d1e23" stroke-width="2.2" stroke-linecap="round"/><path d="M110,74 L80,79 M108,84 L80,80" stroke="#1d1e23" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M344,88 L396,87 L396,91.5 L342,92.5Z" fill="#111216"/><path d="M336,94 L398,93.5 L398,98.5 L332,99.5Z" fill="${L.s}"/><path d="M386,81 L399,81 L399,99.5 L386,99.5Z" fill="url(#${id}cf)"/><path d="M386,81 L399,81 L399,84 L386,84Z" fill="${L.a}"/>
    ${wheel(322,79,25)}${wheel(80,79,25)}
  </svg>`; }

/* ======================= VUES DÉDIÉES DU THÈME (comme Raphaël) : accueil volant, classement, stratégie, en piste ======================= */
var F1V=(function(){
const lab=(t,meta)=>`<div class="gp-lb"><b>${t}</b><i></i>${meta?`<span>${meta}</span>`:""}</div>`;
const TYRE=[null,["H","Dur","#f2f2f2"],["M","Medium","#ffd400"],["S","Tendre","#ff2a33"],["HS","Hypertendre","#ff5fae"],["US","Ultratendre","#b04dff"]];
const tyre=(d,size)=>{ const T=TYRE[d]||["I","Inter","#3fd46a"]; return `<svg class="gp-ty" viewBox="0 0 40 40" width="${size}" height="${size}" aria-hidden="true"><circle cx="20" cy="20" r="19.5" fill="#0d0e11"/><circle cx="20" cy="20" r="18" fill="none" stroke="#26282e" stroke-width="1"/><circle cx="20" cy="20" r="14.6" fill="none" stroke="${T[2]}" stroke-width="2.4" stroke-dasharray="20 2.9"/><circle cx="20" cy="20" r="10.6" fill="#1c1e23"/><text x="20" y="${T[0].length>1?23.4:24.6}" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="${T[0].length>1?9.5:12.5}" fill="${T[2]}">${T[0]}</text></svg>`; };
const FLAG=`<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M0,0h3v3h-3zM6,0h3v3h-3zM3,3h3v3h-3zM9,3h3v3h-3zM0,6h3v3h-3zM6,6h3v3h-3zM3,9h3v3h-3zM9,9h3v3h-3z" fill="currentColor"/></svg>`;
const dayDiff=t=>{ const a=new Date(), b=new Date(t); a.setHours(0,0,0,0); b.setHours(0,0,0,0); return Math.round((a-b)/864e5); };
const ago=t=>{ const d=dayDiff(t); return d<=0?"aujourd'hui":d===1?"hier":`il y a ${d} j`; };
const estMin=t=>Math.round(t.ex.reduce((a,e)=>a+(isCardio(e[0])?e[1]*25:isMinEx(e[0])?e[1]*6:e[1]*2.6),0)+5);
const helm=(t,size,div)=>t<0?`<span class="gp-nh" style="width:${size}px;height:${size}px"></span>`:emblem(t,size,false,div==null?null:div);
const helmS=(t,size)=>t<0?`<span class="gp-nh" style="width:${size}px;height:${size}px"></span>`:emblem(t,size,false,null).replace('class="emb','class="emb still');
const carImg=t=>`<img class="gp-carimg" src="themes/f1/car${t}.webp" alt="" decoding="async" draggable="false">`;
const wrap=(cls,body)=>`<div class="gp ${cls||""}">${body}</div>`;
const speed=n=>Array.from({length:n},(_,i)=>`<i class="gp-sl" style="top:${(12+i*71/n+(i%2)*6).toFixed(0)}%;--d:${(0.9+(i%3)*.35).toFixed(2)}s;animation-delay:-${(i*.37).toFixed(2)}s"></i>`).join("");
function nearest(){ const r=allRanks(); let best=null; topCats().forEach(c=>{ const x=r[c.id]; if(!x||x.step<0||S.seen[c.id]===undefined) return; const P=rankProg(c,x); if(P.nx==null) return; if(!best||P.pct>best.P.pct) best={c,x,P}; }); return best; }
function radio(line,sub,extra){ return `<section class="gp-radio" onclick="rpConsult()"><div class="gp-radio-av">${f1Avatar()}</div><div class="gp-radio-b"><div class="gp-radio-h"><span class="gp-tag">Radio</span><span class="gp-wave">${"<i></i>".repeat(16)}</span><span class="gp-radio-c">${sub||"Canal 1"}</span></div><p>${esc(line)}</p>${extra||`<em>Toucher pour répondre ›</em>`}</div></section>`; }
function brief(T){ const last=S.sessions[0], nb=nearest(), d=last?dayDiff(last.date):null;
  if(S.current) return `On est en piste sur « ${S.current.name} ». Garde le rythme, je surveille les chronos.`;
  const a=!last?"Aucune course au compteur. La voiture t'attend au garage.":T.nS?"Course du jour bouclée. On récupère et on analyse la télémétrie.":d<=1?"Dernière course hier. Les pneus sont prêts, on attend ton feu vert.":d<=3?`Dernière course il y a ${d} jours. Le moteur est chaud, on y retourne.`:`${d} jours sans rouler. Le moteur refroidit, il faut ressortir.`;
  return a+(nb?` Objectif : ${nb.c.name}, ${rankRem(nb.c,nb.x,nb.P).replace(/^Encore/,"encore")} pour passer ${rankName(nb.P.nx)}.`:""); }
function lic(){ const X=computeXP(), lv=levelOf(X.total);
  return `<section class="gp-lic" onclick="xpInfo()"><div class="gp-lic-n"><small>NIV</small><b>${lv.L}</b></div><div class="gp-lic-b"><div class="gp-lic-t"><b>Super licence</b><span>${esc(lvlTitle(lv.L))}</span></div><u class="gp-sec"><s style="width:${(lv.into/lv.need*100).toFixed(1)}%"></s></u><small>${fr(lv.into)} / ${fr(lv.need)} XP · aujourd'hui ${fr(X.today||0)} / ${XP_DAY_CAP}</small></div></section>`; }

/* ---------- Volant : la jauge du jour ---------- */
function wheel(G,T,kcal,steps,tierUp){
  const lo=G.g.min, hi=G.next?G.next.min:lo+700, within=G.next?Math.max(0,Math.min(1,(T.sc-lo)/(hi-lo))):1, lit=G.next?Math.max(T.sc>0?1:0,Math.round(within*15)):15;
  const LC=["#22d36b","#ff2a33","#3d7bff"];
  const leds=Array.from({length:15},(_,i)=>{ const x=(100+i*160/14).toFixed(1), q=Math.floor(i/5), on=i<lit; return `<g class="gp-led${on?" on":""}" style="--i:${i}">${on?`<circle cx="${x}" cy="36" r="10" fill="url(#gpl${q})"/>`:""}<circle cx="${x}" cy="36" r="4.4" fill="${on?LC[q]:"#15161a"}" stroke="${on?"#fff":"#2b2d33"}" stroke-opacity="${on?.55:1}" stroke-width=".8"/></g>`; }).join("");
  const B="M70,20 L290,20 C310,20 322,28 330,42 C346,70 352,120 350,162 C349,194 340,216 322,220 C306,223 296,214 292,200 C288,188 280,182 266,182 L94,182 C80,182 72,188 68,200 C64,214 54,223 38,220 C20,216 11,194 10,162 C8,120 14,70 30,42 C38,28 50,20 70,20Z";
  const GR="M44,28 C36,34 32,38 30,42 C14,70 8,120 10,162 C11,194 20,216 38,220 C54,223 64,214 68,200 C72,182 74,142 72,112 C70,82 62,52 44,28Z";
  const grooves=Array.from({length:10},(_,i)=>{ const y=64+i*16; return `<path d="M2,${y} C24,${y-5} 52,${y-5} 82,${y+1}" stroke="#000" stroke-opacity=".5" stroke-width="1.6" fill="none"/>`; }).join("");
  const paddle=`<path d="M54,30 L20,6 C14,3 8,8 10,14 L32,48Z" fill="#1e1f24" stroke="#36383e" stroke-width="1"/><path d="M50,30 L22,10" stroke="#fff" stroke-opacity=".08" stroke-width="2"/>`;
  const grip=`<path d="${GR}" fill="url(#gpgr)"/><g clip-path="url(#gpgc)">${grooves}</g><path d="M68,200 C72,182 74,142 72,112 C70,82 62,52 44,28" fill="none" stroke="#e10a17" stroke-width="2.4"/>`;
  const pod=(x,y,col,v,l,dc)=>`<circle cx="${x}" cy="${y}" r="6.2" fill="${col}" stroke="#000" stroke-opacity=".55"/><circle cx="${x-1.8}" cy="${y-2}" r="1.9" fill="#fff" opacity=".5"/><text x="${x}" y="${y+21}" class="gp-wv" text-anchor="middle"${dc!=null?` data-count="${dc}"`:""}>${v}</text><text x="${x}" y="${y+30}" class="gp-wl" text-anchor="middle">${l}</text>`;
  const knob=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="9.5" fill="#15161a" stroke="#3a3c42" stroke-width="1.2"/>${Array.from({length:8},(_,i)=>{ const a=(i*45-90)*Math.PI/180; return `<line x1="${(x+11.6*Math.cos(a)).toFixed(1)}" y1="${(y+11.6*Math.sin(a)).toFixed(1)}" x2="${(x+13.6*Math.cos(a)).toFixed(1)}" y2="${(y+13.6*Math.sin(a)).toFixed(1)}" stroke="#55585f" stroke-width="1"/>`; }).join("")}<path d="M${x},${y} L${x+5},${y-6.5}" stroke="#ffd400" stroke-width="1.8" stroke-linecap="round"/><text x="${x}" y="${y+23}" class="gp-wl" text-anchor="middle">${l}</text>`;
  const long=G.g.n.length>4;
  return `<div class="gp-wheel${G.next?"":" max"}${tierUp?" up":""}" onclick="gaugeInfo()"><svg viewBox="0 0 360 232" role="img" aria-label="Activité du jour : ${esc(G.g.n)}, ${fr(T.sc)} points">
    <defs><pattern id="gpcf" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#0c0d10"/><rect width="2.5" height="2.5" fill="#1c1e23"/><rect x="2.5" y="2.5" width="2.5" height="2.5" fill="#1c1e23"/></pattern>
      <linearGradient id="gpsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
      <linearGradient id="gpgr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#383a40"/><stop offset=".45" stop-color="#1b1c20"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient>
      <clipPath id="gpgc"><path d="${GR}"/></clipPath>
      ${LC.map((c,i)=>`<radialGradient id="gpl${i}"><stop offset="0" stop-color="${c}" stop-opacity=".85"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join("")}
      <linearGradient id="gpsc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1424"/><stop offset="1" stop-color="#02040a"/></linearGradient></defs>
    ${paddle}<g transform="translate(360 0) scale(-1 1)">${paddle}</g>
    <path d="${B}" fill="url(#gpcf)"/><path d="${B}" fill="url(#gpsh)"/><path d="${B}" fill="none" stroke="#3c3e45" stroke-width="1.2"/>
    ${grip}<g transform="translate(360 0) scale(-1 1)">${grip}</g>
    <rect x="89" y="25" width="182" height="22" rx="7" fill="#050607" stroke="#2c2e34"/>${leds}
    <rect x="111" y="52" width="138" height="92" rx="10" fill="#0b0c0f" stroke="#3c3e45" stroke-width="1.4"/><rect x="117" y="57" width="126" height="82" rx="5" fill="url(#gpsc)"/>
    <path d="M117,57 L243,57 L243,72 L117,90Z" fill="#fff" opacity=".035"/>
    <text x="125" y="70" class="gp-wk">POSITION</text><g transform="translate(223 59)">${gaugeIcon(G.t,G.g.c,15)}</g>
    <text x="180" y="${long?101:106}" class="gp-wp${long?" long":""}" text-anchor="middle" fill="${G.g.c}">${esc(G.g.n)}</text>
    <text x="180" y="120" class="gp-ws" text-anchor="middle"><tspan data-count="${Math.round(T.sc)}">${fr(T.sc)}</tspan> PTS</text>
    <text x="180" y="133" class="gp-wg" text-anchor="middle">${G.next?`GAP +${fr(G.toNext)} · <tspan fill="${G.next.c}">${esc(G.next.n)}</tspan>`:`<tspan fill="${G.g.c}">COURSE PARFAITE</tspan>`}</text>
    ${pod(90,62,"#ffd400",T.nS+(S.current?1:0),"SÉANCES",T.nS+(S.current?1:0))}${pod(90,106,"#3d7bff",T.sets,"SÉRIES",T.sets)}
    ${pod(270,62,"#3fd46a",fr(Math.round(kcal)),"KCAL",Math.round(kcal))}<g class="gp-tap" onclick="event.stopPropagation();stepsBox()">${pod(270,106,"#f2f2f2",fr(steps),"PAS",steps)}</g>
    ${knob(138,160,"ERS")}${knob(222,160,"DIFF")}<circle cx="180" cy="160" r="9.5" fill="#e10a17" stroke="#000" stroke-opacity=".5"/><circle cx="177.5" cy="157" r="2.4" fill="#fff" opacity=".35"/><text x="180" y="163" class="gp-wb" text-anchor="middle">PIT</text>
  </svg></div>`; }

/* ---------- ACCUEIL ---------- */
function home(){
  window.__xpPer=computeXP().per;
  const T=todayScore(), G=gaugeOf(T.sc), r=allRanks(), g=globalRank(r), lv=levelOf(computeXP().total), k=todayKey(), d=dayTotals(k), c=calc();
  const seenT=(S.gauge&&S.gauge.d===k)?S.gauge.t:0, tierUp=G.t>seenT;
  if(G.t!==seenT||!S.gauge||S.gauge.d!==k){ S.gauge={d:k,t:G.t}; afterRender.push(()=>saveMeta()); }
  if(tierUp) afterRender.push(()=>setTimeout(()=>{ if(S.settings.anim!=="reduced") rcBurst(innerWidth/2,innerHeight*.3,true); haptic([30,40,90]); setTimeout(()=>rpSay(PK()?PK().tierSay(G.g.n):G.g.n),900); },500));
  const L=homeLayout(), on=x=>!L.hidden.includes(x);
  const steps=num((S.steps||{})[k]), goal=num(S.settings.stepGoal)||10000, h=new Date().getHours();
  const hello=(S.settings.greet||"").trim()||(h<6?"Encore debout":h<12?"Bonjour":h<18?"Salut":"Bonsoir")+(S.settings.name?" "+S.settings.name:"");
  const phrase=G.g.t[(new Date().getDate()+G.t)%G.g.t.length], last=S.sessions[0], w=curWeight(), line=brief(T);
  const wb=weekBounds(), dow=(new Date().getDay()+6)%7;
  const days=Array.from({length:7},(_,i)=>{ const t=wb.start+i*864e5, kk=todayKey(new Date(t)), o=S.sessions.some(s=>todayKey(new Date(s.date))===kk); return `<div class="gp-day${o?" on":""}${kk===k?" now":""}${i>dow?" fut":""}" style="--i:${i}"><span>${"LMMJVSD"[i]}</span><i>${o?FLAG:""}</i><em>R${i+1}</em></div>`; }).join("");
  const n7=S.sessions.filter(s=>s.date>Date.now()-7*864e5).length, nb=nearest();
  const fl=[...(on("nutrition")?(c?[["Carburant",d.kcal/c.target,"#ff8a1f",`${fr(d.kcal)} / ${fr(c.target)} kcal`,"go('nutri')"],["Protéines",d.p/c.prot,"#3ad1ff",`${fr(Math.round(d.p))} / ${fr(c.prot)} g`,"go('nutri')"]]:[["Carburant",null,"#ff8a1f","Calcule tes besoins ›","go('nutri')"]]):[]),...(on("steps")?[["Pas",steps/goal,"#3fd46a",`${fr(steps)} / ${fr(goal)}`,"stepsBox()"]]:[])], fm=fl.filter(f=>f[1]!=null);
  const tele=fl.length?`<section class="gp-tele">${lab("Télémétrie",fm.length?`${fm.filter(f=>f[1]>=1).length}/${fm.length} au max`:"")}${fl.map(f=>f[1]==null?`<button class="gp-tl cta" onclick="${f[4]}" style="--k:${f[2]}"><div><span>${f[0]}</span><b>${f[3]}</b></div></button>`:`<button class="gp-tl" onclick="${f[4]}" style="--k:${f[2]}"><div><span>${f[0]}</span><b>${f[3]}</b></div><u><s style="width:${Math.min(100,f[1]*100).toFixed(1)}%"></s></u><em>${Math.round(Math.min(f[1],9.99)*100)}%</em></button>`).join("")}</section>`:"";
  const nx=nb?(()=>{ const {c:cc,x,P}=nb, nT=TIERS[Math.floor(P.nx/3)]; return `<section class="gp-nx" onclick="rankDetail('${cc.id}')" style="--tc:${nT.c}">${lab("Prochain transfert",`${Math.round(P.pct)} %`)}<div class="gp-nx-b">${helm(Math.floor(P.nx/3),58,P.nx%3)}<div class="gp-nx-t"><b>${esc(cc.name)}</b><span>${esc(rankName(x.step))} <i>→</i> <em>${esc(rankName(P.nx))}</em></span><u class="gp-sec"><s style="width:${P.pct.toFixed(0)}%"></s></u><small>${esc(rankRem(cc,x,P))}</small></div><button class="gp-mini" onclick="event.stopPropagation();rankGo('${cc.id}')">Y aller</button></div></section>`; })():"";
  const mycar=on("rank")&&g.step>=0?`<section class="gp-mycar" onclick="go('rangs')" style="--tc:${TIERS[g.tier].c}">${lab("Ton écurie",`${g.n}/${topCats().length} catégories`)}<div class="gp-mycar-t"><b>${esc(TIERS[g.tier].n)}</b><em>${DIVS[g.div]}</em><span>${fr(g.power)} pts</span></div><div class="gp-car sm">${speed(4)}${carImg(g.tier)}</div></section>`:"";
  const wt=on("weight")&&w!=null?(()=>{ const ws=S.weights.slice(-14), mn=Math.min(...ws.map(x=>x.kg)), mx=Math.max(...ws.map(x=>x.kg)), sp=mx-mn||1, pts=ws.map((x,i)=>`${(ws.length>1?i/(ws.length-1)*100:50).toFixed(1)},${(27-(x.kg-mn)/sp*22).toFixed(1)}`).join(" "), dl=ws.length>1?w-ws[0].kg:0;
    return `<section class="gp-wt" onclick="progSeg='poids';go('prog')">${lab("Masse",ws.length>1?(dl>0?"+":"")+fr1(dl)+" kg":"")}<div class="gp-wt-b"><b>${fr1(w)}<small> kg</small></b><svg viewBox="0 0 100 30" preserveAspectRatio="none"><polyline points="${pts}"/></svg></div></section>`; })():"";
  const progs=on("programs")?`<section>${lab("Stratégies",`<a onclick="go('seance')">Tout voir ›</a>`)}<div class="gp-pgs">${[...S.templates.map(t=>({...t,mine:true})),...BUILTIN.filter(b=>b.tag==="Street").slice(0,3),...BUILTIN.filter(b=>b.tag!=="Street")].slice(0,10).map(t=>`<button class="gp-pg" onclick="startFrom('${t.id}')" style="--k:${(TYRE[t.d]||[0,0,"#3fd46a"])[2]}">${tyre(t.d,34)}<small>${t.mine?"Perso":esc(t.tag||"")}</small><b>${esc(t.name)}</b><span>${t.ex.length} exos · ≈ ${estMin(t)} min</span></button>`).join("")}</div></section>`:"";
  const hist=on("history")?`<section>${lab("Derniers Grands Prix",S.sessions.length>3?`<a onclick="go('hist')">Tout voir ›</a>`:"")}${S.sessions.slice(0,3).map((se,i)=>{ const v=vol(se); return `<button class="gp-gp" onclick="go('hist')" style="--i:${i}"><span class="gp-gp-n"><small>GP</small>${S.sessions.length-i}</span><div><b>${esc(se.name)}</b><span>${ago(se.date)} · ${se.exercises.length} exo${se.exercises.length>1?"s":""}${v?` · ${fr(v)} kg`:""}${se.duration?` · ${se.duration} min`:""}</span></div>${se.prs?`<em>${se.prs} meilleur${se.prs>1?"s":""} tour${se.prs>1?"s":""}</em>`:`<i class="gp-gp-f">${FLAG}</i>`}</button>`; }).join("")||`<p class="gp-empty">Aucun Grand Prix couru pour l'instant.</p>`}</section>`:"";
  return wrap("gp-home",`${header(esc(hello),"Grand Prix · "+new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"}))}
  ${S.current?`<button class="gp-live" onclick="go('seance')"><span class="gp-live-d"><i></i>En piste</span><div><b>${esc(S.current.name)}</b><span>${elapsed()} · +${fr(curXP())} XP</span></div><em>Reprendre ›</em></button>`:""}
  ${on("gauge")?`<section class="gp-wsec" style="--gc:${G.g.c}">${lab("Activité du jour",`<button class="gp-q" onclick="gaugeInfo()" aria-label="Comment ça marche">?</button>`)}${wheel(G,T,d.kcal,steps,tierUp)}<p class="gp-phrase">« ${esc(phrase)} »</p></section>`:""}
  ${radio(line)}
  ${S.current||!on("quick")?"":`<section class="gp-acts"><button class="gp-go" onclick="go('seance')"><span class="gp-go-l"><i></i><i></i><i></i><i></i><i></i></span><small>Feu vert</small><b>Partir en piste</b><span>Programmes et séance libre</span></button>
    ${last?`<button class="gp-go2" onclick="repeatLast()"><small>Refaire</small><b>${esc(last.name)}</b></button>`:`<button class="gp-go2" onclick="startWorkout()"><small>Séance libre</small><b>Exos au choix</b></button>`}</section>`}
  ${nx}${mycar}${tele}
  ${on("week")?`<section class="gp-cal">${lab("Calendrier",`${n7} GP sur 7 j · ${streakWeeks()} sem. d'affilée`)}<div class="gp-days">${days}</div></section>`:""}
  ${wt}${progs}${hist}${on("level")?lic():""}
  <button class="gp-custom" onclick="setTab='home';go('reglages')">Personnaliser l'accueil</button>`); }

/* ---------- RANGS : classement des écuries ---------- */
const segH=cur=>`<div class="seg gp-seg">${[["moi","Écuries"],["defis","Défis"],["potes","Paddock"]].map(([kk,l])=>`<button class="${cur===kk?"on":""}" onclick="rangsSeg='${kk}';animateNext=true;render()${kk==="potes"?";loadPotes(true)":""}">${l}</button>`).join("")}</div>`;
function rangs(){
  if(rangsSeg==="defis") return wrap("gp-sub",header("Rangs","Championnat")+segH("defis")+viewDefis());
  if(rangsSeg==="potes") return wrap("gp-sub",header("Rangs","Championnat")+segH("potes")+viewPotes());
  const r=allRanks(), g=globalRank(r), cats=topCats(), lv=levelOf(computeXP().total);
  const unseen=CATS.filter(c=>r[c.id].step>=0&&S.seen[c.id]===undefined);
  let hero;
  if(g.step<0) hero=`<section class="gp-team none">${lab("Ton écurie","sans contrat")}<div class="gp-car">${carImg(0)}</div><p class="gp-team-x">Aucun contrat pour l'instant. Termine une séance avec des exos classés pour signer chez ta première écurie.</p></section>`;
  else { const T=TIERS[g.tier], max=g.step>=TIERS.length*3-1, pct=max?100:Math.max(0,Math.min(100,(g.avg-g.step)*100)), nx=max?null:g.step+1;
    hero=`<section class="gp-team" style="--tc:${T.c};--tc2:${T.c2}">
      <div class="gp-team-k"><span class="gp-tag">Ton écurie</span><span>${g.n}/${cats.length} catégories · <b>${fr(g.power)}</b> pts</span></div>
      <div class="gp-team-n"><b>${esc(T.n)}</b><em>${DIVS[g.div]}</em></div>
      <div class="gp-car">${speed(6)}${carImg(g.tier)}</div>
      <div class="gp-ladder">${TIERS.map((tt,i)=>`<span class="${i<g.tier?"past":i===g.tier?"cur":"fut"}" title="${esc(tt.n)}">${helmS(i,32)}</span>`).join("")}</div>
      ${nx!=null?`<div class="gp-team-p"><span>Transfert vers <b style="color:${TIERS[Math.floor(nx/3)].c}">${esc(rankName(nx))}</b></span><b>${Math.round(pct)} %</b></div><u class="gp-sec big"><s style="width:${pct.toFixed(1)}%"></s></u><p class="gp-team-x">Ton écurie, c'est la moyenne de toutes tes catégories : fais monter la plus faible pour changer d'écurie.</p>`:`<div class="gp-team-p"><span>Tout en haut de la grille</span><b>MAX</b></div>`}
    </section>`; }
  const nb=nearest(), nxt=nb?(()=>{ const {c,x,P}=nb, nT=TIERS[Math.floor(P.nx/3)]; return `<section class="gp-nx" onclick="rankDetail('${c.id}')" style="--tc:${nT.c}">${lab("Prochain transfert",`${Math.round(P.pct)} %`)}<div class="gp-nx-b">${helm(Math.floor(P.nx/3),58,P.nx%3)}<div class="gp-nx-t"><b>${esc(c.name)}</b><span>${esc(rankName(x.step))} <i>→</i> <em>${esc(rankName(P.nx))}</em></span><u class="gp-sec"><s style="width:${P.pct.toFixed(0)}%"></s></u><small>${esc(rankRem(c,x,P))}</small></div><button class="gp-mini" onclick="event.stopPropagation();rankGo('${c.id}')">Y aller</button></div></section>`; })():"";
  const rows=cats.map(c=>({c,x:r[c.id]}));
  const mys=rows.filter(o=>o.x.step>=0&&S.seen[o.c.id]===undefined), ranked=rows.filter(o=>o.x.step>=0&&S.seen[o.c.id]!==undefined).map(o=>({...o,P:rankProg(o.c,o.x)})).sort((a,b)=>b.x.step-a.x.step||b.P.pct-a.P.pct), nc=rows.filter(o=>o.x.step<0);
  const tr=(o,pos)=>{ const {c,x,P}=o, T=TIERS[x.tier], nT=P.nx!=null?TIERS[Math.floor(P.nx/3)]:null;
    const val=c.composite?`<span class="gp-subs">${c.composite.map(id=>helmS(r[id].tier,20)).join("")}</span>`:`<b>${c.special==="steps"?fr(x.score):fr1(x.score)}<small> ${esc(c.unit)}</small></b>`;
    return `<button class="gp-tr${pos===1?" p1":""}" style="--tc:${T.c};--i:${pos}" onclick="rankDetail('${c.id}')"><span class="gp-tr-p">${pos}</span><i class="gp-tr-c"></i><span class="gp-tr-h">${helmS(x.tier,36)}</span><div class="gp-tr-n"><b>${esc(c.name)}</b><span>${esc(rankName(x.step))}</span></div><div class="gp-tr-v">${val}${P.nx!=null?`<span class="gp-tr-g"><u><s style="width:${P.pct.toFixed(0)}%;background:${nT.c}"></s></u>${Math.round(P.pct)}%</span>`:`<span class="gp-tr-g max">MAX</span>`}</div></button>`; };
  const tower=`<section class="gp-tower">${lab("Classement",`${ranked.length} classée${ranked.length>1?"s":""} · ${cats.length}`)}<div class="gp-tr-hd"><span>Pos</span><span>Catégorie · écurie</span><span>Perf · transfert</span></div>
    ${mys.map(o=>`<button class="gp-tr mys" onclick="revealOne('${o.c.id}')"><span class="gp-tr-p">?</span><i class="gp-tr-c"></i><span class="gp-tr-h">${emblem(-1,36,true)}</span><div class="gp-tr-n"><b>${esc(o.c.name)}</b><span>Contrat scellé</span></div><div class="gp-tr-v"><span class="gp-tr-g new">Révéler</span></div></button>`).join("")}
    ${ranked.map((o,i)=>tr(o,i+1)).join("")}
    ${nc.map(o=>`<button class="gp-tr nc" onclick="${o.c.special==="steps"&&!o.x.has?"stepsBox()":`rankDetail('${o.c.id}')`}"><span class="gp-tr-p">NC</span><i class="gp-tr-c"></i><span class="gp-tr-h"><span class="gp-nh"></span></span><div class="gp-tr-n"><b>${esc(o.c.name)}</b><span>${o.x.has?"Non classé":"Pas de télémétrie"}</span></div><div class="gp-tr-v"><span class="gp-tr-g">${o.c.special==="steps"&&!o.x.has?"Note tes pas":"—"}</span></div></button>`).join("")}</section>`;
  const cnt={}; cats.forEach(c=>{ const x=r[c.id]; if(x.step>=0) cnt[x.tier]=(cnt[x.tier]||0)+1; }); const mx=Math.max(1,...Object.values(cnt));
  const cons=`<section class="gp-cons">${lab("Championnat constructeurs","catégories par écurie")}${TIERS.map((tt,i)=>({tt,i,n:cnt[i]||0})).reverse().map(o=>`<div class="gp-cn${o.n?"":" z"}" style="--tc:${o.tt.c}"><i></i><span>${esc(o.tt.n)}</span><u><s style="width:${(o.n/mx*100).toFixed(0)}%"></s></u><b>${o.n}</b></div>`).join("")}</section>`;
  return wrap("gp-ranks",`${header("Rangs","Championnat")}${segH("moi")}
  ${unseen.length?`<button class="gp-reveal" onclick="revealAll()"><span class="gp-tag">Nouveau</span><b>${unseen.length} contrat${unseen.length>1?"s":""} à révéler</b><em>Ouvrir ›</em></button>`:""}
  ${hero}${nxt}${tower}${cons}${lic()}
  <p class="gp-note">Écuries : ${TIERS.map(t=>`<b style="color:${t.c}">${esc(t.n)}</b>`).join(" › ")}, chacune en 3 divisions (I › II › III). Touche une catégorie pour voir les paliers.</p>`); }

/* ---------- SÉANCE : stratégie de course ---------- */
let AC={}; const an=t=>AC[t.id]||(AC[t.id]=analyzeProgram(t.ex,t.ty||"fullbody"));
function strat(t,mine){ const A=an(t), G=gradeOf(A.total), TY=TYRE[t.d];
  return `<div class="gp-st" style="--k:${TY?TY[2]:"#3fd46a"}"><div class="gp-st-h">${tyre(t.d,42)}<div class="gp-st-t"><small>${mine?"Perso":esc(t.tag||"")}${t.d?` · ${DIFF[t.d].n}`:""}</small><b>${esc(t.name)}</b><span>${t.ex.length} exos · ${t.ex.reduce((a,e)=>a+e[1],0)} séries · ≈ ${estMin(t)} min</span></div><div class="gp-st-g" style="--g:${G[1]}"><b>${G[0]}</b><small>${A.total}</small></div></div>
    <div class="gp-st-ex">${t.ex.map((e,i)=>`<span><em>${String(i+1).padStart(2,"0")}</em>${esc(e[0])}<i>×${e[1]}</i></span>`).join("")}</div>
    <div class="gp-st-f"><button class="gp-st-go" onclick="startFrom('${t.id}')">Lancer</button>${mine?`<button onclick="editTpl('${t.id}')">Modifier</button><button class="bad" onclick="confirmBox('Supprimer ce programme ?','delTpl(\\'${t.id}\\')')">Supprimer</button>`:`<button onclick="dupTpl('${t.id}')">Copier</button>`}<button onclick="progAnalysisModal('${t.id}')">Analyse ›</button></div></div>`; }
function seance(){
  if(S.current) return workout();
  AC={};
  const tags=["Tous","Street","Défis","PPL","Full body","Upper / Lower","Cardio","Perso"], last=S.sessions[0];
  const list=progFilter==="Perso"?[]:BUILTIN.filter(b=>progFilter==="Tous"||b.tag===progFilter).slice().sort((a,b)=>progFilter==="Tous"?0:a.d-b.d);
  const groups={}; list.forEach(t=>(groups[t.tag]=groups[t.tag]||[]).push(t));
  const recent=new Set(S.sessions.slice(0,3).map(x=>x.name)), pool=[...S.templates,...BUILTIN].filter(t=>!recent.has(t.name));
  const rec=pool.map(t=>({t,sc:an(t).total+(S.templates.includes(t)?15:0)})).sort((a,b)=>b.sc-a.sc)[0];
  const rest=last?dayDiff(last.date):null;
  const msg=(last?`Dernier Grand Prix ${rest<=0?"aujourd'hui":rest===1?"hier":`il y a ${rest} jours`} : « ${last.name} ». `:"Aucune course enregistrée. ")+(rec?`Stratégie conseillée : « ${rec.t.name} ».`:"");
  return wrap("gp-strat",`${header("Séance","Stratégie de course")}
  ${radio(msg,"Stratégie",rec?`<button class="gp-mini" onclick="event.stopPropagation();startFrom('${rec.t.id}')">Lancer la stratégie ›</button>`:"")}
  <section class="gp-acts"><button class="gp-go" onclick="startWorkout()"><span class="gp-go-l"><i></i><i></i><i></i><i></i><i></i></span><small>Feu vert</small><b>Séance libre</b><span>Tu choisis tes exos</span></button>
    ${last?`<button class="gp-go2" onclick="repeatLast()"><small>Refaire</small><b>${esc(last.name)}</b></button>`:`<button class="gp-go2" onclick="newTpl()"><small>Créer</small><b>Ta stratégie</b></button>`}</section>
  <div class="gp-chips">${tags.map(gg=>`<button class="${progFilter===gg?"on":""}" onclick="progFilter='${gg}';animateNext=true;render()">${gg}</button>`).join("")}</div>
  <div class="gp-tyres">${TYRE.slice(1).map((t,i)=>`<span>${tyre(i+1,18)}${DIFF[i+1].n}</span>`).join("")}</div>
  ${(progFilter==="Tous"||progFilter==="Perso")?`<section>${lab("Mes stratégies",`<a onclick="newTpl()">＋ Créer</a>`)}${S.templates.map(t=>strat(t,true)).join("")||`<p class="gp-empty">Crée la tienne, copie une stratégie type, ou enregistre une séance depuis l'historique.</p>`}</section>`:""}
  ${Object.entries(groups).map(([gg,l])=>`<section>${lab(gg==="Street"?"Street workout":esc(gg),`${l.length}`)}${l.map(t=>strat(t,false)).join("")}</section>`).join("")}`); }
/* ---------- EN PISTE (séance en cours) ---------- */
function workout(){
  const c=S.current, done=c.exercises.reduce((a,e)=>a+e.sets.filter(x=>x.done).length,0), total=c.exercises.reduce((a,e)=>a+e.sets.length,0), rest=S.profile.rest||90;
  const fi=c.exercises.findIndex(e=>e.sets.some(x=>!x.done)), v=vol(c), km=sessKm(c);
  const laps=c.exercises.flatMap(e=>e.sets.map(x=>x.done)).slice(0,60), cur=laps.indexOf(false);
  const ex=c.exercises.map((e,i)=>exBlock(e,i).replace('<div class="ex">',`<div class="ex gp-ex${i===fi?" focus":""}${e.sets.length&&e.sets.every(x=>x.done)?" fin":""}" style="--i:${i}"><span class="gp-ex-n">${String(i+1).padStart(2,"0")}</span>`)).join("");
  return wrap("gp-wo",`<section class="gp-hud">
    <div class="gp-hud-top"><span class="gp-live-d"><i></i>En piste</span><button class="gp-date" onclick="pickWkDate()">${wkDateLbl()}</button></div>
    <h1 contenteditable="true" spellcheck="false" onblur="renameCur(this.innerText)" onkeydown="if(event.key==='Enter'){event.preventDefault();this.blur()}">${esc(c.name)}</h1>
    <div class="gp-hud-g"><div class="gp-lap"><small>Tour</small><b>${done}<span>/${total}</span></b></div><div><small>Temps</small><b id="elapsed">${elapsed()}</b></div><div><small>${km&&!v?"Distance":"Charge"}</small><b>${v?fr(v):km?fr1(km):"—"}<span>${km&&!v?"km":"kg"}</span></b></div><div class="xp"><small>XP</small><b>+${fr(curXP())}</b></div></div>
    ${laps.length?`<div class="gp-laps">${laps.map((x,i)=>`<i class="${x?"on":""}${i===cur?" cur":""}"></i>`).join("")}</div>`:""}
  </section>
  <button class="gp-flag" onclick="finishWorkout()"><span class="gp-flag-c"></span><b>Drapeau à damier</b><small>Terminer la séance</small></button>
  <div class="gp-pit"><span>Arrêt aux stands</span>${[30,45,60,90,120,180].map(x=>`<button class="${rest===x?"on":""}" onclick="setRest(${x})">${x<60?x+"s":x%60?Math.floor(x/60)+"m"+(x%60):(x/60)+"min"}</button>`).join("")}</div>
  ${ex||`<p class="gp-empty" style="text-align:center;padding:20px 0">Ajoute ton premier exercice.</p>`}
  <button class="gp-add" onclick="pickerTarget='workout';openPicker()">＋ Ajouter un exercice</button>
  <button class="gp-dnf" onclick="confirmBox('Abandonner la séance ? Rien ne sera enregistré.','cancelWorkout()')">Abandon · DNF</button>`); }
/* ---------- PROGRÈS / NUTRITION / RÉGLAGES : pages de base + télémétrie ---------- */
function prog(){ const now=Date.now(), wk=weekBounds(), inW=(a,b)=>S.sessions.filter(x=>x.date>=a&&x.date<b);
  const cur=inW(wk.start,now+1), prev=inW(wk.start-7*864e5,wk.start), vC=cur.reduce((a,x)=>a+vol(x),0), vP=prev.reduce((a,x)=>a+vol(x),0), dd=vP?Math.round((vC-vP)/vP*100):null;
  const pr30=S.sessions.filter(x=>x.date>now-30*864e5).reduce((a,x)=>a+(x.prs||0),0), n30=S.sessions.filter(x=>x.date>now-30*864e5).length;
  const ana=`<section class="gp-ana">${lab("Télémétrie","semaine en cours")}<div class="gp-ana-g"><div><small>Charge</small><b>${fr(vC)}<i> kg</i></b>${dd!=null?`<em class="${dd>=0?"up":"dn"}">${vC/vP>=3?"×"+fr1(vC/vP):(dd>=0?"+":"")+dd+" %"} vs S-1</em>`:"<em>&nbsp;</em>"}</div><div><small>GP · 30 j</small><b>${n30}</b><em>${cur.length} cette semaine</em></div><div class="pu"><small>Meilleurs tours</small><b>${pr30}</b><em>sur 30 j</em></div></div></section>`;
  return wrap("gp-page",viewProg().replace(/(<\/header>)/,"$1"+ana)); }
function nutri(){ const c=calc();
  const ds=Array.from({length:7},(_,i)=>{ const dt=new Date(); dt.setDate(dt.getDate()-6+i); const kk=todayKey(dt), t=dayTotals(kk); return {k:kk,t,l:"LMMJVSD"[(dt.getDay()+6)%7],now:kk===todayKey()}; });
  const logged=ds.filter(x=>x.t.kcal>0), avg=logged.length?logged.reduce((a,x)=>a+x.t.kcal,0)/logged.length:0, pAvg=logged.length?logged.reduce((a,x)=>a+x.t.p,0)/logged.length:0, mx=Math.max(c?c.target*1.25:1,...ds.map(x=>x.t.kcal));
  const top=c?`<section class="gp-fuel">${lab("Carburant · 7 jours",`${logged.length}/7 jours notés`)}<div class="gp-fuel-g"><div class="gp-fuel-b"><i class="tg" style="bottom:${(c.target/mx*100).toFixed(1)}%"><span>Objectif</span></i>${ds.map(x=>`<div class="${x.now?"now":""}${x.t.kcal>c.target*1.08?" over":""}"><s style="height:${(x.t.kcal/mx*100).toFixed(1)}%"></s><span>${x.l}</span></div>`).join("")}</div>
    <div class="gp-fuel-s"><div><b>${fr(Math.round(avg))}</b><span>kcal / jour</span></div><div><b>${c.prot?Math.round(pAvg/c.prot*100):0} %</b><span>protéines</span></div></div></div></section>`:"";
  let h=viewNutri(); if(c&&typeof kcalWeek==="function") h=h.replace(`<h2>7 derniers jours</h2><div class="card">${kcalWeek(c.target)}</div>`,"");
  return wrap("gp-page",h.replace(/(<\/header>)/,"$1"+top)); }
function reglages(){ return wrap("gp-page gp-set",viewSettings()); }
return {home,rangs,seance,prog,nutri,reglages};
})();
if(typeof applyTheme==="function"){ applyTheme(); render(); }
