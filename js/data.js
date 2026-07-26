// Souqora sample catalogue data — swap with real API data when backend is added.

const VENDORS = [
  { id: "v1", name: "Anarkali Textiles", initials: "AT", color: "#F5A623", category: "Fashion", rating: 4.8, sales: 1240, joined: "2022", city: "Lahore", bio: "Named for Lahore's oldest bazaar. Hand block-printed and hand-woven pieces sourced directly from artisan families." },
  { id: "v2", name: "Ravi Home Studio", initials: "RH", color: "#E8437E", category: "Home & Living", rating: 4.6, sales: 860, joined: "2023", city: "Multan", bio: "Multani blue pottery and terracotta, glazed and fired the traditional way, one kiln batch at a time." },
  { id: "v3", name: "Sadar Electronics", initials: "SE", color: "#3FA675", category: "Electronics", rating: 4.7, sales: 2100, joined: "2021", city: "Karachi", bio: "Named after Karachi's Saddar market. Everyday tech accessories for people who travel light." },
  { id: "v4", name: "Neelam Naturals", initials: "NN", color: "#F5A623", category: "Beauty", rating: 4.9, sales: 640, joined: "2023", city: "Multan", bio: "Small-batch skincare built around Multani mitti and cold-pressed oils — no filler ingredients, ever." },
  { id: "v5", name: "Wazirabad Ironworks", initials: "WI", color: "#E8437E", category: "Kitchen", rating: 4.5, sales: 410, joined: "2024", city: "Wazirabad", bio: "Wazirabad has forged steel and iron for generations. This stall brings that same metalwork into the kitchen." }
];

const PRODUCTS = [
  { id: "p1", name: "Ajrak Hand Block-Print Shawl", vendorId: "v1", price: 3200, oldPrice: 4000, category: "Fashion", emoji: "🧣", rating: 4.7, reviews: 128, stock: 24,
    desc: "A breathable cotton shawl carrying Sindh's centuries-old ajrak block-print pattern, dyed in indigo and madder root.", specs: ["100% cotton, hand block-printed", "Natural indigo + madder dye", "180cm x 70cm", "Hand wash cold"] },
  { id: "p2", name: "Multani Blue Pottery Table Lamp", vendorId: "v2", price: 7800, oldPrice: null, category: "Home & Living", emoji: "🏮", rating: 4.8, reviews: 64, stock: 12,
    desc: "Hand-painted blue pottery shade over a brushed brass base, glazed by Multan's kaashi-gari potters.", specs: ["Hand-glazed Multani blue pottery", "Brushed brass base", "E27 bulb, not included", "Dimmable-ready"] },
  { id: "p3", name: "Sadar Travel Charger 65W", vendorId: "v3", price: 4500, oldPrice: 5200, category: "Electronics", emoji: "🔌", rating: 4.6, reviews: 302, stock: 50,
    desc: "GaN-based 65W charger with three ports. Small enough to disappear in a jacket pocket.", specs: ["65W GaN fast charging", "USB-C x2, USB-A x1", "Foldable prongs", "1-year warranty"] },
  { id: "p4", name: "Cold-Pressed Almond Oil Serum", vendorId: "v4", price: 2100, oldPrice: null, category: "Beauty", emoji: "🧴", rating: 4.9, reviews: 87, stock: 40,
    desc: "Single-ingredient almond oil, cold-pressed in small batches. No fragrance, no filler.", specs: ["100% almond oil", "Cold-pressed", "30ml glass bottle", "For face and hair"] },
  { id: "p5", name: "Wazirabad Cast Iron Skillet 9-inch", vendorId: "v5", price: 5600, oldPrice: 6300, category: "Kitchen", emoji: "🍳", rating: 4.5, reviews: 51, stock: 18,
    desc: "Pre-seasoned cast iron skillet, forged in Wazirabad's steel workshops. Gets better with every use.", specs: ["Pre-seasoned cast iron", "9-inch diameter", "Oven safe to 260°C", "Hand wash, dry immediately"] },
  { id: "p6", name: "Hand-Stitched Rilli Tote", vendorId: "v1", price: 2600, oldPrice: null, category: "Fashion", emoji: "👜", rating: 4.4, reviews: 39, stock: 30,
    desc: "An everyday tote panelled in rilli patchwork, hand-stitched by Sindhi and Thari artisans from offcut fabric.", specs: ["Hand-stitched rilli patchwork", "Cotton lining", "Interior pocket", "38cm x 32cm"] },
  { id: "p7", name: "Terracotta Planter Set (3)", vendorId: "v2", price: 3400, oldPrice: null, category: "Home & Living", emoji: "🪴", rating: 4.7, reviews: 46, stock: 22,
    desc: "Three unglazed terracotta planters in ascending sizes, each with a drainage hole and saucer.", specs: ["Unglazed terracotta", "Sizes: 10/14/18cm", "Drainage hole + saucer", "Indoor or outdoor"] },
  { id: "p8", name: "Sadar Wireless Earbuds", vendorId: "v3", price: 8900, oldPrice: 9900, category: "Electronics", emoji: "🎧", rating: 4.5, reviews: 210, stock: 35,
    desc: "Compact true-wireless earbuds with active noise cancelling and a 28-hour case battery.", specs: ["Active noise cancelling", "28-hour total battery", "IPX4 water resistant", "USB-C charging case"] },
  { id: "p9", name: "Multani Mitti Clay Mask", vendorId: "v4", price: 1800, oldPrice: null, category: "Beauty", emoji: "🌸", rating: 4.6, reviews: 33, stock: 60,
    desc: "A gentle Multani mitti (fuller's earth) mask blended with rosewater, a staple of subcontinental skincare.", specs: ["Multani mitti + rosewater", "No synthetic fragrance", "100g jar", "Use 2x weekly"] },
  { id: "p10", name: "Wazirabad Carbon Steel Karahi 12-inch", vendorId: "v5", price: 4800, oldPrice: null, category: "Kitchen", emoji: "🥘", rating: 4.6, reviews: 28, stock: 15,
    desc: "A thin-gauge carbon steel karahi that heats fast and handles everything from qorma to stir-fry.", specs: ["Carbon steel, 1.2mm gauge", "12-inch diameter", "Flat base for home stoves", "Seasoning guide included"] },
  { id: "p11", name: "Rilli Patchwork Cushion Cover", vendorId: "v1", price: 1500, oldPrice: 1900, category: "Home & Living", emoji: "🛋️", rating: 4.3, reviews: 22, stock: 45,
    desc: "A hand-stitched rilli patchwork cushion cover in a mixed cotton print, made from reclaimed offcuts.", specs: ["Hand-stitched cotton patchwork", "45cm x 45cm", "Hidden zip closure", "Machine wash gentle"] },
  { id: "p12", name: "Sadar Power Bank 20K", vendorId: "v3", price: 5900, oldPrice: null, category: "Electronics", emoji: "🔋", rating: 4.7, reviews: 155, stock: 28,
    desc: "20,000mAh power bank with pass-through charging, slim enough for a daily bag.", specs: ["20,000mAh capacity", "18W PD fast charging", "Pass-through charging", "USB-C + USB-A output"] }
];

function getProduct(id){ return PRODUCTS.find(p => p.id === id); }
function getVendor(id){ return VENDORS.find(v => v.id === id); }
function getVendorProducts(vendorId){ return PRODUCTS.filter(p => p.vendorId === vendorId); }
function formatPrice(n){ return "Rs " + n.toLocaleString("en-PK"); }
