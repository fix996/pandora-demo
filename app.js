'use strict';

const productList = document.querySelector('#products');
const productCount = document.querySelector('#product-count');
const productTemplate = document.querySelector('#product-card');
const filters = document.querySelector('#filters');
const navigation = document.querySelector('.navigation');
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = window.matchMedia('(max-width: 600px)');
const cart = setupCart(() => filters.querySelector('[aria-pressed="true"]').focus());
const openProduct = setupProductDialog(cart);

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

document.querySelector('#open-cart').addEventListener('click', () => {
  closeMenu();
  cart.open();
});

for (const button of document.querySelectorAll('[data-close]')) {
  button.addEventListener('click', () => button.closest('dialog').close());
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
    card.querySelector('.product-card-price').textContent = formatPrice(product.price);
    const button = card.querySelector('button');
    button.dataset.productId = product.id;
    button.addEventListener('click', () => openProduct(product));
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

renderProducts(categories[0]);

const productId = new URLSearchParams(window.location.search).get('producto');
const linkedProduct = products.find((product) => product.id === productId);
if (linkedProduct) {
  const button = productList.querySelector(`[data-product-id="${linkedProduct.id}"]`);
  button.scrollIntoView({ block: 'center', behavior: 'instant' });
  button.focus({ preventScroll: true });
  openProduct(linkedProduct);
}
