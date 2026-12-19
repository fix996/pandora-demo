'use strict';

function setupCart(onContinueShopping) {
  const dialog = document.querySelector('#cart-dialog');
  const count = document.querySelector('#cart-count');
  const list = document.querySelector('#cart-items');
  const empty = document.querySelector('#cart-empty');
  const template = document.querySelector('#cart-item');
  const status = document.querySelector('#cart-status');
  const continueShopping = document.querySelector('#continue-shopping');
  const summary = document.querySelector('#summary');
  const cartTotal = document.querySelector('#cart-total');
  const paymentMethod = document.querySelector('#payment-method');
  const pickupLabel = document.querySelector('#pickup-address');
  const messagePreview = document.querySelector('#message-preview');
  const whatsapp = document.querySelector('#open-whatsapp');
  const notice = document.querySelector('#notice');
  const cart = new Map();
  const pickupAddress = document.querySelector('#local address').textContent.trim();
  let noticeTimer;

  // Una pestaña abierta puede conservar el HTML anterior durante el despliegue de Pages.
  if (pickupLabel) pickupLabel.textContent = pickupAddress;

  function variantKey(product, variant, size) {
    return JSON.stringify([product.id, variant.color, size]);
  }

  function available(product, variant, size) {
    const existing = cart.get(variantKey(product, variant, size))?.quantity ?? 0;
    return (variant.sizes[size] ?? 0) - existing;
  }

  function updateCount() {
    count.textContent = [...cart.values()].reduce((total, item) => total + item.quantity, 0);
  }

  function updateMessage() {
    let total = 0;
    const lines = [...cart.values()].map(({ product, variant, size, quantity }) => {
      const subtotal = product.price * quantity;
      total += subtotal;
      return [
        `• ${product.name} · ${variant.color} · talle ${size}`,
        `${quantity} × ${formatPrice(product.price)} = ${formatPrice(subtotal)}`,
        productUrl(product),
      ].join('\n');
    });
    const totalText = formatPrice(total);
    const payment = paymentMethod?.value;
    const message = [
      'Hola, Mi Negocio Web. Este es un pedido de prueba de Pandora.',
      ...lines,
      `Total de prueba · ${totalText} ARS`,
      paymentMethod ? `Forma de pago · ${payment || 'A elegir'}\nRetiro en el local · ${pickupAddress}` : `Retiro en el local · ${pickupAddress}`,
    ].join('\n\n');
    cartTotal.textContent = totalText;
    messagePreview.textContent = message;
    const destination = new URL(`https://wa.me/${demoWhatsappNumber}`);
    destination.searchParams.set('text', message);
    const canShare = !paymentMethod || Boolean(payment);
    if (canShare) whatsapp.href = destination.href;
    else whatsapp.removeAttribute('href');
    whatsapp.setAttribute('aria-disabled', String(!canShare));
  }

  function render() {
    const items = [...cart].map(([key, item], index) => {
      const { product, variant, size } = item;
      const row = template.content.cloneNode(true);
      row.querySelector('img').src = productImage(product);
      row.querySelector('strong').textContent = product.name;
      row.querySelector('p').textContent = `${variant.color} · Talle ${size}`;
      const rowSubtotal = row.querySelector('.item-subtotal');

      const remove = row.querySelector('.remove-button');
      const increase = row.querySelector('.increase-button');
      const decrease = row.querySelector('.decrease-button');
      const quantityLabel = row.querySelector('.item-quantity');
      const itemLabel = `${product.name}, ${variant.color}, talle ${size}`;
      remove.setAttribute('aria-label', `Quitar ${itemLabel}`);
      increase.setAttribute('aria-label', `Aumentar cantidad de ${itemLabel}`);
      decrease.setAttribute('aria-label', `Reducir cantidad de ${itemLabel}`);

      function showQuantity() {
        quantityLabel.textContent = item.quantity;
        rowSubtotal.textContent = formatPrice(product.price * item.quantity);
        decrease.setAttribute('aria-disabled', String(item.quantity === 1));
        increase.setAttribute('aria-disabled', String(item.quantity === variant.sizes[size]));
      }

      function changeQuantity(change) {
        const quantity = item.quantity + change;
        if (quantity < 1 || quantity > variant.sizes[size]) return;
        item.quantity = quantity;
        showQuantity();
        updateCount();
        updateMessage();
        status.textContent = `${itemLabel} · ${quantity} unidades en el carrito.`;
      }

      showQuantity();
      increase.addEventListener('click', () => changeQuantity(1));
      decrease.addEventListener('click', () => changeQuantity(-1));
      remove.addEventListener('click', () => {
        cart.delete(key);
        render();
        const remaining = list.querySelectorAll('.remove-button');
        (remaining[Math.min(index, remaining.length - 1)] ?? continueShopping).focus();
        status.textContent = `Quitaste ${itemLabel} del carrito.`;
      });
      return row;
    });

    list.replaceChildren(...items);
    empty.hidden = cart.size > 0;
    summary.hidden = cart.size === 0;
    updateCount();
    if (cart.size > 0) updateMessage();
    else {
      if (paymentMethod) paymentMethod.value = '';
      whatsapp.removeAttribute('href');
      whatsapp.setAttribute('aria-disabled', 'true');
    }
  }

  paymentMethod?.addEventListener('change', updateMessage);

  continueShopping.addEventListener('click', () => {
    dialog.close();
    onContinueShopping();
  });

  return {
    available,
    add({ product, variant, size, quantity }) {
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > available(product, variant, size)) return false;
      const key = variantKey(product, variant, size);
      const item = cart.get(key) ?? { product, variant, size, quantity: 0 };
      item.quantity += quantity;
      cart.set(key, item);
      updateCount();
      return true;
    },
    announce(product, quantity) {
      notice.textContent = `${quantity} × ${product.name} agregado al carrito.`;
      clearTimeout(noticeTimer);
      noticeTimer = setTimeout(() => { notice.textContent = ''; }, 4000);
    },
    open() {
      status.textContent = '';
      render();
      dialog.showModal();
    },
  };
}
