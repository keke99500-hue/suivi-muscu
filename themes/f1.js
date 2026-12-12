/* Thème F1 : l'ingénieur de course à la radio (répliques, consultation, feux de départ, paliers). Chargé seulement quand le thème est actif.
   Parodie à usage perso : aucun logo, nom de marque ou livrée réelle, visuels originaux. */
function packF1(){ return {
  id:"f", key:"f1", name:"RADIO", title:"Ton ingénieur", aria:"Parler à ton ingénieur", cls:"th-f1", world:"f1", worldHtml:f1WorldHtml, trans:"f1-trans", burst:"f1-burst",
  avatar:f1Avatar, line:f1Line, answer:f1Answer, Q:F1_Q, setLines:f1SetLines, rest:F1_REST, voice:F1_VOICE, lore:F1_LORE, gauge:()=>F1_GAUGE, gaugeIcon:f1GaugeIcon, annonce:f1Annonce,
  intro:f1Intro, introSel:".f1-intro", introDelay:5600,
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
  d.innerHTML=`<div class="f1-gantry">${[0,1,2,3,4].map(i=>`<div class="f1-pod" style="--k:${i}"><i></i><i></i></div>`).join("")}</div>
    <div class="f1-go">Lights out</div>
    <div class="f1-intro-t">${f1Avatar(true)}<b>RADIO</b><span>Ingénieur de course · Canal 1</span><p>${h<12?"Radio check.":h<18?"Cinq sur cinq.":"Course de nuit."} Pneus chauds, voiture prête. On va chercher la victoire.</p></div>`;
  document.body.appendChild(d);
  [0,1,2,3,4].forEach(i=>T.push(setTimeout(()=>haptic(18),300+i*500))); T.push(setTimeout(()=>haptic([40,30,80]),3000));
  T.push(setTimeout(()=>{ if(d.isConnected) close(); },5400)); }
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
// Décor : circuit de nuit (tribune, projecteurs, vibreurs, voitures qui passent)
function f1WorldHtml(lite){
  let seed=11; const rnd=()=>{ seed=(seed*9301+49297)%233280; return seed/233280; };
  let stand="", x=0; while(x<400){ const w=18+rnd()*26, h=34+rnd()*22; stand+=`<rect x="${x.toFixed(1)}" y="${(200-h).toFixed(1)}" width="${(w-2).toFixed(1)}" height="${h.toFixed(1)}" fill="#0c0d12"/>`;
    for(let k=0;k<4;k++) if(rnd()<.55) stand+=`<rect x="${(x+3+rnd()*(w-8)).toFixed(1)}" y="${(204-h+rnd()*(h-10)).toFixed(1)}" width="1.6" height="1.6" fill="${rnd()<.3?"#ff3b30":"#ffe9c2"}" opacity=".7"/>`; x+=w; }
  const poles=[40,150,260,360].map(px=>`<path d="M${px},200 L${px},70" stroke="#16171d" stroke-width="3"/><rect x="${px-14}" y="62" width="28" height="9" rx="1" fill="#e8ecf2"/>`).join("");
  const kerb=(y0,y1,flip)=>{ let o=""; for(let i=0;i<14;i++){ const a=i/14, b=(i+1)/14, L=v=>flip?400-v:v, xa=L(-60+a*a*240), xb=L(-60+b*b*240); o+=`<path d="M${xa.toFixed(1)},${(y0+(y1-y0)*a*a).toFixed(1)} L${xb.toFixed(1)},${(y0+(y1-y0)*b*b).toFixed(1)} L${(xb+(flip?-10:10)).toFixed(1)},${(y0+(y1-y0)*b*b).toFixed(1)} L${(xa+(flip?-10:10)).toFixed(1)},${(y0+(y1-y0)*a*a).toFixed(1)}Z" fill="${i%2?"#f2f2f2":"#e8101b"}"/>`; } return o; };
  return `<div class="f1-sky"></div>
    <div class="f1-flood a"></div><div class="f1-flood b"></div>${lite?"":`<div class="f1-flood c"></div>`}
    <div class="f1-scene"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice">${poles}<g>${stand}</g>
      <path d="M0,200 L400,200 L400,300 L0,300Z" fill="#101116"/><path d="M0,214 L400,214" stroke="#2a2c33" stroke-width="1"/>
      <path d="M0,244 L400,244" stroke="#f2f2f2" stroke-width="1.4" stroke-dasharray="18 14" opacity=".35"/>
      <g>${Array.from({length:20},(_,i)=>`<rect x="${i*20}" y="205" width="10" height="5" fill="${i%2?"#f2f2f2":"#e8101b"}"/>`).join("")}</g>${kerb(300,290,false)}${kerb(300,290,true)}</svg></div>
    <div class="f1-car a"><i></i></div><div class="f1-car b"><i></i></div>${lite?"":`<div class="f1-car c"><i></i></div>`}
    <div class="f1-vig"></div>`; }
if(typeof applyTheme==="function"){ applyTheme(); render(); }
