/* Thème Johnny : compagnon (répliques, consultation, apparition, paliers). Chargé seulement quand le thème est actif. */
function packJohnny(){ return {
  id:"j", key:"johnny", name:"JOHNNY", title:"Johnny", aria:"Parler à Johnny", cls:"th-cp", world:"cp", worldHtml:cpWorldHtml, trans:"cp-trans", burst:"cp-burst",
  avatar:jAvatar, line:jLine, answer:jAnswer, Q:J_Q, setLines:jSetLines, rest:J_REST, voice:J_VOICE, lore:J_LORE, gauge:()=>GAUGE_CP, gaugeIcon:cpGaugeIcon, annonce:cpAnnonce,
  intro:jIntro, introSel:".cp-intro", introDelay:4900,
  toastP:m=>/impossible|Indique|Ajoute|erreur|Erreur|échou|Hors ligne|Pas de|Aucun/.test(m)?"// ERREUR":/record|terminé|appliqué|enregistr|ajouté|C'est parti|✅|🎯|Sauvegard|copié|Nouveau/.test(m)?"// OK":"// SYS",
  tierSay:n=>`Nouveau palier : ${n}. Ça commence à ressembler à quelque chose.`,
  timerIcon:"▣", timerEnd:"Pause finie. Retourne sous la barre.",
  recordSay:["Record. Ouais, je l'ai vu. Pas mal.","Ça, c'est du bruit. Recommence la semaine prochaine.","T'as pulvérisé ta limite. Respect, choom."], recordK:"// NOUVEAU RECORD", recordT:"Limite brisée",
  repK:"// DEBRIEF", repT:"Fin de contrat", repHead:"L'avis de Johnny", bullet:"▸", prsTxt:"Ça, c'est du bruit.", downTxt:"Jour sans. Ça arrive même aux légendes.",
  repFin:(c,hit)=>c.duration>=75?"Longue séance. Bois de l'eau, mange, dors. Dans cet ordre.":hit.length?`Laisse ${hit[0]} récupérer 48 h. Après, on y retourne.`:"Va te reposer, choom.",
  weekK:"// DEBRIEF HEBDO", weekT:"La semaine dernière", weekBtn:"Ouais, ouais",
  weekFin:(ok,n,wk)=>ok?"Ça monte. Garde ce rythme, la ville te regarde.":`Tu ralentis. Vise ${n} séances cette semaine${wk?`, dont une pour ${wk.c.name}`:""}.`,
  conSub:"Engramme · Squatteur de biopuce · Vas-y, demande", conHello:`<span class="p">// EN LIGNE</span> Ouais ? Qu'est-ce que tu veux, choom ?`, think:"Connexion à la biopuce",
  tile:{cls:"cp",d:"Cyberpunk : ville néon sous la pluie, glitchs, et Johnny dans ta tête qui commente tout (sans filtre)",cap:"« Ouais, ce thème est le meilleur. Discute pas. »"}
}; }


// Remarques par page
function jLine(where){
  const d=rpDaysSince(), h=new Date().getHours();
  if(where==="hello"){ const hi=h<6?"T'as vu l'heure ? Même les rats de la ville dorment.":h<12?"Debout, choom. La fonte attend pas.":h<18?"Ouais, je suis encore là. Dans ta tête. Comme d'hab.":"La nuit tombe, les néons s'allument. Parfait pour soulever.";
    return d==null?`${hi} Zéro séance au compteur. On va changer ça.`:d===0?`${hi} T'as déjà bossé aujourd'hui. Pas mal, pour un gonk.`:d>=4?`${hi} ${d} jours sans rien foutre. Je commence à m'ennuyer.`:`${hi} Tape sur mes lunettes si t'as une question.`; }
  if(where==="home"){ if(d==null) return "Pas une seule séance. Je me suis réveillé dans le corps d'un canapé ?";
    if(d>=4) return `${d} jours sans entraînement. Le système gagne, choom. Bouge-toi.`;
    if(d===0) return jPick(["Séance faite. Va bouffer et dors. Même les légendes récupèrent.","Ouais, t'as fait le taf aujourd'hui. J'admets."]);
    const st=streakWeeks(); return st>1?`${st} semaines sans lâcher. Tu commences à avoir une réputation.`:"Ton corps est prêt. C'est ta tête qui traîne. Va t'entraîner."; }
  if(where==="seance"){ if(S.current) return jPick(["Allez, fais du bruit. Je veux entendre la barre.","On est en pleine séance. Pas de pause clope."]);
    const N=rpNeglected(); if(N.never.length&&S.sessions.length){ const c=jPick(N.never).c; return `${c.name} : jamais travaillé. Ajoute « ${c.src[0][0]} », arrête de l'éviter.`; }
    if(N.old&&N.old.days>=6) return `${N.old.c.name} pas touché depuis ${N.old.days} jours. Tu le caches à qui ?`;
    return "Choisis un programme. Ou improvise. J'ai jamais suivi de plan, moi non plus."; }
  if(where==="rangs"){ const nx=rpNextRank(), wk=rpWeakest();
    if(nx&&(!wk||Math.random()<.6)) return `${nx.c.name} : ${Math.round(nx.P.pct)} % vers ${rankName(nx.P.nx)}. ${rankRem(nx.c,nx.x,nx.P)}. Presque une légende.`;
    if(wk) return `Ton point faible, c'est ${wk.c.name} (${rankName(wk.x.step)}). Tout le monde le voit, choom.`;
    return "Aucun rang. Pour l'instant, t'es personne dans cette ville."; }
  if(where==="prog"){ const p=rpProgress(); if(p.length) return `${p[0].n} : +${p[0].p} % en 30 jours. Ça, c'est du chrome naturel.`;
    return "Pas assez d'historique. Reviens quand t'auras saigné un peu."; }
  if(where==="nutri"){ const n=rpNutri(); if(!n.ok) return "Remplis ton profil. Même un fixer veut des chiffres avant de bosser."; if(!n.k) return "T'as rien mangé ? Même moi je bouffais, entre deux concerts.";
    if(n.p>=n.pt) return `Protéines au max (${n.p} g). Le corps suit. Respect.`;
    return `Il te manque ${n.pt-n.p} g de protéines et ${Math.max(0,n.kt-n.k)} kcal. Mange, choom.`; }
  return null; }
// Consultation
var J_Q=[["quoi","Je bosse quoi ?"],["semaine","Ma semaine, franchement"],["faible","Mon point faible"],["rang","Prochain rang"],["records","Mes records"],["nutri","Ma bouffe du jour"],["qui","T'es qui, toi ?"]];
function jAnswer(k){
  if(k==="qui") return "// ENGRAMME\nUn rockeur coincé dans ta biopuce. Le reste, ça te regarde pas.\nTu soulèves, je commente. Et si tu lâches, je te le rappelle jusqu'à ce que t'aies honte.";
  if(!S.sessions.length&&k!=="nutri") return "// ZÉRO DONNÉE\nT'as jamais fait une séance. Reviens avec de la sueur, après on parle.";
  if(k==="quoi"){ const N=rpNeglected(), d=rpDaysSince(); let t="// PLAN\n";
    if(d===0) t+="T'as déjà bossé aujourd'hui. Repose-toi, même une légende a besoin de sommeil.\n";
    if(N.old) t+=`${N.old.c.name} : rien depuis ${N.old.days} jour${N.old.days>1?"s":""}. Mets « ${N.old.c.src[0][0]} » au menu.`;
    if(N.never.length) t+=`\nJamais touché : ${N.never.slice(0,3).map(x=>x.c.name).join(", ")}. Tu fuis quoi ?`;
    return t.trim()==="// PLAN"?"// PLAN\nTout est travaillé. Fais ce que tu veux, mais fais-le à fond.":t; }
  if(k==="semaine"){ const w=rpWeek(); const dv=w.pv&&w.v?Math.round((w.v/w.pv-1)*100):null;
    return `// DEBRIEF\nCette semaine : ${w.n} séance${w.n>1?"s":""}, ${fr(w.v)} kg.\nLa semaine d'avant : ${w.pn} séance${w.pn>1?"s":""}, ${fr(w.pv)} kg.${dv!=null?`\nVolume : ${dv>=0?"+":""}${dv} %.`:""}\n${w.n>=w.pn&&w.n>0?"Ça monte. Continue de brûler.":"Ça ralentit. La ville bouffe ceux qui ralentissent."}`; }
  if(k==="faible"){ const wk=rpWeakest(); if(!wk) return "// RIEN\nAucun rang pour l'instant."; const c=wk.c, P=rankProg(c,wk.x);
    return `// MAILLON FAIBLE\n${c.name} (${rankName(wk.x.step)}). C'est lui qui te tire vers le bas.\n${P.nx!=null?`Prochain : ${rankName(P.nx)}. ${rankRem(c,wk.x,P)}.`:""}${c.src?`\nVa chercher « ${c.src[0][0]} ».`:""}`; }
  if(k==="rang"){ const nx=rpNextRank(); if(!nx) return "// RIEN\nAucun rang à viser pour l'instant.";
    return `// CIBLE\n${nx.c.name} : ${Math.round(nx.P.pct)} % vers ${rankName(nx.P.nx)}.\n${rankRem(nx.c,nx.x,nx.P)}.\n${nx.P.pct>=80?"C'est dans la poche. Va le chercher.":nx.P.pct>=50?"Faisable. Faut juste vouloir.":"Encore du boulot. Tant mieux, ça forge."}`; }
  if(k==="records"){ const r=rpRecent(); return r.length?`// RECORDS (30 JOURS)\n${r.map(x=>"▸ "+x).join("\n")}\nPas mal. Pour un mortel.`:"// RIEN\nAucun record en 30 jours. Ajoute du poids, arrête de jouer la sécurité."; }
  if(k==="nutri"){ const n=rpNutri(); if(!n.ok) return "// PROFIL VIDE\nMets ton poids, ta taille et ton objectif dans Nutrition. Après je t'engueule avec des vrais chiffres.";
    return `// CARBURANT\nCalories : ${fr(n.k)} / ${fr(n.kt)} kcal.\nProtéines : ${n.p} / ${n.pt} g.\n${!n.k?"T'as rien noté. Tu vis de néons et d'amour ?":n.p>=n.pt?"Protéines OK. Le moteur tourne.":`Encore ${n.pt-n.p} g de protéines. Va manger.`}`; }
  return ""; }
// Commentaires pendant la séance
function jSetLines(e,kind){ return kind==="fatigue"?`Tes reps chutent sur ${e.name}. Respire, allonge la pause, et repars.`:kind==="last"?jPick([`Dernière série de ${e.name}. Donne tout, choom.`,`Dernière. Fais-la comme si la ville regardait.`,`Une de plus et c'est fini. Lâche rien.`]):jPick(["Propre. Continue.","Ouais, ça c'est une série.","Pas mal. Recommence."]); }
var J_REST=["Moitié de la pause. Prépare-toi.","Respire. La barre va pas se soulever toute seule.","Bientôt. Garde la rage."];
// Messages vides
var J_VOICE=[["Rien pour l'instant.","// Vide. Comme ton frigo."],["Pas encore de données sur cet exo.","// Aucune donnée. Va le faire."],["Pas encore de données","// Données absentes"],["Termine une séance pour voir ta progression.","// Termine une séance, après on parle progression."],["Termine une séance avec des exos classés pour obtenir tes premiers rangs.","// Fais une séance avec des exos classés. T'es personne pour l'instant."],["Pas encore de séance enregistrée.","// Zéro séance. Zéro réputation."],["Pas encore d'aliment récent.","// Aucun aliment récent."],["Aucune séance pour l'instant.","// Zéro séance."],["Aucun exercice.","// Aucun exercice."]];
var J_LORE=["Nouveau record. La ville va entendre parler de toi.","Ça, c'est du chrome. Sauf que c'est ton vrai corps.","Record pulvérisé. Je retire ce que j'ai dit sur toi.","T'as dépassé ta limite. Fais-en une habitude."];
// Apparition : démarrage de la biopuce
function jIntro(force){
  if(!rpOn()) return; const k=todayKey(); let seen=""; try{ seen=localStorage.getItem("jIntro")||""; }catch(_){}
  if(!force&&seen===k) return; try{ localStorage.setItem("jIntro",k); }catch(_){}
  document.querySelectorAll(".cp-intro").forEach(x=>x.remove());
  const d=document.createElement("div"); d.className="cp-intro"; d.onclick=()=>{ d.classList.add("out"); setTimeout(()=>d.remove(),350); };
  const h=new Date().getHours();
  d.innerHTML=`<div class="cp-boot"><p>&gt; BIOPUCE : DÉMARRAGE</p><p>&gt; INTÉGRITÉ NEURONALE … 97 %</p><p>&gt; ENGRAMME DÉTECTÉ</p><p class="w">&gt; SYNCHRONISATION ██████████ OK</p></div>${jAvatar(true)}<div class="cp-intro-t"><b>JOHNNY</b><span>Engramme · Rockeur · Squatteur de biopuce</span><p>${h<12?"Debout, choom.":h<18?"Encore toi ?":"Belle nuit pour souffrir."} On va soulever de la fonte et faire trembler cette ville.</p></div>`;
  document.body.appendChild(d); haptic([30,30,30,60]); setTimeout(()=>{ if(d.isConnected){ d.classList.add("out"); setTimeout(()=>d.remove(),350); } },4200); }
// Gauge : paliers d'activité Cyberpunk
var GAUGE_CP=[
  {min:0,n:"Gonk",e:"🛋️",c:"#8a97a6",t:["T'as fusionné avec le canapé. Bravo.","Zéro mouvement. Même un drone de livraison bouge plus.","Le système adore les gens comme toi."]},
  {min:1,n:"Gamin des rues",e:"🛹",c:"#39ff88",t:["Ça bouge un peu. C'est un début.","T'es sorti de ton appart. Énorme.","Premier pas dans la rue. Reste pas planté là."]},
  {min:120,n:"Punk",e:"🎸",c:"#ff2a6d",t:["Là, ça commence à faire du bruit.","T'as transpiré. Le quartier t'a remarqué.","Un peu de rage, enfin."]},
  {min:260,n:"Mercenaire",e:"🎯",c:"#00f0ff",t:["Contrat rempli. Prochain.","Tu bosses comme un pro. Les fixers vont appeler.","Propre, efficace. J'aime."]},
  {min:420,n:"Solo",e:"⚔️",c:"#3d7bff",t:["T'as plus besoin de personne. Respect.","Une machine de guerre en jogging.","Les gangs changent de trottoir."]},
  {min:650,n:"Edgerunner",e:"⚡",c:"#ff003c",t:["Tu vis sur le fil. C'est là qu'on se sent vivant.","Les néons brillent un peu plus quand tu passes.","Tu pousses plus loin que les autres. Continue."]},
  {min:950,n:"Légende de la ville",e:"🌃",c:"#fcee0a",t:["On va écrire des chansons sur toi.","Ton nom sur tous les murs du quartier.","Même moi j'aurais pas fait mieux. Presque."]},
  {min:1300,n:"Silverhand",e:"🤘",c:"#e8f0ff",t:["T'as brûlé la ville entière. Respect total.","Plus de limite. Juste toi, la fonte et le bruit.","Ça, choom, c'est une légende qui vit encore."]}
];
function cpGaugeIcon(i,c,size){
  const s='stroke="'+c+'" stroke-width="2.6" stroke-linecap="square" stroke-linejoin="miter" fill="none"', f='fill="'+c+'"';
  const I=[
    `<path d="M8,30 L8,22 L40,22 L40,30 M6,30 L42,30 L42,36 L6,36Z M10,36 L10,40 M38,36 L38,40" ${s}/><path d="M14,22 L14,16 L34,16 L34,22" ${s}/>`,
    `<path d="M6,30 L42,30" ${s}/><circle cx="13" cy="35" r="3" ${s}/><circle cx="35" cy="35" r="3" ${s}/><path d="M4,26 L10,30 M44,26 L38,30" ${s}/><path d="M16,20 L22,12 L28,18 L34,10" ${s} opacity=".7"/>`,
    `<path d="M30,6 L36,6 L36,12 L30,12Z M33,12 L33,26" ${s}/><path d="M33,26 C33,22 22,20 16,26 C10,32 12,42 20,42 C26,42 26,36 30,34 C34,32 36,30 33,26Z" ${s}/><circle cx="22" cy="34" r="2.6" ${f}/>`,
    `<circle cx="24" cy="24" r="14" ${s}/><circle cx="24" cy="24" r="6" ${s}/><path d="M24,4 L24,12 M24,36 L24,44 M4,24 L12,24 M36,24 L44,24" ${s}/><circle cx="24" cy="24" r="1.8" ${f}/>`,
    `<path d="M10,40 L34,16 L40,10 L42,12 L36,18 L12,42Z" ${s}/><path d="M14,32 L20,38 M8,44 L12,40" ${s}/>`,
    `<path d="M28,4 L14,26 L24,26 L18,44 L36,18 L26,18 L32,4Z" ${s}/>`,
    `<path d="M4,40 L4,26 L10,26 L10,18 L18,18 L18,10 L26,10 L26,22 L32,22 L32,14 L40,14 L40,26 L44,26 L44,40Z" ${s}/><path d="M14,24 L14,26 M22,16 L22,18 M36,20 L36,22" ${s}/><path d="M4,44 L44,44" ${s}/>`,
    `<path d="M16,44 L16,26 C16,23 20,23 20,26 L20,12 C20,9 24,9 24,12 L24,24 L24,8 C24,5 28,5 28,8 L28,24 L28,12 C28,9 32,9 32,12 L32,32 C32,40 28,44 22,44Z" ${s}/><path d="M16,30 C12,28 10,32 13,36 L16,40" ${s}/>`
  ];
  return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">${I[Math.max(0,Math.min(7,i))]}</svg>`; }
if(typeof applyTheme==="function"){ applyTheme(); render(); }
