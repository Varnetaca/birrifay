/* BIRRIFAY - ingredienti, ricette e procedimento. Per correggere testi e dosi basta cambiare qui. */
/* ---- la dispensa ---- */
const ING=[
{t:'I malti',s:'La benzina. Danno zucchero, colore e corpo.',cap:'malto',v:[
 ['m_pils','Pils','Il più chiaro di tutti. Pane, miele, zero chiacchiere.','fino al 100%'],
 ['m_pale','Pale Ale','Un filo più tostato del Pils. Il mulo da soma della birra artigianale.','fino al 100%'],
 ['m_frum','Frumento maltato','Schiuma da cartolina e aspetto torbido. Non ha la buccia, quindi il filtro soffre.','fino al 50-60%'],
 ['m_monaco','Monaco','Crosta di pane e un bel dorato carico.','5-20% nelle birre chiare'],
 ['m_crystal','Crystal (o Caramello)','Zucchero già caramellato dentro al chicco. Dolce, ambrato, ruffiano.','3-10%, poi stucca'],
 ['m_tostato','Orzo tostato','Caffè nero in chicchi. È lui che fa scura la Stout.','fino al 10%'],
 ['fiocchi','Fiocchi d\'orzo o d\'avena','Cremosità pura. Sono già aperti: non si macinano.','5-20%']]},
{t:'I luppoli',s:'Il sale e il profumo. Quelli forti per l\'amaro, quelli buoni per la fine.',cap:'bollitura',v:[
 ['luppolo','Magnum','Tanto amaro, poca puzza. Ne usi un pugnetto a inizio bollitura e ciao.','circa 12% di alfa-acidi'],
 ['geraniolo','Hallertau Mittelfrüh','Il tedesco educato: fiori e fieno. Per Weizen e Lager.','circa 4%'],
 ['oli','East Kent Golding','L\'inglese: miele, terra, tè delle cinque.','circa 5%'],
 ['citronellolo','Cascade','Pompelmo e fiori. Da qui è partita tutta la baracca americana.','circa 6%'],
 ['citra','Citra','Mango, lime, frutta tropicale. Quello che annusi e dici "oh".','circa 12%'],
 ['mosaic','Mosaic','Mirtillo, mango, un po\' di pino. Il compare di Citra.','circa 12%']]},
{t:'I lieviti',s:'Quelli che lavorano davvero. Cambi loro e cambi birra.',cap:'fermenta',v:[
 ['lievito','US-05','L\'americano pulito: non mette bocca e lascia parlare il luppolo.','18-22 °C'],
 ['lie_ing','S-04','L\'inglese: un filo di frutta, poi si butta a dormire sul fondo.','18-20 °C'],
 ['lie_wei','Munich Classic','Il bavarese: banana e chiodi di garofano. Sì, li fa lui, non c\'è dentro niente.','17-22 °C'],
 ['lie_sai','BE-134','Il belga da Saison: si mangia tutto e d\'estate ride.','18-28 °C']]},
{t:'L\'acqua e il resto',s:'La roba che ti scordi sempre di comprare.',cap:'acqua',v:[
 ['acqua','Acqua','Se quella di casa è buona da bere va bene. Se è dura o sa di piscina, prendi bottiglie a basso residuo.','circa 1,5 litri per litro di birra'],
 ['metabi','Metabisolfito di potassio','Toglie il cloro. Ne basta una punta di coltello.','circa 0,1 g ogni 10 litri'],
 ['zucchero','Zucchero da cucina','In bottiglia fa le bollicine. In bollitura asciuga le belghe.','pesalo sempre'],
 ['buccia','Lolla di riso','Bucce e basta. Salva il filtro quando c\'è tanto frumento.','3-5% del peso dei grani']]}];

/* ---- le ricette ----
 malti: [nome, % del peso, resa (punti per litro e kg), colore EBC, icona]   resa dell'impianto: 70%
 luppoli: [nome, grammi per litro, alfa-acidi %, minuti (0 = fuoco spento, -1 = a freddo), icona] */
const RIC=[
{id:'pale',n:'Pale Ale',s:'La prima cotta. Perdona quasi tutto.',og:1.048,mt:66,mm:60,att:.81,vol:2.4,
 malti:[['Pale Ale',95,300,6,'m_pale'],['Crystal 120 EBC',5,270,120,'m_crystal']],
 lup:[['Magnum',.7,12,60,'luppolo'],['Cascade',1,6,10,'citronellolo'],['Cascade',1.5,6,0,'citronellolo']],
 lie:['US-05','lievito',19,'18-20 °C'],pronta:'5 settimane'},
{id:'weizen',n:'Weizen',s:'Banana, garofano e schiuma. Da bere fresca, in tutti i sensi.',og:1.050,mt:66,mm:60,att:.77,vol:2.8,lolla:1,
 malti:[['Frumento maltato',55,310,4,'m_frum'],['Pils',45,305,3.5,'m_pils']],
 lup:[['Hallertau Mittelfrüh',1.25,4,60,'geraniolo']],
 lie:['Munich Classic','lie_wei',18,'18-20 °C'],pronta:'4 settimane'},
{id:'stout',n:'Stout secca',s:'Nera, leggera, sa di caffè. Il colore nasconde i peccati.',og:1.043,mt:65,mm:60,att:.75,vol:2,
 malti:[['Pale Ale',70,300,6,'m_pale'],['Fiocchi d\'orzo',20,270,4,'fiocchi'],['Orzo tostato',10,215,1200,'m_tostato']],
 lup:[['Magnum',1.2,12,60,'luppolo']],
 lie:['S-04','lie_ing',19,'18-20 °C'],pronta:'5 settimane'},
{id:'ipa',n:'IPA',s:'Frutta tropicale a secchiate. Costa un po\' di più, si sente.',og:1.056,mt:65,mm:60,att:.81,vol:2.4,
 malti:[['Pale Ale',92,300,6,'m_pale'],['Monaco',8,300,20,'m_monaco']],
 lup:[['Magnum',1.2,12,60,'luppolo'],['Citra',1,12,10,'citra'],['Citra',2,12,0,'citra'],['Citra',3,12,-1,'citra'],['Mosaic',2,12,-1,'mosaic']],
 lie:['US-05','lievito',19,'18-20 °C'],pronta:'5 settimane'},
{id:'saison',n:'Saison',s:'Secca, pepata, vuole il caldo. Praticamente salentina.',og:1.050,mt:64,mm:75,att:.9,vol:2.7,lenta:1,
 malti:[['Pils',80,305,3.5,'m_pils'],['Frumento maltato',12,310,4,'m_frum'],['Zucchero da cucina',8,384,0,'zucchero']],
 lup:[['East Kent Golding',1.8,5,60,'oli'],['East Kent Golding',1,5,10,'oli']],
 lie:['BE-134','lie_sai',24,'24-28 °C'],pronta:'6 settimane'}];

/* ---- i conti ---- */
const kgT=k=>k<1?Math.round(k*100)*10+' g':n1(k,2)+' kg',dens=x=>x.toFixed(3).replace('.',','),lt=x=>n1(x,1).replace(',0','')+' l';
function conti(r,L){
 const EV=3,FONDO=1.5,pts=(r.og-1)*1000,zu=m=>m[4]==='zucchero',ef=m=>zu(m)?1:.7;
 const tot=pts*L/r.malti.reduce((a,m)=>a+m[1]/100*m[2]*ef(m),0);
 const malti=r.malti.map(m=>({n:m[0],kg:tot*m[1]/100,ico:m[4],ebc:m[3],zu:zu(m),fi:m[4]==='fiocchi',res:m[2]*ef(m)}));
 const gr=malti.filter(m=>!m.zu),kg=gr.reduce((a,m)=>a+m.kg,0),zucc=malti.find(m=>m.zu);
 const pre=L+EV+FONDO,mash=kg*3,sparge=pre-(mash-kg),acqua=mash+sparge;
 const lup=r.lup.map(h=>({n:h[0],g:Math.max(1,Math.round(h[1]*L)),aa:h[2],min:h[3],ico:h[4]}));
 const ibu=lup.filter(h=>h.min>0).reduce((a,h)=>a+1.65*Math.pow(.000125,r.og-1)*(1-Math.exp(-.04*h.min))/4.15*h.aa*10*h.g/L,0);
 const mcu=malti.reduce((a,m)=>a+(m.zu?0:m.kg*2.2046*((m.ebc/1.97+.76)/1.3546)/(L*.26417)),0),ebc=1.97*1.4922*Math.pow(mcu,.6859);
 const fg=1+(r.og-1)*(1-r.att),abv=(r.og-fg)*131.25;
 const Tm=r.id==='saison'?26:20,F=Tm*1.8+32,res=3.0378-.050062*F+.00026555*F*F,gl=(r.vol-res)*3.8,Lb=L-1;
 const lg=Math.round(L*.5*10)/10;
 return{r,L,malti,gr,zucc,kg,pre,mash,sparge,acqua,lup,ibu,ebc,fg,abv,
  strike:Math.round(.41/3*(r.mt-20)+r.mt),dpre:1+gr.reduce((a,m)=>a+m.kg*m.res,0)/L*(L+FONDO)/pre/1000,
  prim:Math.round(gl*Lb),Lb,b50:Math.ceil(Lb/.5),b33:Math.ceil(Lb/.33),lg,bust:Math.max(1,Math.ceil(lg/11.5-.05)),
  meta:Math.max(.1,Math.round(acqua*.08)/10),lolla:r.lolla?kg*.04:0,
  pent:Math.ceil(pre*1.25/5)*5,ferm:Math.ceil(L*1.25/5)*5}}
const coloreN=e=>e<8?'paglierino':e<14?'dorato':e<22?'dorato carico':e<35?'ambrato':e<60?'marrone':'nero';
const coloreH=e=>e<6?'#f6d766':e<9?'#f3c647':e<14?'#eab030':e<22?'#d98a1c':e<35?'#b8601a':e<60?'#6e3414':'#24120c';
const quando=h=>h.min<0?'a freddo':h.min===0?'a fuoco spento':h.min>=60?'a inizio bollitura':'a '+h.min+' minuti dalla fine';

/* ---- la spesa ---- */
function spesa(x){
 const l=[];x.malti.forEach(m=>l.push([m.ico,m.n,m.zu?'Va in pentola negli ultimi 10 minuti':m.fi?'Non si macina':'Macinato',kgT(m.kg)]));
 x.lup.forEach(h=>l.push([h.ico,h.n,quando(h).replace(/^a/,'A')+', '+h.aa+'% di alfa-acidi',h.g+' g']));
 l.push([x.r.lie[1],'Lievito '+x.r.lie[0],'Secco, '+(x.bust>1?x.bust+' bustine':'1 bustina')+' da 11 g circa',n1(x.lg)+' g']);
 l.push(['acqua','Acqua','In tutto, tra ammostamento e risciacquo',lt(x.acqua)]);
 if(x.lolla)l.push(['buccia','Lolla di riso','Così il filtro non si tappa',kgT(x.lolla)]);
 l.push(['metabi','Metabisolfito di potassio','Solo se usi l\'acqua del rubinetto',n1(x.meta)+' g']);
 l.push(['zucchero','Zucchero da cucina','Per le bollicine, il giorno delle bottiglie',x.prim+' g']);
 return l}
const attrezzi=x=>[
 ['Pentola da '+x.pent+' litri','Più una seconda, anche più piccola, per scaldare l\'acqua di risciacquo.'],
 ['Secchio o pentola con filtro','Oppure un sacco di tela da ammostamento: stesso lavoro, meno roba da lavare.'],
 ['Fermentatore da '+x.ferm+' litri','Con rubinetto, coperchio e gorgogliatore. Quello spazio vuoto serve alla schiuma.'],
 ['Termometro e bilancia','Una bilancia da cucina per il malto e una di precisione per luppolo e lievito.'],
 ['Densimetro con cilindro','Dieci euro. Ti dice quanto alcol hai fatto e quando puoi imbottigliare.'],
 ['Serpentina di raffreddamento','Rame o acciaio, attaccata al rubinetto.'],
 ['Sanificante','Di quelli per birra, usato come dice l\'etichetta. Non mischiarlo mai con altri detersivi.'],
 [x.b50+' bottiglie da 50 cl','O '+x.b33+' da 33. Scure, da birra. Più tappi a corona, tappatrice e tubo da travaso.']];

/* ---- il procedimento: [capitolo, titolo, tempo, passi, blocco] ---- */
function proc(x){
 const r=x.r,hB=x.lup.filter(h=>h.min>=30),hM=x.lup.filter(h=>h.min>0&&h.min<30),h0=x.lup.filter(h=>h.min===0),hF=x.lup.filter(h=>h.min<0);
 const el=a=>a.map(h=>`<b>${h.g} g di ${h.n}</b>`).join(' e '),fi=x.gr.filter(m=>m.fi),ma=x.gr.filter(m=>!m.fi);
 const p=[
 ['malto','Fai la spesa','qualche giorno prima',[
  `Compra i grani: ${x.gr.map(m=>`<b>${kgT(m.kg)} di ${m.n}</b>`).join(', ')}.`,
  'Non hai il mulino? Chiedi al negozio di macinarli, e fai la cotta il prima possibile.',
  'Lievito e luppolo vanno in frigo appena arrivano. Il luppolo ben chiuso, meglio ancora in freezer.'],'Prima'],
 ['mulino','Macina','10 minuti',[
  `Macina ${ma.map(m=>m.n).join(' e ')} con i rulli a <b>1,2 mm</b>.${fi.length?' I fiocchi no: quelli vanno dentro così come sono.':''}`,
  'Controlla una manciata: chicchi rotti, bucce quasi intere. Se vedi farina ovunque, allarga.'],'Giorno della cotta'],
 ['acqua','Prepara l\'acqua','30 minuti',[
  `Ti servono <b>${lt(x.acqua)}</b> in tutto. Se è del rubinetto, scioglici <b>${n1(x.meta)} g</b> di metabisolfito: il cloro sparisce in pochi minuti.`,
  `Metti <b>${lt(x.mash)}</b> nella pentola grande e scaldali a <b>${x.strike} °C</b>. Sembra troppo, ma i grani freddi la abbassano.`,
  `Gli altri <b>${lt(x.sparge)}</b> tienili da parte per il risciacquo.`]],
 ['proteine','Sosta proteica: saltala','0 minuti',[
  'In questa ricetta non serve, i malti moderni arrivano già pronti. Passa oltre e di\' che è una scelta tecnica.']],
 ['amido','Ammosta',r.mm+' minuti',[
  `Spegni il fuoco e versa i grani${x.lolla?` e <b>${kgT(x.lolla)} di lolla di riso</b>`:''} un po\' alla volta, mescolando: niente grumi.`,
  `Misura. Devi stare a <b>${r.mt} °C</b>. Un grado in più o in meno non è un dramma: correggi con un goccio d\'acqua fredda o bollente.`,
  `Coperchio, una coperta attorno (<b>a fuoco spento</b>, se no chiami i pompieri) e aspetta <b>${r.mm} minuti</b>. Mescola ogni quarto d\'ora.`,
  'Alla fine scalda piano fino a <b>78 °C</b>, sempre mescolando, e tienili 5-10 minuti.']],
 ['filtro','Filtra e sciacqua','45-60 minuti',[
  `Intanto scalda i <b>${lt(x.sparge)}</b> di risciacquo a <b>76 °C</b>.`,
  'Passa tutto nel secchio col filtro. Il primo mosto è torbido: riversalo piano sopra i grani finché esce limpido.',
  'Raccogli il mosto e versa l\'acqua di risciacquo poco alla volta, senza far mai seccare i grani. Col sacco: sollevalo, fallo scolare e versaci l\'acqua sopra.',
  `Fermati a <b>${lt(x.pre)}</b> in pentola. La densità, misurata a 20 °C, dovrebbe stare intorno a <b>${dens(x.dpre)}</b>.`]],
 ['bollitura','Fai bollire','60 minuti',[
  'Porta a bollore <b>senza coperchio</b> e non allontanarti: la schiuma sale di colpo.',
  `Appena bolle bene, butta ${el(hB)} e fai partire <b>60 minuti</b>.`,
  ...(hM.length||x.zucc?[`Quando mancano <b>10 minuti</b>, aggiungi ${[hM.length?el(hM):'',x.zucc?`<b>${kgT(x.zucc.kg)} di zucchero</b>, mescolando perché non si attacchi`:''].filter(Boolean).join(' e ')}.`]:[]),
  'Sempre a 10 minuti dalla fine, metti la serpentina pulita nel mosto: il bollore la sanifica da solo.',
  ...(h0.length?[r.id==='ipa'?`Spegni, raffredda fino a <b>80 °C</b>, butta ${el(h0)} e lascia lì <b>20 minuti</b>.`:`Spegni, butta ${el(h0)}, mescola e aspetta <b>10 minuti</b>.`]:['Spegni. Niente altro luppolo, questa birra va bene così.'])]],
 ['freddo','Raffredda e metti il lievito','30-40 minuti',[
  'Mentre raffredda, <b>sanifica tutto</b>: fermentatore, coperchio, rubinetto, gorgogliatore, tubo, forbici e pure la bustina.',
  `Apri l\'acqua nella serpentina e scendi a <b>${r.lie[2]} °C</b> più in fretta che puoi.`,
  `Gira forte, aspetta 10 minuti che il fondo si depositi e travasa <b>${x.L} litri</b> nel fermentatore, facendoli cadere dall\'alto. Il fango lascialo in pentola.`,
  `Prendi un campione per il densimetro: dovresti leggere circa <b>${dens(r.og)}</b>. Segnatelo. Poi il campione lo bevi, non lo riversi.`,
  `Spargi <b>${n1(x.lg)} g di ${r.lie[0]}</b> sulla superficie. Chiudi e metti il gorgogliatore con un dito d\'acqua.`]],
 ['fermenta','Lasciali lavorare',r.lenta?'2-3 settimane':'8-12 giorni',[
  `Tieni il fermentatore al buio, a <b>${r.lie[3]}</b>. Conta la temperatura del secchio, non quella della stanza.`,
  'Entro un giorno o due deve gorgogliare. Se non gorgoglia ma c\'è la schiuma sopra, va tutto bene: è il coperchio che perde.',
  '<b>Non aprire</b> per vedere come sta. Sta bene.',
  `La densità deve scendere intorno a <b>${dens(x.fg)}</b>.${r.lenta?' Questo lievito rallenta alla fine ma non smette: qui la fretta è pericolosa.':''}`],'Le settimane dopo'],
 ...(hF.length?[['dryhop','Luppola a freddo','3 giorni',[
  `Quando la densità è quasi arrivata, sotto <b>${dens(x.fg+.004)}</b>, apri il meno possibile e butta ${el(hF)}.`,
  'Richiudi subito. L\'ossigeno adesso è il nemico.',
  'Dopo <b>3 giorni</b> basta: oltre comincia a sapere di prato.']]]:[]),
 ['matura','Falla pulire','3-5 giorni',[
  r.lenta?'Lasciala al caldo ancora qualche giorno. Il diacetile se lo mangia tutto lei.':'A fine fermentazione lasciala a <b>20-21 °C</b> per 2-3 giorni.',
  r.lenta?'Misura la densità: deve restare <b>identica per una settimana</b>, con almeno tre misure.':'Misura la densità due volte, a 2-3 giorni di distanza: deve essere <b>identica</b>. Se scende ancora, aspetta.',
  r.id==='weizen'?'Niente frigo: la Weizen la vogliamo torbida.':'Hai un frigo grande? Due giorni a 2-4 °C la rendono più limpida. Occhio che col freddo il gorgogliatore può risucchiare l\'acqua dentro.']],
 ['bottiglia','Imbottiglia','2 ore, poi 2-3 settimane',[
  '<b>Densità ferma? Sicuro?</b> Se scende ancora non imbottigliare: le bottiglie possono scoppiare e ferire.',
  'Lava e sanifica bottiglie, tappi, tubo e un secondo secchio.',
  `Sciogli <b>${x.prim} g di zucchero</b> in un bicchiere d\'acqua, fai bollire 5 minuti e versalo nel secchio vuoto. La dose vale per ${lt(x.Lb)} di birra: se ne hai meno, usa <b>${n1(x.prim/x.Lb)} g per litro</b>.`,
  'Travasaci sopra la birra col tubo sul fondo, senza schizzi, lasciando il lievito dov\'è. Mescola piano.',
  'Riempi lasciando 3 cm dal bordo e tappa.',
  `Tieni le bottiglie <b>in piedi, al buio, a 18-22 °C</b>, dentro una scatola chiusa.${r.vol>2.6?' Qui le bollicine sono tante: solo bottiglie da birra robuste, niente vetro leggero.':''}`]],
 ['schiuma','Bevila','finalmente',[
  'Dopo <b>2 settimane</b> mettine una in frigo per un giorno e assaggia. Poco gas? Un\'altra settimana.',
  r.id==='weizen'?'Versa quasi tutta, fai girare il fondo e versa anche quello.':'Versa in un colpo solo e lascia l\'ultimo dito in bottiglia: è lievito.',
  r.id==='ipa'||r.id==='weizen'?'Bevila entro un paio di mesi: questa col tempo peggiora, non migliora.':'Tienila al fresco e al buio. Migliora per qualche settimana, se ci arriva.']]];
 return p}
