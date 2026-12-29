(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const g = window.gsap;

  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');

  // Une main de sept cartes par jeu.
  for (const deck of document.querySelectorAll('.deck')) {
  const cards = [...deck.querySelectorAll('button')];
  const instruction = document.getElementById(deck.getAttribute('aria-describedby'));
  let selected = -1;
  let entered = false;
  // Centres optiques après extraction, en largeurs de carte depuis le milieu.
  const extracted = [-1.45,-1.06,-.67,-.28,.066,.412,1.206];

  const prise = t => 1-Math.pow(1-Math.pow(t,1.5),3.4);          // départ retenu, arrivée posée
  let calme;
  function layout(animate = false, deal = false) {
    if (animate) { deck.classList.add('bouge'); clearTimeout(calme); calme = setTimeout(() => deck.classList.remove('bouge'), 1100); }
    cards.forEach((card, i) => {
      const current = i === selected;
      const gap = selected === -1 || selected === cards.length-1 ? 0 : Math.sign(i-selected);
      // La largeur du bouton vaut 36 % de la carte. Garder la carte choisie
      // au-dessus de son indice, sans recouvrir les indices voisins.
      const offset = current ? extracted[i] : gap*.30;
      const position = {
        '--turn': (current ? 0 : (i-3)*7.5) + 'deg',
        '--spread': (offset/.36*100) + '%',
        '--lift': (current ? -21 : -4) + '%',
        '--ombre': current ? 1 : 0
      };
      card.style.zIndex = current ? 9 : i;
      card.setAttribute('aria-pressed',String(current));
      card.tabIndex = i === Math.max(0,selected) ? 0 : -1;
      if (animate && motion.matches && g) {
        g.killTweensOf(card);
        // La main s'ouvre d'un seul geste, le poignet en bas. Une carte prise s'arrache, file et se pose ;
        // les voisines s'écartent juste après.
        if (deal) g.to(card,{...position, duration:.9, delay:i*.014, ease:'power3.inOut', overwrite:true});
        else if (current) g.to(card,{...position, duration:.52, ease:prise, overwrite:true});
        else g.to(card,{...position, duration:.46, delay:.03*Math.min(3,Math.abs(i-(selected<0?i:selected))), ease:prise, overwrite:true});
      } else {
        if (g) g.killTweensOf(card);
        for (const [name,value] of Object.entries(position)) card.style.setProperty(name,value);
      }
    });
  }
  function choose(index) {
    entered = true;
    instruction.setAttribute('aria-live','polite');
    selected = index;
    instructions();
    layout(true);
  }

  cards.forEach((card,i) => {
    card.disabled = false;
    card.addEventListener('click', event => {
      if (!dragged || !event.detail) choose(selected === i ? -1 : i);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Escape') choose(-1);
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
      e.preventDefault();
      const neighbor = e.key === 'ArrowLeft' ? -1 : 1;
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? cards.length-1 :
        (i+neighbor+cards.length)%cards.length;
      choose(next);
      cards[next].focus({preventScroll:true});
    });
  });
  // Un glissement horizontal feuillette les cartes. Le défilement vertical
  // et le zoom restent gérés par le navigateur, y compris au-dessus du jeu.
  let start, dragged = false;
  deck.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    dragged = false;
    const i = cards.indexOf(e.target.closest('button'));
    start = i < 0 ? null : {x:e.clientX, y:e.clientY, i, step:cards[i].offsetWidth};
  });
  deck.addEventListener('pointermove', e => {
    if (!start || !e.isPrimary || !e.buttons) return;
    const delta = e.clientX-start.x;
    if (!dragged) {
      if (Math.abs(delta) < Math.max(12,Math.abs(e.clientY-start.y))) return;
      deck.setPointerCapture(e.pointerId);
      dragged = true;
    }
    const next = Math.max(0, Math.min(cards.length-1, start.i+Math.round(delta/start.step)));
    if (selected !== next) choose(next);
  });
  for (const event of ['pointerup','pointercancel']) {
    deck.addEventListener(event, () => { start = null; });
  }
  deck.addEventListener('click', e => { if(!dragged && e.target === deck) choose(-1); });
  const instructions = () => {
    if (selected !== -1) {
      instruction.textContent = cards[selected].dataset.mot;
    } else {
      instruction.textContent = fine.matches ? 'Choisis une carte.' : 'Touche une carte ou glisse le doigt.';
    }
  };
  instructions();
  fine.addEventListener('change', instructions);
  motion.addEventListener('change', () => layout());
  layout();
  if (g && motion.matches && deck.getBoundingClientRect().top > innerHeight*.8) {
    // hors écran, le jeu attend en paquet
    for (const card of cards) for (const [n,v] of [['--turn','-22.5deg'],['--lift','4%']]) card.style.setProperty(n,v);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!entered && motion.matches) layout(true,true);
    }, {threshold:.35});
    observer.observe(deck);
  }
  }

  // « On ne voit que le coin » : le roi reste, la dame et les autres viennent le couvrir au fil du défilement.
  const main = document.querySelector('.main');
  let voulu = 1, p = 1, raf = 0;
  let avant = 0;
  const suit = t => {
    p += (voulu-p)*(1-Math.exp(-Math.min(50,Math.max(1,t-avant))/90)); avant = t;
    if (Math.abs(voulu-p) < .001) p = voulu;
    main.style.setProperty('--p', p.toFixed(4));
    raf = p === voulu ? 0 : requestAnimationFrame(suit);
    main.classList.toggle('bouge', !!raf);
  };
  const mesure = () => {
    if (!motion.matches) { voulu = p = 1; main.style.removeProperty('--p'); return; }
    const t = main.getBoundingClientRect().top/innerHeight;
    const bas = t-(document.documentElement.scrollHeight-innerHeight-scrollY)/innerHeight; // place de la main en fin de page
    const fin = Math.max(.63, bas+.03);
    voulu = Math.max(0, Math.min(1, (.96-t)/(.96-fin)));
    if (!raf && voulu !== p) raf = requestAnimationFrame(suit);
  };
  new IntersectionObserver(([e]) => {
    window[e.isIntersecting ? 'addEventListener' : 'removeEventListener']('scroll', mesure, {passive:true});
    mesure();
  }, {rootMargin:'20%'}).observe(main);
  motion.addEventListener('change', mesure);
  addEventListener('resize', mesure);

  // Les dessins se préparent un par un quand la page est tranquille : les dix-huit d'un coup coûtent un à-coup au défilement.
  const attente = [...document.querySelectorAll('.deck img, .main img')];
  const repos = window.requestIdleCallback || (f => setTimeout(f, 60));
  const prepare = () => { const i = attente.shift(); if (i) { i.loading = 'eager'; repos(prepare); } };
  addEventListener('load', () => setTimeout(prepare, 1800));
})();
