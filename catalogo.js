const categories = ['Todo', 'Vestidos', 'Partes de arriba', 'Faldas', 'Blazers'];
const pandoraSiteUrl = 'https://fix996.github.io/pandora-demo/';
const demoWhatsappNumber = '5493549541376';
const pesoFormatter = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });

const products = [
  {
    id: 'vestido-chocolate', name: 'Vestido midi chocolate', category: 'Vestidos', price: 49900,
    description: 'Vestido midi sin mangas, con breteles anchos, escote redondo y abertura lateral. La foto lo muestra combinado con un cinturón tejido.',
    fabric: 'Lisa y mate, con caída fluida.',
    variants: [{ color: 'Chocolate', sizes: { S: 2, M: 4, L: 2, XL: 0 } }],
    post: 'DhF7o30CYtk', width: 427, height: 640,
  },
  {
    id: 'camisa-champagne', name: 'Camisa champagne', category: 'Partes de arriba', price: 37900,
    description: 'Camisa de corte amplio, escote en V con cuello caído, botones claros al frente y puños doblados. El bajo es curvo.',
    fabric: 'Liviana, con brillo suave y un poco de textura.',
    variants: [{ color: 'Champagne', sizes: { S: 2, M: 3, L: 1 } }],
    post: 'DhEp4CZHQ83', width: 491, height: 640,
  },
  {
    id: 'blazer-arena', name: 'Blazer arena', category: 'Blazers', price: 64900,
    description: 'Blazer abierto con solapas lisas, manga larga y dos bolsillos delanteros de borde redondeado. Largo a la cadera.',
    fabric: 'Lisa y mate, con cuerpo para mantener la forma.',
    variants: [{ color: 'Arena', sizes: { S: 1, M: 2, L: 3 } }],
    post: 'DhGtizCHQ-_', width: 500, height: 500,
  },
  {
    id: 'falda-arena', name: 'Falda arena con abertura', category: 'Faldas', price: 35900,
    description: 'Falda midi de tiro alto y corte recto, con abertura curva y profunda en un lado del frente.',
    fabric: 'Lisa y mate, con pliegues suaves junto a la abertura.',
    variants: [{ color: 'Arena', sizes: { S: 2, M: 2, L: 0 } }],
    post: 'DhG1FifHd2I', width: 517, height: 640,
  },
  {
    id: 'remera-chocolate', name: 'Remera escote en V', category: 'Partes de arriba', price: 24900,
    description: 'Remera suelta de manga corta con escote en V y un borde ondulado del mismo color. Largo a la cadera, con pequeñas aberturas a los costados.',
    fabric: 'Lisa y mate, con caída suave.',
    variants: [{ color: 'Chocolate', sizes: { M: 3, L: 4, XL: 2 } }],
    post: 'DhG15WmCTHV', width: 526, height: 640,
  },
  {
    id: 'vestido-rayado', name: 'Vestido corto a rayas', category: 'Vestidos', price: 32900,
    description: 'Vestido corto al cuerpo, sin mangas. Tiene rayitas claras y bordes rosa claro en el cuello y alrededor de los brazos.',
    fabric: 'Mate, de textura fina y con caída al cuerpo.',
    variants: [{ color: 'Marrón grisáceo y rosa', sizes: { S: 3, M: 2, L: 1 } }],
    post: 'DhGuQhCHc2g', width: 508, height: 640,
  },
];

function productImage(product) {
  return `assets/${product.id}.jpg`;
}

function formatPrice(pesos) {
  return pesoFormatter.format(pesos);
}

function productUrl(product) {
  const url = new URL(pandoraSiteUrl);
  url.searchParams.set('producto', product.id);
  return url.href;
}
