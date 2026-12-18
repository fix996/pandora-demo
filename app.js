'use strict';

const productList = document.querySelector('#products');
const productCount = document.querySelector('#product-count');
const productTemplate = document.querySelector('#product-card');
const filters = document.querySelector('#filters');
const productDialog = document.querySelector('#product-dialog');
const productForm = document.querySelector('#product-form');
const detailImage = document.querySelector('#detail-image');
const sizeSelect = document.querySelector('#size');
const openCart = document.querySelector('#open-cart');
const cartDialog = document.querySelector('#cart-dialog');
const cartCount = document.querySelector('#cart-count');
const cartList = document.querySelector('#cart-items');
const cartEmpty = document.querySelector('#cart-empty');
const cartTemplate = document.querySelector('#cart-item');
const cartStatus = document.querySelector('#cart-status');
const continueShopping = document.querySelector('#continue-shopping');
const previewButton = document.querySelector('#preview-message');
const summary = document.querySelector('#summary');
const notice = document.querySelector('#notice');
const navigation = document.querySelector('.navigation');
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = window.matchMedia('(max-width: 600px)');

const cart = new Map();
let currentProduct;
let noticeTimer;

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.hidden = false;
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
});

for (const link of navigation.querySelectorAll('a')) {
  link.addEventListener('click', closeMenu);
}

navigation.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuToggle.focus();
  }
});

mobileNav.addEventListener('change', ({ matches }) => {
  if (matches && document.activeElement.closest('#nav-links')) menuToggle.focus();
  closeMenu();
});

function productImage(product) {
  return `assets/${product.id}.jpg`;
}

function openProduct(product) {
  currentProduct = product;
  productForm.reset();
  detailImage.src = productImage(product);
  detailImage.alt = product.name;
  document.querySelector('#product-title').textContent = product.name;
  document.querySelector('#detail-category').textContent = product.category;
  document.querySelector('#detail-description').textContent = product.description;
  document.querySelector('#detail-source').href = `https://www.instagram.com/pandoracruzdeleje/p/${product.post}/`;
  productDialog.showModal();
}

function renderProducts(category) {
  const visibleProducts = category === categories[0]
    ? products
    : products.filter((product) => product.category === category);

  const cards = visibleProducts.map((product) => {
    const card = productTemplate.content.cloneNode(true);
    const photo = card.querySelector('img');
    photo.src = productImage(product);
    photo.width = product.width;
    photo.height = product.height;
    card.querySelector('.product-category').textContent = product.category;
    card.querySelector('.product-name').textContent = product.name;
    card.querySelector('button').addEventListener('click', () => openProduct(product));
    return card;
  });

  productList.replaceChildren(...cards);
  productCount.textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? 'prenda' : 'prendas'}`;
}

for (const category of categories) {
  const filter = document.createElement('button');
  filter.type = 'button';
  filter.className = 'filter';
  filter.textContent = category;
  filter.setAttribute('aria-pressed', String(category === categories[0]));
  filter.addEventListener('click', () => {
    filters.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    filter.setAttribute('aria-pressed', 'true');
    renderProducts(category);
  });
  filters.append(filter);
}

function updateCartCount() {
  cartCount.textContent = [...cart.values()].reduce((count, item) => count + item.quantity, 0);
}

function updateMessage() {
  const lines = [...cart.values()].map(({ product, size, quantity }) =>
    `• ${quantity} × ${product.name}${size ? ` (talle ${size})` : ' (quisiera saber los talles)'}`
  );
  document.querySelector('#message-preview').textContent = [
    '¡Hola, Pandora! ¿Me cuentan si tienen estas prendas y qué precio tienen?',
    '', ...lines, '', '¡Gracias!',
  ].join('\n');
}

function renderCart() {
  const items = [...cart].map(([key, item], index) => {
    const { product, size } = item;
    const row = cartTemplate.content.cloneNode(true);
    row.querySelector('img').src = productImage(product);
    row.querySelector('strong').textContent = product.name;
    row.querySelector('p').textContent = size ? `Talle a consultar: ${size}` : 'Consultar talles';

    const remove = row.querySelector('.remove-button');
    const increase = row.querySelector('.increase-button');
    const decrease = row.querySelector('.decrease-button');
    const quantityLabel = row.querySelector('.item-quantity');
    const itemLabel = `${product.name}${size ? `, talle ${size}` : ''}`;
    remove.setAttribute('aria-label', `Quitar ${itemLabel}`);
    increase.setAttribute('aria-label', `Aumentar cantidad de ${itemLabel}`);
    decrease.setAttribute('aria-label', `Reducir cantidad de ${itemLabel}`);

    function showQuantity() {
      quantityLabel.textContent = item.quantity;
      decrease.setAttribute('aria-disabled', String(item.quantity === 1));
    }

    function changeQuantity(change) {
      if (item.quantity + change < 1) return;
      item.quantity += change;
      showQuantity();
      updateCartCount();
      if (!summary.hidden) updateMessage();
      cartStatus.textContent = `${itemLabel}: cantidad ${item.quantity}.`;
    }

    showQuantity();
    increase.addEventListener('click', () => changeQuantity(1));
    decrease.addEventListener('click', () => changeQuantity(-1));
    remove.addEventListener('click', () => {
      cart.delete(key);
      renderCart();
      const remaining = cartList.querySelectorAll('.remove-button');
      const nextControl = remaining[Math.min(index, remaining.length - 1)] ?? continueShopping;
      nextControl.focus();
      cartStatus.textContent = `Quitaste ${itemLabel} del carrito.`;
    });
    return row;
  });

  cartList.replaceChildren(...items);
  cartEmpty.hidden = cart.size > 0;
  if (cart.size === 0) summary.hidden = true;
  previewButton.hidden = cart.size === 0 || !summary.hidden;
  if (!summary.hidden) updateMessage();
  updateCartCount();
}

productForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const size = sizeSelect.value;
  const key = `${currentProduct.id}:${size}`;
  const item = cart.get(key) ?? { product: currentProduct, size, quantity: 0 };
  item.quantity += 1;
  cart.set(key, item);
  updateCartCount();
  productDialog.close();
  notice.textContent = `${currentProduct.name} · Cantidad en el carrito: ${item.quantity}.`;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.textContent = ''; }, 4000);
});

openCart.addEventListener('click', () => {
  closeMenu();
  cartStatus.textContent = '';
  summary.hidden = true;
  renderCart();
  cartDialog.showModal();
});

previewButton.addEventListener('click', () => {
  updateMessage();
  summary.hidden = false;
  summary.querySelector('h3').focus();
  previewButton.hidden = true;
});

continueShopping.addEventListener('click', () => {
  cartDialog.close();
  filters.querySelector('[aria-pressed="true"]').focus();
});

for (const closeButton of document.querySelectorAll('[data-close]')) {
  closeButton.addEventListener('click', () => closeButton.closest('dialog').close());
}

renderProducts(categories[0]);
