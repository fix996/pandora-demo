const categories = ['Todo', 'Vestidos', 'Partes de arriba', 'Faldas', 'Blazers'];

const products = [
  {
    id: 'vestido-chocolate', name: 'Vestido midi chocolate', category: 'Vestidos',
    description: 'Vestido midi sin mangas, con breteles anchos, escote redondo y abertura lateral. La foto lo muestra combinado con un cinturón tejido.',
    fabric: 'Superficie lisa de aspecto mate, con caída fluida.',
    variants: [{ color: 'Chocolate', sizes: { S: 2, M: 4, L: 2, XL: 0 } }],
    post: 'DhF7o30CYtk', width: 427, height: 640,
  },
  {
    id: 'camisa-champagne', name: 'Camisa champagne', category: 'Partes de arriba',
    description: 'Camisa de corte amplio, escote en V con cuello caído, botones claros al frente y puños doblados. El bajo es curvo.',
    fabric: 'Superficie de brillo suave con textura visible y caída liviana.',
    variants: [{ color: 'Champagne', sizes: { S: 2, M: 3, L: 1 } }],
    post: 'DhEp4CZHQ83', width: 491, height: 640,
  },
  {
    id: 'blazer-arena', name: 'Blazer arena', category: 'Blazers',
    description: 'Blazer abierto con solapas lisas, manga larga y dos bolsillos delanteros de borde redondeado. Largo a la cadera.',
    fabric: 'Superficie lisa de aspecto mate, con cuerpo suave.',
    variants: [{ color: 'Arena', sizes: { S: 1, M: 2, L: 3 } }],
    post: 'DhGtizCHQ-_', width: 500, height: 500,
  },
  {
    id: 'falda-arena', name: 'Falda arena con abertura', category: 'Faldas',
    description: 'Falda midi de tiro alto y corte recto, con abertura curva y profunda en un lado del frente.',
    fabric: 'Superficie lisa de aspecto mate. La tela forma pliegues suaves junto a la abertura.',
    variants: [{ color: 'Arena', sizes: { S: 2, M: 2, L: 0 } }],
    post: 'DhG1FifHd2I', width: 517, height: 640,
  },
  {
    id: 'remera-chocolate', name: 'Remera escote en V', category: 'Partes de arriba',
    description: 'Remera suelta de manga corta con escote en V y ribete ondulado al tono. Largo a la cadera, con pequeñas aberturas laterales.',
    fabric: 'Superficie mate y lisa, con apariencia flexible y caída suave.',
    variants: [{ color: 'Chocolate', sizes: { M: 3, L: 4, XL: 2 } }],
    post: 'DhG15WmCTHV', width: 526, height: 640,
  },
  {
    id: 'vestido-rayado', name: 'Vestido corto a rayas', category: 'Vestidos',
    description: 'Vestido corto y entallado, sin mangas. Tiene rayas finas horizontales claras y ribetes rosa suave en el cuello redondo y las sisas.',
    fabric: 'Superficie de aspecto mate con textura fina que acompaña el calce al cuerpo.',
    variants: [{ color: 'Topo con rayas claras y ribetes rosa', sizes: { S: 3, M: 2, L: 1 } }],
    post: 'DhGuQhCHc2g', width: 508, height: 640,
  },
];

function productImage(product) {
  return `assets/${product.id}.jpg`;
}
