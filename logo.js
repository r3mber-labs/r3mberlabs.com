// Le mot r3mber, vivant. Chaque lettre a sa largeur, prise sur l'axe de la police du studio (72 à 172, repos 95).
// Au repos le SVG de référence est affiché ; ces tracés ne prennent la place que pendant un mouvement.
(() => {
  // lettre : [commandes, chasses à 95, 72 et 172, points à 95, écarts vers 72, écarts vers 172]
  const DESSINS = {"r":["MLLQQLQQQLLZ",[279,216,488],[20,760,149,760,149,619,163,693,192,731,221,769,279,769,279,554,233,554,206,538.5,179,523,167,490,155,457,155,403,155,52,20,0],[0,0,-29,0,-29,5,-34,0,-42,-0.5,-50,-1,-63,-1,-63,6,-53,6,-46,8.5,-39,11,-35,16,-31,21,-31,29,-31,-12,0,0],[0,0,99,0,99,-15,112,-2,140,0.5,168,3,209,3,209,-22,179,-22,155.5,-30,132,-38,118.5,-54.5,105,-71,105,-95,105,40,0,0]],"3":["MLQQQQQQLQQQQLQQQQQLLLQQQQLQQLLLQQQLQQQQLZ",[393,292,732],[21,460,21,608,21,661,42,697,63,733,104,751,145,769,204,769,265,769,303.5,752,342,735,360,702,378,669,378,621,378,515,378,472,357.5,444.5,337,417,292,404,342,394,365,364,388,334,388,286,388,162,388,104,362,66,336,28,284.5,9.5,233,-9,157,-9,34,-9,-29.5,32.5,-93,74,-93,159,-93,312,50,367,50,180,50,139,73.5,121,97,103,149,103,202,103,223.5,120,245,137,245,175,245,288,245,321,228,335,211,349,174,349,128,349,128,449,180,449,201,449,214.5,455.5,228,462,234.5,475,241,488,241,509,241,618,241,639,231,649.5,221,660,200,660,179,660,168,648,157,636,157,612,157,511],[-5,12,-5,40,-5,27,-10.5,17.5,-16,8,-26.5,3.5,-37,-1,-52,-1,-67,-1,-75.5,1.5,-84,4,-87,8.5,-90,13,-90,19,-90,-11,-90,-7,-86,-4,-82,-1,-76,0,-84,1,-90,4.5,-96,8,-96,14,-96,-22,-96,-14,-88,-9,-80,-4,-65.5,-1.5,-51,1,-33,1,-3,1,11,-5.5,25,-12,25,-19,25,16,-6,5,-6,-28,-6,-23,-13.5,-19,-21,-15,-37,-15,-51,-15,-58,-16,-65,-17,-65,-19,-65,12,-65,9,-58.5,8,-52,7,-42,7,-40,7,-40,-1,-44,-1,-49,-1,-53,-3,-57,-5,-59,-6.5,-61,-8,-61,-9,-61,22,-61,19,-57.5,17.5,-54,16,-48,16,-42,16,-37.5,19,-33,22,-33,28,-33,1],[15,-40,15,-136,15,-91,34,-60,53,-29,89,-13,125,3,176,3,223,3,250.5,-5.5,278,-14,290,-29.5,302,-45,302,-65,302,37,302,23,288,12.5,274,2,256,0,281,-2,300.5,-15,320,-28,320,-46,320,74,320,46,292.5,29,265,12,218,4.5,171,-3,111,-3,12,-3,-35.5,18,-83,39,-83,65,-83,-52,18,-15,18,92,18,79,44,64,70,49,123,49,169,49,194,53.5,219,58,219,65,219,-40,219,-31,196.5,-28,174,-25,142,-25,132,-25,132,3,148,3,163,3,175.5,8.5,188,14,195.5,21,203,28,203,31,203,-74,203,-65,192,-58.5,181,-52,160,-52,142,-52,126.5,-63,111,-74,111,-92,111,-3]],"m":["MLLQQQQQQQQQQLLLQQQQLLLQQQQLLZ",[605,436,1172],[20,760,149,760,149,683,166,724,194,746.5,222,769,262,769,290,769,310.5,759.5,331,750,345,730,359,710,367,679,386,725,416,747,446,769,486,769,526,769,550.5,751,575,733,587,699,599,665,599,617,599,52,464,0,464,581,464,608,453.5,623,443,638,423,638,402,638,389.5,622.5,377,607,377,576,377,52,242,0,242,581,242,608,231.5,623,221,638,200,638,180,638,167.5,622.5,155,607,155,576,155,52,20,0],[0,0,-29,0,-29,9,-34,4,-41,1.5,-48,-1,-58,-1,-66,-1,-72,0,-78,1,-82.5,3.5,-87,6,-91,9,-95,5,-103.5,2,-112,-1,-122,-1,-136,-1,-144.5,4,-153,9,-158,17,-163,25,-163,35,-163,-12,-132,0,-132,43,-132,34,-127.5,28,-123,22,-115,22,-106,22,-101.5,28,-97,34,-97,44,-97,-12,-66,0,-66,43,-66,34,-61.5,28,-57,22,-48,22,-40,22,-35.5,28,-31,34,-31,44,-31,-12,0,0],[0,0,99,0,99,-31,115,-15,138.5,-6,162,3,194,3,222,3,241.5,0,261,-3,276,-10.5,291,-18,305,-31,319,-17,347,-7,375,3,410,3,454,3,484.5,-13,515,-29,530,-56,545,-83,545,-117,545,40,440,0,440,-145,440,-112,426.5,-93,413,-74,385,-74,355,-74,340,-93.5,325,-113,325,-148,325,40,220,0,220,-145,220,-112,205,-93,190,-74,160,-74,132,-74,118.5,-93.5,105,-113,105,-148,105,40,0,0]],"b":["MLLQQQQQQLQQQQQQLLZMLQQQQQQLQQQQQQZ",[401,280,808],[20,894,155,945,155,691,173,729,201.5,749,230,769,268,769,300,769,325,757.5,350,746,367,723.5,384,701,393,667.5,402,634,402,589,402,181,402,135,392.5,99.5,383,64,365,40,347,16,320.5,3.5,294,-9,260,-9,222,-9,193.5,11.5,165,32,149,69,149,0,20,0,154,568,154,192,154,169,161,153,168,137,180.5,128.5,193,120,210,120,228,120,240.5,129,253,138,259.5,154,266,170,266,192,266,568,266,591,259.5,607,253,623,240.5,631.5,228,640,210,640,193,640,180.5,631.5,168,623,161,607,154,591,154,568],[0,-6,-31,-17,-31,9,-37,4,-45,1.5,-53,-1,-64,-1,-75,-1,-85,3.5,-95,8,-102,15.5,-109,23,-113.5,33,-118,43,-118,55,-118,-53,-118,-41,-114,-31.5,-110,-22,-102.5,-14.5,-95,-7,-85,-3,-75,1,-64,1,-53,1,-44.5,-2.5,-36,-6,-29,-13,-29,0,0,0,-30,52,-30,-52,-30,-43,-33.5,-36,-37,-29,-43,-24.5,-49,-20,-58,-20,-66,-20,-72.5,-24,-79,-28,-82.5,-35,-86,-42,-86,-52,-86,52,-86,43,-82.5,36,-79,29,-72.5,24.5,-66,20,-58,20,-49,20,-43,24.5,-37,29,-33.5,36,-30,43,-30,52],[0,18,105,59,105,-31,123,-15,151,-6,179,3,216,3,252,3,283.5,-11,315,-25,340.5,-50,366,-75,380,-109.5,394,-144,394,-185,394,179,394,138,380.5,104.5,367,71,343,47,319,23,286.5,10,254,-3,216,-3,179,-3,149,8.5,119,20,99,43,99,0,0,0,102,-172,102,172,102,143,113,119.5,124,96,144.5,82,165,68,194,68,222,68,242.5,80.5,263,93,274.5,116.5,286,140,286,172,286,-172,286,-143,274.5,-119.5,263,-96,242.5,-82,222,-68,194,-68,165,-68,144.5,-82,124,-96,113,-119.5,102,-143,102,-172]],"e":["MLQQQQQQLLLQQQQQQQQLQQQQQQQQLZMLLQQQQQQZ",[415,284,852],[156,302,156,153,157,136,165,124,173,112,186.5,105.5,200,99,218,99,236,99,248.5,104.5,261,110,267.5,122,274,134,275,151,275,278,409,330,409,165,409,124,396,92,383,60,358,37.5,333,15,297.5,3,262,-9,217,-9,169,-9,132,3.5,95,16,70,40.5,45,65,32.5,99.5,20,134,20,178,20,585,20,629,33,663.5,46,698,71.5,721.5,97,745,133.5,757,170,769,216,769,263,769,298.5,758,334,747,358.5,725.5,383,704,395.5,674,408,644,408,606,408,398,154,405,269,448,269,615,267,629,260.5,639.5,254,650,243,655.5,232,661,216,661,196,661,182.5,653,169,645,161.5,630,154,615,154,593],[-32,10,-32,-33,-33,-28,-38,-24,-43,-20,-50.5,-17.5,-58,-15,-66,-15,-74,-15,-80.5,-16.5,-87,-18,-90.5,-22,-94,-26,-95,-31,-95,6,-125,-6,-125,-41,-125,-31,-120,-24,-115,-17,-106.5,-11,-98,-5,-87.5,-2,-77,1,-65,1,-51,1,-39,-2.5,-27,-6,-18.5,-14,-10,-22,-5,-31.5,0,-41,0,-54,0,55,0,43,-4.5,32,-9,21,-18,14,-27,7,-39,3,-51,-1,-64,-1,-78,-1,-88.5,2,-99,5,-107,10,-115,15,-119.5,21.5,-124,28,-124,34,-124,-26,-30,-1,-89,-24,-89,25,-87,23,-83.5,20.5,-80,18,-75,16.5,-70,15,-64,15,-54,15,-46.5,19,-39,23,-34.5,30,-30,37,-30,47],[108,-34,108,111,111,94,127.5,80,144,66,169,57.5,194,49,222,49,246,49,267,55.5,288,62,302,74,316,86,317,105,317,-18,419,22,419,139,419,107,403,80.5,387,54,359.5,35,332,16,296,6.5,260,-3,219,-3,173,-3,133,10,93,23,63.5,46.5,34,70,17,104.5,0,139,0,182,0,-185,0,-142,16.5,-107.5,33,-73,61.5,-48.5,90,-24,129.5,-10.5,169,3,216,3,261,3,298,-7,335,-17,361,-33.5,387,-50,401.5,-71,416,-92,416,-114,416,86,102,3,299,80,299,-83,293,-75,280.5,-67.5,268,-60,251,-54.5,234,-49,216,-49,182,-49,156,-62.5,130,-76,116,-100.5,102,-125,102,-157]]};
  const root = document.documentElement;
  const calme = matchMedia('(prefers-reduced-motion: reduce)');
  const mark = document.querySelector('h1');
  const cover = document.querySelector('.cover');
  const portrait = document.querySelector('.portrait');
  const photo = portrait.querySelector('img');
  const NS = 'http://www.w3.org/2000/svg';
  const svg = mark.appendChild(document.createElementNS(NS, 'svg'));
  svg.setAttribute('viewBox', '0 -46.37 587.92 238.6');
  svg.setAttribute('aria-hidden', 'true');
  const plan = svg.appendChild(document.createElementNS(NS, 'g'));
  const lettres = [...'r3mber'].map(c => {
    const [cmd, [a, b, d], ...pts] = DESSINS[c];
    return {cmd, pts, a:a/4, b:b/4, d:d/4, el:plan.appendChild(document.createElementNS(NS, 'path'))};
  });
  const TOTAL = lettres.reduce((s, l) => s + l.a, 0);          // largeur du mot au repos
  const LARGE = lettres.reduce((s, l) => s + l.d, 0);          // et tout ouvert
  const somme = l => l.reduce((s, x) => s + x, 0);

  function trace(l, largeur, x) {
    // largeur demandée -> position sur l'axe, puis points interpolés
    const serre = largeur < l.a;
    const t = Math.min(1.04, serre ? (l.a-largeur)/(l.a-l.b) : (largeur-l.a)/(l.d-l.a));
    const [base, etroit, ouvert] = l.pts, ecart = serre ? etroit : ouvert;
    let s = '', n = 0;
    const point = () => {
      s += (x + (base[n]+ecart[n]*t-20)/4).toFixed(2) + ' ' + (190-(base[n+1]+ecart[n+1]*t)/4).toFixed(2) + ' ';
      n += 2;
    };
    for (const c of l.cmd) { s += c; if (c !== 'Z') point(); if (c === 'Q') point(); }
    l.el.setAttribute('d', s);
  }
  // Deux lettres trop serrées ne passent pas sous le dessin le plus étroit : le surplus va aux voisines.
  function dessine(largeurs, hauteur = 1) {
    const w = largeurs.map((v, i) => Math.max(lettres[i].b*.97, v));
    let reste = somme(largeurs)-somme(w), marge = w.map((v, i) => v-lettres[i].b*.97), m = somme(marge);
    let x = 0;
    lettres.forEach((l, i) => { const v = w[i] + (m ? reste*marge[i]/m : 0); trace(l, v, x); x += v; });
    plan.setAttribute('transform', hauteur === 1 ? '' : `translate(0 ${95*(1-hauteur)}) scale(${hauteur})`);
  }
  const montre = oui => mark.classList.toggle('animating', oui);

  // Une seule boucle, arrêtée dès que plus rien ne bouge. Pas fixe : même geste à 60 et à 120 images par seconde.
  let raf = 0, avant = 0, pas = null;
  function boucle(t) {
    const dt = Math.min(.05, Math.max(.001, (t-avant)/1000)); avant = t; // t peut précéder le lancement de quelques ms
    raf = pas(dt) ? requestAnimationFrame(boucle) : 0;
  }
  function lance(f) { pas = f; if (!raf) { avant = performance.now(); raf = requestAnimationFrame(boucle); } }

  /* Au repos : un éventail. Les lettres sous le doigt s'ouvrent, les autres cèdent la place. */
  const largeurs = lettres.map(l => l.a), vitesses = lettres.map(() => 0);
  let doigt = null, tenu = 0;
  function cibles() {
    if (doigt === null) return lettres.map(l => l.a);
    // place rendue par les lettres serrées, partagée selon la distance au doigt
    let libre = TOTAL - somme(lettres.map(l => l.b)), x = 0;
    const poids = lettres.map(l => { const c = x + l.a/2; x += l.a; return Math.exp(-(((doigt-c)/72)**2)) + .035; });
    const w = lettres.map(l => l.b);
    for (let k = 0; k < 3; k++) {                               // une lettre pleine rend ce qu'elle ne peut pas prendre
      const p = somme(poids.map((v, i) => w[i] < lettres[i].d*.92 ? v : 0)); let pris = 0;
      lettres.forEach((l, i) => { if (w[i] < l.d*.92) { const v = Math.min(l.d*.92-w[i], libre*poids[i]/p); w[i] += v; pris += v; } });
      libre -= pris;
    }
    return w;
  }
  // La vague : le doigt passe tout seul, une fois, d'un r à l'autre.
  let onde = -1;
  function vague() {
    if (calme.matches || root.classList.contains('pousse') || doigt !== null) return;
    onde = 0; montre(true); lance(eventail);
  }
  function eventail(dt) {
    if (onde >= 0) {
      onde += dt/1.05;
      if (onde < 1) doigt = -30 + (TOTAL+60)*onde; else { onde = -1; doigt = null; }
    }
    const but = cibles(), raide = doigt === null ? 170 : 260, frein = doigt === null ? 13 : 25;
    let bouge = 0;
    for (let n = Math.ceil(dt*240), h = dt/n; n--;) lettres.forEach((l, i) => {
      vitesses[i] += (raide*(but[i]-largeurs[i]) - frein*vitesses[i])*h;
      largeurs[i] += vitesses[i]*h;
    });
    lettres.forEach((l, i) => { bouge = Math.max(bouge, Math.abs(vitesses[i]), Math.abs(but[i]-largeurs[i])*4); });
    dessine(largeurs);
    if (onde >= 0 || bouge > .6) return true;
    if (doigt === null) { lettres.forEach((l, i) => { largeurs[i] = l.a; vitesses[i] = 0; }); montre(false); }
    return false;
  }
  function vers(e) {
    if (calme.matches || root.classList.contains('pousse')) return;
    onde = -1;
    const r = mark.getBoundingClientRect();
    doigt = (e.clientX-r.left)/r.width*TOTAL;
    montre(true); lance(eventail);
  }
  const lache = () => { if (doigt !== null) { doigt = null; lance(eventail); } };
  mark.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) vers(e); });
  mark.addEventListener('pointerdown', vers);
  for (const ev of ['pointerleave', 'pointercancel']) mark.addEventListener(ev, lache);
  mark.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') lache(); });

  // De retour en haut de page, le mot refait son geste, une fois.
  let quitte = false;
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) quitte = true;
    else if (quitte && e.intersectionRatio > .98) { quitte = false; vague(); }
  }, {threshold:[0, .99]}).observe(mark);

  /* Ouverture : la photo entre et pousse le mot, qui se tasse, résiste, puis trouve sa place. */
  if (!root.classList.contains('pousse')) return;
  const fin = () => {
    root.classList.remove('pousse');
    portrait.style.transform = ''; for (const el of cote) el.style.transform = '';
    lettres.forEach((l, i) => { largeurs[i] = l.a; vitesses[i] = 0; }); montre(false);
  };
  const empile = matchMedia('(max-aspect-ratio: 1/1)').matches;
  const cote = empile ? [mark, cover.querySelector('.bottom')] : [];
  const echelle = mark.getBoundingClientRect().width/587.92;     // la photo, elle, est déjà décalée : on lit sa place, pas son image
  let s, v = 0, temps = 0;
  portrait.style.animation = 'none';
  let avance;
  if (empile) {
    // Écran étroit : elle monte du bas et repousse le mot, haut et serré, qui s'écrase puis se redresse.
    const S = innerHeight-portrait.offsetTop, descente = Math.min(S*.44, S-40); s = S;
    let axe = 74, va = 0;                                       // il attend, haut et serré, que la photo le touche
    avance = dt => {
      temps += dt;
      for (let n = Math.ceil(dt*240), h = dt/n; n--;) {
        v += (22*(0-s) - 5.4*v)*h; s += v*h;
        if (s < 0) { s = 0; v = 0; }
        const presse = Math.max(0, -v/S);                        // au contact, plus elle va vite, plus il s'aplatit
        const but = s > descente ? 74 : 95 + presse*44;
        va += (300*(but-axe) - 15*va)*h; axe += va*h;
      }
      portrait.style.transform = `translate3d(0,${s}px,0)`;
      cote.forEach((el, i) => { el.style.transform = `translate3d(0,${Math.min(s, descente)*(i ? 1 : 1-18/descente)}px,0)`; });
      const w = lettres.map(l => axe < 95 ? l.a+(l.b-l.a)*(95-axe)/23 : l.a+(l.d-l.a)*(axe-95)/77);
      const k = TOTAL/somme(w); dessine(w, k);
      return s < .3 && Math.abs(axe-95)+Math.abs(va)*.1 < .25 || temps > 2.4 ? (setTimeout(vague, 90), fin()) : true;
    };
  } else {
    // Écran large : son bord et la dernière lettre ne se quittent pas ; la poussée remonte le mot de lettre en lettre.
    const S = innerWidth-portrait.offsetLeft; s = S;
    const front = () => Math.min(LARGE*.985, TOTAL + s/echelle);
    const bords = [0]; lettres.forEach((l, i) => bords.push(bords[i] + l.a*front()/TOTAL));
    const vb = bords.map(() => 0);
    avance = dt => {
      temps += dt;
      for (let n = Math.ceil(dt*240), h = dt/n; n--;) {
        v += (46*(0-s) - 9.6*v)*h; s += v*h;
        bords[6] = front();
        const tension = lettres.map((l, i) => (bords[i+1]-bords[i])/l.a);
        for (let i = 1; i < 6; i++) {
          vb[i] += (62000*(tension[i]-tension[i-1]) - 9*vb[i])*h;
        }
        for (let i = 1; i < 6; i++) bords[i] += vb[i]*h;
      }
      portrait.style.transform = `translate3d(${s}px,0,0)`;
      dessine(lettres.map((l, i) => bords[i+1]-bords[i]));
      const agite = Math.max(...vb.map(Math.abs), Math.abs(v), Math.abs(s)*4);
      return agite < 2.5 || temps > 2.6 ? fin() : true;
    };
  }
  avance(.0001); montre(true);
  let parti = false;
  const pars = () => { if (!parti) { parti = true; lance(avance); } };
  // Elle n'entre qu'une fois visible, sans jamais faire attendre plus de 0,7 s.
  (photo.decode ? photo.decode() : Promise.resolve()).catch(() => {}).then(() => setTimeout(pars, 110));
  setTimeout(pars, 700);
  const abrege = () => { if (root.classList.contains('pousse')) { parti = true; cancelAnimationFrame(raf); raf = 0; fin(); } };
  const largeur = innerWidth;                                   // la barre de Safari change la hauteur, pas la largeur
  addEventListener('resize', () => { if (innerWidth !== largeur) abrege(); });
  if (performance.now() > 2800) abrege();                        // arrivé après le secours : la photo est déjà là
  calme.addEventListener('change', abrege, {once:true});
})();
