const shopRoot = window.Shopify?.routes?.root || '/';
const cartDrawer = document.querySelector('[data-cart-drawer]');
const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const formatCartMoney = (amount, currency = 'COP') => new Intl.NumberFormat(document.documentElement.lang || 'es-CO', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount / 100);
function updatePickerTotal(dialog) {
  if (!dialog) return;
  const total = [...dialog.querySelectorAll('.picker-product')].reduce((sum, row) => {
    const quantity = Math.max(0, Number(row.querySelector('[data-quantity]')?.value) || 0);
    const variant = row.querySelector('[data-variant-select]');
    const price = Number(variant?.selectedOptions?.[0]?.dataset.priceCents || variant?.dataset.priceCents || 0);
    return sum + quantity * price;
  }, 0);
  const target = dialog.querySelector('[data-picker-total]');
  if (target) target.textContent = formatCartMoney(total, window.Shopify?.currency?.active || 'COP');
}

function renderCartDrawer(cart) {
  if (!cartDrawer) return;
  const itemsContainer = cartDrawer.querySelector('[data-cart-drawer-items]');
  const count = cartDrawer.querySelector('[data-drawer-item-count]');
  const subtotal = cartDrawer.querySelector('[data-cart-subtotal]');
  const checkout = cartDrawer.querySelector('[data-cart-checkout]');
  if (count) count.textContent = cart.item_count;
  if (subtotal) subtotal.textContent = formatCartMoney(cart.total_price, cart.currency);
  if (checkout) checkout.disabled = cart.item_count === 0;
  const whatsappOrder = cartDrawer.querySelector('[data-whatsapp-order]');
  if (whatsappOrder) {
    whatsappOrder.hidden = cart.item_count === 0;
    const phone = cartDrawer.dataset.whatsappPhone || '573229683625';
    const lines = (cart.items || []).map((item) => `• ${item.product_title || item.title}${item.variant_title && item.variant_title !== 'Default Title' ? ` (${item.variant_title})` : ''} — ${item.quantity} ud.`);
    const message = ['Hola, quiero realizar este pedido:', ...lines, `Subtotal: ${formatCartMoney(cart.items_subtotal_price ?? cart.total_price, cart.currency)}`, '¿Me ayudan a confirmar disponibilidad y envío?'].join('\n');
    whatsappOrder.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }
  const shippingGoal = cartDrawer.querySelector('[data-free-shipping]');
  if (shippingGoal) {
    const goal = Number(shippingGoal.dataset.goalCents) || 10000000;
    const shippingSubtotal = cart.items_subtotal_price ?? cart.total_price;
    const progress = Math.min(100, Math.max(0, (shippingSubtotal / goal) * 100));
    const remaining = Math.max(0, goal - shippingSubtotal);
    const achieved = remaining === 0;
    const title = shippingGoal.querySelector('[data-shipping-title]');
    const note = shippingGoal.querySelector('[data-shipping-note]');
    const fill = shippingGoal.querySelector('[data-shipping-fill]');
    const marker = shippingGoal.querySelector('[data-shipping-marker]');
    const progressBar = shippingGoal.querySelector('[data-shipping-progress]');
    const goalAmount = shippingGoal.querySelector('[data-shipping-goal-amount]');
    if (title) title.textContent = achieved ? '¡ENVÍO GRATIS DESBLOQUEADO!' : cart.item_count ? '¡YA CASI LO TIENES!' : '¡ARMA TU PEDIDO!';
    if (note) note.textContent = achieved ? 'Tu pedido ya califica para envío gratis.' : cart.item_count ? `Añade ${formatCartMoney(remaining, cart.currency)} más para desbloquearlo.` : `Añade productos y llega a ${formatCartMoney(goal, cart.currency)} para el envío gratis.`;
    if (fill) fill.style.width = `${progress}%`;
    if (marker) marker.style.left = `${progress}%`;
    if (progressBar) { progressBar.setAttribute('aria-valuenow', String(Math.round(progress))); progressBar.setAttribute('aria-valuetext', achieved ? 'Meta de envío gratis completada' : `${Math.round(progress)} por ciento de la meta`); }
    if (goalAmount) goalAmount.textContent = formatCartMoney(goal, cart.currency);
    shippingGoal.classList.toggle('is-achieved', achieved);
  }
  if (!itemsContainer) return;
  if (!cart.items?.length) {
    itemsContainer.innerHTML = '<div class="cart-drawer__empty"><p>Tu carrito está vacío.</p><small>Escoge tus productos en la tienda.</small></div>';
    return;
  }
  itemsContainer.innerHTML = cart.items.map((item) => {
    const title = escapeHtml(item.product_title || item.title);
    const image = item.featured_image?.url || item.image;
    const variant = item.variant_title && item.variant_title !== 'Default Title' ? `<small>${escapeHtml(item.variant_title)}</small>` : '';
    return `<article class="cart-drawer__item" data-cart-line="${escapeHtml(item.key)}"><a class="cart-drawer__image" href="${escapeHtml(item.url || '#')}">${image ? `<img src="${escapeHtml(image)}" alt="${title}" loading="lazy">` : '<span>✦</span>'}</a><div class="cart-drawer__item-details"><a href="${escapeHtml(item.url || '#')}"><strong>${title}</strong></a>${variant}<div class="cart-drawer__line-bottom"><label>Cant.<input type="number" min="0" value="${Number(item.quantity)}" data-cart-line-quantity data-line-key="${escapeHtml(item.key)}" aria-label="Cantidad de ${title}"></label><strong>${formatCartMoney(item.final_line_price, cart.currency)}</strong></div><button class="cart-drawer__remove" type="button" data-cart-remove data-line-key="${escapeHtml(item.key)}">Quitar</button></div></article>`;
  }).join('');
}

function updateCartUI(cart) {
  document.querySelectorAll('[data-cart-count]').forEach((badge) => { badge.textContent = cart.item_count; badge.hidden = cart.item_count === 0; });
  renderCartDrawer(cart);
  document.dispatchEvent(new CustomEvent('cart:updated', { detail: cart }));
}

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
  const cartOpen = event.target.closest('[data-cart-open]');
  if (cartOpen && cartDrawer) {
    event.preventDefault();
    if (!cartDrawer.open) cartDrawer.showModal();
    fetch(`${shopRoot}cart.js`).then((response) => response.ok ? response.json() : null).then((cart) => { if (cart) updateCartUI(cart); }).catch(() => {});
    return;
  }
  const quickViewTrigger = event.target.closest('[data-quick-view]');
  if (quickViewTrigger) {
    const quickView = document.getElementById(quickViewTrigger.dataset.quickView);
    if (quickView && !quickView.open) quickView.showModal();
    updatePickerTotal(quickView);
    return;
  }
  const quantityStep = event.target.closest('[data-quantity-step]');
  if (quantityStep) {
    const quantity = quantityStep.closest('.quantity-stepper')?.querySelector('[data-quantity]');
    if (quantity && !quantity.disabled) {
      const max = quantity.max === '' ? Infinity : Number(quantity.max);
      quantity.value = Math.max(0, Math.min(max, (Number(quantity.value) || 0) + Number(quantityStep.dataset.quantityStep)));
      quantity.dispatchEvent(new Event('change', { bubbles: true }));
      updatePickerTotal(quantity.closest('dialog'));
    }
    return;
  }
  const cartClose = event.target.closest('[data-cart-close]');
  if (cartClose) { cartDrawer?.close(); return; }
  const removeCartLine = event.target.closest('[data-cart-remove]');
  if (removeCartLine) {
    const key = removeCartLine.dataset.lineKey;
    removeCartLine.disabled = true;
    const response = await fetch(`${shopRoot}cart/change.js`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' }, body: JSON.stringify({ id: key, quantity: 0 }) });
    if (response.ok) updateCartUI(await response.json()); else removeCartLine.disabled = false;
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
      if (cartResponse.ok) updateCartUI(await cartResponse.json());
      status.textContent = '¡Listo! Se añadieron tus productos.';
      dialog.querySelectorAll('[data-quantity]').forEach((input) => { input.value = 0; });
      updatePickerTotal(dialog);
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
    if (cartResponse.ok) updateCartUI(await cartResponse.json());
    setTimeout(() => { button.innerHTML = original; button.disabled = false; }, 1500);
  } catch (error) { form.submit(); }
});

document.addEventListener('click', (event) => {
  const dialog = event.target;
  if (dialog instanceof HTMLDialogElement && event.target === dialog && (dialog === cartDrawer || dialog.classList.contains('picker-dialog'))) dialog.close();
});

document.addEventListener('change', (event) => {
  const selector = event.target.closest('[data-variant-select]');
  if (!selector || selector.tagName !== 'SELECT') return;
  const option = selector.selectedOptions[0];
  const row = selector.closest('.picker-product');
  const quantity = row?.querySelector('[data-quantity]');
  if (quantity) {
    if (option.dataset.inventoryManaged && option.dataset.inventoryPolicy !== 'continue') {
      quantity.max = option.dataset.inventory;
      quantity.value = Math.min(Number(quantity.value) || 0, Number(option.dataset.inventory));
    } else quantity.removeAttribute('max');
  }
  const price = row?.querySelector('[data-product-price]');
  if (price && option.dataset.price) price.textContent = option.dataset.price;
  updatePickerTotal(selector.closest('dialog'));
});
document.addEventListener('input', (event) => {
  const quantity = event.target.closest('[data-quantity]');
  if (quantity) updatePickerTotal(quantity.closest('dialog'));
});
document.addEventListener('change', async (event) => {
  const quantity = event.target.closest('[data-cart-line-quantity]');
  if (!quantity) return;
  const lineKey = quantity.dataset.lineKey;
  const nextQuantity = Math.max(0, Math.floor(Number(quantity.value) || 0));
  quantity.disabled = true;
  try {
    const response = await fetch(`${shopRoot}cart/change.js`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' }, body: JSON.stringify({ id: lineKey, quantity: nextQuantity }) });
    if (!response.ok) throw new Error('No se pudo actualizar el carrito');
    updateCartUI(await response.json());
  } catch (_) { quantity.value = Math.max(1, nextQuantity); }
  finally { quantity.disabled = false; }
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





