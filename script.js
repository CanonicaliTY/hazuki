(() => {
  'use strict';
  const faces = ['(｡･ω･｡)', '(๑˃̵ᴗ˂̵)و', '( ˘ω˘ )', '(づ｡◕‿‿◕｡)づ', 'ヽ(✿ﾟ▽ﾟ)ノ', '(´｡• ᵕ •｡`)', '(๑•̀ㅂ•́)و✧', '(ﾉ´ヮ`)ﾉ*:･ﾟ✧', '(≧◡≦)', '(´,,•ω•,,)♡', 'ʕ •ᴥ• ʔ', '(◍•ᴗ•◍)', '(⁎˃ᴗ˂⁎)', '(っ˘ω˘ς )', '( ˙꒳˙ )', '(｡•̀ᴗ-)✧', '(=^･ω･^=)', '( ´ ▽ ` )ﾉ', '(੭ˊᵕˋ)੭', '( •̀ᴗ•́ )و'];
  const colors = ['#879a7b', '#bd8c97', '#b39b72', '#8099ac', '#9b8aab', '#7caaa3'];
  const sky = document.getElementById('sky');
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const items = new Map();
  const MAX_ITEMS = 32;
  let paused = preference.matches;
  let timer;
  let lastBurst = 0;
  const choose = values => values[Math.floor(Math.random() * values.length)];
  const between = (a, b) => a + Math.random() * (b - a);
  function remove(element) {
    const entry = items.get(element);
    if (!entry) return;
    items.delete(element);
    if (entry.animation) entry.animation.cancel();
    if (entry.timeout) clearTimeout(entry.timeout);
    element.remove();
  }
  function makeFace() {
    if (items.size >= MAX_ITEMS) remove(items.keys().next().value);
    const element = document.createElement('span');
    element.className = 'kaomoji';
    element.textContent = choose(faces);
    element.style.color = choose(colors);
    sky.append(element);
    items.set(element, {});
    return element;
  }
  function floatFace(initial = false) {
    if (paused || document.hidden) return;
    const element = makeFace();
    const mobile = innerWidth < 600;
    const y = between(85, Math.max(86, innerHeight - 50));
    element.style.fontSize = `${between(mobile ? 16 : 18, mobile ? 25 : 34)}px`;
    element.style.opacity = between(.35, .65);
    const width = element.getBoundingClientRect().width;
    const duration = between(26000, 44000);
    const animation = element.animate([
      { transform: `translate(${innerWidth + 30}px, ${y}px)` },
      { transform: `translate(${-width - 30}px, ${y}px)` }
    ], { duration, easing: 'linear' });
    items.get(element).animation = animation;
    animation.onfinish = () => remove(element);
    if (initial) animation.currentTime = between(0, duration * .95);
  }
  function burst(x, y) {
    if (Date.now() - lastBurst < 100) return;
    lastBurst = Date.now();
    const element = makeFace();
    element.classList.add('burst');
    const width = element.getBoundingClientRect().width;
    const px = Math.max(10, Math.min(innerWidth - width - 10, x - width / 2));
    const py = Math.max(65, Math.min(innerHeight - 45, y - 22));
    element.style.transform = `translate(${px}px, ${py}px)`;
    if (paused || preference.matches) {
      items.get(element).timeout = setTimeout(() => remove(element), 4000);
    } else {
      const animation = element.animate([
        { transform: `translate(${px}px, ${py}px) scale(.8)`, opacity: 0 },
        { transform: `translate(${px}px, ${py - 12}px) scale(1)`, opacity: 1, offset: .12 },
        { transform: `translate(${px + between(-30, 30)}px, ${py - 100}px) scale(1)`, opacity: 0 }
      ], { duration: 2800, easing: 'ease-out' });
      items.get(element).animation = animation;
      animation.onfinish = () => remove(element);
    }
  }
  function syncMotion() {
    clearInterval(timer);
    const stopped = paused || document.hidden;
    for (const { animation } of items.values()) {
      if (animation) stopped ? animation.pause() : animation.play();
    }
    if (!stopped) timer = setInterval(() => floatFace(), innerWidth < 600 ? 2000 : 1400);
  }
  document.addEventListener('pointerdown', event => {
    if (event.button !== 0 || event.target.closest('a')) return;
    burst(event.clientX, event.clientY);
  });
  document.addEventListener('visibilitychange', syncMotion);
  preference.addEventListener('change', event => {
    paused = event.matches;
    syncMotion();
    if (!paused && items.size === 0) for (let i = 0; i < 10; i++) floatFace(true);
  });
  // Keep particles in view after rotating a phone or resizing a window.
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      for (const element of [...items.keys()]) remove(element);
      for (let i = 0; i < (innerWidth < 600 ? 9 : 15); i++) floatFace(true);
      syncMotion();
    }, 180);
  });
  for (let i = 0; i < (innerWidth < 600 ? 9 : 15); i++) floatFace(true);
  syncMotion();
})();
