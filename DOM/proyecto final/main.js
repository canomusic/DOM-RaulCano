const products = [
  {
    name: 'HP Essentials 255 G8 AMD',
    price: 289, stars: 4, reviews: 250,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-300-300/articles/1005/10057282/1639-hp-essential-255-g8-amd-3020e-8gb-256gb-ssd-156.jpg'
  },
  {
    name: 'Apple iPhone 13',
    price: 819, stars: 4.5, reviews: 1020,
    seller: 'Apple Store',
    image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-13-pink-select-2021?wid=470&hei=556'
  },
  {
    name: 'Samsung Galaxy S22',
    price: 769, stars: 4.2, reviews: 850,
    seller: 'Samsung',
    image: 'https://cdn.grupoelcorteingles.es/SGFM/dctm/MEDIA03/202212/27/00157063603823009_21__1200x1200.jpg'
  },
  {
    name: 'Sony WH-1000XM4',
    price: 249, stars: 4.7, reviews: 1500,
    seller: 'Sony Store',
    image: 'https://assets.mmsrg.com/isr/166325/c1/-/ASSET_MMS_83568145/fee_786_587_png'
  },
  {
    name: 'Nintendo Switch',
    price: 299, stars: 4.8, reviews: 2300,
    seller: 'Nintendo',
    image: 'https://assets.nintendo.com/image/upload/c_fill,q_auto,w_300/ncom/en_US/switch/system/three-modes-in-one'
  },
  {
    name: 'Xbox Series S',
    price: 289, stars: 4.1, reviews: 600,
    seller: 'Microsoft Store',
    image: 'https://www.muycomputer.com/wp-content/uploads/2020/06/Xbox-Series-S.jpg'
  },
  {
    name: 'Canon EOS R10',
    price: 979, stars: 4.3, reviews: 320,
    seller: 'Canon',
    image: 'https://cdn.media.amplience.net/i/canon/canon_eos-r10_product_gallery_1_c9051cbc2c6e433881adf22161b5b20f?$prod-gallery-1by1-jpg$'
  },
  {
    name: 'Kindle Paperwhite',
    price: 139, stars: 4.6, reviews: 1800,
    seller: 'Amazon',
    image: 'https://m.media-amazon.com/images/I/61RI4fvXHqL._UF1000,1000_QL80_.jpg'
  },
  {
    name: 'GoPro HERO10',
    price: 399, stars: 4.4, reviews: 1100,
    seller: 'GoPro',
    image: 'https://static.gopro.com/assets/blta2b8522e5372af40/blt812ac0751bc75e8d/6193af1ed193b36297ef8398/1_2_H10_Rendering_1550x780_web.webp'
  },
  {
    name: 'Logitech MX Master 3',
    price: 99, stars: 4.7, reviews: 900,
    seller: 'Logitech',
    image: 'https://resource.logitech.com/w_800,c_lpad,ar_1:1,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-3s-business-wireless-mouse/gallery/mx-master-3s-for-business-gallery-1.png?v=1'
  }
];

const container = document.getElementById('products');
function renderProducts(list) {
  container.innerHTML = '';
  list.forEach(prod => {
    const card = document.createElement('article');
    card.className = 'product-card';

    card.innerHTML = `
      <img src="${prod.image}" alt="${prod.name}">
      <div class="product-info">
        <h3>${prod.name}</h3>
        <div class="price">${prod.price} €</div>
        <div class="seller">Vendedor: ${prod.seller}</div>
        <div class="reviews">${'★'.repeat(Math.floor(prod.stars))} (${prod.reviews})</div>
      </div>
    `;
    container.appendChild(card);
  });
}

renderProducts(products);

// Ejemplo de filtro simple por precio
const maxPriceCtrl = document.getElementById('maxPrice');
const priceValue = document.getElementById('priceValue');
maxPriceCtrl.addEventListener('input', () => {
  const max = +maxPriceCtrl.value;
  priceValue.textContent = `${max} €`;
  renderProducts(products.filter(p => p.price <= max));
});
