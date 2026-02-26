const axios = require("axios");

const BASE_URL = "http://localhost:9000";
let token = "";

const categories = [
  { name: "Smartphones", handle: "smartphones", description: "Mobile phones from top brands", subcategories: [
    { name: "Budget Phones", handle: "budget-phones", description: "Affordable smartphones under 1M UGX" },
    { name: "Mid-Range Phones", handle: "mid-range-phones", description: "Quality phones between 1M-3M UGX" },
    { name: "Premium Phones", handle: "premium-phones", description: "Flagship smartphones above 3M UGX" },
  ]},
  { name: "Audio & Earbuds", handle: "audio-earbuds", description: "Earbuds, headphones, and speakers", subcategories: [
    { name: "Wireless Earbuds", handle: "wireless-earbuds", description: "True wireless earbuds" },
    { name: "Headphones", handle: "headphones", description: "Over-ear and on-ear headphones" },
    { name: "Portable Speakers", handle: "portable-speakers", description: "Bluetooth portable speakers" },
  ]},
  { name: "Accessories", handle: "accessories", description: "Phone and tech accessories", subcategories: [
    { name: "Chargers & Cables", handle: "chargers-cables", description: "Fast chargers, cables, and adapters" },
    { name: "Power Banks", handle: "power-banks", description: "Portable battery packs" },
    { name: "Cases & Protection", handle: "cases-protection", description: "Phone cases and screen protectors" },
    { name: "Car Accessories", handle: "car-accessories", description: "Car mounts and car chargers" },
  ]},
  { name: "Laptops", handle: "laptops", description: "Laptop computers for work and school", subcategories: [
    { name: "Budget Laptops", handle: "budget-laptops", description: "Affordable laptops under 3M UGX" },
    { name: "Business Laptops", handle: "business-laptops", description: "Professional work laptops" },
  ]},
  { name: "Tablets", handle: "tablets", description: "Android and iPad tablets" },
  { name: "Wearables", handle: "wearables", description: "Smartwatches and fitness bands", subcategories: [
    { name: "Smartwatches", handle: "smartwatches", description: "Full-featured smartwatches" },
    { name: "Fitness Bands", handle: "fitness-bands", description: "Activity and fitness trackers" },
  ]},
  { name: "Networking", handle: "networking", description: "WiFi routers, extenders, and modems" },
  { name: "Storage", handle: "storage", description: "USB drives, memory cards, and external drives", subcategories: [
    { name: "USB Flash Drives", handle: "usb-flash-drives", description: "USB storage drives" },
    { name: "Memory Cards", handle: "memory-cards", description: "MicroSD and SD cards" },
    { name: "External Drives", handle: "external-drives", description: "External HDDs and SSDs" },
  ]},
  { name: "Smart Home", handle: "smart-home", description: "Smart bulbs, plugs, and cameras" },
  { name: "Gaming", handle: "gaming", description: "Gaming accessories and consoles" },
  { name: "TV & Display", handle: "tv-display", description: "Smart TVs, monitors, and accessories" },
];

async function login() {
  const res = await axios.post(`${BASE_URL}/auth/user/emailpass`, {
    email: "admin@ugamart.com",
    password: "admin123",
  });
  token = res.data.token;
  console.log("✅ Logged in successfully");
}

async function createCategory(cat, parentId = null) {
  try {
    const body = {
      name: cat.name,
      handle: cat.handle,
      description: cat.description || "",
      is_active: true,
      is_internal: false,
    };
    if (parentId) body.parent_category_id = parentId;

    const res = await axios.post(`${BASE_URL}/admin/product-categories`, body, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const created = res.data.product_category;
    console.log(`✅ Created: ${cat.name} (ID: ${created.id})`);

    if (cat.subcategories) {
      for (const sub of cat.subcategories) {
        await createCategory(sub, created.id);
      }
    }

    return created;
  } catch (err) {
    console.error(`❌ Failed: ${cat.name} - ${err.response?.data?.message || err.message}`);
  }
}

async function main() {
  await login();
  console.log("\n📁 Creating categories...\n");
  
  for (const cat of categories) {
    await createCategory(cat);
  }
  
  console.log("\n🎉 All categories created! Check your admin dashboard.");
  
  // Now fetch all categories and print IDs for CSV mapping
  const res = await axios.get(`${BASE_URL}/admin/product-categories?limit=50`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  
  console.log("\n📋 Category ID Reference (for CSV import):\n");
  console.log("Category Name | ID");
  console.log("-".repeat(60));
  for (const c of res.data.product_categories) {
    console.log(`${c.name} | ${c.id}`);
  }
}

main().catch(console.error);
