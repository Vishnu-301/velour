const productCardsContainer = document.getElementById('products-grid');

const products = [
    {
        name: 'Velour Velour Rouge Lip',
        newPrice: '19.99',
        oldPrice: '38',
        sub: 'Matte Finish • 12 Shades',
        tag: 'Bestseller',
        image: 'https://images.unsplash.com/photo-1583241475880-083f84372725?w=400&q=80'
    },
    {
        name: 'Silk Veil Foundation',
        newPrice: '21.99',
        oldPrice: '38.00',
        sub: 'Buildable Coverage • 40 Shades',
        tag: 'Bestseller',
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80'
    },
    {
        name: 'Smoky Eye Paletter',
        newPrice: '14.99',
        oldPrice: '',
        sub: '18 Pan • Blendable',
        tag: '',
        image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&q=80'
    },
    {
        name: 'Rose & Oud Parfum',
        newPrice: '17.99',
        oldPrice: '',
        sub: 'Eau de Parfum • 50ml',
        tag: 'Limited',
        image: 'https://images.unsplash.com/photo-1631730359585-38a4935cbec4?w=400&q=80'
    }
];

products.forEach(product => {
    const card = `  <div class="product-card reveal">
        <div class="product-img">
          <img src="${product.image}" alt="Lipstick"/>
          <div class="product-tag">${product.tag ? product.tag : ''}</div>
          <div class="product-overlay"><button class="overlay-btn">Add to Bag</button></div>
        </div>
        <div class="product-info">
          <div class="product-name">${product.name}</div>
          <div class="product-sub">${product.sub}</div>
          <div class="product-price"><del>$${product.oldPrice ? product.oldPrice : ''}</del> $${product.newPrice}</div>
        </div>
      </div>`

    productCardsContainer.innerHTML += card;
});