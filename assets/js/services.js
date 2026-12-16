(() => {
  if (!('IntersectionObserver' in window)) return;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const desktop = matchMedia('(min-width: 761px)');
  const visible = new Set();
  let frame;
  function update() {
    frame = null;
    for (const image of visible) {
      const {top, height} = image.getBoundingClientRect();
      const progress = (innerHeight - top) / (innerHeight + height);
      image.style.setProperty('--shift', (progress - .5) * 5 + '%');
    }
  }
  function schedule() {
    if (visible.size && !frame) frame = requestAnimationFrame(update);
  }
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (isIntersecting) target.classList.add('revealed');
      if (!target.classList.contains('svc-visual') || !desktop.matches) {
        if (isIntersecting) observer.unobserve(target);
      } else if (isIntersecting) visible.add(target);
      else visible.delete(target);
    }
    schedule();
  });
  function setup() {
    observer.disconnect();
    visible.clear();
    document.querySelectorAll('[data-reveal]').forEach(el => {
      el.style.removeProperty('--shift');
      if (motion.matches) observer.observe(el);
    });
  }
  motion.addEventListener('change', setup);
  desktop.addEventListener('change', setup);
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  setup();
})();
