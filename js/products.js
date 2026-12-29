/* ============================================================
   BHUNZA™ — Authoritative SKU Catalog & Brand Data
   All ingredients, nutrition values, manufacturers, and FSSAI
   numbers sourced verbatim from bhunza_final_all_sku_incl_cap.pdf
   ============================================================ */

const BHUNZA_BRAND = {
  name: 'Bhunza',
  tagline: 'Roasted With Character',
  secondaryTagline: "Tradition with a twist. That's Bhunza.",
  domain: 'bhunza.in',
  company: 'M/S VS Superfoods',
  address: 'Prism City Yellow, 506, Charholi Budruk, Pune, Maharashtra – 412105',
  gstin: '27CUOPS9245K1ZM',
  phone: '+91 8830403526',
  whatsappNumber: '918830403526',
  email: 'vs09031990@gmail.com',
  instagram: '@Bhunza26',
  instagramUrl: 'https://instagram.com/Bhunza26',
  freeShippingThreshold: 499,
  shippingFee: 49,
  shelfLife: 'Best before 6 months from the date of manufacturing.',
  storage: 'Store in a cool and dry place and keep airtight.',
  manufacturers: {
    makhana: {
      name: 'Yashatyama Agrofoods (OPC) Private Limited',
      address: 'Ground Floor, Sai Market, Ramgovind Singh Road, Near Sai Mandir, Mahuli Halt, Parsa Bazar, Punpun, Patna, Bihar – 804453',
      fssai: '10425000001767'
    },
    chips: {
      name: 'Agrinovate Agro Services LLP',
      address: 'BIADA Gate No. 05, Maranga, Purnia, Bihar – 854301',
      fssai: '20425341000392'
    }
  }
};

const PRODUCTS = [
  /* ── ROASTED MAKHANA JARS (50g) · MRP ₹169 · Selling ₹159 ── */
  {
    id: 'makhana-tomato-twist',
    name: 'Tomato Twist Makhana',
    shortName: 'Tomato Twist',
    category: 'makhana',
    categoryLabel: 'Roasted Makhana',
    flavourTags: ['tangy', 'savoury'],
    weight: '50g',
    servingSize: '25 gm',
    servingsPerPack: 'Approx. 2 servings per pack',
    mrp: 169,
    price: 159,
    image: 'assets/products/makhana-tomato-twist.webp',
    tint: '#FDE9DF',
    accent: '#D83B19',
    oil: 'Olive Oil',
    note: 'Sun-ripened tangy tomato tossed with mild chilli, cumin, onion & garlic.',
    highlights: ['Roasted in Olive Oil', 'Gluten Free', 'Protein Rich'],
    ingredients: 'Roasted Makhana, Olive Oil, Sugar, Maltodextrin, Salt, Dehydrated Vegetable Powders & Extract (Onion, Garlic), Food Acids (INS 330, INS 296), Sodium Salt (INS 262 (ii)), Spices & Spice Extracts (Chilli, Cumin, Black Pepper & Clove), Hydrolysed Vegetable Protein, Paprika Extract (INS 160c), Anti Caking Agent (INS 341(iii), INS 551), Flavour Enhancers (INS 627 & INS 631), Nature & Nature Identical Flavour substance (Tomato), Antioxidant (INS 319), Contains added Natural and Nature Identical Flavouring Substances.',
    allergen: 'Contains Soya (Produced in a facility where tree nuts and dairy may be present).',
    energy: { per100g: '457.24 kcal', rda: '5.72% RDA' },
    nutrition: [
      { label: 'Protein (g)', per100g: '8.72', rda: '4.03%' },
      { label: 'Carbohydrate (g)', per100g: '59.86', rda: '—' },
      { label: 'Total Sugars (g)', per100g: '2.23', rda: '—', sub: true },
      { label: 'Added Sugars (g)', per100g: '0.7', rda: '—', sub: true },
      { label: 'Dietary Fiber (g)', per100g: '10.13', rda: '6.33%' },
      { label: 'Total Fat (g)', per100g: '19.62', rda: '7.32%' },
      { label: 'Saturated Fat (g)', per100g: '2.13', rda: '2.43%', sub: true },
      { label: 'Trans Fat (g)', per100g: '<0.01', rda: '—', sub: true },
      { label: 'Cholesterol (mg)', per100g: '<10.0', rda: '—' },
      { label: 'Sodium (mg)', per100g: '1.8', rda: '0.02%' },
      { label: 'Potassium (mg)', per100g: '379', rda: '2.37%' },
      { label: 'Iron (mg)', per100g: '1.4', rda: '5.83%' }
    ],
    manufacturerKey: 'makhana'
  },
  {
    id: 'makhana-cheese',
    name: 'Cheese Makhana',
    shortName: 'Cheese',
    category: 'makhana',
    categoryLabel: 'Roasted Makhana',
    flavourTags: ['cheesy', 'savoury'],
    weight: '50g',
    servingSize: '25 gm',
    servingsPerPack: 'Approx. 2 servings per pack',
    mrp: 169,
    price: 159,
    image: 'assets/products/makhana-cheese.webp',
    tint: '#FEF3D6',
    accent: '#C98505',
    oil: 'Olive Oil',
    note: 'Rich, velvety cheese blended with roasted onion & fragrant parsley leaf.',
    highlights: ['Roasted in Olive Oil', 'Gluten Free', 'Protein Rich'],
    ingredients: 'Makhana, Olive Oil, Spices & Condiments (Whey Powder, Sugar Powder, Maltodextrin, Iodised Salt, Onion Powder, Fat Powder, Cheese Powder, Dextrose Anhydrous, Parsley Leaf, Hydrolyzed Vegetable Protein (Soy), Fructose Powder, Yeast Extract), Flavour Enhancer (INS 635), Acidity Regulators (INS 330, INS 262(iii)), Natural and Nature-Identical Flavours.',
    allergen: 'Contains Milk & Soy. May contain some tree nuts & peanuts.',
    energy: { per100g: '469.68 kcal', rda: '5.87% RDA' },
    nutrition: [
      { label: 'Protein (g)', per100g: '9.03', rda: '4.18%' },
      { label: 'Carbohydrate (g)', per100g: '64.56', rda: '—' },
      { label: 'Total Sugars (g)', per100g: '4.23', rda: '—', sub: true },
      { label: 'Added Sugars (g)', per100g: '0.7', rda: '—', sub: true },
      { label: 'Dietary Fiber (g)', per100g: '9.23', rda: '4.62%' },
      { label: 'Total Fat (g)', per100g: '19.48', rda: '7.26%' },
      { label: 'Saturated Fat (g)', per100g: '8.56', rda: '—', sub: true },
      { label: 'Trans Fat (g)', per100g: '<0.01', rda: '—', sub: true },
      { label: 'Cholesterol (mg)', per100g: '<10.0', rda: '—' },
      { label: 'Sodium (mg)', per100g: '353.57', rda: '4.42%' },
      { label: 'Potassium (mg)', per100g: '94.72', rda: '—' },
      { label: 'Iron (mg)', per100g: '2.24', rda: '2.95%' }
    ],
    manufacturerKey: 'makhana'
  },
  {
    id: 'makhana-aachari',
    name: 'Aachari Makhana',
    shortName: 'Aachari',
    category: 'makhana',
    categoryLabel: 'Roasted Makhana',
    flavourTags: ['tangy', 'savoury'],
    weight: '50g',
    servingSize: '25 gm',
    servingsPerPack: 'Approx. 2 servings per pack',
    mrp: 169,
    price: 159,
    image: 'assets/products/makhana-aachari.webp',
    tint: '#EAF0DE',
    accent: '#546B22',
    oil: 'Olive Oil',
    note: 'Classic Indian pickle zing with fennel, fenugreek, mustard, cumin & chilli.',
    highlights: ['Roasted in Olive Oil', 'Gluten Free', 'Zero Added Sugar'],
    ingredients: 'Roasted Makhana, Olive Oil, Spices & Condiments (Fennel, Red Chilli, Fenugreek Leaves, Fenugreek Seeds, Cumin, Turmeric), Salt, Maltodextrin, Mustard Seeds, Acidity Regulators (INS 330, INS 296), Nature-Identical Flavour (Achari), Flavour Enhancers (INS 627, INS 631, INS 621). Contains added Natural and Nature-Identical Flavouring Substances.',
    allergen: 'Contains Peanut (Produced in a facility where tree nuts and dairy may be present).',
    energy: { per100g: '473.56 kcal', rda: '5.92% RDA' },
    nutrition: [
      { label: 'Protein (g)', per100g: '8.92', rda: '2.23%' },
      { label: 'Carbohydrate (g)', per100g: '61.14', rda: '—' },
      { label: 'Total Sugars (g)', per100g: '8.25', rda: '—', sub: true },
      { label: 'Added Sugars (g)', per100g: '0.00', rda: '—', sub: true },
      { label: 'Dietary Fiber (g)', per100g: '6.91', rda: '1.73%' },
      { label: 'Total Fat (g)', per100g: '18', rda: '6.72%' },
      { label: 'Saturated Fat (g)', per100g: '2.65', rda: '—', sub: true },
      { label: 'Trans Fat (g)', per100g: '0', rda: '—', sub: true },
      { label: 'Cholesterol (mg)', per100g: '0', rda: '—' },
      { label: 'Sodium (mg)', per100g: '510', rda: '6.37%' }
    ],
    manufacturerKey: 'makhana'
  },
  {
    id: 'makhana-chocolate',
    name: 'Chocolate Makhana',
    shortName: 'Chocolate',
    category: 'makhana',
    categoryLabel: 'Roasted Makhana',
    flavourTags: ['sweet'],
    weight: '50g',
    servingSize: '25 gm',
    servingsPerPack: 'Approx. 2 servings per pack',
    mrp: 169,
    price: 159,
    image: 'assets/products/makhana-chocolate.webp',
    tint: '#F2E5DA',
    accent: '#7D4622',
    oil: 'Olive Oil',
    note: 'Dusty cocoa crunch with a hint of Himalayan salt — only 3.19g fat per 100g!',
    highlights: ['Clean 6 Ingredients', 'Low Fat (3.19g/100g)', 'Gluten Free'],
    ingredients: 'Roasted Makhana, Olive Oil, Sugar Powder, Milk Powder, Cocoa Powder, Himalayan Salt Powder.',
    allergen: 'Contains Milk Powder. May contain some peanuts & tree nuts.',
    energy: { per100g: '382.15 kcal', rda: '4.78% RDA' },
    nutrition: [
      { label: 'Protein (g)', per100g: '7.98', rda: '3.69%' },
      { label: 'Carbohydrate (g)', per100g: '80.38', rda: '6.70%' },
      { label: 'Total Sugars (g)', per100g: '32.47', rda: '—', sub: true },
      { label: 'Dietary Fiber (g)', per100g: '6.58', rda: '3.29%' },
      { label: 'Total Fat (g)', per100g: '3.19', rda: '1.19%' },
      { label: 'Saturated Fat (g)', per100g: '<0.01', rda: '—', sub: true },
      { label: 'Trans Fat (g)', per100g: '<0.01', rda: '—', sub: true },
      { label: 'Cholesterol (mg)', per100g: '<10.0', rda: '—' },
      { label: 'Sodium (mg)', per100g: '385.67', rda: '4.82%' },
      { label: 'Potassium (mg)', per100g: '57.85', rda: '0.41%' },
      { label: 'Iron (mg)', per100g: '1.83', rda: '2.41%' }
    ],
    manufacturerKey: 'makhana'
  },

  /* ── ROASTED MAKHANA CHIPS (90g) · MRP ₹249 · Selling ₹229 ── */
  {
    id: 'chips-chatpata',
    name: 'Chatpata Makhana Chips',
    shortName: 'Chatpata Chips',
    category: 'chips',
    categoryLabel: 'Roasted Makhana Chips',
    flavourTags: ['tangy', 'savoury'],
    weight: '90g',
    servingSize: '20g',
    servingsPerPack: 'Approx. 4.5 servings per pack',
    mrp: 249,
    price: 229,
    image: 'assets/products/chips-chatpata.webp',
    tint: '#DCF1F1',
    accent: '#0A7E80',
    oil: 'Rice Bran Oil',
    note: 'Extra-crunchy desi masala chips bursting with coriander, cumin, ginger & chilli.',
    highlights: ['12.5g Protein/100g', 'No Palm Oil', 'Zero Trans Fat'],
    ingredients: 'Base Mix (75%) [Makhana, Urad Dal, Rice, Sabudana Flour, Pea Protein], Rice Bran Oil, Corn Starch, Maggi Masala Seasoning [Salt, Sugar, Coriander, Cumin, Turmeric, Red Chilli, Garlic Powder, Onion Powder, Ginger Powder, Black Pepper, Dried Herbs, Acidity Regulator (INS 330), Spice Extracts, Natural & Nature Identical Flavouring Substances].',
    allergen: 'May contain traces of milk, soy or nuts handled in the facility.',
    energy: { per100g: '468 kcal', perServe: '94 kcal', rda: '5% RDA' },
    nutrition: [
      { label: 'Protein (g)', per100g: '12.5', perServe: '2.5 g', rda: '5%' },
      { label: 'Carbohydrates (g)', per100g: '60.0', perServe: '12.0 g', rda: '—' },
      { label: 'Total Sugars (g)', per100g: '1.5', perServe: '0.3 g', rda: '—', sub: true },
      { label: 'Added Sugars (g)', per100g: '0.0', perServe: '0.0 g', rda: '0%', sub: true },
      { label: 'Dietary Fibre (g)', per100g: '10.0', perServe: '2.0 g', rda: '7%' },
      { label: 'Total Fat (g)', per100g: '15.0', perServe: '3.0 g', rda: '4%' },
      { label: 'Saturated Fat (g)', per100g: '2.3', perServe: '0.5 g', rda: '2%', sub: true },
      { label: 'Trans Fat (g)', per100g: '0.0', perServe: '0.0 g', rda: '0%', sub: true },
      { label: 'Cholesterol (mg)', per100g: '0', perServe: '0 mg', rda: '0%' },
      { label: 'Sodium (mg)', per100g: '480', perServe: '96 mg', rda: '5%' }
    ],
    manufacturerKey: 'chips'
  },
  {
    id: 'chips-cheese-herbs',
    name: 'Cheese & Herbs Chips',
    shortName: 'Cheese & Herbs Chips',
    category: 'chips',
    categoryLabel: 'Roasted Makhana Chips',
    flavourTags: ['cheesy', 'savoury'],
    weight: '90g',
    servingSize: '20g',
    servingsPerPack: 'Approx. 4.5 servings per pack',
    mrp: 249,
    price: 229,
    image: 'assets/products/chips-cheese-herbs.webp',
    tint: '#FEF2CF',
    accent: '#C98505',
    oil: 'Rice Bran Oil',
    note: 'Crisp makhana triangles dusted with cheddar cheese, oregano, parsley & basil.',
    highlights: ['12.5g Protein/100g', 'No Palm Oil', 'Zero Added Sugar'],
    ingredients: 'Base Mix (75%) [Makhana, Urad Dal, Rice, Sabudana Flour, Pea Protein], Rice Bran Oil, Corn Starch, Cheese & Herbs Seasoning [Salt, Cheese Powder, Milk Solids, Sugar, Onion Powder, Garlic Powder, Mixed Herbs (Oregano, Parsley, Basil), Black Pepper, Soy Protein, Yeast Extract, Spices & Condiments, Natural & Nature Identical Flavouring Substances].',
    allergen: 'Contains Milk & Soy.',
    energy: { per100g: '468 kcal', perServe: '94 kcal', rda: '5% RDA' },
    nutrition: [
      { label: 'Protein (g)', per100g: '12.5', perServe: '2.5 g', rda: '5%' },
      { label: 'Carbohydrates (g)', per100g: '60.0', perServe: '12.0 g', rda: '—' },
      { label: 'Total Sugars (g)', per100g: '1.5', perServe: '0.3 g', rda: '—', sub: true },
      { label: 'Added Sugars (g)', per100g: '0.0', perServe: '0.0 g', rda: '0%', sub: true },
      { label: 'Dietary Fibre (g)', per100g: '10.0', perServe: '2.0 g', rda: '7%' },
      { label: 'Total Fat (g)', per100g: '15.0', perServe: '3.0 g', rda: '4%' },
      { label: 'Saturated Fat (g)', per100g: '2.3', perServe: '0.5 g', rda: '2%', sub: true },
      { label: 'Trans Fat (g)', per100g: '0.0', perServe: '0.0 g', rda: '0%', sub: true },
      { label: 'Cholesterol (mg)', per100g: '0', perServe: '0 mg', rda: '0%' },
      { label: 'Sodium (mg)', per100g: '480', perServe: '96 mg', rda: '5%' }
    ],
    manufacturerKey: 'chips'
  },
  {
    id: 'chips-bhel-chaska',
    name: 'Bhel Chaska Chips',
    shortName: 'Bhel Chaska Chips',
    category: 'chips',
    categoryLabel: 'Roasted Makhana Chips',
    flavourTags: ['tangy', 'savoury'],
    weight: '90g',
    servingSize: '20g',
    servingsPerPack: 'Approx. 4.5 servings per pack',
    mrp: 249,
    price: 229,
    image: 'assets/products/chips-bhel-chaska.webp',
    tint: '#E8F0DA',
    accent: '#546B22',
    oil: 'Rice Bran Oil',
    note: 'Street-style Mumbai bhel magic with dry mango, black salt, mint & asafoetida.',
    highlights: ['12.5g Protein/100g', 'No Palm Oil', 'Zero Trans Fat'],
    ingredients: 'Base Mix (75%) [Makhana, Urad Dal, Rice, Sabudana Flour, Pea Protein], Rice Bran Oil, Corn Starch, Bhel Chaska Seasoning [Salt, Sugar, Dry Mango Powder, Black Salt, Cumin Powder, Coriander Powder, Red Chilli Powder, Mint Powder, Black Pepper, Asafoetida, Spice Extracts, Natural & Nature Identical Flavouring Substances].',
    allergen: 'May contain traces of milk, soy or nuts handled in the facility.',
    energy: { per100g: '468 kcal', perServe: '94 kcal', rda: '5% RDA' },
    nutrition: [
      { label: 'Protein (g)', per100g: '12.5', perServe: '2.5 g', rda: '5%' },
      { label: 'Carbohydrates (g)', per100g: '60.0', perServe: '12.0 g', rda: '—' },
      { label: 'Total Sugars (g)', per100g: '1.5', perServe: '0.3 g', rda: '—', sub: true },
      { label: 'Added Sugars (g)', per100g: '0.0', perServe: '0.0 g', rda: '0%', sub: true },
      { label: 'Dietary Fibre (g)', per100g: '10.0', perServe: '2.0 g', rda: '7%' },
      { label: 'Total Fat (g)', per100g: '15.0', perServe: '3.0 g', rda: '4%' },
      { label: 'Saturated Fat (g)', per100g: '2.3', perServe: '0.5 g', rda: '2%', sub: true },
      { label: 'Trans Fat (g)', per100g: '0.0', perServe: '0.0 g', rda: '0%', sub: true },
      { label: 'Cholesterol (mg)', per100g: '0', perServe: '0 mg', rda: '0%' },
      { label: 'Sodium (mg)', per100g: '480', perServe: '96 mg', rda: '5%' }
    ],
    manufacturerKey: 'chips'
  },
  {
    id: 'chips-barbeque',
    name: 'Barbeque Makhana Chips',
    shortName: 'Barbeque Chips',
    category: 'chips',
    categoryLabel: 'Roasted Makhana Chips',
    flavourTags: ['savoury'],
    weight: '90g',
    servingSize: '20g',
    servingsPerPack: 'Approx. 4.5 servings per pack',
    mrp: 249,
    price: 229,
    image: 'assets/products/chips-barbeque.webp',
    tint: '#F9E5DA',
    accent: '#A83A18',
    oil: 'Rice Bran Oil',
    note: 'Smoky backyard barbeque with sweet paprika, tomato, garlic & cracked pepper.',
    highlights: ['12.5g Protein/100g', 'No Palm Oil', 'Zero Preservatives'],
    ingredients: 'Base Mix (75%) [Makhana, Urad Dal, Rice, Sabudana Flour, Pea Protein], Rice Bran Oil, Corn Starch, Barbeque Seasoning [Salt, Sugar, Red Chilli, Paprika, Tomato Powder, Garlic Powder, Onion Powder, Black Pepper, Smoked Flavouring Substances, Acidity Regulator (INS 330), Spice Extracts, Natural & Nature Identical Flavouring Substances].',
    allergen: 'May contain traces of milk, soy or nuts handled in the facility.',
    energy: { per100g: '468 kcal', perServe: '94 kcal', rda: '5% RDA' },
    nutrition: [
      { label: 'Protein (g)', per100g: '12.5', perServe: '2.5 g', rda: '5%' },
      { label: 'Carbohydrates (g)', per100g: '60.0', perServe: '12.0 g', rda: '—' },
      { label: 'Total Sugars (g)', per100g: '1.5', perServe: '0.3 g', rda: '—', sub: true },
      { label: 'Added Sugars (g)', per100g: '0.0', perServe: '0.0 g', rda: '0%', sub: true },
      { label: 'Dietary Fibre (g)', per100g: '10.0', perServe: '2.0 g', rda: '7%' },
      { label: 'Total Fat (g)', per100g: '15.0', perServe: '3.0 g', rda: '4%' },
      { label: 'Saturated Fat (g)', per100g: '2.3', perServe: '0.5 g', rda: '2%', sub: true },
      { label: 'Trans Fat (g)', per100g: '0.0', perServe: '0.0 g', rda: '0%', sub: true },
      { label: 'Cholesterol (mg)', per100g: '0', perServe: '0 mg', rda: '0%' },
      { label: 'Sodium (mg)', per100g: '480', perServe: '96 mg', rda: '5%' }
    ],
    manufacturerKey: 'chips'
  }
];

const BUNDLES = [
  {
    id: 'bundle-makhana-4',
    name: 'Makhana Jar Quartet',
    subtitle: 'All 4 Roasted Makhana flavours (4 × 50g)',
    weight: '200g Total',
    mrp: 676,
    price: 599,
    featured: false,
    ribbon: 'Save ₹77',
    images: [
      'assets/products/makhana-tomato-twist.webp',
      'assets/products/makhana-cheese.webp',
      'assets/products/makhana-aachari.webp',
      'assets/products/makhana-chocolate.webp'
    ],
    includes: [
      'Tomato Twist, Cheese, Aachari & Chocolate (50g each)',
      'Roasted in Olive Oil · Gluten Free',
      'Qualifies for Free Pan-India Shipping'
    ]
  },
  {
    id: 'bundle-all-8',
    name: 'The Complete Bhunza Box',
    subtitle: 'Every jar we roast — 4 Makhana + 4 Chips',
    weight: '560g Total',
    mrp: 1672,
    price: 1449,
    featured: true,
    ribbon: 'Best Value · Save ₹223',
    images: [
      'assets/products/makhana-cheese.webp',
      'assets/products/chips-chatpata.webp',
      'assets/products/makhana-chocolate.webp',
      'assets/products/chips-barbeque.webp'
    ],
    includes: [
      'All 4 Roasted Makhana Jars (4 × 50g)',
      'All 4 Makhana Chips Jars (4 × 90g)',
      'Free Shipping + Ideal for Gifting & Family Movie Nights'
    ]
  },
  {
    id: 'bundle-chips-4',
    name: 'Chips Crunch Pack',
    subtitle: 'All 4 Roasted Makhana Chips flavours (4 × 90g)',
    weight: '360g Total',
    mrp: 996,
    price: 879,
    featured: false,
    ribbon: 'Save ₹117',
    images: [
      'assets/products/chips-chatpata.webp',
      'assets/products/chips-cheese-herbs.webp',
      'assets/products/chips-bhel-chaska.webp',
      'assets/products/chips-barbeque.webp'
    ],
    includes: [
      'Chatpata, Cheese & Herbs, Bhel Chaska & Barbeque (90g each)',
      '12.5g Protein per 100g · Zero Trans Fat',
      'Qualifies for Free Pan-India Shipping'
    ]
  }
];

const FAQS = [
  {
    q: 'What oils are used to roast Bhunza snacks?',
    a: 'We strictly use Zero Palm Oil. Our 50g Roasted Makhana Jars are slow-roasted in Olive Oil, while our 90g Extra Crunchy Roasted Makhana Chips are crafted with Rice Bran Oil.'
  },
  {
    q: 'Are all Bhunza products vegetarian and preservative-free?',
    a: 'Yes! All 8 Bhunza SKUs carry the green vegetarian mark and are made with Zero Preservatives. Our Roasted Makhana Jars are also Gluten Free.'
  },
  {
    q: 'Where does Bhunza source its makhana from?',
    a: 'Our roots are in Bihar — the heartland of authentic Indian makhana. Roasted Makhana Jars are manufactured and packed in Punpun, Patna (Bihar), and our Roasted Makhana Chips are manufactured and packed in Maranga, Purnia (Bihar).'
  },
  {
    q: 'What is the shelf life and how should I store them?',
    a: 'Best before 6 months from the date of manufacturing. Our reusable airtight jars help lock in the roast — simply keep them closed in a cool and dry place.'
  },
  {
    q: 'How do shipping and free delivery work?',
    a: 'We ship Pan-India from Pune, Maharashtra. Orders of ₹499 and above qualify for Free Shipping. Below ₹499, a flat ₹49 shipping fee applies.'
  },
  {
    q: 'Can I get a GST invoice or place bulk/corporate orders?',
    a: 'Absolutely! M/S VS Superfoods is GST registered (GSTIN: 27CUOPS9245K1ZM). You can enter your business GSTIN right at checkout for a Tax Invoice, or use our Wholesale Inquiry form for cafes, gyms, retail stores, and festive gifting hampers.'
  }
];

const POLICIES = {
  shipping: {
    title: 'Shipping & Delivery Policy',
    html: `<p>Orders placed on <strong>bhunza.in</strong> are dispatched from Pune, Maharashtra by <strong>M/S VS Superfoods</strong> within 1–2 business days.</p>
      <ul>
        <li><strong>Free Shipping:</strong> All orders of ₹499 and above ship free across India.</li>
        <li><strong>Standard Fee:</strong> Flat ₹49 for orders below ₹499.</li>
        <li><strong>Delivery Timeline:</strong> 2–4 working days for metro cities and 4–7 working days for rest of India.</li>
      </ul>`
  },
  returns: {
    title: 'Returns & Damaged Goods Policy',
    html: `<p>Since Bhunza products are perishable food items, opened jars cannot be returned for hygiene reasons. However, if you receive a damaged seal, wrong SKU, or transit issue, please contact us within <strong>48 hours of delivery</strong> with an unboxing photo.</p>
      <p>Reach us on WhatsApp at <strong>+91 8830403526</strong> or email <strong>vs09031990@gmail.com</strong> for a swift replacement or refund.</p>`
  },
  privacy: {
    title: 'Privacy Policy',
    html: `<p><strong>M/S VS Superfoods</strong> respects your privacy. Details entered during checkout or wholesale inquiries (name, phone, email, address, optional GSTIN) are used solely to process your order, share delivery updates, and issue GST-compliant invoices. We never sell customer data to third parties.</p>`
  },
  terms: {
    title: 'Terms & Conditions',
    html: `<p>Welcome to <strong>bhunza.in</strong>, operated by <strong>M/S VS Superfoods</strong> (GSTIN: <strong>27CUOPS9245K1ZM</strong>), Prism City Yellow, 506, Charholi Budruk, Pune – 412105.</p>
      <p>All prices displayed are in Indian Rupees (INR) and inclusive of applicable GST. Discounted selling prices (₹159 for 50g Makhana Jars, ₹229 for 90g Makhana Chips) are subject to ongoing promotional availability.</p>`
  }
};
