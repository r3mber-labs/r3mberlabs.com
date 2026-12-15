(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const g = window.gsap;

  // Interpolation du seul axe dessiné par le studio. Au repos, le SVG fait foi.
  const mark = document.querySelector('h1');
  const lettering = mark.querySelector('span');
  if (g && motion.matches && document.fonts && CSS.supports('font-size','1cqw')) {
    document.fonts.load('800 64px r3','r3mber').then(fonts => {
      if (!fonts.length || !motion.matches || window.scrollY > 0) return;
      const axis = { wdth:95 };
      const draw = () => {
        lettering.style.fontVariationSettings = '"wdth" ' + axis.wdth;
        const width = 101.5 - Math.max(0,95-axis.wdth)*.5;
        lettering.style.fontSize = (width/(1.744+.02816*(axis.wdth-72))) + 'cqw';
      };
      const finish = () => mark.classList.remove('animating');
      const tl = g.timeline({defaults:{ease:'power2.inOut'}, onUpdate:draw, onComplete:finish});
      tl.call(() => { draw(); mark.classList.add('animating'); }, null, .18)
        .to(axis,{wdth:72,duration:.52})
        .to(axis,{wdth:172,duration:.74},'+=.18')
        .to(axis,{wdth:95,duration:.62},'+=.12');
      motion.addEventListener('change', () => { tl.kill(); finish(); }, {once:true});
    }).catch(() => { /* SVG de référence déjà en place */ });
  }

  const deck = document.querySelector('.deck');
  const cards = [...deck.querySelectorAll('button')];
  const instruction = document.getElementById('instruction');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  let selected = -1;
  let entered = false;
  // Centres optiques après extraction, en largeurs de carte depuis le milieu.
  const extracted = [-1.45,-1.06,-.67,-.28,.066,.412,1.206];

  function layout(animate = false, deal = false) {
    cards.forEach((card, i) => {
      const current = i === selected;
      const gap = selected === -1 || selected === cards.length-1 ? 0 : Math.sign(i-selected);
      // La largeur du bouton vaut 36 % de la carte. Garder la carte choisie
      // au-dessus de son indice, sans recouvrir les indices voisins.
      const offset = current ? extracted[i] : gap*.30;
      const position = {
        '--turn': (current ? 0 : (i-3)*7.5) + 'deg',
        '--spread': (offset/.36*100) + '%',
        '--lift': (current ? -25 : -4) + '%'
      };
      card.style.zIndex = current ? 9 : i;
      card.setAttribute('aria-pressed',String(current));
      if (animate && motion.matches && g) {
        g.killTweensOf(card);
        const to = {...position, duration:deal ? .67 : .32, ease:'power3.out',
                    overwrite:true, delay:deal ? i*.032 : 0};
        if (deal) g.fromTo(card,{'--turn':'0deg','--lift':'3%','--spread':((3-i)*92)+'%'},to);
        else if(current) {
          g.timeline().to(card,{...to,'--lift':'-29%',duration:.24,ease:'power2.out'})
            .to(card,{'--lift':'-25%',duration:.17,ease:'sine.inOut'});
        } else g.to(card,to);
      } else {
        if (g) g.killTweensOf(card);
        for (const [name,value] of Object.entries(position)) card.style.setProperty(name,value);
      }
    });
  }
  function choose(index) {
    entered = true;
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
      instruction.textContent = cards[selected].firstElementChild.alt+' · Pochoir';
    } else {
      instruction.textContent = fine.matches ? 'Choisis une carte.' : 'Touche une carte ou glisse le doigt.';
    }
  };
  instructions();
  fine.addEventListener('change', instructions);
  motion.addEventListener('change', () => layout());
  layout();
  if (g && motion.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!entered && motion.matches) layout(true,true);
    }, {threshold:.1});
    observer.observe(deck);
  }
})();
