'use strict';

function setupProductDialog(cart) {
  const dialog = document.querySelector('#product-dialog');
  const form = document.querySelector('#product-form');
  const photo = document.querySelector('#detail-image');
  const gallery = document.querySelector('#gallery-controls');
  const color = document.querySelector('#color');
  const size = document.querySelector('#size');
  const quantity = document.querySelector('#quantity');
  const stockStatus = document.querySelector('#stock-status');
  const actionButtons = form.querySelectorAll('button[type="submit"]');
  let product;

  function currentVariant() {
    return product.variants[color.selectedIndex];
  }

  function renderQuantities() {
    const variant = currentVariant();
    const remaining = size.value ? cart.available(product, variant, size.value) : 0;
    quantity.replaceChildren(...Array.from({ length: remaining }, (_, index) => new Option(index + 1)));
    quantity.disabled = remaining === 0;
    if (quantity.disabled) quantity.add(new Option('—', ''));
    for (const button of actionButtons) button.disabled = size.disabled || (Boolean(size.value) && remaining === 0);

    if (size.disabled) stockStatus.textContent = 'Sin stock disponible para este color en la demo.';
    else if (remaining === 0) stockStatus.textContent = 'Talles y stock de ejemplo.';
    else stockStatus.textContent = `Stock de ejemplo · ${remaining} ${remaining === 1 ? 'unidad' : 'unidades'} para agregar.`;
  }

  function renderSizes() {
    const variant = currentVariant();
    const initial = new Option('Elegí un talle', '', true, true);
    initial.disabled = true;
    const options = Object.keys(variant.sizes).map((key) => {
      const soldOut = cart.available(product, variant, key) === 0;
      const option = new Option(soldOut ? `${key} · sin stock` : key, key);
      option.disabled = soldOut;
      return option;
    });
    size.replaceChildren(initial, ...options);
    size.disabled = options.every((option) => option.disabled);
    renderQuantities();
  }

  function renderGallery() {
    const views = [
      productImage(product),
      `assets/vistas/${product.id}-lateral.jpg`,
      `assets/vistas/${product.id}-detalle.jpg`,
    ];

    function show(index) {
      photo.src = views[index];
      photo.alt = `${product.name} · Foto ${index + 1}`;
    }

    const controls = views.map((src, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `Foto ${index + 1}`);
      button.setAttribute('aria-pressed', String(index === 0));
      const preview = new Image();
      preview.src = src;
      preview.alt = '';
      preview.decoding = 'async';
      button.append(preview);
      button.addEventListener('click', () => {
        gallery.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
        button.setAttribute('aria-pressed', 'true');
        show(index);
      });
      return button;
    });
    gallery.replaceChildren(...controls);
    show(0);
  }

  color.addEventListener('change', renderSizes);
  size.addEventListener('change', renderQuantities);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const amount = Number(quantity.value);
    const added = cart.add({ product, variant: currentVariant(), size: size.value, quantity: amount });
    if (!added) return;
    dialog.close();
    if (event.submitter?.value === 'buy') cart.open();
    else cart.announce(product, amount);
  });

  return function openProduct(selectedProduct) {
    product = selectedProduct;
    document.querySelector('#product-title').textContent = product.name;
    document.querySelector('#detail-price').textContent = formatPrice(product.price);
    document.querySelector('#detail-category').textContent = product.category;
    document.querySelector('#detail-description').textContent = product.description;
    document.querySelector('#detail-fabric').textContent = product.fabric;
    document.querySelector('#detail-colors').textContent = product.variants.map((variant) => variant.color).join(', ');
    document.querySelector('#detail-source').href = `https://www.instagram.com/pandoracruzdeleje/p/${product.post}/`;
    color.replaceChildren(...product.variants.map((variant) => new Option(variant.color)));
    renderSizes();
    renderGallery();
    dialog.showModal();
  };
}
