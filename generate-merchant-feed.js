const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const siteUrl = 'https://sil-cabos-brasil.vercel.app';
const workspace = __dirname;
const context = { window: {} };
vm.createContext(context);

for (const file of ['copafer-catalog.js', 'catalog.js']) {
  vm.runInContext(fs.readFileSync(path.join(workspace, file), 'utf8'), context, {
    filename: file,
  });
}

const products = context.window.productCatalog;
if (!Array.isArray(products) || products.length === 0) {
  throw new Error('O catálogo não contém produtos para gerar o feed.');
}

const xmlEscape = value =>
  String(value).replace(/[<>&'"]/g, character => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    "'": '&apos;',
    '"': '&quot;',
  })[character]);

const absoluteImageUrl = image => {
  if (/^https?:\/\//i.test(image)) return image;

  const imagePath = path.resolve(workspace, image);
  if (!fs.existsSync(imagePath)) {
    throw new Error(`Imagem não encontrada para o catálogo: ${image}`);
  }

  return new URL(image.replace(/\\/g, '/').replace(/^\.\//, ''), `${siteUrl}/`).href;
};

const productIds = new Set();
const items = products.map(product => {
  const id = String(product.code);
  if (!id || productIds.has(id)) {
    throw new Error(`Código de produto vazio ou duplicado: ${id}`);
  }
  productIds.add(id);

  if (!product.title || !product.description || !Number.isFinite(product.price) || product.price <= 0) {
    throw new Error(`Dados inválidos no produto ${id}.`);
  }

  const price = product.code.startsWith('2525') ? product.price * 0.95 : product.price;
  const link = new URL('/', siteUrl);
  link.searchParams.set('produto', id);

  const fields = {
    id,
    title: product.title,
    description: product.description,
    link: link.href,
    image_link: absoluteImageUrl(product.image),
    availability: 'in_stock',
    price: `${price.toFixed(2)} BRL`,
    condition: 'new',
    brand: product.brand || 'SIL',
    product_type: 'Materiais elétricos > Fios e cabos > Cabos de energia',
  };

  return `  <item>\n${Object.entries(fields)
    .map(([name, value]) => `    <g:${name}>${xmlEscape(value)}</g:${name}>`)
    .join('\n')}\n  </item>`;
});

const feed = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">\n<channel>\n  <title>SIL Cabos Brasil</title>\n  <link>${siteUrl}/</link>\n  <description>Catálogo de cabos elétricos SIL</description>\n${items.join('\n')}\n</channel>\n</rss>\n`;

fs.writeFileSync(path.join(workspace, 'merchant-feed.xml'), feed, 'utf8');
console.log(`Feed gerado: ${products.length} produtos em merchant-feed.xml`);
