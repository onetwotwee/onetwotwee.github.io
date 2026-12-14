/* All interactive enhancements are optional: core portfolio content stays visible. */
(() => {
  'use strict';
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveal = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('in-view'); observer.unobserve(entry.target);
      }
    }, {threshold: 0.12});
    reveal.forEach(el => observer.observe(el));
  } else reveal.forEach(el => el.classList.add('in-view'));

  const worm = document.querySelector('#worm-button');
  const speech = document.querySelector('#worm-speech');
  const puns = ['Currently conducting root cause analysis.','Sometimes you have to think outside the planter box.','The plot thickens. So does the soil.','Working out the bugs. Please don’t tell the other bugs.','I’m a big believer in organic growth.','Teamwork makes the dirt work.','Still digging for answers.'];
  let punIndex = 0;
  if (worm && speech) worm.addEventListener('click', () => {
    speech.textContent = puns[punIndex++ % puns.length];
    worm.classList.remove('wiggle'); void worm.offsetWidth; worm.classList.add('wiggle');
  });

  const chest = document.querySelector('#chest-button');
  if (chest) {
    const buttons = [...document.querySelectorAll('[data-gem]')];
    const count = document.querySelector('#treasure-count');
    const reward = document.querySelector('#treasure-reward');
    const reset = document.querySelector('#reset-gems');
    const hint = document.querySelector('#collect-hint');
    const collected = new Set(); const pending = new Set();
    const openChest = value => {
      chest.classList.toggle('is-open', value);
      chest.setAttribute('aria-expanded', String(value));
      chest.setAttribute('aria-label', value ? 'Close treasure chest' : 'Open treasure chest');
    };
    chest.addEventListener('click', () => openChest(!chest.classList.contains('is-open')));
    function refresh() {
      count.textContent = `${collected.size} of ${buttons.length} treasures collected`;
      reward.hidden = collected.size !== buttons.length;
    }
    function store(button, id) {
      pending.delete(id); collected.add(id);
      document.querySelector(`[data-chest-gem="${id}"]`).classList.add('stored');
      document.querySelector(`[data-dot="${id}"]`).classList.add('stored');
      openChest(true); chest.classList.remove('pulse'); void chest.offsetWidth; chest.classList.add('pulse');
      button.setAttribute('aria-label', `Collected: ${button.dataset.originalLabel.replace('Collect gemstone: ', '')}`);
      refresh();
    }
    buttons.forEach(button => {
      button.dataset.originalLabel = button.getAttribute('aria-label');
      button.addEventListener('click', () => {
        const id = button.dataset.gem;
        if (pending.has(id) || collected.has(id)) return;
        pending.add(id); openChest(true);
        const art = button.querySelector('.gem-art'); const start = art.getBoundingClientRect();
        const target = chest.getBoundingClientRect();
        const clone = art.cloneNode(true);
        clone.classList.add('flying-gem'); clone.setAttribute('aria-hidden','true');
        Object.assign(clone.style,{left:`${start.left}px`,top:`${start.top}px`,width:`${start.width}px`,height:`${start.height}px`,margin:0});
        button.classList.add('collected');button.setAttribute('aria-pressed','true');
        if(id==='0')hint.hidden=true;
        if (reduced() || !clone.animate) { store(button,id); return; }
        document.body.append(clone);
        const dx=target.left+target.width*(.27+Number(id)*.15)-start.left-start.width/2;
        const dy=target.top+target.height*.35-start.top-start.height/2;
        const animation=clone.animate([
          {transform:'translate(0,0) scale(1) rotate(0deg)',offset:0},
          {transform:`translate(${dx*.48}px,${dy*.35-62}px) scale(.88) rotate(15deg)`,offset:.5},
          {transform:`translate(${dx}px,${dy}px) scale(.36) rotate(-12deg)`,opacity:.8,offset:1}
        ],{duration:650,easing:'cubic-bezier(.33,.05,.4,1)',fill:'forwards'});
        const finish=()=>{clone.remove();store(button,id);};
        animation.onfinish=finish; animation.oncancel=finish;
      });
    });
    reset.addEventListener('click',()=>{
      collected.clear();pending.clear();openChest(false);hint.hidden=false;
      buttons.forEach(button=>{button.classList.remove('collected');button.setAttribute('aria-pressed','false');button.setAttribute('aria-label',button.dataset.originalLabel);});
      document.querySelectorAll('[data-chest-gem],[data-dot]').forEach(el=>el.classList.remove('stored'));
      refresh();buttons[0].focus({preventScroll:true});
    });
  }
  const contact = document.querySelector('#contact-button');
  const note = document.querySelector('#contact-note');
  if (contact && note) {
    const display = (show, label) => {
      note.textContent = label ? `${label} details will be added before the portfolio launches.` : 'Contact information will be added before the portfolio launches.';
      note.hidden = !show;contact.setAttribute('aria-expanded',String(show));
    };
    contact.addEventListener('click',()=>display(note.hidden));
    document.querySelectorAll('[data-contact]').forEach(button=>button.addEventListener('click',()=>display(true,button.dataset.contact)));
  }
})();
