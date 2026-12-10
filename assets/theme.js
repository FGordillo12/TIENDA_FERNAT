const shopRoot = window.Shopify?.routes?.root || '/';

document.addEventListener('click', async (event) => {
  const musicToggle = event.target.closest('[data-music-toggle]');
  if (musicToggle) {
    const audio = document.getElementById('store-background-music');
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        musicToggle.classList.add('is-playing');
        musicToggle.setAttribute('aria-pressed', 'true');
        musicToggle.setAttribute('aria-label', 'Pausar música');
        musicToggle.title = 'Pausar música';
      } catch (_) {
        musicToggle.setAttribute('aria-label', 'No se pudo reproducir el audio');
      }
    } else {
      audio.pause();
      musicToggle.classList.remove('is-playing');
      musicToggle.setAttribute('aria-pressed', 'false');
      musicToggle.setAttribute('aria-label', 'Reproducir música');
      musicToggle.title = 'Reproducir música';
    }
    return;
  }
  const category = event.target.closest('[data-category-dialog]');
  if (category) {
    const picker = document.getElementById(category.dataset.categoryDialog);
    if (picker) { event.preventDefault(); picker.showModal(); return; }
  }
  const close = event.target.closest('[data-picker-close]');
  if (close) close.closest('dialog')?.close();

  const addSelection = event.target.closest('[data-picker-add]');
  if (addSelection) {
    const dialog = addSelection.closest('dialog');
    const status = dialog.querySelector('[data-picker-status]');
    const items = [...dialog.querySelectorAll('.picker-product')].map((row) => ({
      id: Number(row.querySelector('[data-variant-select]')?.value),
      quantity: Math.max(0, Number(row.querySelector('[data-quantity]')?.value || 0))
    })).filter((item) => item.id && item.quantity > 0);
    if (!items.length) { status.textContent = 'Selecciona al menos un producto.'; return; }
    addSelection.disabled = true;
    status.textContent = 'Agregando productos…';
    try {
      const response = await fetch(`${shopRoot}cart/add.js`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' }, body: JSON.stringify({ items }) });
      if (!response.ok) throw new Error('No se pudo añadir la selección. Revisa las cantidades disponibles.');
      const cartResponse = await fetch(`${shopRoot}cart.js`);
      if (cartResponse.ok) {
        const cart = await cartResponse.json();
        document.querySelectorAll('[data-cart-count]').forEach((badge) => { badge.textContent = cart.item_count; badge.hidden = cart.item_count === 0; });
        document.dispatchEvent(new CustomEvent('cart:updated', { detail: cart }));
      }
      status.textContent = '¡Listo! Se añadieron tus productos.';
      dialog.querySelectorAll('[data-quantity]').forEach((input) => { input.value = 0; });
      setTimeout(() => dialog.close(), 900);
    } catch (error) {
      status.textContent = error.message;
    } finally { addSelection.disabled = false; }
  }

  const form = event.target.closest('.quick-add');
  if (!form || !window.fetch) return;
  event.preventDefault();
  const button = form.querySelector('button');
  const original = button.innerHTML;
  button.disabled = true;
  button.textContent = 'Agregando…';
  try {
    const response = await fetch(`${shopRoot}cart/add.js`, { method: 'POST', headers: { 'X-Requested-With': 'XMLHttpRequest' }, body: new FormData(form) });
    if (!response.ok) throw new Error('No se pudo añadir el producto');
    button.textContent = 'Añadido ✓';
    const cartResponse = await fetch(`${shopRoot}cart.js`);
    if (cartResponse.ok) {
      const cart = await cartResponse.json();
      document.querySelectorAll('[data-cart-count]').forEach((badge) => { badge.textContent = cart.item_count; badge.hidden = cart.item_count === 0; });
      document.dispatchEvent(new CustomEvent('cart:updated', { detail: cart }));
    }
    setTimeout(() => { button.innerHTML = original; button.disabled = false; }, 1500);
  } catch (error) { form.submit(); }
});

document.addEventListener('click', (event) => {
  const dialog = event.target;
  if (dialog instanceof HTMLDialogElement && dialog.classList.contains('picker-dialog') && event.target === dialog) dialog.close();
});

const snowfall = document.querySelector('[data-snowfall]');
if (snowfall && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const context = snowfall.getContext('2d', { alpha: true });
  let flakes = [];
  let width = 0;
  let height = 0;
  const resizeSnow = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    snowfall.width = Math.round(width * ratio);
    snowfall.height = Math.round(height * ratio);
    snowfall.style.width = `${width}px`;
    snowfall.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = width < 640 ? 34 : 76;
    flakes = Array.from({ length: count }, () => ({ x: Math.random() * width, y: Math.random() * height, r: .8 + Math.random() * 2.1, v: .45 + Math.random() * 1.35, drift: -.35 + Math.random() * .7, alpha: .22 + Math.random() * .58 }));
  };
  const drawSnow = () => {
    context.clearRect(0, 0, width, height);
    for (const flake of flakes) {
      flake.y += flake.v;
      flake.x += flake.drift + Math.sin(flake.y / 90) * .25;
      if (flake.y > height + 4) { flake.y = -5; flake.x = Math.random() * width; }
      if (flake.x > width + 4) flake.x = -4;
      if (flake.x < -4) flake.x = width + 4;
      context.beginPath();
      context.fillStyle = `rgba(226,242,255,${flake.alpha})`;
      context.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      context.fill();
    }
    window.requestAnimationFrame(drawSnow);
  };
  resizeSnow();
  window.addEventListener('resize', resizeSnow, { passive: true });
  window.requestAnimationFrame(drawSnow);
}

const levelBar = document.querySelector('[data-order-level-bar]');
if (levelBar) {
  const levelNames = ['Estrella', 'Experto', 'Leyenda', 'Papá Noel'];
  const goals = [1, 2, 3, 4].map((number) => Number(levelBar.dataset[`level${number}`]) || [150000, 250000, 500000, 1000000][number - 1]);
  const moneyFormat = new Intl.NumberFormat(document.documentElement.lang || 'es-CO', { style: 'currency', currency: window.Shopify?.currency?.active || 'COP', maximumFractionDigits: 0 });
  const updateLevels = (cart) => {
    const amount = cart.total_price / 100;
    const attained = goals.filter((goal) => amount >= goal).length;
    const nextIndex = goals.findIndex((goal) => amount < goal);
    const rank = attained === 0 ? 'Novato' : levelNames[attained - 1];
    levelBar.querySelector('[data-current-rank]').textContent = rank.toUpperCase();
    levelBar.querySelector('[data-next-rank]').textContent = nextIndex === -1 ? '¡Alcanzaste el nivel máximo!' : `Te faltan ${moneyFormat.format(goals[nextIndex] - amount)} para ${levelNames[nextIndex]}`;
    levelBar.querySelector('[data-cart-total]').textContent = moneyFormat.format(amount);
    const fill = levelBar.querySelector('[data-rank-fill]');
    const priorGoal = nextIndex > 0 ? goals[nextIndex - 1] : 0;
    const segment = nextIndex === -1 ? 0 : Math.max(0, Math.min(1, (amount - priorGoal) / (goals[nextIndex] - priorGoal)));
    fill.style.width = `${nextIndex === -1 ? 100 : ((nextIndex + segment) / goals.length) * 100}%`;
    levelBar.querySelectorAll('[data-rank-step]').forEach((step) => {
      const index = Number(step.dataset.rankStep);
      step.classList.toggle('is-complete', amount >= goals[index - 1]);
      step.classList.toggle('is-next', index === nextIndex + 1);
    });
  };
  fetch(`${shopRoot}cart.js`).then((response) => response.ok ? response.json() : null).then((cart) => { if (cart) updateLevels(cart); }).catch(() => {});
  document.addEventListener('cart:updated', (event) => { if (event.detail) updateLevels(event.detail); });
}
