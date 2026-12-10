const shopRoot = window.Shopify?.routes?.root || '/';

document.addEventListener('click', async (event) => {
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
        document.querySelectorAll('.cart-pill span').forEach((badge) => { badge.textContent = cart.item_count; });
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
      document.querySelectorAll('.cart-pill span').forEach((badge) => { badge.textContent = cart.item_count; });
    }
    setTimeout(() => { button.innerHTML = original; button.disabled = false; }, 1500);
  } catch (error) { form.submit(); }
});

document.addEventListener('click', (event) => {
  const dialog = event.target;
  if (dialog instanceof HTMLDialogElement && dialog.classList.contains('picker-dialog') && event.target === dialog) dialog.close();
});
