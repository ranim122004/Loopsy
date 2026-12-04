// =====================================================================
//  LOOPSY – products.js
//  Everything the shop shows comes from this one file.
//
//  ▸ ADD A NEW COLOUR to an existing collection:
//      copy one product block below, give it a new unique id,
//      change name / swatchColor / image. Done — it appears on the
//      category page, the product page, search and the cart.
//
//  ▸ ADD A NEW COLLECTION:
//      1. add its products below (all with the same categoryLabel)
//      2. add that categoryLabel to the right category in CATEGORIES
//      3. (optional) give it a title / badge in COLLECTIONS
//
//  ▸ IMAGES: run  python tools/optimize_images.py my-photo.jpg
//      and paste the path it prints, e.g. image: 'img/p/my-photo'
//      (a normal path like 'photos/bag.jpg' also works, just slower).
//
//  ▸ HIDE a product without deleting it:  hidden: true,
// =====================================================================

// Shop categories, in menu order. Each lists its collections in display order.
// "groups" become the filter chips at the top of the category page.
const CATEGORIES = [
  {
    id: 'bags',
    name: 'Bags',
    page: 'bags.html',
    cover: 'img/site/cat-bags.webp',
    blurb: 'Statement bags, crocheted by hand from chunky t-shirt yarn.',
    groups: [
      {
        id: 'all',
        name: 'All bags',
        collections: [
          'Zia', 'Tria', 'Tria Duo', 'Ghazali',
          'Pochette Collection', 'Hobo Collection', 'Tide Collection', 'Cherry Blush Collection',
          'Cleo Collection', 'Kai Soleil Collection', 'Moon Collection', 'Spiro Collection',
          'Cocoé Collection', 'Kai Collection', 'Mini Collection', 'Duska Solid', 'Duska Fringe',
          'Donut Collection', 'Dopamine Bag', 'Special Collection', 'Pocket Collection',
          'Pocket Collection Two-Tone', 'Braidé Collection',
        ],
      },
    ],
  },
  {
    id: 'clutches',
    name: 'Clutches',
    page: 'clutches.html',
    cover: 'img/site/cat-clutches.webp',
    blurb: 'Little clutches with a big personality.',
    groups: [
      {
        id: 'all',
        name: 'All clutches',
        collections: [
          'Caramel Collection', 'Mocha Collection', 'Duoé Collection', 'Shellie Collection',
          'Sorbet Collection', 'Clutch Dreamy Mint',
        ],
      },
    ],
  },
  {
    id: 'accessories',
    name: 'Accessories',
    page: 'accessories.html',
    cover: 'img/site/cat-accessories.webp',
    blurb: 'AirPods cases, charms, bandanas and more — small details, brighter days.',
    groups: [
      { id: 'airpods', name: 'AirPods Cases', collections: ['AirPods Single', 'AirPods Dual'] },
      { id: 'sunglasses', name: 'Sunglasses Cases', collections: ['Sunglasses'] },
      { id: 'charms', name: 'Charms', collections: ['Flower Charm', 'Heart Charm'] },
      { id: 'bandanas', name: 'Bandanas & Hair Nets', collections: ['Dantella Bandana', 'Shell Bandana', 'Hair Net'] },
      { id: 'phone-straps', name: 'Phone Straps', collections: ['Phone Wristlet', 'Phone Wristlet Two-Tone', 'Phone Crossbody'] },
    ],
  },
  {
    id: 'sleeves',
    name: 'Laptop & iPad Sleeves',
    shortName: 'Sleeves',
    page: 'sleeves.html',
    cover: 'img/site/cat-sleeves.webp',
    blurb: 'Snug, handmade sleeves for your laptop or iPad — pick your device and size.',
    groups: [
      { id: 'all', name: 'All sleeves', collections: ['Mono Sleeves', 'Duo Sleeves', 'Pop Sleeves'] },
    ],
  },
  {
    id: 'home',
    name: 'Loopsy Home',
    shortName: 'Loopsy Home',
    page: 'home.html',
    cover: 'img/site/cat-home.webp',
    blurb: 'Handmade organizers, trays and baskets for a cozy, tidy home, in the colour you love.',
    whatsappOnCards: true, // "Ask on WhatsApp" link under every card
    groups: [
      { id: 'organizers', name: 'Organizers', collections: ['Heart Organizer', 'Mini Desk Set', 'Tray', 'Basket'] },
      { id: 'sets', name: 'Sets', collections: ['Beauty Set', 'Vanity Set'] },
      { id: 'christmas', name: 'Christmas', collections: ['Plaid Bow', 'Festive Bow', 'Santa', 'Pearled Tree', 'Santa Friends'] },
    ],
  },
];

// Optional display settings per collection (key = categoryLabel).
// title: name shown on cards   badge: small label on the photo
const COLLECTIONS = {
  'Pochette Collection': { title: 'Pochette' },
  'Hobo Collection': { title: 'Hobo', badge: '3-in-1' },
  'Tide Collection': { title: 'Pocket – Tide' },
  'Cherry Blush Collection': { title: 'Cherry Blush' },
  'Cleo Collection': { title: 'Cleo' },
  'Kai Soleil Collection': { title: 'Kai Soleil' },
  'Moon Collection': { title: 'Moon', badge: 'Shell Collection' },
  'Spiro Collection': { title: 'Spiro', badge: 'Shell Collection' },
  'Cocoé Collection': { title: 'Cocoé', badge: 'Shell Collection' },
  'Kai Collection': { title: 'Kai', badge: 'Shell Collection' },
  'Mini Collection': { title: 'Mini' },
  'Duska Solid': { title: 'Duska' },
  'Duska Fringe': { title: 'Duska Fringe' },
  'Donut Collection': { title: 'Donut' },
  'Dopamine Bag': { title: 'Dopamine' },
  'Special Collection': { title: 'Fire', badge: 'Special' },
  'Pocket Collection': { title: 'Pocket' },
  'Pocket Collection Two-Tone': { title: 'Pocket Two-Tone' },
  'Braidé Collection': { title: 'Braidé' },
  'Caramel Collection': { title: 'Caramel Clutch' },
  'Mocha Collection': { title: 'Mocha Clutch' },
  'Duoé Collection': { title: 'Duoé' },
  'Shellie Collection': { title: 'Shellie', badge: 'Shell Collection' },
  'Sorbet Collection': { title: 'Sorbet Clutch' },
  'Clutch Dreamy Mint': { title: 'Dreamy Mint Clutch' },
  'AirPods Single': { title: 'AirPods Case' },
  'AirPods Dual': { title: 'AirPods Case Two-Tone' },
  'Sunglasses': { title: 'Sunglasses Case' },
  'Flower Charm': { title: 'Flower Charm' },
  'Heart Charm': { title: 'Heart Charm' },
  'Dantella Bandana': { title: 'Dantella Bandana' },
  'Shell Bandana': { title: 'Shell Bandana' },
  'Hair Net': { title: 'Hair Net' },
  'Phone Wristlet': { title: 'Phone Wristlet' },
  'Phone Wristlet Two-Tone': { title: 'Phone Wristlet Two-Tone' },
  'Phone Crossbody': { title: 'Phone Crossbody' },
  'Mono Sleeves': { title: 'Mono Sleeve' },
  'Duo Sleeves': { title: 'Duo Sleeve' },
  'Pop Sleeves': { title: 'Pop Sleeve' },
  // Triangle bags (Dec 2026)
  'Zia': { title: 'Zia', badge: 'New' },
  'Tria': { title: 'Tria', badge: 'New' },
  'Tria Duo': { title: 'Tria Duo', badge: 'New' },
  'Ghazali': { title: 'Ghazali', badge: '3-in-1' },
  // Loopsy Home
  'Heart Organizer': { title: 'Heart Organizer' },
  'Mini Desk Set': { title: 'Mini Desk Set' },
  'Tray': { title: 'Tray' },
  'Basket': { title: 'Basket' },
  'Beauty Set': { title: 'Beauty Set' },
  'Vanity Set': { title: 'Vanity Set' },
  'Plaid Bow': { title: 'Plaid Bow', badge: 'Christmas Collection' },
  'Festive Bow': { title: 'Festive Bow', badge: 'Christmas Collection' },
  'Santa': { title: 'Santa', badge: 'Christmas Collection' },
  'Pearled Tree': { title: 'Pearled Tree', badge: 'Christmas Collection' },
  'Santa Friends': { title: 'Santa Friends', badge: 'Christmas Collection' },
};

// Collections featured on the home page ("New & loved")
const FEATURED = ['Hobo Collection', 'Cleo Collection', 'Duoé Collection', 'Dopamine Bag', 'Kai Collection', 'Flower Charm', 'Pop Sleeves', 'Donut Collection'];

// Delivery fees used at checkout (USD)
const DELIVERY_FEES = {
  sidon: { label: 'Sidon (Saida)', fee: 2 },
  south: { label: 'South Lebanon', fee: 5 },
  beirut: { label: 'Beirut', fee: 5 },
  mount: { label: 'Mount Lebanon', fee: 5 },
  north: { label: 'North Lebanon', fee: 5 },
  bekaa: { label: 'Bekaa', fee: 5 },
};

// Contact details used across the site
// Yarn colours customers can pick for made-to-order Home pieces.
// Add a colour once here and it appears on every product that uses  type: 'colour'.
// Add  soldOut: true  to grey a colour out everywhere.
const YARN_COLOURS = [
  { group: 'Neutrals', name: 'White', hex: '#F7F5F0' },
  { group: 'Neutrals', name: 'Beige', hex: '#E3D2BA' },
  { group: 'Neutrals', name: 'Brown', hex: '#6B4635' },
  { group: 'Neutrals', name: 'Grey', hex: '#9C9A97' },
  { group: 'Neutrals', name: 'Black', hex: '#232323' },
  { group: 'Pastels', name: 'Light pink', hex: '#F6C3D1' },
  { group: 'Pastels', name: 'Light purple', hex: '#CDB6EE' },
  { group: 'Pastels', name: 'Light blue', hex: '#B9D7F2' },
  { group: 'Pastels', name: 'Mint', hex: '#BDE5D1' },
  { group: 'Pastels', name: 'Light yellow', hex: '#F6E7A2' },
  { group: 'Brights', name: 'Fuchsia', hex: '#E0157F' },
  { group: 'Brights', name: 'Red', hex: '#D7261E' },
  { group: 'Brights', name: 'Orange', hex: '#F2722B' },
  { group: 'Brights', name: 'Yellow', hex: '#F5C518' },
  { group: 'Brights', name: 'Green', hex: '#1F9D55' },
  { group: 'Brights', name: 'Blue', hex: '#2355B8' },
];

// Discount codes customers can type at checkout: CODE: percent off the ITEMS (delivery is never discounted).
// Remove a line to switch a code off.
const DISCOUNT_CODES = {
  LOOP15: 15,
};

// Welcome popup shown once on each visitor's first visit. Set show: false to turn it off.
const WELCOME_POPUP = {
  show: true,
  code: 'LOOP15',
  image: 'img/site/promo',
  eyebrow: 'Welcome to the loop',
  title: '15% off',
  text: '',  // optional small line under the title
  note: 'Enter the code at checkout. Applies to items, not delivery.',
};

const SHOP = {
  whatsapp: '96179336987',
  email: 'loopsy.lb@gmail.com',
  instagram: 'https://www.instagram.com/loopsy.lb',
  tiktok: 'https://www.tiktok.com/@loopsy.lb',
  ordersForm: 'https://formspree.io/f/xvzebplg',   // checkout orders
  contactForm: 'https://formspree.io/f/xlgygjvl',  // contact form + newsletter
};

const PRODUCTS = {
  // ── AirPods Single ──
  "airpod-black": {
    id: "airpod-black",
    name: "AirPods Case – Black",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#222222",
    image: "img/p/airpods-black",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "airpod-blush": {
    id: "airpod-blush",
    name: "AirPods Case – Blush",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#f2c4c4",
    image: "img/p/airpods-blush",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── AirPods Dual ──
  "airpod-cream-brown": {
    id: "airpod-cream-brown",
    name: "AirPods Case – Cream & Brown",
    price: 7,
    category: "accessories",
    categoryLabel: "AirPods Dual",
    swatchColors: ["#e8d5b0", "#6B4635"],
    image: "img/p/airpods-cream-and-brown",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "airpod-blue": {
    id: "airpod-blue",
    name: "AirPods Case – Blue Duo",
    price: 7,
    category: "accessories",
    categoryLabel: "AirPods Dual",
    swatchColors: ["#1a2d5a", "#a8d8f0"],
    image: "img/p/airpods-dark-and-light-blue",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "airpod-dark and light purple": {
    id: "airpod-dark and light purple",
    name: "AirPods Case – Dark & Light Purple",
    price: 7,
    category: "accessories",
    categoryLabel: "AirPods Dual",
    image: "img/p/airpods-dark-and-light-purple",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── AirPods Single ──
  "airpod-darkblue": {
    id: "airpod-darkblue",
    name: "AirPods Case – Dark Blue",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#1a2d5a",
    image: "img/p/airpods-dark-blue",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "airpod-darkgrey": {
    id: "airpod-darkgrey",
    name: "AirPods Case – Dark Grey",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#555555",
    image: "img/p/airpods-dark-grey",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "airpod-darkolive": {
    id: "airpod-darkolive",
    name: "AirPods Case – Dark Olive",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#4a5240",
    image: "img/p/airpods-dark-olive",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "airpod-darkpink": {
    id: "airpod-darkpink",
    name: "AirPods Case – Dark Pink",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#c0456b",
    image: "img/p/airpods-dark-pink",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "airpod-darkrose": {
    id: "airpod-darkrose",
    name: "AirPods Case – Dark Rose",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#8B3A52",
    image: "img/p/airpods-dark-rose",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "airpod-fushia": {
    id: "airpod-fushia",
    name: "AirPods Case – Fuchsia",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#ED0087",
    image: "img/p/airpods-fushia",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "airpod-lightblue": {
    id: "airpod-lightblue",
    name: "AirPods Case – Light Blue",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#a8d8f0",
    image: "img/p/airpods-light-blue",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "airpod-lightpink": {
    id: "airpod-lightpink",
    name: "AirPods Case – Light Pink",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#f8aab0",
    image: "img/p/airpods-light-pink",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "airpod-lightrose": {
    id: "airpod-lightrose",
    name: "AirPods Case – Light Rose",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#d73e55",
    image: "img/p/airpods-light-rose",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "airpod-lightyellow": {
    id: "airpod-lightyellow",
    name: "AirPods Case – Light Yellow",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#f5f0a0",
    image: "img/p/airpods-light-yellow",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "airpod-mellonorange": {
    id: "airpod-mellonorange",
    name: "AirPods Case – Melon Orange",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#f5a05a",
    image: "img/p/airpods-melon-orange",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "airpod-neonyellow": {
    id: "airpod-neonyellow",
    name: "AirPods Case – Neon Yellow",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#e2f020",
    image: "img/p/airpods-neon-yellow",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── AirPods Dual ──
  "airpod-pinkwhite": {
    id: "airpod-pinkwhite",
    name: "AirPods Case – Pink & White",
    price: 7,
    category: "accessories",
    categoryLabel: "AirPods Dual",
    swatchColors: ["#f8aab0", "#ffffff"],
    image: "img/p/airpods-pink-and-white",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── AirPods Single ──
  "airpod-poolblue": {
    id: "airpod-poolblue",
    name: "AirPods Case – Turquoise",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#3dccc7",
    image: "img/p/airpods-pool-blue",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── AirPods Dual ──
  "airpod-purplewhite": {
    id: "airpod-purplewhite",
    name: "AirPods Case – Purple & White",
    price: 7,
    category: "accessories",
    categoryLabel: "AirPods Dual",
    swatchColors: ["#4B2E5A", "#ffffff"],
    image: "img/p/airpods-purple-and-white",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── AirPods Single ──
  "airpod-red": {
    id: "airpod-red",
    name: "AirPods Case – Red",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#c0392b",
    image: "img/p/airpods-red",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── AirPods Dual ──
  "airpod-redpink": {
    id: "airpod-redpink",
    name: "AirPods Case – Red & Pink",
    price: 7,
    category: "accessories",
    categoryLabel: "AirPods Dual",
    swatchColors: ["#c0392b", "#f8aab0"],
    image: "img/p/airpods-red-and-pink",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── AirPods Single ──
  "airpod-retroorange": {
    id: "airpod-retroorange",
    name: "AirPods Case – Retro Orange",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#f2871d",
    image: "img/p/airpods-retro-orange",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "airpod-white": {
    id: "airpod-white",
    name: "AirPods Case – White",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#f5f5f5",
    image: "img/p/airpods-white",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "airpod-yellow": {
    id: "airpod-yellow",
    name: "AirPods Case – Yellow",
    price: 5,
    category: "accessories",
    categoryLabel: "AirPods Single",
    swatchColor: "#f5e642",
    image: "img/p/airpods-yellow",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── AirPods Dual ──
  "airpod-yellowpink": {
    id: "airpod-yellowpink",
    name: "AirPods Case – Orange & Pink",
    price: 7,
    category: "accessories",
    categoryLabel: "AirPods Dual",
    swatchColors: ["#f87129", "#f8aab0"],
    image: "img/p/airpods-yellow-and-pink",
    variantGroups: [
      {
        label: "Model",
        required: true,
        options: [
          { label: "AirPods Pro 2/3", value: "airpods-2/3" },
          { label: "AirPods 4", value: "airpods-4" },
        ],
      },
    ],
    description: [
      "Made from 100% cotton – soft, durable & eco-friendly",
      "Designed for your selected device model",
      "Secure tie closure for safe everyday protection",
      "Metal clip for effortless attachment to bags or keys",
      "Lightweight –  design made for daily carry",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── Phone Cases ──
  "phone-black": {
    id: "phone-black",
    name: "Phone Case – Black",
    price: 20,
    category: "accessories",
    categoryLabel: "Phone Cases",
    image: "phones/black.png",
    hidden: true,
    description: [
      "Hand-crocheted with premium cotton yarn in deep matte black",
      "Compatible with iPhone 14, 15 series and most Android flagships",
      "Raised crochet edges cushion the corners on drops",
      "All ports and buttons remain fully accessible",
      "Machine washable on a gentle cold cycle",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phone-cream": {
    id: "phone-cream",
    name: "Phone Case – Cream",
    price: 22,
    category: "accessories",
    categoryLabel: "Phone Cases",
    image: "phones/cream.png",
    hidden: true,
    description: [
      "Warm cream tone crocheted in a fine close-knit stitch",
      "Compatible with iPhone 14, 15 series and most Android flagships",
      "Slim silhouette — barely adds bulk to your pocket",
      "Soft inner lining protects your screen from scratches",
      "Each piece is unique — slight variations are part of the charm",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phone-pink": {
    id: "phone-pink",
    name: "Phone Case – Pink",
    price: 22,
    category: "accessories",
    categoryLabel: "Phone Cases",
    image: "phones/pink.png",
    hidden: true,
    description: [
      "Bold pink crochet for a playful, standout look",
      "Compatible with iPhone 14, 15 series and most Android flagships",
      "Textured grip means it never slips from your hand",
      "All ports and buttons remain fully accessible",
      "Colour-fast yarn — stays vibrant through every wash",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phone-blue": {
    id: "phone-blue",
    name: "Phone Case – Blue",
    price: 25,
    category: "accessories",
    categoryLabel: "Phone Cases",
    image: "phones/blue.png",
    hidden: true,
    description: [
      "Cool blue tone handcrafted in a structured crochet weave",
      "Compatible with iPhone 14, 15 series and most Android flagships",
      "Reinforced stitching around corners for maximum durability",
      "Lightweight and breathable — no overheating your phone",
      "Made with sustainably sourced organic cotton yarn",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── Dantella Bandana ──
  "bandana-beige": {
    id: "bandana-beige",
    name: "Dantella Bandana - Beige",
    price: 27,
    category: "accessories",
    categoryLabel: "Dantella Bandana",
    swatchColor: "#e8d5b0",
    image: "img/p/banadana-dant-beige",
    images: ["img/p/banadana-dant-beige", "img/p/banadana-dantella-bandana-beige"],
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in a granny stitch pattern for a delicate, textured look",
      "Size: 55 cm length × 30 cm width, with side strap",
      "Lightweight – perfect for beach days, or layering with your outfits",
      "Can be styled as a headscarf, waist accessory, or boho-inspired accent ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "bandana-blue": {
    id: "bandana-blue",
    name: "Dantella Bandana - Blue",
    price: 27,
    category: "accessories",
    categoryLabel: "Dantella Bandana",
    swatchColor: "#5a7bf2",
    image: "img/p/banadana-dant-blue",
    images: ["img/p/banadana-dant-blue", "img/p/banadana-dantella-bandana-blue"],
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in a granny stitch pattern for a delicate, textured look",
      "Size: 55 cm length × 30 cm width, with side strap",
      "Lightweight – perfect for beach days, or layering with your outfits",
      "Can be styled as a headscarf, waist accessory, or boho-inspired accent ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── Hair Net ──
  "bandana-hairbeige": {
    id: "bandana-hairbeige",
    name: "Hair Net - Beige",
    price: 14,
    category: "accessories",
    categoryLabel: "Hair Net",
    swatchColor: "#e8d5b0",
    image: "img/p/banadana-hair-net-beige",
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in an open-net design with shell charms hanging from it",
      "Lightweight – perfect for beach days, vacations or everyday styling",
      "Designed to accessorize your hair while adding a unique boho touch ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "bandana-hairbrown": {
    id: "bandana-hairbrown",
    name: "Hair Net - Brown",
    price: 14,
    category: "accessories",
    categoryLabel: "Hair Net",
    swatchColor: "#6B4635",
    image: "img/p/banadana-hair-net-brown",
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in an open-net design with shell charms hanging from it",
      "Lightweight – perfect for beach days, vacations or everyday styling",
      "Designed to accessorize your hair while adding a unique boho touch ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "bandana-hairdarkblue": {
    id: "bandana-hairdarkblue",
    name: "Hair Net - Dark Blue",
    price: 14,
    category: "accessories",
    categoryLabel: "Hair Net",
    swatchColor: "#1a2d5a",
    image: "img/p/banadana-hair-net-dark-blue",
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in an open-net design with shell charms hanging from it",
      "Lightweight – perfect for beach days, vacations or everyday styling",
      "Designed to accessorize your hair while adding a unique boho touch ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "bandana-hairwhite": {
    id: "bandana-hairwhite",
    name: "Hair Net - White",
    price: 14,
    category: "accessories",
    categoryLabel: "Hair Net",
    swatchColor: "#f5f5f5",
    image: "img/p/banadana-hair-net-white",
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in an open-net design with shell charms hanging from it",
      "Lightweight – perfect for beach days, vacations or everyday styling",
      "Designed to accessorize your hair while adding a unique boho touch ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── Dantella Bandana ──
  "bandana-brown": {
    id: "bandana-brown",
    name: "Dantella Bandana - Brown",
    price: 27,
    category: "accessories",
    categoryLabel: "Dantella Bandana",
    swatchColor: "#6B4635",
    image: "img/p/banadana-dant-brown",
    images: ["img/p/banadana-dant-brown", "img/p/banadana-dantella-bandana-brown"],
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in a granny stitch pattern for a delicate, textured look",
      "Size: 55 cm length × 30 cm width, with side strap",
      "Lightweight – perfect for beach days, or layering with your outfits",
      "Can be styled as a headscarf, waist accessory, or boho-inspired accent ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "bandana-darkblue": {
    id: "bandana-darkblue",
    name: "Dantella Bandana - Dark Blue",
    price: 27,
    category: "accessories",
    categoryLabel: "Dantella Bandana",
    swatchColor: "#1a2d5a",
    image: "img/p/banadana-dant-dark",
    images: ["img/p/banadana-dant-dark", "img/p/banadana-dantella-bandana-dark-blue"],
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in a granny stitch pattern for a delicate, textured look",
      "Size: 55 cm length × 30 cm width, with side strap",
      "Lightweight – perfect for beach days, or layering with your outfits",
      "Can be styled as a headscarf, waist accessory, or boho-inspired accent ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "bandana-fushia": {
    id: "bandana-fushia",
    name: "Dantella Bandana - Fuchsia",
    price: 27,
    category: "accessories",
    categoryLabel: "Dantella Bandana",
    swatchColor: "#ED0087",
    image: "img/p/banadana-dant-pink",
    images: ["img/p/banadana-dant-pink", "img/p/banadana-dantella-bandana-fuchsia"],
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in a granny stitch pattern for a delicate, textured look",
      "Size: 55 cm length × 30 cm width, with side strap",
      "Lightweight – perfect for beach days, or layering with your outfits",
      "Can be styled as a headscarf, waist accessory, or boho-inspired accent ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "bandana-pink": {
    id: "bandana-pink",
    name: "Dantella Bandana - Pink",
    price: 27,
    category: "accessories",
    categoryLabel: "Dantella Bandana",
    swatchColor: "#f8aab0",
    image: "img/p/banadana-dant-lightpink",
    images: ["img/p/banadana-dant-lightpink", "img/p/banadana-dantella-bandana-pink"],
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in a granny stitch pattern for a delicate, textured look",
      "Size: 55 cm length × 30 cm width, with side strap",
      "Lightweight – perfect for beach days, or layering with your outfits",
      "Can be styled as a headscarf, waist accessory, or boho-inspired accent ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "bandana-purple": {
    id: "bandana-purple",
    name: "Dantella Bandana - Purple",
    price: 27,
    category: "accessories",
    categoryLabel: "Dantella Bandana",
    swatchColor: "#4B2E5A",
    image: "img/p/banadana-dantella-bandana-purple",
    images: ["img/p/banadana-dant-purple", "img/p/banadana-dantella-bandana-purple"],
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in a granny stitch pattern for a delicate, textured look",
      "Size: 55 cm length × 30 cm width, with side strap",
      "Lightweight – perfect for beach days, or layering with your outfits",
      "Can be styled as a headscarf, waist accessory, or boho-inspired accent ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "bandana-red": {
    id: "bandana-red",
    name: "Dantella Bandana - Red",
    price: 27,
    category: "accessories",
    categoryLabel: "Dantella Bandana",
    swatchColor: "#c0392b",
    image: "img/p/banadana-dant-red",
    images: ["img/p/banadana-dant-red", "img/p/banadana-dantella-bandana-red"],
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in a granny stitch pattern for a delicate, textured look",
      "Size: 55 cm length × 30 cm width, with side strap",
      "Lightweight – perfect for beach days, or layering with your outfits",
      "Can be styled as a headscarf, waist accessory, or boho-inspired accent ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "bandana-white": {
    id: "bandana-white",
    name: "Dantella Bandana - White",
    price: 27,
    category: "accessories",
    categoryLabel: "Dantella Bandana",
    swatchColor: "#f5f5f5",
    image: "img/p/banadana-dant-white",
    images: ["img/p/banadana-dant-white", "img/p/banadana-dantella-bandana-white"],
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in a granny stitch pattern for a delicate, textured look",
      "Size: 55 cm length × 30 cm width, with side strap",
      "Lightweight – perfect for beach days, or layering with your outfits",
      "Can be styled as a headscarf, waist accessory, or boho-inspired accent ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── Shell Bandana ──
  "bandana-shellbrown": {
    id: "bandana-shellbrown",
    name: "Shell Bandana - Brown",
    price: 27,
    category: "accessories",
    categoryLabel: "Shell Bandana",
    swatchColor: "#6B4635",
    image: "img/p/banadana-shell-brown",
    images: ["img/p/banadana-shell-brown", "img/p/banadana-shell-bandana-brown"],
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in a shell stitch pattern for a delicate, textured look",
      "Size: 44 cm length × 24 cm width, with side strap",
      "Lightweight – perfect for beach days, or layering with your outfits",
      "Can be styled as a headscarf, waist accessory, or boho-inspired accent ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "bandana-shellbeige": {
    id: "bandana-shellbeige",
    name: "Shell Bandana - Beige",
    price: 27,
    category: "accessories",
    categoryLabel: "Shell Bandana",
    swatchColor: "#e8d5b0",
    image: "img/p/banadana-shell-beige",
    images: ["img/p/banadana-shell-beige", "img/p/banadana-shell-bandana-beige"],
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in a shell stitch pattern for a delicate, textured look",
      "Size: 44 cm length × 24 cm width, with side strap",
      "Lightweight – perfect for beach days, or layering with your outfits",
      "Can be styled as a headscarf, waist accessory, or boho-inspired accent ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "bandana-shelldark": {
    id: "bandana-shelldark",
    name: "Shell Bandana - Dark Blue",
    price: 27,
    category: "accessories",
    categoryLabel: "Shell Bandana",
    swatchColor: "#1a2d5a",
    image: "img/p/banadana-shell-navy",
    images: ["img/p/banadana-shell-navy", "img/p/banadana-shell-bandana-dark-blue"],
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in a shell stitch pattern for a delicate, textured look",
      "Size: 44 cm length × 24 cm width, with side strap",
      "Lightweight – perfect for beach days, or layering with your outfits",
      "Can be styled as a headscarf, waist accessory, or boho-inspired accent ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "bandana-shelloffwhite": {
    id: "bandana-shelloffwhite",
    name: "Shell Bandana - Off White",
    price: 27,
    category: "accessories",
    categoryLabel: "Shell Bandana",
    swatchColor: "#f5f0e8",
    image: "img/p/banadana-shell-white",
    images: ["img/p/banadana-shell-white", "img/p/banadana-shell-bandana-off-white"],
    description: [
      "Made from 100% cotton yarn – soft, breathable, and comfortable to wear",
      "Crocheted in a shell stitch pattern for a delicate, textured look",
      "Size: 44 cm length × 24 cm width, with side strap",
      "Lightweight – perfect for beach days, or layering with your outfits",
      "Can be styled as a headscarf, waist accessory, or boho-inspired accent ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── Phone Wristlet ──
  "phonestraps-blushpink": {
    id: "phonestraps-blushpink",
    name: "Phone Wristlet – Blush Pink",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet",
    swatchColor: "#f2c4c4",
    image: "img/p/phone-straps-phone-wristlet-phone-wristlet-blush-pink",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
      "Trendy, versatile, and unique – each piece is handmade with love ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phonestraps-buttercreame": {
    id: "phonestraps-buttercreame",
    name: "Phone Wristlet – Buttercream Yellow",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet",
    swatchColor: "#f5f0a0",
    image: "img/p/phone-straps-phone-wristlet-phone-wristlet-buttercream-yellow",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
      "Trendy, versatile, and unique – each piece is handmade with love ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phonestraps-denim": {
    id: "phonestraps-denim",
    name: "Phone Wristlet – Denim Blue",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet",
    swatchColor: "#5a7bf2",
    image: "img/p/phone-straps-phone-wristlet-phone-wristlet-denim-blue",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
      "Trendy, versatile, and unique – each piece is handmade with love ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phonestraps-raspberry": {
    id: "phonestraps-raspberry",
    name: "Phone Wristlet – Raspberry Crush",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet",
    swatchColor: "#c0392b",
    image: "img/p/phone-straps-phone-wristlet-phone-wristlet-raspberry-crush",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
      "Trendy, versatile, and unique – each piece is handmade with love ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phonestraps-ruby": {
    id: "phonestraps-ruby",
    name: "Phone Wristlet – Ruby Red",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet",
    swatchColor: "#8B0000",
    image: "img/p/phone-straps-phone-wristlet-phone-wristlet-ruby-red",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
      "Trendy, versatile, and unique – each piece is handmade with love ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phonestraps-sky": {
    id: "phonestraps-sky",
    name: "Phone Wristlet – Sky Blue",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet",
    swatchColor: "#a8d8f0",
    image: "img/p/phone-straps-phone-wristlet-phone-wristlet-sky-blue",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
      "Trendy, versatile, and unique – each piece is handmade with love ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phonestraps-tangerine": {
    id: "phonestraps-tangerine",
    name: "Phone Wristlet – Tangerine Orange",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet",
    swatchColor: "#F25823",
    image: "img/p/phone-straps-phone-wristlet-phone-wristlet-tangerine-orange",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
      "Trendy, versatile, and unique – each piece is handmade with love ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phonestraps-ocean": {
    id: "phonestraps-ocean",
    name: "Phone Wristlet – Ocean Blue",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet",
    swatchColor: "#1a6e8e",
    image: "img/p/phone-straps-phone-wristlet-phone-crossbody-ocean-blue",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
      "Trendy, versatile, and unique – each piece is handmade with love ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phonestraps-oliveleaf": {
    id: "phonestraps-oliveleaf",
    name: "Phone Wristlet – Olive Leaf",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet",
    swatchColor: "#4a5240",
    image: "img/p/phone-straps-phone-wristlet-phone-crossbody-olive-leaf",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
      "Trendy, versatile, and unique – each piece is handmade with love ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phonestraps-pebble": {
    id: "phonestraps-pebble",
    name: "Phone Wristlet – Pebble Grey",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet",
    swatchColor: "#888888",
    image: "img/p/phone-straps-phone-wristlet-phone-crossbody-pebble-grey",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
      "Trendy, versatile, and unique – each piece is handmade with love ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phonestraps-vanilla": {
    id: "phonestraps-vanilla",
    name: "Phone Wristlet – Vanilla Cream",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet",
    swatchColor: "#f5f0e8",
    image: "img/p/phone-straps-phone-wristlet-phone-crossbody-vanilla-cream",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
      "Trendy, versatile, and unique – each piece is handmade with love ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phonestraps-wild": {
    id: "phonestraps-wild",
    name: "Phone Wristlet – Wild Lavender",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet",
    swatchColor: "#D6D0F8",
    image: "img/p/phone-straps-phone-wristlet-phone-crossbody-wild-lavender",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
      "Trendy, versatile, and unique – each piece is handmade with love ",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── Phone Wristlet Two-Tone ──
  "phonestraps-blues": {
    id: "phonestraps-blues",
    name: "Phone Wristlet – Blues",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet Two-Tone",
    swatchColors: ["#1a2d5a", "#a8d8f0"],
    image: "img/p/phone-straps-phone-wristlet-phone-wristlet-blues",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
      "Trendy, versatile, and unique – each piece is handmade with love",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phonestraps-retro": {
    id: "phonestraps-retro",
    name: "Phone Wristlet – Retro",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet Two-Tone",
    swatchColors: ["#F25823", "#f5e642"],
    image: "img/p/phone-straps-phone-wristlet-phone-wristlet-retro",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
      "Trendy, versatile, and unique – each piece is handmade with love",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phonestraps-orangeblue": {
    id: "phonestraps-orangeblue",
    name: "Phone Wristlet – Orange & Blue",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet Two-Tone",
    swatchColors: ["#F25823", "#5a7bf2"],
    image: "img/p/phone-straps-phone-wristlet-phone-wristlet-orange-and-blue",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Colorful two-tone design",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phonestraps-orangepink": {
    id: "phonestraps-orangepink",
    name: "Phone Wristlet – Orange & Pink",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet Two-Tone",
    swatchColors: ["#F25823", "#f8aab0"],
    image: "img/p/phone-straps-phone-wristlet-phone-wristlet-orange-and-pink",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Colorful two-tone design",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phonestraps-orangewhite": {
    id: "phonestraps-orangewhite",
    name: "Phone Wristlet – Orange & White",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet Two-Tone",
    swatchColors: ["#F25823", "#ffffff"],
    image: "img/p/phone-straps-phone-wristlet-phone-wristlet-orange-and-white",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Clean two-tone contrast design",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "phonestraps-yellowpink": {
    id: "phonestraps-yellowpink",
    name: "Phone Wristlet – Yellow & Pink",
    price: 7,
    category: "accessories",
    categoryLabel: "Phone Wristlet Two-Tone",
    swatchColors: ["#f5e642", "#f8aab0"],
    image: "img/p/phone-straps-phone-wristlet-phone-wristlet-yellow-and-pink",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 13 cm",
      "Bright playful color combo",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── Phone Crossbody ──
  "crossbody-blues": {
    id: "crossbody-blues",
    name: "Phone Crossbody – Blues",
    price: 11,
    category: "accessories",
    categoryLabel: "Phone Crossbody",
    swatchColors: ["#1a2d5a", "#a8d8f0"],
    image: "img/p/phone-straps-phone-wristlet-crossbody-blues",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 100 cm",
      "Bright playful color combo",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "crossbody-pinkred": {
    id: "crossbody-pinkred",
    name: "Phone Crossbody – Pink & Fuchsia",
    price: 11,
    category: "accessories",
    categoryLabel: "Phone Crossbody",
    swatchColors: ["#f8aab0", "#FF69B4"],
    image: "img/p/phone-straps-phone-wristlet-crossbody-pink-and-red",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 100 cm",
      "Bright playful color combo",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "crossbody-pinkwhite": {
    id: "crossbody-pinkwhite",
    name: "Phone Crossbody – Pink & White",
    price: 11,
    category: "accessories",
    categoryLabel: "Phone Crossbody",
    swatchColors: ["#f8aab0", "#ffffff"],
    image: "img/p/phone-straps-phone-wristlet-crossbody-pink-and-white",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 100 cm",
      "Bright playful color combo",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "crossbody-purplewhite": {
    id: "crossbody-purplewhite",
    name: "Phone Crossbody – Purple & White",
    price: 11,
    category: "accessories",
    categoryLabel: "Phone Crossbody",
    swatchColors: ["#4B2E5A", "#ffffff"],
    image: "img/p/phone-straps-phone-wristlet-crossbody-purple-and-white",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 100 cm",
      "Bright playful color combo",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "crossbody-yellow": {
    id: "crossbody-yellow",
    name: "Phone Crossbody – Yellow",
    price: 11,
    category: "accessories",
    categoryLabel: "Phone Crossbody",
    swatchColors: ["#f5e642", "rgb(255, 247, 131)"],
    image: "img/p/phone-straps-phone-wristlet-crossbody-yellow",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Length: 100 cm",
      "Bright playful color combo",
      "Attached plastic phone tab – compatible with most smartphones and phone cases",
      "Lightweight and practical – perfect for carrying your phone or using as a key charm",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── Sunglasses ──
  "sunglass-blueorange": {
    id: "sunglass-blueorange",
    name: "Sunglasses Case – Blue & Orange",
    price: 8,
    category: "accessories",
    categoryLabel: "Sunglasses",
    swatchColors: ["#5a7bf2", "#F25823"],
    image: "img/p/sunglasses-blueorange",
    description: [
      "Made from 100% cotton – soft, durable & sustainable",
      "Fits most sunglasses and slim-frame glasses",
      "Tie closure for added protection",
      "Lightweight & compact design",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "sunglass-blueyellow": {
    id: "sunglass-blueyellow",
    name: "Sunglasses Case – Blue & Yellow",
    price: 8,
    category: "accessories",
    categoryLabel: "Sunglasses",
    swatchColors: ["#5a7bf2", "#f5e642"],
    image: "img/p/sunglasses-blueyellow",
    description: [
      "Made from 100% cotton – soft, durable & sustainable",
      "Fits most sunglasses and slim-frame glasses",
      "Tie closure for added protection",
      "Lightweight & compact design",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "sunglass-brownyellow": {
    id: "sunglass-brownyellow",
    name: "Sunglasses Case – Brown & Yellow",
    price: 8,
    category: "accessories",
    categoryLabel: "Sunglasses",
    swatchColors: ["#6B4635", "#f5e642"],
    image: "img/p/sunglasses-brownyellow",
    description: [
      "Made from 100% cotton – soft, durable & sustainable",
      "Fits most sunglasses and slim-frame glasses",
      "Tie closure for added protection",
      "Lightweight & compact design",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "sunglass-lightpink": {
    id: "sunglass-lightpink",
    name: "Sunglasses Case – Light Pink & Yellow",
    price: 8,
    category: "accessories",
    categoryLabel: "Sunglasses",
    swatchColors: ["#f8aab0", "#f5e642"],
    image: "img/p/sunglasses-lightpinkyellow",
    description: [
      "Made from 100% cotton – soft, durable & sustainable",
      "Fits most sunglasses and slim-frame glasses",
      "Tie closure for added protection",
      "Lightweight & compact design",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "sunglass-pinkorange": {
    id: "sunglass-pinkorange",
    name: "Sunglasses Case – Hot Fuchsia & Orange",
    price: 8,
    category: "accessories",
    categoryLabel: "Sunglasses",
    swatchColors: ["#ED0087", "#F25823"],
    image: "img/p/sunglasses-pinkorange1",
    description: [
      "Made from 100% cotton – soft, durable & sustainable",
      "Fits most sunglasses and slim-frame glasses",
      "Tie closure for added protection",
      "Lightweight & compact design",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "sunglass-pinkyellow": {
    id: "sunglass-pinkyellow",
    name: "Sunglasses Case – Hot Fuchsia & Yellow",
    price: 8,
    category: "accessories",
    categoryLabel: "Sunglasses",
    swatchColors: ["#ED0087", "#f5e642"],
    image: "img/p/sunglasses-pinkyellow",
    description: [
      "Made from 100% cotton – soft, durable & sustainable",
      "Fits most sunglasses and slim-frame glasses",
      "Tie closure for added protection",
      "Lightweight & compact design",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "sunglass-purpleyellow": {
    id: "sunglass-purpleyellow",
    name: "Sunglasses Case – Purple & Yellow",
    price: 8,
    category: "accessories",
    categoryLabel: "Sunglasses",
    swatchColors: ["#4B2E5A", "#f5e642"],
    image: "img/p/sunglasses-purpleyellow",
    description: [
      "Made from 100% cotton – soft, durable & sustainable",
      "Fits most sunglasses and slim-frame glasses",
      "Tie closure for added protection",
      "Lightweight & compact design",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── Flower Charm ──
  "charm-beig": {
    id: "charm-beig",
    name: "Flower Charm – Beige & Brown",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#e8d5b0", "#6B4635"],
    image: "img/p/charms-flower-beige-and-brown",
    description: [
      "Handmade crochet flower charm in beige and brown tones",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-lightblue": {
    id: "charm-lightblue",
    name: "Flower Charm – Dark & Light Blue",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#1a2d5a", "#a8d8f0"],
    image: "img/p/charms-flower-blue-and-light-blue",
    description: [
      "Crochet flower charm in blue and light blue shades",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-bluepink": {
    id: "charm-bluepink",
    name: "Flower Charm – Blue & Pink",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#5a7bf2", "#f8aab0"],
    image: "img/p/charms-flower-blue-and-pink",
    description: [
      "Colourful blue and pink crochet flower charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-fushiayellow": {
    id: "charm-fushiayellow",
    name: "Flower Charm – Fushia & Yellow",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#ED0087", "#f5e642"],
    image: "img/p/charms-flower-fushia-and-yellow",
    description: [
      "Flower charm in fushia",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-lightpinkf": {
    id: "charm-lightpinkf",
    name: "Flower Charm – Light & Dark Pink",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#f8aab0", "#ED0087"],
    image: "img/p/charms-flower-light-pink-and-dark-pink",
    description: [
      "Crochet Flower charm in pink shades",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-lightpurple": {
    id: "charm-lightpurple",
    name: "Flower Charm – Light & Dark Purple",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#D6D0F8", "#4B2E5A"],
    image: "img/p/charms-flower-light-purple-and-dark-purple",
    description: [
      "Crochet flower charm in purple tones",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-neonyellow": {
    id: "charm-neonyellow",
    name: "Flower Charm – Neon Yellow & Baby Blue",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#e2f020", "#a8d8f0"],
    image: "img/p/charms-flower-neon-yellow-baby-blue",
    description: [
      "Bright crochet flower charm in neon yellow and baby blue",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-orangeblue": {
    id: "charm-orangeblue",
    name: "Flower Charm – Orange & Blue",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#F25823", "#5a7bf2"],
    image: "img/p/charms-flower-orange-and-blue",
    description: [
      "Orange and blue crochet flower charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-orangepink": {
    id: "charm-orangepink",
    name: "Flower Charm – Orange & Pink",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#F25823", "#f8aab0"],
    image: "img/p/charms-flower-orange-and-pink",
    description: [
      "Handmade crochet flower charm in orange and pink",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-pinkred": {
    id: "charm-pinkred",
    name: "Flower Charm – Pink & Red",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#f8aab0", "#c0392b"],
    image: "img/p/charms-flower-pink-and-red",
    description: [
      "Crochet flower charm in pink and red tones",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-pinkwhite": {
    id: "charm-pinkwhite",
    name: "Flower Charm – Pink & White",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#f8aab0", "#ffffff"],
    image: "img/p/charms-flower-pink-and-white",
    description: [
      "Handmade flower charm in pink and white",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-poolblue": {
    id: "charm-poolblue",
    name: "Flower Charm – Turquoise & White",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#3dccc7", "#ffffff"],
    image: "img/p/charms-flower-pool-blue-and-white",
    description: [
      "Crochet flower charm in turquoise and white",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-redpink": {
    id: "charm-redpink",
    name: "Flower Charm – Red & Pink",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#c0392b", "#f8aab0"],
    image: "img/p/charms-flower-red-and-pink",
    description: [
      "Red and pink crochet flower charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-whiteblue": {
    id: "charm-whiteblue",
    name: "Flower Charm – White & Blue",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#ffffff", "#5a7bf2"],
    image: "img/p/charms-flower-white-and-blue",
    description: [
      "White and blue crochet flower charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-yellowpink": {
    id: "charm-yellowpink",
    name: "Flower Charm – Yellow & Pink",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#f5e642", "#f8aab0"],
    image: "img/p/charms-flower-yellow-and-pink",
    description: [
      "Bright yellow and pink flower charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-yellowpurple": {
    id: "charm-yellowpurple",
    name: "Flower Charm – Yellow & Purple",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#f5e642", "#4B2E5A"],
    image: "img/p/charms-flower-yellow-and-purple",
    description: [
      "Crochet flower charm in yellow and purple",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-yellowwhite": {
    id: "charm-yellowwhite",
    name: "Flower Charm – Yellow & White",
    price: 5,
    category: "accessories",
    categoryLabel: "Flower Charm",
    swatchColors: ["#f5e642", "#ffffff"],
    image: "img/p/charms-flower-yellow-and-white",
    description: [
      "Yellow and white crochet flower charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── Heart Charm ──
  "charm-black": {
    id: "charm-black",
    name: "Heart Charm – Black",
    price: 5,
    category: "accessories",
    categoryLabel: "Heart Charm",
    swatchColor: "#222222",
    image: "img/p/charms-heart-black",
    description: [
      "Handmade black crochet heart charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-brown": {
    id: "charm-brown",
    name: "Heart Charm – Brown",
    price: 5,
    category: "accessories",
    categoryLabel: "Heart Charm",
    swatchColor: "#6B4635",
    image: "img/p/charms-heart-brown",
    description: [
      "Brown crochet heart charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-darkblue": {
    id: "charm-darkblue",
    name: "Heart Charm – Dark Blue",
    price: 5,
    category: "accessories",
    categoryLabel: "Heart Charm",
    swatchColor: "#1a2d5a",
    image: "img/p/charms-heart-dark-blue",
    description: [
      "Dark blue crochet heart charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-fushia": {
    id: "charm-fushia",
    name: "Heart Charm – Fushia",
    price: 5,
    category: "accessories",
    categoryLabel: "Heart Charm",
    swatchColor: "#ED0087",
    image: "img/p/charms-heart-fushia",
    description: [
      "Bright fushia crochet heart charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-grape": {
    id: "charm-grape",
    name: "Heart Charm – Berry",
    price: 5,
    category: "accessories",
    categoryLabel: "Heart Charm",
    swatchColor: "#84283C",
    image: "img/p/charms-heart-grape",
    description: [
      "Grape-coloured crochet heart charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-lightpink": {
    id: "charm-lightpink",
    name: "Heart Charm – Light Pink",
    price: 5,
    category: "accessories",
    categoryLabel: "Heart Charm",
    swatchColor: "#f8aab0",
    image: "img/p/charms-heart-light-pink",
    description: [
      "Light pink crochet heart charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-orange": {
    id: "charm-orange",
    name: "Heart Charm – Orange",
    price: 5,
    category: "accessories",
    categoryLabel: "Heart Charm",
    swatchColor: "#F25823",
    image: "img/p/charms-heart-orange",
    description: [
      "Orange crochet heart charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-purple": {
    id: "charm-purple",
    name: "Heart Charm – Purple",
    price: 5,
    category: "accessories",
    categoryLabel: "Heart Charm",
    swatchColor: "#4B2E5A",
    image: "img/p/charms-heart-purple",
    description: [
      "Purple crochet heart charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-red": {
    id: "charm-red",
    name: "Heart Charm – Red",
    price: 5,
    category: "accessories",
    categoryLabel: "Heart Charm",
    swatchColor: "#c0392b",
    image: "img/p/charms-heart-red-heart",
    description: [
      "Classic red crochet heart charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-white": {
    id: "charm-white",
    name: "Heart Charm – White",
    price: 5,
    category: "accessories",
    categoryLabel: "Heart Charm",
    swatchColor: "#f5f5f5",
    image: "img/p/charms-heart-white",
    description: [
      "White crochet heart charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-yellow": {
    id: "charm-yellow",
    name: "Heart Charm – Yellow",
    price: 5,
    category: "accessories",
    categoryLabel: "Heart Charm",
    swatchColor: "#f5e642",
    image: "img/p/charms-heart-yellow",
    description: [
      "Bright yellow crochet heart charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },

  "charm-zayti": {
    id: "charm-zayti",
    name: "Heart Charm – Dark Olive",
    price: 5,
    category: "accessories",
    categoryLabel: "Heart Charm",
    swatchColor: "#4a5240",
    image: "img/p/charms-heart-zayti",
    description: [
      "Zayti green crochet heart charm",
      "Lightweight and easy to carry",
      "Durable construction for long-lasting use",
      "Fits perfectly on bags, backpacks, and keychains",
      "Perfect accessory for everyday use",
    ],
    parentLabel: "Accessories",
    parentUrl: "accessories.html",
  },


  // ── Mono Sleeves ──
  "sleeves-dark olive": {
    id: "sleeves-dark olive",
    name: "Sleeve – Dark Olive",
    price: 24,
    category: "sleeves",
    categoryLabel: "Mono Sleeves",
    swatchColor: "#6B7A3A",
    image: "img/p/sleeves-dark-olive",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 24,
      "ipad,13inch": 27,
      "laptop,13inch": 27,
      "laptop,14inch": 29,
      "laptop,15inch": 32,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },

  "sleeves-dark purple": {
    id: "sleeves-dark purple",
    name: "Sleeve – Dark Purple",
    price: 24,
    category: "sleeves",
    categoryLabel: "Mono Sleeves",
    swatchColor: "#4B2E5A",
    image: "img/p/sleeves-dark-purple",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 24,
      "ipad,13inch": 27,
      "laptop,13inch": 27,
      "laptop,14inch": 29,
      "laptop,15inch": 32,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },


  // ── Duo Sleeves ──
  "sleeves-dark light blue": {
    id: "sleeves-dark light blue",
    name: "Sleeve – Dark & Light Blue",
    price: 24,
    category: "sleeves",
    categoryLabel: "Duo Sleeves",
    swatchColors: ["#1F3A66", "#AED4F0"],
    image: "img/p/sleeves-sleeve-dark-and-light-blue",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 24,
      "ipad,13inch": 27,
      "laptop,13inch": 27,
      "laptop,14inch": 29,
      "laptop,15inch": 32,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },


  // ── Mono Sleeves ──
  "sleeves-grey": {
    id: "sleeves-grey",
    name: "Sleeve – Grey",
    price: 24,
    category: "sleeves",
    categoryLabel: "Mono Sleeves",
    swatchColor: "#8A8A8A",
    image: "img/p/sleeves-grey",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 24,
      "ipad,13inch": 27,
      "laptop,13inch": 27,
      "laptop,14inch": 29,
      "laptop,15inch": 32,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },

  "sleeves-orange": {
    id: "sleeves-orange",
    name: "Sleeve – Orange",
    price: 24,
    category: "sleeves",
    categoryLabel: "Mono Sleeves",
    swatchColor: "#E07A2F",
    image: "img/p/sleeves-orange",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 24,
      "ipad,13inch": 27,
      "laptop,13inch": 27,
      "laptop,14inch": 29,
      "laptop,15inch": 32,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },


  // ── Duo Sleeves ──
  "sleeves-orangelightpink": {
    id: "sleeves-orangelightpink",
    name: "Sleeve – Orange & Pink",
    price: 24,
    category: "sleeves",
    categoryLabel: "Duo Sleeves",
    swatchColors: ["#E07A2F", "#F3A6B4"],
    image: "img/p/sleeves-sleeve-orange-and-pink",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 24,
      "ipad,13inch": 27,
      "laptop,13inch": 27,
      "laptop,14inch": 29,
      "laptop,15inch": 32,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },

  "sleeves-orangelightblue": {
    id: "sleeves-orangelightblue",
    name: "Sleeve – Orange & Light Blue",
    price: 24,
    category: "sleeves",
    categoryLabel: "Duo Sleeves",
    swatchColors: ["#E07A2F", "#AED4F0"],
    image: "img/p/sleeves-sleeve-orange-and-light-blue",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 24,
      "ipad,13inch": 27,
      "laptop,13inch": 27,
      "laptop,14inch": 29,
      "laptop,15inch": 32,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },

  "sleeves-pinkneonyellow": {
    id: "sleeves-pinkneonyellow",
    name: "Sleeve – Pink & Neon Yellow",
    price: 24,
    category: "sleeves",
    categoryLabel: "Duo Sleeves",
    swatchColors: ["#F3A6B4", "#DFF24D"],
    image: "img/p/sleeves-sleeve-pink-and-neon-yellow",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 24,
      "ipad,13inch": 27,
      "laptop,13inch": 27,
      "laptop,14inch": 29,
      "laptop,15inch": 32,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },

  "sleeves-redpink": {
    id: "sleeves-redpink",
    name: "Sleeve – Red & Pink",
    price: 24,
    category: "sleeves",
    categoryLabel: "Duo Sleeves",
    swatchColors: ["#B5232F", "#F3A6B4"],
    image: "img/p/sleeves-sleeve-red-and-pink",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 24,
      "ipad,13inch": 27,
      "laptop,13inch": 27,
      "laptop,14inch": 29,
      "laptop,15inch": 32,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },


  // ── Mono Sleeves ──
  "sleeves-darkblue": {
    id: "sleeves-darkblue",
    name: "Sleeve – Dark Blue",
    price: 24,
    category: "sleeves",
    categoryLabel: "Mono Sleeves",
    swatchColor: "#1F3A66",
    image: "img/p/sleeves-solid-dark-blue",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 24,
      "ipad,13inch": 27,
      "laptop,13inch": 27,
      "laptop,14inch": 29,
      "laptop,15inch": 32,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },

  "sleeves-pink": {
    id: "sleeves-pink",
    name: "Sleeve – Pink",
    price: 24,
    category: "sleeves",
    categoryLabel: "Mono Sleeves",
    swatchColor: "#F3A6B4",
    image: "img/p/sleeves-solid-pink",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 24,
      "ipad,13inch": 27,
      "laptop,13inch": 27,
      "laptop,14inch": 29,
      "laptop,15inch": 32,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },

  "sleeves-red": {
    id: "sleeves-red",
    name: "Sleeve – Red",
    price: 24,
    category: "sleeves",
    categoryLabel: "Mono Sleeves",
    swatchColor: "#B5232F",
    image: "img/p/sleeves-solid-red",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 24,
      "ipad,13inch": 27,
      "laptop,13inch": 27,
      "laptop,14inch": 29,
      "laptop,15inch": 32,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },


  // ── Duo Sleeves ──
  "sleeves-whitepink": {
    id: "sleeves-whitepink",
    name: "Sleeve – White & Pink",
    price: 24,
    category: "sleeves",
    categoryLabel: "Duo Sleeves",
    swatchColors: ["#FFFFFF", "#F3A6B4"],
    image: "img/p/sleeves-sleeve-white-and-pink",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 24,
      "ipad,13inch": 27,
      "laptop,13inch": 27,
      "laptop,14inch": 29,
      "laptop,15inch": 32,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },


  // ── Mono Sleeves ──
  "sleeves-yellow": {
    id: "sleeves-yellow",
    name: "Sleeve – Yellow",
    price: 24,
    category: "sleeves",
    categoryLabel: "Mono Sleeves",
    swatchColor: "#F0C93B",
    image: "img/p/sleeves-yellow",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 24,
      "ipad,13inch": 27,
      "laptop,13inch": 27,
      "laptop,14inch": 29,
      "laptop,15inch": 32,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },


  // ── Pop Sleeves ──
  "pattern-combo2": {
    id: "pattern-combo2",
    name: "Sleeve – Coastal Candy",
    price: 28,
    category: "sleeves",
    categoryLabel: "Pop Sleeves",
    swatchColors: ["#3E6FD9", "#F4EEE0", "#F3A6B4"],
    image: "img/p/sleeves-combo1",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 28,
      "ipad,13inch": 32,
      "laptop,13inch": 32,
      "laptop,14inch": 34,
      "laptop,15inch": 36,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },

  "pattern-combo3": {
    id: "pattern-combo3",
    name: "Sleeve – Bubblegum Candy",
    price: 28,
    category: "sleeves",
    categoryLabel: "Pop Sleeves",
    swatchColors: ["#FE019A", "#F3A6B4", "#FFFFFF"],
    image: "img/p/sleeves-combo2",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 28,
      "ipad,13inch": 32,
      "laptop,13inch": 32,
      "laptop,14inch": 34,
      "laptop,15inch": 36,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },

  "greyish": {
    id: "greyish",
    name: "Sleeve – Grey Cloud",
    price: 28,
    category: "sleeves",
    categoryLabel: "Pop Sleeves",
    swatchColors: ["#4A4A4A", "#9E9E9E", "#E0E0E0"],
    image: "img/p/sleeves-greyish",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 28,
      "ipad,13inch": 32,
      "laptop,13inch": 32,
      "laptop,14inch": 34,
      "laptop,15inch": 36,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },

  "bluish": {
    id: "bluish",
    name: "Sleeve – Ocean Candy",
    price: 28,
    category: "sleeves",
    categoryLabel: "Pop Sleeves",
    swatchColors: ["#1F3A66", "#5A7BF2", "#AED4F0"],
    image: "img/p/sleeves-ipad-bluish-combo",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 28,
      "ipad,13inch": 32,
      "laptop,13inch": 32,
      "laptop,14inch": 34,
      "laptop,15inch": 36,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },

  "purplish": {
    id: "purplish",
    name: "Sleeve – Purple Cloud",
    price: 28,
    category: "sleeves",
    categoryLabel: "Pop Sleeves",
    swatchColors: ["#4B0082", "#9370DB", "#D8BFD8"],
    image: "img/p/sleeves-laptop-purplish",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 28,
      "ipad,13inch": 32,
      "laptop,13inch": 32,
      "laptop,14inch": 34,
      "laptop,15inch": 36,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },

  "pinkish": {
    id: "pinkish",
    name: "Sleeve – Pink Cloud",
    price: 28,
    category: "sleeves",
    categoryLabel: "Pop Sleeves",
    swatchColors: ["#C2185B", "#F48FB1", "#FCE4EC"],
    image: "img/p/sleeves-pinkish-combo",
    variantGroups: [
      {
        label: "Device",
        required: true,
        options: [
          { label: "iPad", value: "ipad" },
          { label: "Laptop", value: "laptop" },
        ],
      },
      { label: "Size", required: true, options: [] },
    ],
    sizeOptions: {
      ipad: [
        { label: "11 inch", value: "11inch" },
        { label: "13 inch", value: "13inch" },
      ],
      laptop: [
        { label: "13 inch", value: "13inch" },
        { label: "14 inch", value: "14inch" },
        { label: "15 inch", value: "15inch" },
      ],
    },
    variantPricing: {
      "ipad,11inch": 28,
      "ipad,13inch": 32,
      "laptop,13inch": 32,
      "laptop,14inch": 34,
      "laptop,15inch": 36,
    },
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Designed to provide a snug, secure fit for your selected device model",
      "Protects your device from scratches and dust",
      "Lightweight and slim – perfect to carry on its own or inside a larger bag",
      "Handmade, with unique stitch and shade variations.",
      "Need a different size? Contact us for custom sizing options. ",
    ],
    parentLabel: "Sleeves",
    parentUrl: "sleeves.html",
  },


  // ── Caramel Collection ──
  "caramel-clutch": {
    id: "caramel-clutch",
    name: "Caramel Clutch",
    price: 34,
    category: "clutches",
    categoryLabel: "Caramel Collection",
    image: "img/p/clutch-caramel-caramel1",
    images: ["img/p/clutch-caramel-caramel1", "img/p/clutch-caramel-caramel2"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Metal frame for a comfortable, structured hold.",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },


  // ── Shellie Collection ──
  "shellie-beige": {
    id: "shellie-beige",
    name: "Shellie – Beige",
    price: 32,
    category: "clutches",
    categoryLabel: "Shellie Collection",
    swatchColor: "#e8d5b0",
    image: "img/p/clutch-shellie-shellie1",
    images: ["img/p/clutch-shellie-shellie1", "img/p/clutch-shellie-shellie-beige"],
    description: [
      "Made from 100% cotton yarn — soft, durable, and beautifully handcrafted.",
      "Size: 16 cm length × 26 cm width.",
      "Structured metal frame for a polished, comfortable clutch hold.",
      "Finished with a signature charm detail, adding a personal touch to every Shellie.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },

  "shellie-brown": {
    id: "shellie-brown",
    name: "Shellie – Brown",
    price: 32,
    category: "clutches",
    categoryLabel: "Shellie Collection",
    swatchColor: "#6B4635",
    image: "img/p/clutch-shellie-shellie-brown",
    description: [
      "Made from 100% cotton yarn — soft, durable, and beautifully handcrafted.",
      "Size: 16 cm length × 26 cm width.",
      "Structured metal frame for a polished, comfortable clutch hold.",
      "Finished with a signature charm detail, adding a personal touch to every Shellie.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },

  "shellie-white": {
    id: "shellie-white",
    name: "Shellie – White",
    price: 32,
    category: "clutches",
    categoryLabel: "Shellie Collection",
    swatchColor: "#f5f5f5",
    image: "img/p/clutch-shellie-shellie-white",
    description: [
      "Made from 100% cotton yarn — soft, durable, and beautifully handcrafted.",
      "Size: 16 cm length × 26 cm width.",
      "Structured metal frame for a polished, comfortable clutch hold.",
      "Finished with a signature charm detail, adding a personal touch to every Shellie.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },

  "shellie-olive": {
    id: "shellie-olive",
    name: "Shellie – Olive",
    price: 32,
    category: "clutches",
    categoryLabel: "Shellie Collection",
    swatchColor: "#4a5240",
    image: "img/p/clutch-shellie-shellie-olive",
    description: [
      "Made from 100% cotton yarn — soft, durable, and beautifully handcrafted.",
      "Size: 16 cm length × 26 cm width.",
      "Structured metal frame for a polished, comfortable clutch hold.",
      "Finished with a signature charm detail, adding a personal touch to every Shellie.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },


  // ── Pochette Collection ──
  "pochette-black": {
    id: "pochette-black",
    name: "Pochette – Black",
    price: 32,
    category: "bags",
    categoryLabel: "Pochette Collection",
    swatchColor: "#1a1a1a",
    image: "img/p/bags-pochette-pochette-black1",
    images: ["img/p/bags-pochette-pochette-black1", "img/p/bags-pochette-pochette-black"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 25 cm length × 25 cm height",
      "Comes with both a shoulder strap and a metallic crossbody chain",
      "Signature pull-close with metallic beads for a secure, statement finish",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "pochette-burgundy": {
    id: "pochette-burgundy",
    name: "Pochette – Burgundy",
    price: 32,
    category: "bags",
    categoryLabel: "Pochette Collection",
    swatchColor: "#6d071a",
    image: "img/p/bags-pochette-pochette-burgendy",
    images: ["img/p/bags-pochette-pochette-burgendy"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 25 cm length × 25 cm height",
      "Comes with both a shoulder strap and a metallic crossbody chain",
      "Signature pull-close with metallic beads for a secure, statement finish",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "pochette-brown": {
    id: "pochette-brown",
    name: "Pochette – Brown",
    price: 32,
    category: "bags",
    categoryLabel: "Pochette Collection",
    swatchColor: "#6B4635",
    image: "img/p/bags-pochette-pochette-brown",
    images: ["img/p/bags-pochette-pochette-brown"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 25 cm length × 25 cm height",
      "Comes with both a shoulder strap and a metallic crossbody chain",
      "Signature pull-close with metallic beads for a secure, statement finish",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "pochette-beige": {
    id: "pochette-beige",
    name: "Pochette – Beige",
    price: 32,
    category: "bags",
    categoryLabel: "Pochette Collection",
    swatchColor: "#e8d5b0",
    image: "img/p/bags-pochette-pochette-beige",
    images: ["img/p/bags-pochette-pochette-beige"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 25 cm length × 25 cm height",
      "Comes with both a shoulder strap and a metallic crossbody chain",
      "Signature pull-close with metallic beads for a secure, statement finish",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "pochette-royalblue": {
    id: "pochette-royalblue",
    name: "Pochette – Royal Blue",
    price: 32,
    category: "bags",
    categoryLabel: "Pochette Collection",
    swatchColor: "#1a3fa0",
    image: "img/p/bags-pochette-pochette-royalblue",
    images: ["img/p/bags-pochette-pochette-royalblue"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 25 cm length × 25 cm height",
      "Comes with both a shoulder strap and a metallic crossbody chain",
      "Signature pull-close with metallic beads for a secure, statement finish",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "pochette-darkblue": {
    id: "pochette-darkblue",
    name: "Pochette – Dark Blue",
    price: 32,
    category: "bags",
    categoryLabel: "Pochette Collection",
    swatchColor: "#1a2d5a",
    image: "img/p/bags-pochette-pochette-darkblue",
    images: ["img/p/bags-pochette-pochette-darkblue"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 25 cm length × 25 cm height",
      "Comes with both a shoulder strap and a metallic crossbody chain",
      "Signature pull-close with metallic beads for a secure, statement finish",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Moon Collection ──
  "moon-beige": {
    id: "moon-beige",
    name: "Moon – Beige",
    price: 37,
    category: "bags",
    categoryLabel: "Moon Collection",
    swatchColor: "#e8d5b0",
    image: "img/p/bags-moon-moon1",
    images: ["img/p/bags-moon-moon1", "img/p/bags-moon-moon-beige"],
    variantGroups: [
      {
        label: "Size",
        required: true,
        options: [
          { label: "M — 26 × 30 cm", value: "M" },
          { label: "L — 33 × 35 cm", value: "L" },
        ],
      },
    ],
    variantPricing: { M: 37, L: 39 },
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Available in two sizes: M — 26 × 30 cm | L — 33 × 35 cm.",
      "Inspired by the soft, curved shape of a moon shell.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "moon-brown": {
    id: "moon-brown",
    name: "Moon – Brown",
    price: 37,
    category: "bags",
    categoryLabel: "Moon Collection",
    swatchColor: "#6B4635",
    image: "img/p/bags-moon-moon-brown",
    variantGroups: [
      {
        label: "Size",
        required: true,
        options: [
          { label: "M — 26 × 30 cm", value: "M" },
          { label: "L — 33 × 35 cm", value: "L" },
        ],
      },
    ],
    variantPricing: { M: 37, L: 39 },
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Available in two sizes: M — 26 × 30 cm | L — 33 × 35 cm.",
      "Inspired by the soft, curved shape of a moon shell.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "moon-white": {
    id: "moon-white",
    name: "Moon – White",
    price: 37,
    category: "bags",
    categoryLabel: "Moon Collection",
    swatchColor: "#f5f5f5",
    image: "img/p/bags-moon-moon-white",
    variantGroups: [
      {
        label: "Size",
        required: true,
        options: [
          { label: "M — 26 × 30 cm", value: "M" },
          { label: "L — 33 × 35 cm", value: "L" },
        ],
      },
    ],
    variantPricing: { M: 37, L: 39 },
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Available in two sizes: M — 26 × 30 cm | L — 33 × 35 cm.",
      "Inspired by the soft, curved shape of a moon shell.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "moon-black": {
    id: "moon-black",
    name: "Moon – Black",
    price: 37,
    category: "bags",
    categoryLabel: "Moon Collection",
    swatchColor: "#222222",
    image: "img/p/bags-moon-moon-black",
    variantGroups: [
      {
        label: "Size",
        required: true,
        options: [
          { label: "M — 26 × 30 cm", value: "M" },
          { label: "L — 33 × 35 cm", value: "L" },
        ],
      },
    ],
    variantPricing: { M: 37, L: 39 },
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Available in two sizes: M — 26 × 30 cm | L — 33 × 35 cm.",
      "Inspired by the soft, curved shape of a moon shell.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Spiro Collection ──
  "spiro-beige": {
    id: "spiro-beige",
    name: "Spiro – Beige",
    price: 37,
    category: "bags",
    categoryLabel: "Spiro Collection",
    swatchColor: "#e8d5b0",
    image: "img/p/bags-spiro-spiro1",
    images: ["img/p/bags-spiro-spiro1", "img/p/bags-spiro-spiro-beige"],
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 37 cm height × 17 cm width.",
      "Inspired by the natural shape of a spiral shell.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "spiro-brown": {
    id: "spiro-brown",
    name: "Spiro – Brown",
    price: 37,
    category: "bags",
    categoryLabel: "Spiro Collection",
    swatchColor: "#6B4635",
    image: "img/p/bags-spiro-spiro-brown",
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 37 cm height × 17 cm width.",
      "Inspired by the natural shape of a spiral shell.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "spiro-white": {
    id: "spiro-white",
    name: "Spiro – White",
    price: 37,
    category: "bags",
    categoryLabel: "Spiro Collection",
    swatchColor: "#f5f5f5",
    image: "img/p/bags-spiro-spiro-white",
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 37 cm height × 17 cm width.",
      "Inspired by the natural shape of a spiral shell.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "spiro-black": {
    id: "spiro-black",
    name: "Spiro – Black",
    price: 37,
    category: "bags",
    categoryLabel: "Spiro Collection",
    swatchColor: "#222222",
    image: "img/p/bags-spiro-spiro-black",
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 37 cm height × 17 cm width.",
      "Inspired by the natural shape of a spiral shell.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Kai Collection ──
  "kai-brown": {
    id: "kai-brown",
    name: "Kai – Brown",
    price: 32,
    category: "bags",
    categoryLabel: "Kai Collection",
    swatchColor: "#6B4635",
    image: "img/p/bags-kai-kai1",
    images: ["img/p/bags-kai-kai1", "img/p/bags-kai-kai-brown"],
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 20 cm length × 40 cm width.",
      "Fan-inspired shape for a playful, statement look.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "kai-beige": {
    id: "kai-beige",
    name: "Kai – Beige",
    price: 32,
    category: "bags",
    categoryLabel: "Kai Collection",
    swatchColor: "#e8d5b0",
    image: "img/p/bags-kai-kai-beige",
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 20 cm length × 40 cm width.",
      "Fan-inspired shape for a playful, statement look.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "kai-white": {
    id: "kai-white",
    name: "Kai – White",
    price: 32,
    category: "bags",
    categoryLabel: "Kai Collection",
    swatchColor: "#f5f5f5",
    image: "img/p/bags-kai-kai-white",
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 20 cm length × 40 cm width.",
      "Fan-inspired shape for a playful, statement look.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "kai-black": {
    id: "kai-black",
    name: "Kai – Black",
    price: 32,
    category: "bags",
    categoryLabel: "Kai Collection",
    swatchColor: "#222222",
    image: "img/p/bags-kai-kai-black",
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 20 cm length × 40 cm width.",
      "Fan-inspired shape for a playful, statement look.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "kai-olive": {
    id: "kai-olive",
    name: "Kai – Olive",
    price: 32,
    category: "bags",
    categoryLabel: "Kai Collection",
    swatchColor: "#4a5240",
    image: "img/p/bags-kai-kai-olive",
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 20 cm length × 40 cm width.",
      "Fan-inspired shape for a playful, statement look.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "kai-navy": {
    id: "kai-navy",
    name: "Kai – Navy Blue",
    price: 32,
    category: "bags",
    categoryLabel: "Kai Collection",
    swatchColor: "#1a2d5a",
    image: "img/p/bags-kai-kai-navy-blue",
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 20 cm length × 40 cm width.",
      "Fan-inspired shape for a playful, statement look.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Cleo Collection ──
  "cleo-blues": {
    id: "cleo-blues",
    name: "Cleo – Blues",
    price: 42,
    category: "bags",
    categoryLabel: "Cleo Collection",
    swatchColor: "#5b8fc9",
    image: "img/p/bags-cleo-cleo-blue1",
    images: ["img/p/bags-cleo-cleo-blue1", "img/p/bags-cleo-cleo-blue"],
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 30 cm width × 21 cm height (without handle).",
      "Finished with a gold stainless chain and magnetic closure button.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "cleo-raspberry": {
    id: "cleo-raspberry",
    name: "Cleo – Raspberry",
    price: 42,
    category: "bags",
    categoryLabel: "Cleo Collection",
    swatchColor: "#c9184a",
    image: "img/p/bags-cleo-cleo-raspberry",
    images: ["img/p/bags-cleo-cleo-raspberry"],
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 30 cm width × 21 cm height (without handle).",
      "Finished with a gold stainless chain and magnetic closure button.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "cleo-brownies": {
    id: "cleo-brownies",
    name: "Cleo – Brownies",
    price: 42,
    category: "bags",
    categoryLabel: "Cleo Collection",
    swatchColor: "#6b4635",
    image: "img/p/bags-cleo-cleo-brownies",
    images: ["img/p/bags-cleo-cleo-brownies"],
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 30 cm width × 21 cm height (without handle).",
      "Finished with a gold stainless chain and magnetic closure button.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "cleo-burgundy": {
    id: "cleo-burgundy",
    name: "Cleo – Burgundy",
    price: 42,
    category: "bags",
    categoryLabel: "Cleo Collection",
    swatchColor: "#6d071a",
    image: "img/p/bags-cleo-cleo-burgendy",
    images: ["img/p/bags-cleo-cleo-burgendy"],
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 30 cm width × 21 cm height (without handle).",
      "Finished with a gold stainless chain and magnetic closure button.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "cleo-purple": {
    id: "cleo-purple",
    name: "Cleo – Purple",
    price: 42,
    category: "bags",
    categoryLabel: "Cleo Collection",
    swatchColor: "#6a3b8f",
    image: "img/p/bags-cleo-cleo-purple",
    images: ["img/p/bags-cleo-cleo-purple"],
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 30 cm width × 21 cm height (without handle).",
      "Finished with a gold stainless chain and magnetic closure button.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "cleo-black": {
    id: "cleo-black",
    name: "Cleo – Black",
    price: 42,
    category: "bags",
    categoryLabel: "Cleo Collection",
    swatchColor: "#1a1a1a",
    image: "img/p/bags-cleo-cleo-black",
    images: ["img/p/bags-cleo-cleo-black"],
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 30 cm width × 21 cm height (without handle).",
      "Finished with a gold stainless chain and magnetic closure button.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Kai Soleil Collection ──
  "kai-soleil": {
    id: "kai-soleil",
    name: "Kai Soleil",
    price: 27,
    category: "bags",
    categoryLabel: "Kai Soleil Collection",
    image: "img/p/bags-kai-kai-soleil2",
    images: ["img/p/bags-kai-kai-soleil2", "img/p/bags-kai-kai-soleil1"],
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Fan-inspired shape for a playful, statement look.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Hobo Collection ──
  "hobo-red": {
    id: "hobo-red",
    name: "Hobo – Red",
    price: 32,
    category: "bags",
    categoryLabel: "Hobo Collection",
    swatchColor: "#C81D25",
    image: "img/p/bags-hobo-hobo2",
    images: ["img/p/bags-hobo-hobo1", "img/p/bags-hobo-hobo2", "img/p/bags-hobo-hobo3"],
    requestColor: true,
    description: [
      "One bag, three ways – wear it handheld, on the shoulder, or crossbody",
      "Size: 26 cm length × 26 cm height",
      "Finished with statement fringe and gold-tone bead details",
      "Handmade from T-shirt yarn – because your everyday bag shouldn’t look everyday",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "hobo-olive": {
    id: "hobo-olive",
    name: "Hobo – Olive",
    price: 32,
    category: "bags",
    categoryLabel: "Hobo Collection",
    swatchColor: "#BCDE3F",
    image: "img/p/bags-hobo-hobo1",
    images: ["img/p/bags-hobo-hobo1", "img/p/bags-hobo-hobo2", "img/p/bags-hobo-hobo3"],
    requestColor: true,
    description: [
      "One bag, three ways – wear it handheld, on the shoulder, or crossbody",
      "Size: 26 cm length × 26 cm height",
      "Finished with statement fringe and gold-tone bead details",
      "Handmade from T-shirt yarn – because your everyday bag shouldn’t look everyday",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Cocoé Collection ──
  "cocoe-beige": {
    id: "cocoe-beige",
    name: "Cocoé – Beige",
    price: 44,
    category: "bags",
    categoryLabel: "Cocoé Collection",
    swatchColor: "#e8d5b0",
    image: "img/p/bags-cocoe-cocoe1",
    images: ["img/p/bags-cocoe-cocoe1", "img/p/bags-cocoe-cocoe-beige"],
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 37 cm length × 40 cm width.",
      "Finished with a natural bamboo handle for a unique touch.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "cocoe-brown": {
    id: "cocoe-brown",
    name: "Cocoé – Brown",
    price: 44,
    category: "bags",
    categoryLabel: "Cocoé Collection",
    swatchColor: "#6B4635",
    image: "img/p/bags-cocoe-cocoe-brown",
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 37 cm length × 40 cm width.",
      "Finished with a natural bamboo handle for a unique touch.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "cocoe-white": {
    id: "cocoe-white",
    name: "Cocoé – White",
    price: 44,
    category: "bags",
    categoryLabel: "Cocoé Collection",
    swatchColor: "#f5f5f5",
    image: "img/p/bags-cocoe-cocoe-white",
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 37 cm length × 40 cm width.",
      "Finished with a natural bamboo handle for a unique touch.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "cocoe-black": {
    id: "cocoe-black",
    name: "Cocoé – Black",
    price: 44,
    category: "bags",
    categoryLabel: "Cocoé Collection",
    swatchColor: "#222222",
    image: "img/p/bags-cocoe-cocoe-black",
    description: [
      "Made from 100% cotton yarn — soft, durable, and handmade.",
      "Size: 37 cm length × 40 cm width.",
      "Finished with a natural bamboo handle for a unique touch.",
      "Handmade with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Mini Collection ──
  "minibags-redpink": {
    id: "minibags-redpink",
    name: "Mini – Red & Pink",
    price: 19,
    category: "bags",
    categoryLabel: "Mini Collection",
    swatchColors: ["#c0392b", "#f8aab0"],
    image: "img/p/bags-mini-bag-mini-red-and-pink-angle-2",
    images: [
      "img/p/bags-mini-bag-mini-red-and-pink-angle-2",
      "img/p/bags-mini-bag-mini-red-and-pink",
    ],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 15 cm length × 22 cm width ",
      "Comfortable handle for easy carrying",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "minibags-darkblue": {
    id: "minibags-darkblue",
    name: "Mini – Blues",
    price: 19,
    category: "bags",
    categoryLabel: "Mini Collection",
    swatchColors: ["#1a2d5a", "#a8d8f0"],
    image: "img/p/bags-mini-bag-mini-blues",
    description: [
      "  Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 15 cm length × 22 cm width ",
      "Comfortable handle for easy carrying",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "minibags-fushiaorange": {
    id: "minibags-fushiaorange",
    name: "Mini – Fushia & Orange",
    price: 19,
    category: "bags",
    categoryLabel: "Mini Collection",
    swatchColors: ["#ED0087", "#F25823"],
    image: "img/p/bags-mini-bag-mini-fushia-and-orange",
    description: [
      "  Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 15 cm length × 22 cm width ",
      "Comfortable handle for easy carrying",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "minibags-pinkyellow": {
    id: "minibags-pinkyellow",
    name: "Mini – Pink & Yellow",
    price: 19,
    category: "bags",
    categoryLabel: "Mini Collection",
    swatchColors: ["#f8aab0", "#ebf9ad"],
    image: "img/p/bags-mini-bag-mini-pink-and-yellow",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 15 cm length × 22 cm width ",
      "Comfortable handle for easy carrying",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Duska Solid ──
  "duskbags-olive": {
    id: "duskbags-olive",
    name: "Duska - Olive",
    price: 32,
    category: "bags",
    categoryLabel: "Duska Solid",
    swatchColor: "#4a5240",
    image: "img/p/bags-dusk-olive2",
    images: ["img/p/bags-dusk-olive2", "img/p/bags-dusk-olive"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 22 cm length × 26 cm width with a 50 cm sholder strap",
      "Features a comfortable handle and statement fringe details",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "duskbags-brown": {
    id: "duskbags-brown",
    name: "Duska - Brown",
    price: 32,
    category: "bags",
    categoryLabel: "Duska Solid",
    swatchColor: "#6B4635",
    image: "img/p/bags-dusk-brown",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 22 cm length × 26 cm width with a 50 cm sholder strap",
      "Features a comfortable handle and statement fringe details",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "duskbags-nele": {
    id: "duskbags-nele",
    name: "Duska - Dark Blue",
    price: 32,
    category: "bags",
    categoryLabel: "Duska Solid",
    swatchColor: "#1a2d5a",
    image: "img/p/bags-dusk-nele",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 22 cm length × 26 cm width with a 50 cm sholder strap",
      "Features a comfortable handle and statement fringe details",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "duskbags-red": {
    id: "duskbags-red",
    name: "Duska - Red",
    price: 32,
    category: "bags",
    categoryLabel: "Duska Solid",
    swatchColor: "#c0392b",
    image: "img/p/bags-dusk-red",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 22 cm length × 26 cm width with a 50 cm sholder strap",
      "Features a comfortable handle and statement fringe details",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "duskbags-yellow": {
    id: "duskbags-yellow",
    name: "Duska - Yellow",
    price: 32,
    category: "bags",
    categoryLabel: "Duska Solid",
    swatchColor: "#f5e642",
    image: "img/p/bags-dusk-yellow-2",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 22 cm length × 26 cm width with a 50 cm sholder strap",
      "Features a comfortable handle and statement fringe details",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Duska Fringe ──
  "duskbags-deepblue": {
    id: "duskbags-deepblue",
    name: "Duska – Deep Blue Fringe",
    price: 32,
    category: "bags",
    categoryLabel: "Duska Fringe",
    swatchColors: ["#16094a", "#f8f9f8"],
    image: "img/p/bags-dusk-deep-blue-fringe2",
    images: ["img/p/bags-dusk-deep-blue-fringe2", "img/p/bags-dusk-duska-deep-blue-fringe"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 20 cm length × 30 cm width with a 60 cm sholder strap",
      "Magnetic closure included",
      "Features a comfortable handle and statement fringe details",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "duskbags-burgundy": {
    id: "duskbags-burgundy",
    name: "Duska – Burgundy Fringe",
    price: 32,
    category: "bags",
    categoryLabel: "Duska Fringe",
    swatchColors: ["#720d0d", "#f8f9f8"],
    image: "img/p/bags-dusk-duska-burgundy-fringe",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 20 cm length × 30 cm width with a 60 cm sholder strap",
      "Magnetic closure included",
      "Features a comfortable handle and statement fringe details",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "duskbags-cocao": {
    id: "duskbags-cocao",
    name: "Duska – Cocoa Brown Fringe",
    price: 32,
    category: "bags",
    categoryLabel: "Duska Fringe",
    swatchColors: ["#5e372a", "#f8f9f8"],
    image: "img/p/bags-dusk-duska-cocoa-brown-fringe",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 20 cm length × 30 cm width with a 60 cm sholder strap",
      "Magnetic closure included",
      "Features a comfortable handle and statement fringe details",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "duskbags-olivegreen": {
    id: "duskbags-olivegreen",
    name: "Duska – Olive Green Fringe",
    price: 32,
    category: "bags",
    categoryLabel: "Duska Fringe",
    swatchColors: ["#366b47", "#f8f9f8"],
    image: "img/p/bags-dusk-duska-olive-green-fringe",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 20 cm length × 30 cm width with a 60 cm sholder strap",
      "Magnetic closure included",
      "Features a comfortable handle and statement fringe details",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Mocha Collection ──
  "mocha-clutch": {
    id: "mocha-clutch",
    name: "Mocha Clutch",
    price: 32,
    category: "clutches",
    categoryLabel: "Mocha Collection",
    image: "img/p/clutch-mocha-mocha2",
    images: ["img/p/clutch-mocha-mocha2", "img/p/clutch-mocha-mocha1"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 14 cm length × 27 cm width",
      "Two-tone shades of brown for a rich, textured look.",
      "Metal frame for a comfortable, structured hold.",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },


  // ── Duoé Collection ──
  "duoe-sunset": {
    id: "duoe-sunset",
    name: "Duoé – Sunset",
    price: 29,
    category: "clutches",
    categoryLabel: "Duoé Collection",
    swatchColors: ["#e91e63", "#ff8c00"],
    image: "img/p/clutch-duoe-duoe-group",
    images: ["img/p/clutch-duoe-duoe-group"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 14 cm length × 27 cm width",
      "Metal frame for a comfortable, structured hold.",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },

  "duoe-pistachio": {
    id: "duoe-pistachio",
    name: "Duoé – Pistachio",
    price: 29,
    category: "clutches",
    categoryLabel: "Duoé Collection",
    swatchColors: ["#8bc34a", "#f4a7c0"],
    image: "img/p/clutch-duoe-duoe-group",
    images: ["img/p/clutch-duoe-duoe-group"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 14 cm length × 27 cm width",
      "Metal frame for a comfortable, structured hold.",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },

  "duoe-ocean": {
    id: "duoe-ocean",
    name: "Duoé – Ocean",
    price: 29,
    category: "clutches",
    categoryLabel: "Duoé Collection",
    swatchColors: ["#4fa8d8", "#2e8b8b"],
    image: "img/p/clutch-duoe-duoe-group",
    images: ["img/p/clutch-duoe-duoe-group"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 14 cm length × 27 cm width",
      "Metal frame for a comfortable, structured hold.",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },

  "duoe-olive": {
    id: "duoe-olive",
    name: "Duoé – Olive Blush",
    price: 29,
    category: "clutches",
    categoryLabel: "Duoé Collection",
    swatchColors: ["#6b7a4f", "#f0a8c0"],
    image: "img/p/clutch-duoe-duoe-group",
    images: ["img/p/clutch-duoe-duoe-group"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 14 cm length × 27 cm width",
      "Metal frame for a comfortable, structured hold.",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },

  "duoe-seafoam": {
    id: "duoe-seafoam",
    name: "Duoé – Seafoam",
    price: 29,
    category: "clutches",
    categoryLabel: "Duoé Collection",
    swatchColors: ["#7fc9b9", "#ffffff"],
    image: "img/p/clutch-duoe-duoe-group",
    images: ["img/p/clutch-duoe-duoe-group"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 14 cm length × 27 cm width",
      "Metal frame for a comfortable, structured hold.",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },

  "duoe-royal": {
    id: "duoe-royal",
    name: "Duoé – Royal Berry",
    price: 29,
    category: "clutches",
    categoryLabel: "Duoé Collection",
    swatchColors: ["#1a237e", "#e91e63"],
    image: "img/p/clutch-duoe-duoe-group",
    images: ["img/p/clutch-duoe-duoe-group"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 14 cm length × 27 cm width",
      "Metal frame for a comfortable, structured hold.",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },

  "duoe-lemonade": {
    id: "duoe-lemonade",
    name: "Duoé – Lemonade",
    price: 29,
    category: "clutches",
    categoryLabel: "Duoé Collection",
    swatchColors: ["#f5d949", "#f4a7c0"],
    image: "img/p/clutch-duoe-duoe-group",
    images: ["img/p/clutch-duoe-duoe-group"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 14 cm length × 27 cm width",
      "Metal frame for a comfortable, structured hold.",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },

  "duoe-cherry": {
    id: "duoe-cherry",
    name: "Duoé – Cherry",
    price: 29,
    category: "clutches",
    categoryLabel: "Duoé Collection",
    swatchColors: ["#c2185b", "#e91e63"],
    image: "img/p/clutch-duoe-duoe-group",
    images: ["img/p/clutch-duoe-duoe-group"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 14 cm length × 27 cm width",
      "Metal frame for a comfortable, structured hold.",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },


  // ── Sorbet Collection ──
  "clutches-blue": {
    id: "clutches-blue",
    name: "Clutch – Blue Sorbet",
    price: 29,
    category: "clutches",
    categoryLabel: "Sorbet Collection",
    swatchColor: "#5a7bf2",
    image: "img/p/clutch-plush-blue-sorbet2",
    images: ["img/p/clutch-plush-blue-sorbet2", "img/p/clutch-plush-blue-sorbet"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 14 cm length × 27 cm width",
      "Metal frame for a comfortable, structured hold.",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },

  "clutches-peach": {
    id: "clutches-peach",
    name: "Clutch – Peach Sorbet",
    price: 29,
    category: "clutches",
    categoryLabel: "Sorbet Collection",
    swatchColor: "#e38c69",
    image: "img/p/clutch-plush-peach-sorbet",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 14 cm length × 27 cm width",
      "Metal frame for a comfortable, structured hold.",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },

  "clutches-berry": {
    id: "clutches-berry",
    name: "Clutch – Berry Cream Sorbet",
    price: 29,
    category: "clutches",
    categoryLabel: "Sorbet Collection",
    swatchColor: "#C06C84",
    image: "img/p/clutch-plush-berry-cream-sorbet",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 14 cm length × 27 cm width",
      "Metal frame for a comfortable, structured hold.",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },

  "clutches-pink": {
    id: "clutches-pink",
    name: "Clutch – Pink Sorbet",
    price: 29,
    category: "clutches",
    categoryLabel: "Sorbet Collection",
    swatchColor: "#f8aab0",
    image: "img/p/clutch-plush-pink-sorbet",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 14 cm length × 27 cm width",
      "Metal frame for a comfortable, structured hold.",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },

  "clutches-lemon": {
    id: "clutches-lemon",
    name: "Clutch – Lemon Sorbet",
    price: 29,
    category: "clutches",
    categoryLabel: "Sorbet Collection",
    swatchColor: "#ebf9ad",
    image: "img/p/clutch-plush-lemon-sorbet",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 14 cm length × 27 cm width",
      "Metal frame for a comfortable, structured hold.",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },


  // ── Clutch Dreamy Mint ──
  "clutches-matcha": {
    id: "clutches-matcha",
    name: "Clutch – Dreamy Mint",
    price: 27,
    category: "clutches",
    categoryLabel: "Clutch Dreamy Mint",
    swatchColors: ["#fe019a", "#A8E6CF"],
    image: "img/p/clutch-plush-strwmatcha2",
    images: ["img/p/clutch-plush-strwmatcha2", "img/p/clutch-plush-clutch-strawberry-matcha"],
    alwaysShowSwatch: true,
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 14 cm length × 27 cm width",
      "Metal frame for a comfortable, structured hold.",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Clutches",
    parentUrl: "clutches.html",
  },


  // ── Braidé Collection ──
  "sholderbags-nele": {
    id: "sholderbags-nele",
    name: "Braidé – Dark Blue",
    price: 29,
    category: "bags",
    categoryLabel: "Braidé Collection",
    swatchColor: "#1a2d5a",
    image: "img/p/bags-sholder-bag-nele-2",
    images: ["img/p/bags-sholder-bag-nele-2", "img/p/bags-sholder-bag-nele"],
    description: [
      "  Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 15 cm length × 25 cm width with a 44 cm sholder strap",
      "Magnetic closure included",
      "Features a comfortable handle and statement fringe details",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Cherry Blush Collection ──
  "sholderbags-cherryblush": {
    id: "sholderbags-cherryblush",
    name: "Cherry Blush",
    price: 22,
    category: "bags",
    categoryLabel: "Cherry Blush Collection",
    swatchColor: "#e91e8c",
    image: "img/p/bags-sholder-bag-cherry-blush1",
    images: ["img/p/bags-sholder-bag-cherry-blush1", "img/p/bags-sholder-bag-cherry-blush2"],
    description: [
      "  Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 15 cm length × 25 cm width with a 44 cm sholder strap",
      "Magnetic closure included",
      "Features a comfortable handle and statement fringe details",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Braidé Collection ──
  "sholderbags-beige": {
    id: "sholderbags-beige",
    name: "Braidé – Beige",
    price: 29,
    category: "bags",
    categoryLabel: "Braidé Collection",
    swatchColor: "#e8d5b0",
    image: "img/p/bags-sholder-bag-beige",
    description: [
      "  Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 15 cm length × 25 cm width with a 44 cm sholder strap",
      "Magnetic closure included",
      "Features a comfortable handle and statement fringe details",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "sholderbags-black": {
    id: "sholderbags-black",
    name: "Braidé – Black",
    price: 29,
    category: "bags",
    categoryLabel: "Braidé Collection",
    swatchColor: "#222222",
    image: "img/p/bags-sholder-bag-black",
    description: [
      "  Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 15 cm length × 25 cm width with a 44 cm sholder strap",
      "Magnetic closure included",
      "Features a comfortable handle and statement fringe details",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "sholderbags-cherry": {
    id: "sholderbags-cherry",
    name: "Braidé – Cherry Red",
    price: 29,
    category: "bags",
    categoryLabel: "Braidé Collection",
    swatchColor: "#9B1B30",
    image: "img/p/bags-sholder-bag-cherry",
    description: [
      "  Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 15 cm length × 25 cm width with a 44 cm sholder strap",
      "Magnetic closure included",
      "Features a comfortable handle and statement fringe details",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Special Collection ──
  "special-red": {
    id: "special-red",
    name: "Fire - Red",
    price: 34,
    category: "bags",
    categoryLabel: "Special Collection",
    swatchColor: "#c0392b",
    image: "img/p/bags-loopsy-fire-angle-2",
    images: ["img/p/bags-loopsy-fire-angle-2", "img/p/bags-loopsy-fire"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 30 cm length × 18 cm height",
      "Magnetic closure included",
      "Features a comfortable handle and statement fringe details",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "special-navy": {
    id: "special-navy",
    name: "Fire - Navy Blue",
    price: 34,
    category: "bags",
    categoryLabel: "Special Collection",
    swatchColor: "#1a2d5a",
    image: "img/p/bags-fire-navy-blue",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 30 cm length × 18 cm height",
      "Magnetic closure included",
      "Features a comfortable handle and statement fringe details",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Tide Collection ──
  "phonebags-tide": {
    id: "phonebags-tide",
    name: "Pocket - Tide",
    price: 20,
    category: "bags",
    categoryLabel: "Tide Collection",
    swatchColors: ["#a8d8f0", "#f5f0c0", "#4a3428"],
    image: "img/p/bags-phone-bag-tide1",
    images: ["img/p/bags-phone-bag-tide1", "img/p/bags-phone-bag-tide2"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 19 cm length × 14 cm width with a 100cm crossbody strap",
      "Lightweight and compact – perfect for carrying your phone, keys, and small essentials",
      "Comfortable crossbody design for everyday wear",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Pocket Collection ──
  "phonebags-yellow": {
    id: "phonebags-yellow",
    name: "Pocket – Yellow",
    price: 17,
    category: "bags",
    categoryLabel: "Pocket Collection",
    swatchColor: "#f5f0a0",
    image: "img/p/bags-phone-bag-yellow2",
    images: ["img/p/bags-phone-bag-yellow2", "img/p/bags-phone-bag-pocket-light-yellow"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 19 cm length × 14 cm width with a 100cm crossbody strap",
      "Lightweight and compact – perfect for carrying your phone, keys, and small essentials",
      "Comfortable crossbody design for everyday wear",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "phonebags-babyblue": {
    id: "phonebags-babyblue",
    name: "Pocket – Light Blue",
    price: 17,
    category: "bags",
    categoryLabel: "Pocket Collection",
    swatchColor: "#a8d8f0",
    image: "img/p/bags-phone-bag-baby-blue",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 19 cm length × 14 cm width with a 100cm crossbody strap",
      "Lightweight and compact – perfect for carrying your phone, keys, and small essentials",
      "Comfortable crossbody design for everyday wear",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "phonebags-babypink": {
    id: "phonebags-babypink",
    name: "Pocket – Light Pink",
    price: 17,
    category: "bags",
    categoryLabel: "Pocket Collection",
    swatchColor: "#f8aab0",
    image: "img/p/bags-phone-bag-baby-pink",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 19 cm length × 14 cm width with a 100cm crossbody strap",
      "Lightweight and compact – perfect for carrying your phone, keys, and small essentials",
      "Comfortable crossbody design for everyday wear",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "phonebags-babypurple": {
    id: "phonebags-babypurple",
    name: "Pocket – Light Purple",
    price: 17,
    category: "bags",
    categoryLabel: "Pocket Collection",
    swatchColor: "#D6D0F8",
    image: "img/p/bags-phone-bag-bbay-purple",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 19 cm length × 14 cm width with a 100cm crossbody strap",
      "Lightweight and compact – perfect for carrying your phone, keys, and small essentials",
      "Comfortable crossbody design for everyday wear",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "phonebags-beige": {
    id: "phonebags-beige",
    name: "Pocket – Beige",
    price: 17,
    category: "bags",
    categoryLabel: "Pocket Collection",
    swatchColor: "#e8d5b0",
    image: "img/p/bags-phone-bag-beige-model-1",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 19 cm length × 14 cm width with a 100cm crossbody strap",
      "Lightweight and compact – perfect for carrying your phone, keys, and small essentials",
      "Comfortable crossbody design for everyday wear",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Pocket Collection Two-Tone ──
  "phonebags-beigebrown": {
    id: "phonebags-beigebrown",
    name: "Pocket – Beige & Brown",
    price: 19,
    category: "bags",
    categoryLabel: "Pocket Collection Two-Tone",
    swatchColors: ["#e8d5b0", "#6B4635"],
    image: "img/p/bags-phone-bag-beige-brown-model-2",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 19 cm length × 14 cm width with a 100cm crossbody strap",
      "Lightweight and compact – perfect for carrying your phone, keys, and small essentials",
      "Comfortable crossbody design for everyday wear",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "phonebags-bluish": {
    id: "phonebags-bluish",
    name: "Pocket – Blues",
    price: 19,
    category: "bags",
    categoryLabel: "Pocket Collection Two-Tone",
    swatchColors: ["#1a2d5a", "#a8d8f0"],
    image: "img/p/bags-phone-bag-bluish-model-2",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 19 cm length × 14 cm width with a 100cm crossbody strap",
      "Lightweight and compact – perfect for carrying your phone, keys, and small essentials",
      "Comfortable crossbody design for everyday wear",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "phonebags-neonyellow": {
    id: "phonebags-neonyellow",
    name: "Pocket – Neon Yellow & Pink",
    price: 19,
    category: "bags",
    categoryLabel: "Pocket Collection Two-Tone",
    swatchColors: ["#e2f020", "#f8aab0"],
    image: "img/p/bags-phone-bag-pocket-neon-yellow-and-pink",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 19 cm length × 14 cm width with a 100cm crossbody strap",
      "Lightweight and compact – perfect for carrying your phone, keys, and small essentials",
      "Comfortable crossbody design for everyday wear",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "phonebags-orangeblue": {
    id: "phonebags-orangeblue",
    name: "Pocket – Orange & Blue",
    price: 19,
    category: "bags",
    categoryLabel: "Pocket Collection Two-Tone",
    swatchColors: ["#F25823", "#5a7bf2"],
    image: "img/p/bags-phone-bag-orange-blue-model-2",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 19 cm length × 14 cm width with a 100cm crossbody strap",
      "Lightweight and compact – perfect for carrying your phone, keys, and small essentials",
      "Comfortable crossbody design for everyday wear",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "phonebags-redpink": {
    id: "phonebags-redpink",
    name: "Pocket – Red & Pink",
    price: 19,
    category: "bags",
    categoryLabel: "Pocket Collection Two-Tone",
    swatchColors: ["#c0392b", "#f8aab0"],
    image: "img/p/bags-phone-bag-red-pink-model-2",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 19 cm length × 14 cm width with a 100cm crossbody strap",
      "Lightweight and compact – perfect for carrying your phone, keys, and small essentials",
      "Comfortable crossbody design for everyday wear",
      "Handmade, with unique stitch and shade variations.",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Donut Collection ──
  "donutbags-rasp": {
    id: "donutbags-rasp",
    name: "Donut – Raspberry",
    price: 34,
    category: "bags",
    categoryLabel: "Donut Collection",
    swatchColor: "#801349",
    image: "img/p/bags-donut-donut2",
    images: ["img/p/bags-donut-donut2", "img/p/bags-donut-donut-raspberry"],
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 26 cm length × 26 cm height, with handle and 100 cm cross-body strap",
      "Comfortable handles for easy carrying",
      "Handmade, with unique stitch and shade variations",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "donutbags-beige": {
    id: "donutbags-beige",
    name: "Donut – Beige",
    price: 34,
    category: "bags",
    categoryLabel: "Donut Collection",
    swatchColor: "#e8d5b0",
    image: "img/p/bags-donut-donut-beige",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 26 cm length × 26 cm height, with handle and 100 cm cross-body strap",
      "Comfortable handles for easy carrying",
      "Handmade, with unique stitch and shade variations",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "donutbags-blue": {
    id: "donutbags-blue",
    name: "Donut – Blue",
    price: 34,
    category: "bags",
    categoryLabel: "Donut Collection",
    swatchColor: "#5a7bf2",
    image: "img/p/bags-donut-donut-blue",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 26 cm length × 26 cm height, with handle and 100 cm cross-body strap",
      "Comfortable handles for easy carrying",
      "Handmade, with unique stitch and shade variations",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "donutbags-brown": {
    id: "donutbags-brown",
    name: "Donut – Brown",
    price: 34,
    category: "bags",
    categoryLabel: "Donut Collection",
    swatchColor: "#6B4635",
    image: "img/p/bags-donut-donut-brown",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 26 cm length × 26 cm height, with handle and 100 cm cross-body strap",
      "Comfortable handles for easy carrying",
      "Handmade, with unique stitch and shade variations",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "donutbags-navy": {
    id: "donutbags-navy",
    name: "Donut – Navy Blue",
    price: 34,
    category: "bags",
    categoryLabel: "Donut Collection",
    swatchColor: "#1a2d5a",
    image: "img/p/bags-donut-donut-navy-blue",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 26 cm length × 26 cm height, with handle and 100 cm cross-body strap",
      "Comfortable handles for easy carrying",
      "Handmade, with unique stitch and shade variations",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "donutbags-yellow": {
    id: "donutbags-yellow",
    name: "Donut – Yellow",
    price: 34,
    category: "bags",
    categoryLabel: "Donut Collection",
    image: "img/p/bags-donut-donut-yellow",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 26 cm length × 26 cm height, with handle and 100 cm cross-body strap",
      "Comfortable handles for easy carrying",
      "Handmade, with unique stitch and shade variations",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "donutbags-offwhite": {
    id: "donutbags-offwhite",
    name: "Donut – Off White",
    price: 34,
    category: "bags",
    categoryLabel: "Donut Collection",
    swatchColor: "#f5f0e8",
    image: "img/p/bags-donut-donut-off-white",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 26 cm length × 26 cm height, with handle and 100 cm cross-body strap",
      "Comfortable handles for easy carrying",
      "Handmade, with unique stitch and shade variations",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "donutbags-pink": {
    id: "donutbags-pink",
    name: "Donut – Pink",
    price: 34,
    category: "bags",
    categoryLabel: "Donut Collection",
    swatchColor: "#f8aab0",
    image: "img/p/bags-donut-donut-pink",
    description: [
      "Made from 100% cotton yarn – soft, durable, and eco-friendly",
      "Size: 26 cm length × 26 cm height, with handle and 100 cm cross-body strap",
      "Comfortable handles for easy carrying",
      "Handmade, with unique stitch and shade variations",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // ── Dopamine Bag ──
  "dopamine-brown": {
    id: "dopamine-brown",
    name: "Dopamine – Berry Mango",
    price: 32,
    category: "bags",
    categoryLabel: "Dopamine Bag",
    swatchColors: ["#b01c66 ", "#f5c842"],
    image: "img/p/rect-bag-dopamine-berry-mango-angle-2",
    images: ["img/p/rect-bag-dopamine-berry-mango-angle-2", "img/p/rect-bag-dopamine-berry-mango"],
    description: [
      "Made from 100% cotton – soft, durable, and eco-friendly",
      "Size: 18 cm length × 27 cm width",
      "Magnetic closure included",
      "Comfortable handle for easy carrying",
      "Lightweight – add pop to your outfit",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "dopamine-beige": {
    id: "dopamine-beige",
    name: "Dopamine – Berry Pop",
    price: 32,
    category: "bags",
    categoryLabel: "Dopamine Bag",
    swatchColors: ["#b01c66", "#ecec35"],
    image: "img/p/rect-bag-dopamine-berry-pop",
    description: [
      "Made from 100% cotton – soft, durable, and eco-friendly",
      "Size: 18 cm length × 27 cm width",
      "Magnetic closure included",
      "Comfortable handle for easy carrying",
      "Lightweight – add pop to your outfit",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "dopamine-blue": {
    id: "dopamine-blue",
    name: "Dopamine – Blue Pop",
    price: 32,
    category: "bags",
    categoryLabel: "Dopamine Bag",
    swatchColors: ["#0b2170", "#f8fb4b"],
    image: "img/p/rect-bag-dopamine-blue-pop",
    description: [
      "Made from 100% cotton – soft, durable, and eco-friendly",
      "Size: 18 cm length × 27 cm width",
      "Magnetic closure included",
      "Comfortable handle for easy carrying",
      "Lightweight – add pop to your outfit",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },

  "dopamine-darkblue1": {
    id: "dopamine-darkblue1",
    name: "Dopamine – Pink Mango",
    price: 32,
    category: "bags",
    categoryLabel: "Dopamine Bag",
    swatchColors: ["#f8aab0", "#f5c842"],
    image: "img/p/rect-bag-dopamine-pink-mango",
    description: [
      "Made from 100% cotton – soft, durable, and eco-friendly",
      "Size: 18 cm length × 27 cm width",
      "Magnetic closure included",
      "Comfortable handle for easy carrying",
      "Lightweight – add pop to your outfit",
    ],
    parentLabel: "Bags",
    parentUrl: "bags.html",
  },


  // =================================================================
  //  LOOPSY HOME — made-to-order pieces use  options  (see README).
  //  price = the starting price. A choice with  price  sets the price,
  //  a choice with  add  adds to it.  type: 'colour'  shows YARN_COLOURS.
  //  preview = shape of the small colour preview (heart, circle, square,
  //  rectangle, desk). A Shape choice can set its own image + preview.
  // =================================================================

  // ── Heart Organizer ──
  "home-heart": {
    id: "home-heart",
    name: "Heart Organizer",
    price: 3,
    category: "home",
    categoryLabel: "Heart Organizer",
    image: "img/p/home-heart",
    preview: "heart",
    cardNote: "Any colour · 3 sizes or a set",
    options: [
      { id: "size", label: "Size", choices: [
        { label: "Small", hint: "15 cm", price: 3 },
        { label: "Medium", hint: "20 cm", price: 6 },
        { label: "Large", hint: "25 cm", price: 13 },
        { label: "Set of 3", hint: "S + M + L · save $3", price: 19 },
      ] },
      { id: "colour", label: "Colour", type: "colour" },
    ],
    description: [
      "Handmade heart-shaped organizer, crocheted from soft, chunky 100% cotton yarn",
      "Three sizes for every little thing: small for rings and watches, medium for makeup, large for skincare and everyday essentials",
      "Order one size on its own or the full set of 3, in the colour you love",
    ],
  },

  // ── Mini Desk Set ──
  "home-mini-desk-set": {
    id: "home-mini-desk-set",
    name: "Mini Desk Set",
    price: 7,
    category: "home",
    categoryLabel: "Mini Desk Set",
    image: "img/p/home-mini-desk-set",
    preview: "desk",
    cardNote: "Basket + coaster · any colour",
    options: [
      { id: "style", label: "Style", choices: [
        { label: "Solid", hint: "one colour" },
        { label: "Two-tone", hint: "main + rim" },
      ] },
      { id: "colour", label: "Colour", type: "colour", labelIf: { style: "Two-tone", label: "Main colour" } },
      { id: "rim", label: "Rim colour", type: "colour", showIf: { style: "Two-tone" } },
    ],
    description: [
      "Matching round basket and coaster, handmade from chunky 100% cotton yarn",
      "The 10 cm basket has a sturdy wooden base, perfect for pens, brushes or little desk bits; the 10 cm coaster fits your favourite mug",
      "Choose one solid colour, or a main colour with a contrasting rim",
    ],
  },

  // ── Tray ──
  "home-tray": {
    id: "home-tray",
    name: "Tray",
    price: 8,
    category: "home",
    categoryLabel: "Tray",
    image: "img/p/home-tray-rectangle",
    preview: "rectangle",
    cardNote: "Any colour · 3 shapes · 3 sizes",
    options: [
      { id: "shape", label: "Shape", choices: [
        { label: "Rectangle", image: "img/p/home-tray-rectangle", preview: "rectangle" },
        { label: "Square", image: "img/p/home-tray-square", preview: "square" },
        { label: "Circle", image: "img/p/home-tray-circle", preview: "circle" },
      ] },
      { id: "size", label: "Size", choices: [
        { label: "Medium", hint: "15 cm", price: 8 },
        { label: "Large", hint: "20 cm", price: 11 },
        { label: "XL", hint: "25 cm", price: 14 },
      ] },
      { id: "colour", label: "Colour", type: "colour" },
    ],
    description: [
      "Handmade crochet tray with a sturdy wooden base, in chunky 100% cotton yarn",
      "Choose a rectangle, square or circle, in three sizes (15, 20 or 25 cm), all 5 cm high",
      "Perfect for perfume, candles, keys or your vanity essentials",
    ],
  },

  // ── Basket ──
  "home-basket": {
    id: "home-basket",
    name: "Basket",
    price: 10,
    category: "home",
    categoryLabel: "Basket",
    image: "img/p/home-basket-circle",
    preview: "circle",
    cardNote: "Any colour · 3 shapes · sizes or a set",
    options: [
      { id: "shape", label: "Shape", choices: [
        { label: "Circle", image: "img/p/home-basket-circle", preview: "circle" },
        { label: "Square", image: "img/p/home-basket-square", preview: "square" },
        { label: "Rectangle", image: "img/p/home-basket-rectangle", preview: "rectangle" },
      ] },
      { id: "size", label: "Size", choices: [
        { label: "Medium", hint: "15 cm", price: 10 },
        { label: "Large", hint: "20 cm", price: 13 },
        { label: "XL", hint: "25 cm", price: 15 },
        { label: "Set of 3", hint: "M + L + XL · save $3", price: 35 },
      ] },
      { id: "colour", label: "Colour", type: "colour" },
    ],
    description: [
      "Handmade crochet storage basket with a sturdy wooden base, in chunky 100% cotton yarn",
      "Choose a rectangle, square or circle in three sizes (15, 20 or 25 cm), all 10 cm high, or get all three as a nesting set",
      "Keeps towels, toys, skincare or everyday clutter neat and cozy",
    ],
  },

  // ── Beauty Set ──  (large $13 + 3 small × $4, +$1 per small wooden base, −$3 set discount)
  "home-beauty-set": {
    id: "home-beauty-set",
    name: "Beauty Set",
    price: 22,
    category: "home",
    categoryLabel: "Beauty Set",
    image: "img/p/home-beauty-circle",
    preview: "circle",
    cardNote: "4 baskets · any colour · 2 shapes",
    options: [
      { id: "shape", label: "Shape", choices: [
        { label: "Circle", image: "img/p/home-beauty-circle", preview: "circle" },
        { label: "Rectangle", image: "img/p/home-beauty-rectangle", preview: "rectangle" },
      ] },
      { id: "base", label: "Wooden base on the small baskets", note: "The large basket always has a wooden base", choices: [
        { label: "None", add: 0 },
        { label: "1 basket", add: 1 },
        { label: "2 baskets", add: 2 },
        { label: "All 3", add: 3 },
      ] },
      { id: "colour", label: "Colour", type: "colour" },
    ],
    description: [
      "A set of 4 handmade crochet baskets in chunky 100% cotton yarn: 1 large 20 cm basket with a wooden base and 3 small 10 cm baskets, all 8 cm high",
      "Made for your vanity: perfume and skincare in the large one, brushes and lipsticks in the small ones",
      "Choose round or rectangle, one colour, and whether the small baskets get wooden bases too",
    ],
  },

  // ── Vanity Set ──  (large $13 + small $4, +$1 with wooden base, −$3 set discount)
  "home-vanity-set": {
    id: "home-vanity-set",
    name: "Vanity Set",
    price: 14,
    category: "home",
    categoryLabel: "Vanity Set",
    image: "img/p/home-vanity-circle",
    preview: "circle",
    cardNote: "2 baskets · any colour · 2 shapes",
    options: [
      { id: "shape", label: "Shape", choices: [
        { label: "Circle", image: "img/p/home-vanity-circle", preview: "circle" },
        { label: "Rectangle", image: "img/p/home-vanity-rectangle", preview: "rectangle" },
      ] },
      { id: "base", label: "Small basket", note: "The large basket always has a wooden base", choices: [
        { label: "Without wooden base", add: 0 },
        { label: "With wooden base", add: 1 },
      ] },
      { id: "colour", label: "Colour", type: "colour" },
    ],
    description: [
      "A pair of handmade crochet baskets in chunky 100% cotton yarn: 1 large 20 cm basket with a wooden base and 1 small 10 cm basket, both 8 cm high",
      "Keeps your vanity tidy: diffuser and skincare in the large one, brushes or a hairbrush in the small one",
      "Choose round or rectangle, one colour, and whether the small basket gets a wooden base too",
    ],
  },

  // ── Christmas Collection (fixed colours, 15 cm) ──
  "xmas-plaid-bow-green": {
    id: "xmas-plaid-bow-green",
    name: "Plaid Bow – Green",
    price: 8,
    category: "home",
    categoryLabel: "Plaid Bow",
    swatchColor: "#2E5A3A",
    image: "img/p/xmas-plaidbow-green",
    images: ["img/p/xmas-plaidbow-green", "img/p/xmas-plaid-bow"],
    note: "Standard size: 15 cm. Want another size or a custom touch? Message us on WhatsApp.",
    description: [
      "Handmade 15 cm crochet basket in chunky 100% cotton yarn, finished with a bow",
      "Made for the holidays: fill it with treats, use it as gift wrap, or keep it as festive decor",
      "Comes in the colours shown; for another size or a custom touch, message us on WhatsApp",
    ],
  },

  "xmas-plaid-bow-burgundy": {
    id: "xmas-plaid-bow-burgundy",
    name: "Plaid Bow – Burgundy",
    price: 8,
    category: "home",
    categoryLabel: "Plaid Bow",
    swatchColor: "#7E1F33",
    image: "img/p/xmas-plaidbow-burgundy",
    images: ["img/p/xmas-plaidbow-burgundy", "img/p/xmas-plaid-bow"],
    note: "Standard size: 15 cm. Want another size or a custom touch? Message us on WhatsApp.",
    description: [
      "Handmade 15 cm crochet basket in chunky 100% cotton yarn, finished with a bow",
      "Made for the holidays: fill it with treats, use it as gift wrap, or keep it as festive decor",
      "Comes in the colours shown; for another size or a custom touch, message us on WhatsApp",
    ],
  },

  "xmas-plaid-bow-cream": {
    id: "xmas-plaid-bow-cream",
    name: "Plaid Bow – Cream",
    price: 8,
    category: "home",
    categoryLabel: "Plaid Bow",
    swatchColor: "#F1EADF",
    image: "img/p/xmas-plaidbow-cream",
    images: ["img/p/xmas-plaidbow-cream", "img/p/xmas-plaid-bow"],
    note: "Standard size: 15 cm. Want another size or a custom touch? Message us on WhatsApp.",
    description: [
      "Handmade 15 cm crochet basket in chunky 100% cotton yarn, finished with a bow",
      "Made for the holidays: fill it with treats, use it as gift wrap, or keep it as festive decor",
      "Comes in the colours shown; for another size or a custom touch, message us on WhatsApp",
    ],
  },

  "xmas-festive-bow-red": {
    id: "xmas-festive-bow-red",
    name: "Festive Bow – Red",
    price: 8,
    category: "home",
    categoryLabel: "Festive Bow",
    swatchColors: ["#D7261E", "#F1EADF"],
    image: "img/p/xmas-festivebow-red",
    images: ["img/p/xmas-festivebow-red", "img/p/xmas-festive-bow"],
    note: "Standard size: 15 cm. Want another size or a custom touch? Message us on WhatsApp.",
    description: [
      "Handmade 15 cm crochet basket in chunky 100% cotton yarn, finished with a bow",
      "Made for the holidays: fill it with treats, use it as gift wrap, or keep it as festive decor",
      "Comes in the colours shown; for another size or a custom touch, message us on WhatsApp",
    ],
  },

  "xmas-festive-bow-green": {
    id: "xmas-festive-bow-green",
    name: "Festive Bow – Green",
    price: 8,
    category: "home",
    categoryLabel: "Festive Bow",
    swatchColors: ["#1F9D55", "#F1EADF"],
    image: "img/p/xmas-festivebow-green",
    images: ["img/p/xmas-festivebow-green", "img/p/xmas-festive-bow"],
    note: "Standard size: 15 cm. Want another size or a custom touch? Message us on WhatsApp.",
    description: [
      "Handmade 15 cm crochet basket in chunky 100% cotton yarn, finished with a bow",
      "Made for the holidays: fill it with treats, use it as gift wrap, or keep it as festive decor",
      "Comes in the colours shown; for another size or a custom touch, message us on WhatsApp",
    ],
  },

  "xmas-santa": {
    id: "xmas-santa",
    name: "Santa",
    price: 10,
    category: "home",
    categoryLabel: "Santa",
    image: "img/p/xmas-santa",
    note: "Comes filled with treats and gift-wrapped. Standard size: 15 cm. Want another size or a custom touch? Message us on WhatsApp.",
    description: [
      "Handmade 15 cm Santa basket in chunky 100% cotton yarn, with a white rim and a black belt with a gold buckle",
      "Comes filled with treats and wrapped as a gift, ready to give",
      "For another size or a custom touch, message us on WhatsApp",
    ],
  },

  "xmas-pearled-tree-navy": {
    id: "xmas-pearled-tree-navy",
    name: "Pearled Tree – Navy",
    price: 10,
    category: "home",
    categoryLabel: "Pearled Tree",
    swatchColors: ["#1E2A4A", "#F1EADF"],
    image: "img/p/xmas-pearledtree-navy",
    images: ["img/p/xmas-pearledtree-navy", "img/p/xmas-pearled-tree"],
    note: "Standard size: 15 cm. Want another size or a custom touch? Message us on WhatsApp.",
    description: [
      "Handmade 15 cm crochet basket in chunky 100% cotton yarn, with a cream rim and a green tree decorated with pearls and a gold star",
      "Made for the holidays: fill it with treats, use it as gift wrap, or keep it as festive decor",
      "Comes in the colours shown; for another size or a custom touch, message us on WhatsApp",
    ],
  },

  "xmas-pearled-tree-red": {
    id: "xmas-pearled-tree-red",
    name: "Pearled Tree – Red",
    price: 10,
    category: "home",
    categoryLabel: "Pearled Tree",
    swatchColors: ["#D7261E", "#F1EADF"],
    image: "img/p/xmas-pearledtree-red",
    images: ["img/p/xmas-pearledtree-red", "img/p/xmas-pearled-tree"],
    note: "Standard size: 15 cm. Want another size or a custom touch? Message us on WhatsApp.",
    description: [
      "Handmade 15 cm crochet basket in chunky 100% cotton yarn, with a cream rim and a green tree decorated with pearls and a gold star",
      "Made for the holidays: fill it with treats, use it as gift wrap, or keep it as festive decor",
      "Comes in the colours shown; for another size or a custom touch, message us on WhatsApp",
    ],
  },

  "xmas-pearled-tree-pink": {
    id: "xmas-pearled-tree-pink",
    name: "Pearled Tree – Pink",
    price: 10,
    category: "home",
    categoryLabel: "Pearled Tree",
    swatchColors: ["#F2A7C3", "#F1EADF"],
    image: "img/p/xmas-pearledtree-pink",
    images: ["img/p/xmas-pearledtree-pink", "img/p/xmas-pearled-tree"],
    note: "Standard size: 15 cm. Want another size or a custom touch? Message us on WhatsApp.",
    description: [
      "Handmade 15 cm crochet basket in chunky 100% cotton yarn, with a cream rim and a green tree decorated with pearls and a gold star",
      "Made for the holidays: fill it with treats, use it as gift wrap, or keep it as festive decor",
      "Comes in the colours shown; for another size or a custom touch, message us on WhatsApp",
    ],
  },

  "xmas-santa-friends-granny": {
    id: "xmas-santa-friends-granny",
    name: "Santa Friends – Granny Santa",
    price: 10,
    category: "home",
    categoryLabel: "Santa Friends",
    image: "img/p/xmas-santafriends-granny",
    images: ["img/p/xmas-santafriends-granny", "img/p/xmas-santa-friends"],
    swatchLabel: "Character",
    note: "Standard size: 15 cm. Want another size or a custom touch? Message us on WhatsApp.",
    description: [
      "Handmade 15 cm character basket in chunky 100% cotton yarn",
      "Pick your favourite: Granny Santa, Grandpa Santa or Deer Santa",
      "Comes as shown; for another size or a custom touch, message us on WhatsApp",
    ],
  },

  "xmas-santa-friends-grandpa": {
    id: "xmas-santa-friends-grandpa",
    name: "Santa Friends – Grandpa Santa",
    price: 10,
    category: "home",
    categoryLabel: "Santa Friends",
    image: "img/p/xmas-santafriends-grandpa",
    images: ["img/p/xmas-santafriends-grandpa", "img/p/xmas-santa-friends"],
    swatchLabel: "Character",
    note: "Standard size: 15 cm. Want another size or a custom touch? Message us on WhatsApp.",
    description: [
      "Handmade 15 cm character basket in chunky 100% cotton yarn",
      "Pick your favourite: Granny Santa, Grandpa Santa or Deer Santa",
      "Comes as shown; for another size or a custom touch, message us on WhatsApp",
    ],
  },

  "xmas-santa-friends-deer": {
    id: "xmas-santa-friends-deer",
    name: "Santa Friends – Deer Santa",
    price: 10,
    category: "home",
    categoryLabel: "Santa Friends",
    image: "img/p/xmas-santafriends-deer",
    images: ["img/p/xmas-santafriends-deer", "img/p/xmas-santa-friends"],
    swatchLabel: "Character",
    note: "Standard size: 15 cm. Want another size or a custom touch? Message us on WhatsApp.",
    description: [
      "Handmade 15 cm character basket in chunky 100% cotton yarn",
      "Pick your favourite: Granny Santa, Grandpa Santa or Deer Santa",
      "Comes as shown; for another size or a custom touch, message us on WhatsApp",
    ],
  },


  // =================================================================
  //  TRIANGLE BAGS — Zia, Tria, Tria Duo, Ghazali
  // =================================================================

  // ── Zia ──  (fixed stripe combos; choice "swatches" draws a two-colour dot)
  "bag-zia": {
    id: "bag-zia",
    name: "Zia",
    price: 35,
    category: "bags",
    categoryLabel: "Zia",
    image: "img/p/bag-zia-model",
    images: ["img/p/bag-zia-model", "img/p/bag-zia-combos"],
    preview: "tria",
    cardNote: "5 stripe combos",
    options: [
      { id: "combo", label: "Stripe combo", choices: [
        { label: "Cocoa & Sky", swatches: ["#4A2A1C", "#8DBDE8"] },
        { label: "Olive & Butter", swatches: ["#4B4520", "#EED28A"] },
        { label: "Berry & Pink", swatches: ["#A3123A", "#F29AB8"] },
        { label: "Sky & Butter", swatches: ["#8DBDE8", "#F3DC8E"] },
        { label: "Cherry & Fuchsia", swatches: ["#D7192F", "#F0237E"] },
      ] },
    ],
    description: [
      "Handmade triangle bag in chunky 100% cotton yarn, with bold diagonal stripes and a magnetic closure",
      "35 × 35 cm, roomy enough for your everyday essentials; choose your favourite stripe combo",
    ],
  },

  // ── Tria ──  (any one colour)
  "bag-tria": {
    id: "bag-tria",
    name: "Tria",
    price: 32,
    category: "bags",
    categoryLabel: "Tria",
    image: "img/p/bag-tria-model",
    images: ["img/p/bag-tria-model", "img/p/bag-tria-flat"],
    preview: "tria",
    cardNote: "Any colour you like",
    options: [
      { id: "colour", label: "Colour", type: "colour" },
    ],
    description: [
      "Our original Tria triangle bag, handmade from chunky 100% cotton yarn in a granny-square pattern, with an inner cotton dust bag that closes with a drawstring",
      "25 × 25 cm, a compact everyday size; made in any colour you like (shown in Navy)",
    ],
  },

  // ── Tria Duo ──  (any two colours)
  "bag-tria-duo": {
    id: "bag-tria-duo",
    name: "Tria Duo",
    price: 35,
    category: "bags",
    categoryLabel: "Tria Duo",
    image: "img/p/bag-triaduo-model",
    images: ["img/p/bag-triaduo-model", "img/p/bag-triaduo-flat"],
    preview: "tria",
    cardNote: "Any 2 colours",
    options: [
      { id: "colour", label: "Main colour", type: "colour" },
      { id: "rim", label: "Second colour", type: "colour" },
    ],
    description: [
      "Our Tria triangle bag in two colours, handmade from chunky 100% cotton yarn in a granny-square pattern, with an inner cotton bag you can cinch closed with its adjustable drawstring",
      "35 × 35 cm; pick any two colours to make it yours (shown in Black & Ivory)",
    ],
  },

  // ── Ghazali ──  (one design)
  "bag-ghazali": {
    id: "bag-ghazali",
    name: "Ghazali",
    price: 32,
    category: "bags",
    categoryLabel: "Ghazali",
    image: "img/p/bag-ghazali-model",
    images: ["img/p/bag-ghazali-model", "img/p/bag-ghazali-flat"],
    cardNote: "3 ways to wear",
    description: [
      "Handmade triangle bag in chunky 100% cotton yarn: rich brown with an animal-print side and matching ties",
      "3-in-1: adjust the straps to wear it on the shoulder, crossbody or by hand; 25 × 25 cm",
    ],
  },

  // ── Add new products above this line ──
};
