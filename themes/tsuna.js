/* Thème Tsuna : compagnon (répliques, consultation, apparition, paliers). Chargé seulement quand le thème est actif. */
var tsPick=a=>a[Math.floor(Math.random()*a.length)];
// Remarques par page : coach calme et déterminé, dans l'esprit de Tsuna en Hyper mode
function tsLine(where){
  const d=rpDaysSince(), h=new Date().getHours();
  if(where==="hello"){ const hi=h<6?"Il est tard. Le repos fait partie de l'entraînement, ne l'oublie pas.":h<12?"Bonjour. La flamme est allumée, on commence quand tu veux.":h<18?"Je suis là. Concentre-toi sur ton objectif.":"Bonsoir. Il reste du temps pour avancer aujourd'hui.";
    return d==null?`${hi} Pas encore de séance : la première est la plus importante.`:d>=4?`${hi} ${d} jours sans entraînement. On reprend aujourd'hui, ensemble.`:`${hi} Touche-moi si tu as besoin d'un conseil.`; }
  if(where==="home"){ if(d==null) return "Aucune séance pour l'instant. Chaque boss a commencé par un premier pas.";
    if(d>=4) return `${d} jours sans t'entraîner. Ta flamme faiblit. Rallume-la aujourd'hui.`;
    if(d===0) return tsPick(["Séance faite. Récupère bien, c'est là que tu deviens plus fort.","Bon travail aujourd'hui. Mange, dors, et on recommence."]);
    const st=streakWeeks(); return st>1?`${st} semaines sans lâcher. C'est ça, la vraie volonté.`:"Ton corps est prêt. Il ne manque que ta décision."; }
  if(where==="seance"){ if(S.current) return tsPick(["Pour ceux qui comptent sur toi, va jusqu'au bout.","Chaque répétition renforce ta résolution.","Concentre-toi sur la série devant toi. Rien d'autre."]);
    const N=rpNeglected(); if(N.never.length&&S.sessions.length){ const c=tsPick(N.never).c; return `${c.name} n'a jamais été travaillé. Ajoute « ${c.src[0][0]} » : on ne laisse aucun point faible.`; }
    if(N.old&&N.old.days>=6) return `${N.old.c.name} : ${N.old.days} jours sans travail. Intègre-le aujourd'hui.`;
    return "Choisis ton programme. Je reste à tes côtés pendant toute la séance."; }
  if(where==="rangs"){ const nx=rpNextRank(), wk=rpWeakest();
    if(nx&&(!wk||Math.random()<.6)) return `${nx.c.name} : ${Math.round(nx.P.pct)} % vers ${rankName(nx.P.nx)}. ${rankRem(nx.c,nx.x,nx.P)}. Tu peux le faire.`;
    if(wk) return `Ton point faible, c'est ${wk.c.name} (${rankName(wk.x.step)}). Une famille est aussi forte que son membre le plus faible.`;
    return "Aucun rang pour l'instant. Fais une séance avec des exos classés et on avancera."; }
  if(where==="prog"){ const p=rpProgress(); if(p.length) return `${p[0].n} : +${p[0].p} % en 30 jours. Ta volonté porte ses fruits.`;
    return "Pas encore assez d'historique. Continue, les progrès viendront."; }
  if(where==="nutri"){ const n=rpNutri(); if(!n.ok) return "Complète ton profil pour que je puisse calculer tes besoins."; if(!n.k) return "Tu n'as rien noté aujourd'hui. Sans carburant, la flamme s'éteint.";
    if(n.p>=n.pt) return `Protéines atteintes (${n.p} g). Ton corps a ce qu'il faut pour récupérer.`;
    return `Il te manque ${n.pt-n.p} g de protéines et ${Math.max(0,n.kt-n.k)} kcal. Mange avant ce soir.`; }
  return null; }
var TS_Q=[["quoi","Je travaille quoi ?"],["semaine","Bilan de ma semaine"],["faible","Mon point faible"],["rang","Mon prochain rang"],["records","Mes records"],["nutri","Ma nutrition"],["qui","Qui es-tu ?"]];
function tsAnswer(k){
  if(k==="qui") return "🔥 Tsuna\nJe protège ceux qui comptent sur moi. Aujourd'hui, c'est toi.\nJe suis ton coach : je surveille tes séances, tes rangs et ta récupération. Tant que tu avances, je ne te lâche pas.";
  if(!S.sessions.length&&k!=="nutri") return "🔥 Premier pas\nAucune séance enregistrée. Fais la première, et je pourrai te guider.";
  if(k==="quoi"){ const N=rpNeglected(), d=rpDaysSince(); let t="🔥 Plan\n";
    if(d===0) t+="Tu t'es déjà entraîné aujourd'hui. Le repos fait partie du plan.\n";
    if(N.old) t+=`${N.old.c.name} : rien depuis ${N.old.days} jour${N.old.days>1?"s":""}. Commence par « ${N.old.c.src[0][0]} ».`;
    if(N.never.length) t+=`\nJamais travaillé : ${N.never.slice(0,3).map(x=>x.c.name).join(", ")}.`;
    return t.trim()==="🔥 Plan"?"🔥 Plan\nTout est travaillé régulièrement. Choisis ta séance et donne tout.":t; }
  if(k==="semaine"){ const w=rpWeek(); const dv=w.pv&&w.v?Math.round((w.v/w.pv-1)*100):null;
    return `🔥 Bilan\nCette semaine : ${w.n} séance${w.n>1?"s":""}, ${fr(w.v)} kg.\nSemaine d'avant : ${w.pn} séance${w.pn>1?"s":""}, ${fr(w.pv)} kg.${dv!=null?`\nVolume : ${dv>=0?"+":""}${dv} %.`:""}\n${w.n>=w.pn&&w.n>0?"Tu progresses. Garde cette résolution.":"Tu ralentis. Relève-toi, une séance de plus suffit à repartir."}`; }
  if(k==="faible"){ const wk=rpWeakest(); if(!wk) return "🔥 Point faible\nAucun rang pour l'instant."; const c=wk.c, Pp=rankProg(c,wk.x);
    return `🔥 Point faible\n${c.name} (${rankName(wk.x.step)}). C'est lui qui retient ton rang global.\n${Pp.nx!=null?`Prochain : ${rankName(Pp.nx)}. ${rankRem(c,wk.x,Pp)}.`:""}${c.src?`\nExercice conseillé : « ${c.src[0][0]} ».`:""}`; }
  if(k==="rang"){ const nx=rpNextRank(); if(!nx) return "🔥 Objectif\nAucun rang à viser pour l'instant.";
    return `🔥 Objectif\n${nx.c.name} : ${Math.round(nx.P.pct)} % vers ${rankName(nx.P.nx)}.\n${rankRem(nx.c,nx.x,nx.P)}.\n${nx.P.pct>=80?"Tu y es presque. Va le chercher.":nx.P.pct>=50?"C'est à ta portée.":"Encore du travail. On y arrivera, pas à pas."}`; }
  if(k==="records"){ const r=rpRecent(); return r.length?`🔥 Records (30 jours)\n${r.map(x=>"✦ "+x).join("\n")}\nJe suis fier de toi.`:"🔥 Records\nAucun record en 30 jours. Augmente légèrement la charge sur un exercice de base."; }
  if(k==="nutri"){ const n=rpNutri(); if(!n.ok) return "🔥 Nutrition\nRenseigne poids, taille et objectif dans Nutrition, et je calculerai tes besoins.";
    return `🔥 Nutrition\nCalories : ${fr(n.k)} / ${fr(n.kt)} kcal.\nProtéines : ${n.p} / ${n.pt} g.\n${!n.k?"Rien de noté aujourd'hui : mange avant ta prochaine séance.":n.p>=n.pt?"Protéines atteintes. Parfait.":`Encore ${n.pt-n.p} g de protéines à prendre.`}`; }
  return ""; }
function tsSetLines(e,kind){ return kind==="fatigue"?`Tes reps baissent sur ${e.name}. Respire, prends une pause un peu plus longue, puis repars.`:kind==="last"?tsPick([`Dernière série de ${e.name}. Avec ta dernière volonté.`,`La dernière. Ne regrette rien.`,`Une seule encore. Brûle tout ce qu'il te reste.`]):tsPick(["Bien. Ta flamme est stable.","Propre. Continue comme ça.","Je le sens. Tu es concentré."]); }
var TS_REST=["Respire. Ta flamme se recharge.","Moitié de la pause. Rassemble ta volonté.","Bientôt. Garde ta résolution."];
var TS_VOICE=[["Rien pour l'instant.","Rien pour l'instant. On commence quand tu veux."],["Pas encore de données sur cet exo.","Aucune donnée sur cet exo pour l'instant."],["Pas encore de données","Pas encore de données"],["Termine une séance pour voir ta progression.","Termine une séance, et je te montrerai ta progression."],["Termine une séance avec des exos classés pour obtenir tes premiers rangs.","Fais une séance avec des exos classés pour entrer dans la famille."],["Pas encore de séance enregistrée.","Aucune séance enregistrée. La première t'attend."],["Pas encore d'aliment récent.","Aucun aliment récent."],["Aucune séance pour l'instant.","Aucune séance pour l'instant."],["Aucun exercice.","Aucun exercice."]];
var TS_LORE=["Ta flamme a dépassé ta limite.","Avec ta dernière volonté, tu l'as fait.","Je savais que tu en étais capable.","Ce record, c'est la preuve de ta résolution."];
// Apparition : BANG ! (la balle de la Dernière Volonté), puis la flamme s'allume
function tsIntro(force){
  if(!rpOn()) return; const k=todayKey(); let seen=""; try{ seen=localStorage.getItem("tsIntro")||""; }catch(_){}
  if(!force&&seen===k) return; try{ localStorage.setItem("tsIntro",k); }catch(_){}
  document.querySelectorAll(".rb-intro").forEach(x=>x.remove());
  const d=document.createElement("div"); d.className="rb-intro"; d.onclick=()=>{ d.classList.add("out"); setTimeout(()=>d.remove(),350); };
  d.innerHTML=`<div class="rb-bang"><span>BANG !</span></div>${tsAvatar(true,true)}<div class="rb-intro-t"><b>TSUNA</b><span>Hyper mode · Flamme du Ciel</span><p>Je suis là. Aujourd'hui encore, on avance ensemble, jusqu'au bout.</p></div>`;
  document.body.appendChild(d); haptic([60,30,30]); setTimeout(()=>{ if(d.isConnected){ d.classList.add("out"); setTimeout(()=>d.remove(),350); } },3900); }
// Décor
function rbWorldHtml(lite){
  return `<div class="rb-glow"></div><div class="rw-mana rb-embers">${Array.from({length:lite?4:7},(_,i)=>`<i style="left:${(i*41+9)%100}%;animation-duration:${12+(i%4)*3}s;animation-delay:-${((i*3.7)%14).toFixed(1)}s"></i>`).join("")}</div>`; }
// Paliers d'activité du jour
var GAUGE_TS=[
  {min:0,n:"Civile",e:"🛋️",c:"#9aa0a8",t:["Pas encore de mouvement. La famille attend que tu te lèves.","Un civil, pour l'instant. Rien d'irréversible.","Lève-toi. Personne ne devient Don assis."]},
  {min:1,n:"Fattorino",e:"📦",c:"#c8a06a",t:["Premières courses pour la famille. C'est un début.","Tu bouges. Continue, on te remarque.","Chaque livraison compte."]},
  {min:120,n:"Esattore",e:"💰",c:"#5fe36a",t:["Tu encaisses les séries comme un collecteur.","Le travail paie. Continue.","Ta journée commence à rapporter."]},
  {min:260,n:"Uomo d'onore",e:"🎩",c:"#3fa9ff",t:["Homme d'honneur. Ta parole et tes séries comptent.","Fiable et solide. La famille te respecte.","Tu tiens tes engagements."]},
  {min:420,n:"Sicario",e:"🗡️",c:"#a35cff",t:["Précis et froid. Chaque série touche sa cible.","Concentré. Rien ne t'arrête.","Travail propre, sans un mot de trop."]},
  {min:650,n:"Braccio destro",e:"✊",c:"#ff4a3a",t:["Le bras droit du boss. On compte sur toi.","Tu portes la famille aujourd'hui.","Puissance et loyauté."]},
  {min:950,n:"Don",e:"💍",c:"#ff8a1f",t:["On baise ta bague. Journée de Don.","Ton nom fait trembler le quartier.","Tu commandes, ton corps obéit."]},
  {min:1300,n:"Padrino",e:"👑",c:"#ffc23a",t:["Le Parrain. Il n'y a rien au-dessus.","Une journée qui restera dans l'histoire de la famille.","Tout le monde te doit le respect."]}
];
function tsGaugeIcon(i,c,size){
  const s='stroke="'+c+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"', f='fill="'+c+'"';
  const I=[
    `<path d="M8,30 L8,22 L40,22 L40,30 M6,30 L42,30 L42,36 L6,36Z M10,36 L10,40 M38,36 L38,40" ${s}/><path d="M14,22 L14,16 L34,16 L34,22" ${s}/>`,
    `<path d="M8,18 L24,10 L40,18 L40,36 L24,44 L8,36Z M8,18 L24,26 L40,18 M24,26 L24,44" ${s}/><path d="M16,14 L32,22" ${s} opacity=".6"/>`,
    `<path d="M18,10 L30,10 L27,16 L21,16Z" ${s}/><path d="M21,16 C10,20 8,40 24,42 C40,40 38,20 27,16" ${s}/><path d="M24,24 L24,36 M28,26 C26,24 21,24 21,27 C21,30 28,30 28,33 C28,36 22,36 20,34" ${s}/>`,
    `<path d="M14,28 C14,16 18,10 24,10 C30,10 34,16 34,28Z" ${s}/><path d="M14,24 L34,24" ${s}/><path d="M4,30 Q24,40 44,30 Q38,36 24,37 Q10,36 4,30Z" ${s}/>`,
    `<path d="M24,4 L28,30 L24,34 L20,30Z" ${s}/><path d="M14,30 L34,30 M24,34 L24,44 M20,44 L28,44" ${s}/>`,
    `<path d="M14,44 L14,26 C14,20 18,18 24,18 L30,18 C36,18 38,22 38,28 L38,44Z" ${s}/><path d="M20,18 L20,28 M26,18 L26,28 M32,18 L32,28" ${s}/>`,
    `<ellipse cx="24" cy="32" rx="12" ry="9" ${s}/><rect x="17" y="8" width="14" height="12" rx="4" ${s}/><path d="M24,10 L28,14 L24,18 L20,14Z" ${f}/>`,
    `<path d="M8,30 L6,12 L16,20 L24,6 L32,20 L42,12 L40,30Z" ${s}/><path d="M8,36 L40,36" ${s}/><circle cx="24" cy="6" r="2" ${f}/><circle cx="16" cy="20" r="1.6" ${f}/><circle cx="32" cy="20" r="1.6" ${f}/>`
  ];
  return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">${I[Math.max(0,Math.min(7,i))]}</svg>`; }

function packTsuna(){ return {
  id:"t", key:"tsuna", name:"TSUNA", title:"Tsuna", aria:"Parler à Tsuna", cls:"th-rb", world:"rb", worldHtml:rbWorldHtml, trans:"rb-trans", burst:"rb-burst",
  avatar:(big)=>tsAvatar(big), line:tsLine, answer:tsAnswer, Q:TS_Q, setLines:tsSetLines, rest:TS_REST, voice:TS_VOICE, lore:TS_LORE, gauge:()=>GAUGE_TS, gaugeIcon:tsGaugeIcon, annonce:tsAnnonce,
  intro:tsIntro, introSel:".rb-intro", introDelay:4400,
  toastP:m=>/impossible|Indique|Ajoute|erreur|Erreur|échou|Hors ligne|Pas de|Aucun/.test(m)?"Reborn :":/record|terminé|appliqué|enregistr|ajouté|C'est parti|✅|🎯|Sauvegard|copié|Nouveau/.test(m)?"🔥":"Reborn :",
  tierSay:n=>{ tsIgnite(); return `Nouveau palier : ${n}. Je sens ta flamme grandir.`; },
  timerIcon:"✕", timerEnd:"BANG ! Pause finie, Reborn attend.",
  recordSay:["Ce record, c'est ta dernière volonté qui l'a fait.","Je savais que tu en étais capable.","Nouvelle limite. Ne t'arrête pas là."], recordK:"🔥 DERNIÈRE VOLONTÉ", recordT:"Limite brûlée",
  repK:"🔥 FIN DU COMBAT", repT:"Bilan de séance", repHead:"Les mots de Tsuna", bullet:"✦", prsTxt:"Ta flamme a dépassé ta limite.", downTxt:"Un jour difficile. Même un boss en a.",
  repFin:(c,hit)=>c.duration>=75?"Longue séance. Mange bien, hydrate-toi et dors.":hit.length?`Laisse ${hit[0]} se reposer 48 h. Ta flamme reviendra plus forte.`:"Repose-toi bien.",
  weekK:"🔥 BILAN DE LA SEMAINE", weekT:"La semaine dernière", weekBtn:"Compris !",
  weekFin:(ok,n,wk)=>ok?"Tu progresses. Garde cette résolution.":`Tu ralentis. Vise ${n} séances cette semaine${wk?`, dont une pour ${wk.c.name}`:""}.`,
  conSub:"Flamme du Ciel · Ton coach", conHello:`<span class="p">🔥 Tsuna</span> Je t'écoute. Que veux-tu savoir ?`, think:"Concentration de la flamme",
}; }

if(typeof applyTheme==="function"){ applyTheme(); render(); }
