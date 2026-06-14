import { MenuItem, InteriorSpace, Review, GalleryItem } from './types';

// Menu Categories and Items
export const MENU_CATEGORIES = [
  { id: 'all', name: 'All Collection', zhName: '完整菜单' },
  { id: 'espresso', name: 'Espresso Classics', zhName: '意式经典' },
  { id: 'signatures', name: 'Signature Creations', zhName: '特调推荐' },
  { id: 'hand-drip', name: 'Hand Drip / Pour Over', zhName: '手冲咖啡' },
  { id: 'non-coffee', name: 'Non-Coffee Drinks', zhName: '非咖啡饮品' },
  { id: 'tea-matcha', name: 'Tea & Matcha', zhName: '茶与抹茶' },
  { id: 'pastries', name: 'Artisan Pastries', zhName: '手作烘焙' },
  { id: 'desserts', name: 'Signature Desserts', zhName: '精致甜点' },
  { id: 'seasonal', name: 'Seasonal Specials', zhName: '时令限时' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Espresso Classics
  {
    id: 'm1',
    name: 'Oat Flat White',
    enName: 'Oat Flat White',
    category: 'espresso',
    description: 'Double shot of our seasonal espresso blend, perfectly steamed with organic oat milk. Sweet, nutty finish.',
    price: 38,
    tags: ['Popular'],
    tempOption: 'Both',
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'm2',
    name: 'Moss & Bean Cappuccino',
    enName: 'Moss Cappuccino',
    category: 'espresso',
    description: 'Perfectly patterned cocoa-dusted classic, smooth steamed milk overlaying dark sweet cocoa-blend espresso.',
    price: 35,
    tempOption: 'Hot',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'm3',
    name: 'Standard Latte',
    enName: 'Caffè Latte',
    category: 'espresso',
    description: 'Velvety espresso paired with locally sourced organic fresh milk, showcasing pristine custom hand-poured latte art.',
    price: 36,
    tempOption: 'Both',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop',
  },
  
  // Signature Coffee
  {
    id: 'm4',
    name: 'Signature Sea Salt Latte',
    enName: 'Coastal Sea Salt Latte',
    category: 'signatures',
    description: 'Handcrafted espresso with custom sea-salt cream foam topping, delivering a rich savory-sweet cream balance.',
    price: 42,
    tags: ['Signature', 'Popular'],
    tempOption: 'Both',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'm5',
    name: 'Osmanthus Cold Brew',
    enName: 'Osmanthus Infusion Cold Brew',
    category: 'signatures',
    description: 'Local Shanghai lifestyle-inspired slow cold-drip coffee, infused with fragrant regional osmanthus honey syrup.',
    price: 45,
    tags: ['Signature', 'New'],
    tempOption: 'Iced',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'm6',
    name: 'Smoked Amber Mocha',
    enName: 'Smoked Amber Wood Mocha',
    category: 'signatures',
    description: 'Dark single-origin chocolate with wood-fired smoked amber sugar, velvet microfoam, and espresso.',
    price: 46,
    tags: ['New'],
    tempOption: 'Hot',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600&auto=format&fit=crop',
  },

  // Hand Drip
  {
    id: 'm7',
    name: 'Ethiopia Gesha (V60)',
    enName: 'Ethiopia Gesha Natural',
    category: 'hand-drip',
    description: 'Micro-lot single estate beans, light roasted. Distinct jasmine bloom notes, bright green tea and lemon citrus clarity.',
    price: 52,
    tags: ['Signature'],
    tempOption: 'Both',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'm8',
    name: 'Colombia Pink Bourbon (V60)',
    enName: 'Colombia Pink Bourbon Double Anaerobic',
    category: 'hand-drip',
    description: 'Exquisite double anaerobic fermentation notes of tropical stone fruit, strawberry, and clean lemongrass highlights.',
    price: 48,
    tags: ['New'],
    tempOption: 'Both',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600&auto=format&fit=crop',
  },

  // Non-Coffee
  {
    id: 'm9',
    name: 'Earl Grey Vanilla Steamer',
    enName: 'Earl Grey Cream Steamer',
    category: 'non-coffee',
    description: 'Decaf cold-steeped Earl Grey tea microfoam layered over natural organic Madagascan vanilla pod syrup.',
    price: 38,
    tempOption: 'Hot',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=600&auto=format&fit=crop',
  },

  // Tea & Matcha
  {
    id: 'm10',
    name: 'Uji Matcha Cream Latte',
    enName: 'Matcha Uji Cream Latte',
    category: 'tea-matcha',
    description: 'Ceremonial grade stone-ground Uji matcha whisked to velvet froth, combined with dairy-free almond vanilla milk.',
    price: 45,
    tags: ['Popular'],
    tempOption: 'Both',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'm11',
    name: 'Cold Whisk Hojicha Tea',
    enName: 'Roast Charcoal Hojicha Milk',
    category: 'tea-matcha',
    description: 'Slow-roasted Kyoto tea powder whisked cold, offering earthy charcoal accents, toasted sesame, and sweet cedar.',
    price: 42,
    tempOption: 'Both',
    image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=600&auto=format&fit=crop',
  },

  // Pastries
  {
    id: 'm12',
    name: 'Almond Butter Croissant',
    enName: 'Triple Almond Butter Croissant',
    category: 'pastries',
    description: 'Flaky 27-layer butter pastry with rich homemade almond cream filing, toasted flakes, and soft powdered gold.',
    price: 28,
    tags: ['Popular'],
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'm13',
    name: 'Salted Caramel Hazelnut Cruffin',
    enName: 'Salted Caramel Hazelnut Cruffin',
    category: 'pastries',
    description: 'Muffin-croissant hybrid with deep molten sea salt caramel core, topped with roasted local chopped hazelnuts.',
    price: 32,
    tags: ['New'],
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop',
  },

  // Desserts
  {
    id: 'm14',
    name: 'Espresso-soaked Tiramisu',
    enName: 'Whiskey-Espresso Tiramisu Slice',
    category: 'desserts',
    description: 'Traditional sponge layers laced with high-end whiskey-soaked Gesha cold drip, fresh mascarpone cream overlay.',
    price: 48,
    tags: ['Signature', 'Popular'],
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'm15',
    name: 'Pistachio Basque Cheesecake',
    enName: 'Molten Pistachio Basque Cheesecake',
    category: 'desserts',
    description: 'A burnt caramelized Basque exterior with an extremely soft, molten hazel-green Sicilian pistachio interior crust.',
    price: 46,
    tags: ['New'],
    image: 'https://images.unsplash.com/photo-1524351199679-46cddf530c04?q=80&w=600&auto=format&fit=crop',
  },

  // Seasonal Specials
  {
    id: 'm16',
    name: 'Summer Coconut Mint Brew',
    enName: 'Summer Mint Coconut Shakerato',
    category: 'seasonal',
    description: 'Espresso shaken with sweet Hainan coconut milk water, cold fresh peppermint sprigs, and lime zest.',
    price: 44,
    tags: ['Seasonal', 'Signature'],
    tempOption: 'Iced',
    image: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'm17',
    name: 'Spiced Fig & Walnut Tart',
    enName: 'Shanghai Winter Spiced Fig Tart',
    category: 'seasonal',
    description: 'Red wine stewed fresh local figs, toasted walnut crumble and clove cream nestled into crisp butter pastry.',
    price: 45,
    tags: ['Seasonal'],
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=600&auto=format&fit=crop',
  }
];

// Interior Spatial areas
export const INTERIOR_SPACES: InteriorSpace[] = [
  {
    id: 's1',
    title: 'The Solarium Reading Room',
    enTitle: 'Sunlit Reading Room',
    category: 'work',
    description: 'Bathed in generous natural light with ergonomic posture chairs, warm oak communal desks, and noise-minimizing acoustic paneling. Perfect for writers, freelancers, and creative focused blocks.',
    enDescription: 'Bright, minimalist zone tailored for focus, reading, and deep creative study.',
    capacity: '12 desks available',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 's2',
    title: 'Warm Moss Cozy Lounge',
    enTitle: 'Warm Moss & Bean Fireside',
    category: 'cozy',
    description: 'Lined with premium plush velvet low-seating, textured concrete, warm floor fireplaces, and hanging ferns. Structured to host intimate chats, coffee dates, and relaxing book sessions.',
    enDescription: 'Indulgent, deeply cozy velvet booths crafted for dates and heartfelt sharing.',
    capacity: '6 cozy tables (2-4 guests)',
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 's3',
    title: 'Vibrant Terrazzo Brew Bar',
    enTitle: 'Brewmaster Counter Seat',
    category: 'bar',
    description: 'Front-row barstools adjacent to our state-of-the-art Slayer espresso frame and manual pour stations, enabling you to talk brew ratios, origin roasting profiles, and floral notes directly with baristas.',
    enDescription: 'High-chairs framing the bar counter for true specialty coffee geeks and fast consults.',
    capacity: '8 bar high-stools',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 's4',
    title: 'Moss & Ivy Garden Terrace',
    enTitle: 'Outdoor Ivy Green Canopy',
    category: 'outdoor',
    description: 'An open-air outdoor haven enclosed by draping ivy frames, modern brass wind guards, and soft lantern strings. Offers a scenic peaceful breeze directly adjacent to Xintiandi’s historical lanes.',
    enDescription: 'Fresh alfresco courtyard surrounding old stone bricks and green botanical planters.',
    capacity: '8 open tables (2-6 guests)',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop',
  }
];

// Aesthetic Reviews
export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Chantal Wei',
    rating: 5,
    content: 'The Signature Sea Salt Latte is an absolutely stunning sensory experience. I spent four hours here working on the Solarium communal desk. Completely silent, incredible acoustics, and extremely fast fiber Wi-Fi. A genuine gem in local Shanghai.',
    date: '3 days ago',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
    tag: 'Young Professional',
  },
  {
    id: 'r2',
    name: 'Elias Lindqvist',
    rating: 5,
    content: 'As an expat in China, it’s rare to find high-end pour-overs presented with such extreme precision. The barista did a complete English breakdown on the fermentation method of the Colombia Bourbon. The Uji Matcha is absolutely phenomenal as well.',
    date: '1 week ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    tag: 'Specialty Coffee Purist',
  },
  {
    id: 'r3',
    name: 'Linran Zhang',
    rating: 5,
    content: 'Perfect for small brand gatherings or workshops! We held a private lifestyle preview for 15 guests on the Garden Terrace last Saturday. The food styling, catering boards, and floral arrangements designed by the team were pristine.',
    date: '2 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop',
    tag: 'Creative/Event Host',
  }
];

// Gallery Images
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Pouring Ethiopia Gesha Hand Drip',
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop',
    tag: 'Pour Over',
  },
  {
    id: 'g2',
    title: 'Signature Sea Salt Velvet Pour',
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop',
    tag: 'Sea Salt Latte',
  },
  {
    id: 'g3',
    title: 'Warm Almond Butter Croissant',
    category: 'pastries',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop',
    tag: 'Croissant Layering',
  },
  {
    id: 'g4',
    title: 'Whiskey-Espresso Layered Tiramisu Slice',
    category: 'pastries',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=600&auto=format&fit=crop',
    tag: 'Tiramisu Core',
  },
  {
    id: 'g5',
    title: 'The Solarium Communal Workdesk Space',
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=600&auto=format&fit=crop',
    tag: 'Sunlight Seating',
  },
  {
    id: 'g6',
    title: 'Evening Fireplace Dim Lighting Mood',
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=600&auto=format&fit=crop',
    tag: 'Cozy Solitude',
  },
  {
    id: 'g7',
    title: 'Barista Engaged in Slayer Calibration',
    category: 'lifestyle',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=600&auto=format&fit=crop',
    tag: 'Daily Brew Rhythm',
  },
  {
    id: 'g8',
    title: 'Private Coffee Tasting Event Saturday Panel',
    category: 'events',
    image: 'https://images.unsplash.com/photo-1511520778007-07937e31be01?q=80&w=600&auto=format&fit=crop',
    tag: 'Tasting Workshop',
  }
];

// Event Types and specifications
export const EVENT_TYPES = [
  { id: 'tasting', label: 'Guided Coffee Tasting / Cupping Session', enLabel: 'Custom Coffee Tasting' },
  { id: 'popup', label: 'Brand Pop-Up or Product Launch Collaboration', enLabel: 'Brand Pop-Up' },
  { id: 'private', label: 'Private Gathering (Birthdays, Personal Milestones)', enLabel: 'Private Social' },
  { id: 'workshop', label: 'Creative Workshops (Design, Writing, Language)', enLabel: 'Creative Workshop' },
  { id: 'corporate', label: 'Corporate Offsite / Coffee Service Catering', enLabel: 'Corporate Booking' },
];

export const SEO_CONTENTS = [
  { page: 'home', title: 'Moss & Bean Café — Premium Coffee Shop in Shanghai', desc: 'Handcrafted pour overs and cozy warm workspaces in Xintiandi.' },
  { page: 'menu', title: 'Coffee & Dessert Menu — Moss & Bean Café', desc: 'Explore Sea Salt Lattes, Oat Flat Whites and gourmet croissants.' },
  { page: 'about', title: 'About Moss & Bean — Specialty Coffee Sourcing', desc: 'Crafting premium, design-focused Shanghai coffee experiences.' },
  { page: 'location', title: 'Visit Moss & Bean Café in Shanghai Huangpu', desc: 'Find directional maps, metro coordinates, and WeChat contact QRs.' },
  { page: 'events', title: 'Private Events & Coffee Tastings in Shanghai', desc: 'Rent our space for community pop-ups, workshops, and gatherings.' },
  { page: 'contact', title: 'Reserve a Table at Moss & Bean Café', desc: 'Skip the waitlist. Secure the sunlit Solarium or a cozy velvet den.' }
];
