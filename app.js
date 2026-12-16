const BRANCHES = {
  nerul: {
    name: "Nerul",
    menuGroup: "nerul_kharghar",
    pdfFile: "assets/menu-kharghar.pdf",
    whatsapp: "9920294267",
    phone: "9920294267 / 7738602425",
    address: "Shop No. 8, 9, Mahvir Niwas, Plot No. 301, Seawood Fountain, Sector 21, Nerul East, Navi Mumbai - 400706"
  },
  kharghar: {
    name: "Kharghar",
    menuGroup: "nerul_kharghar",
    pdfFile: "assets/menu-kharghar.pdf",
    whatsapp: "9702942672",
    phone: "9702942672 / 9702942673",
    address: "Ground Floor, Sai Swar CHS, Shop-11, Plot-20, Sector 2, Kharghar, Navi Mumbai - 410210"
  },
  ulwe: {
    name: "Ulwe",
    menuGroup: "ulwe",
    pdfFile: "assets/menu-ulwe.pdf",
    whatsapp: "9136464267",
    phone: "9136464267 / 9136464268",
    address: "Shops 22, 23, Bhagwati Imperia, Plot 1, Sector 9, Ulwe, Gavthan, Navi Mumbai - 410206"
  }
};

// Tip: Add `img: "assets/dish-01.jpg"` to any item below once you confirm which photo matches that dish.
const MENUS_BY_GROUP = {
  nerul_kharghar: [
    { id: "nk-001", name: "Veg Toast Sandwich", cat: "sandwiches", price: 65, featured: true, img: "assets/dish-01.jpg" },
    { id: "nk-002", name: "Veg Sada Sandwich", cat: "sandwiches", price: 60 },
    { id: "nk-003", name: "Masala Toast Sandwich", cat: "sandwiches", price: 80, featured: true, img: "assets/dish-02.jpg" },
    { id: "nk-004", name: "Chocolate Toast Sandwich", cat: "sandwiches", price: 80 },
    { id: "nk-005", name: "Diet Toast Sandwich", cat: "sandwiches", price: 70 },
    { id: "nk-006", name: "Diet Paneer Toast Sandwich", cat: "sandwiches", price: 90 },
    { id: "nk-007", name: "Mayonnaise Toast Sandwich", cat: "sandwiches", price: 90 },
    { id: "nk-008", name: "Mayonnaise Cheese Toast Sandwich", cat: "sandwiches", price: 110 },
    { id: "nk-009", name: "Masala Cheese Toast Sandwich", cat: "sandwiches", price: 110 },
    { id: "nk-010", name: "Chilli Cheese Toast Sandwich", cat: "sandwiches", price: 110, featured: true, img: "assets/dish-03.jpg" },
    { id: "nk-011", name: "Open Chilli Cheese Toast Sandwich", cat: "sandwiches", price: 110 },
    { id: "nk-012", name: "Corn Toast Sandwich", cat: "sandwiches", price: 90 },
    { id: "nk-013", name: "Corn Cheese Toast Sandwich", cat: "sandwiches", price: 110 },
    { id: "nk-014", name: "Alu Butter Slice", cat: "sandwiches", price: 50 },
    { id: "nk-015", name: "Butter Bread Slice", cat: "sandwiches", price: 40 },
    { id: "nk-016", name: "Alu Chatni Toast Sandwich", cat: "sandwiches", price: 65 },
    { id: "nk-017", name: "Alu Chatni Cheese Toast Sandwich", cat: "sandwiches", price: 95 },
    { id: "nk-018", name: "Jam Butter Toast Sandwich", cat: "sandwiches", price: 60 },
    { id: "nk-019", name: "Jam Cheese Toast Sandwich", cat: "sandwiches", price: 80 },
    { id: "nk-020", name: "Only Cheese Butter Toast Sandwich", cat: "sandwiches", price: 90 },
    { id: "nk-021", name: "Veg Sada Cheese Sandwich", cat: "sandwiches", price: 80 },
    { id: "nk-022", name: "Veg Cheese Toast Sandwich", cat: "sandwiches", price: 85 },
    { id: "nk-023", name: "Veg Cheese Grilled Sandwich", cat: "grilled", price: 170, featured: true, img: "assets/dish-04.jpg" },
    { id: "nk-024", name: "Veg Mayo Cheese Grilled Sandwich", cat: "grilled", price: 180 },
    { id: "nk-025", name: "Chilli Cheese Grill Sandwich B", cat: "grilled", price: 180 },
    { id: "nk-026", name: "Veg Masala Cheese Grilled Sandwich", cat: "grilled", price: 180 },
    { id: "nk-027", name: "Mushroom Cheese Grilled Sandwich", cat: "grilled", price: 190 },
    { id: "nk-028", name: "Corn Cheese Grilled Sandwich", cat: "grilled", price: 190 },
    { id: "nk-029", name: "Veg Mayo Masala Cheese Grilled", cat: "grilled", price: 200 },
    { id: "nk-030", name: "Chilli Paneer Cheese Grilled Sandwich", cat: "grilled", price: 200 },
    { id: "nk-031", name: "Diwani Cheese Grilled Sandwich", cat: "grilled", price: 230 },
    { id: "nk-032", name: "Smokey Charcoal Cheese Grill", cat: "grilled", price: 230 },
    { id: "nk-033", name: "Tandoori Paneer Cheese Grill", cat: "grilled", price: 210 },
    { id: "nk-034", name: "Veg Grill (without Cheese)", cat: "grilled", price: 160 },
    { id: "nk-035", name: "Diet Grill Sandwich", cat: "grilled", price: 160 },
    { id: "nk-036", name: "Diet Paneer Grill Sandwich", cat: "grilled", price: 190 },
    { id: "nk-037", name: "Mini Veg Cheese Grilled Sandwich", cat: "grilled", price: 140 },
    { id: "nk-038", name: "Mini Veg Mayo Cheese Grilled Sand.", cat: "grilled", price: 150 },
    { id: "nk-039", name: "Mini Chilli Cheese Grill Sandwich", cat: "grilled", price: 150 },
    { id: "nk-040", name: "Mini Veg Masala Cheese Grilled Sand.", cat: "grilled", price: 150 },
    { id: "nk-041", name: "Mini Mushroom Cheese Grill Sand.", cat: "grilled", price: 160 },
    { id: "nk-042", name: "Mini Corn Cheese Grill Sandwich", cat: "grilled", price: 160 },
    { id: "nk-043", name: "Mini Veg Mayo Masala Cheese Grill", cat: "grilled", price: 170 },
    { id: "nk-044", name: "Mini Chilli Paneer Cheese Grill Sand.", cat: "grilled", price: 170 },
    { id: "nk-045", name: "Mini Diwani Cheese Grill Sandwich", cat: "grilled", price: 200 },
    { id: "nk-046", name: "Mini Smokey Charcoal Cheese Grill", cat: "grilled", price: 200 },
    { id: "nk-047", name: "Mini Tandoori Paneer Cheese Grill", cat: "grilled", price: 180 },
    { id: "nk-048", name: "Mini Veg Grill (without Cheese)", cat: "grilled", price: 130 },
    { id: "nk-049", name: "Mini Diet Grill Sandwich", cat: "grilled", price: 130 },
    { id: "nk-050", name: "Mini Diet Paneer Grill Sandwich", cat: "grilled", price: 160 },
    { id: "nk-051", name: "Veg Cheese Pizza", cat: "pizza-panini", price: 160 },
    { id: "nk-052", name: "Mediterranean Cheese Pizza", cat: "pizza-panini", price: 190 },
    { id: "nk-053", name: "Veg Paneer Cheese Pizza", cat: "pizza-panini", price: 190 },
    { id: "nk-054", name: "Mushroom Cheese Pizza", cat: "pizza-panini", price: 190 },
    { id: "nk-055", name: "Corn Cheese Pizza", cat: "pizza-panini", price: 190 },
    { id: "nk-056", name: "Mushroom Paneer Cheese Pizza", cat: "pizza-panini", price: 210 },
    { id: "nk-057", name: "Corn Paneer Cheese Pizza", cat: "pizza-panini", price: 210 },
    { id: "nk-058", name: "Mayonnaise Paneer Cheese Pizza", cat: "pizza-panini", price: 210 },
    { id: "nk-059", name: "Only Cheese Pizza", cat: "pizza-panini", price: 150 },
    { id: "nk-060", name: "Only Paneer Cheese Pizza", cat: "pizza-panini", price: 170 },
    { id: "nk-061", name: "Veg Cheese Panini", cat: "pizza-panini", price: 150 },
    { id: "nk-062", name: "Mexican Cheese Panini", cat: "pizza-panini", price: 160 },
    { id: "nk-063", name: "Corn Cheese Panini", cat: "pizza-panini", price: 160 },
    { id: "nk-064", name: "Paneer Tikka Panini", cat: "pizza-panini", price: 180 },
    { id: "nk-065", name: "Tandoori Paneer Panini", cat: "pizza-panini", price: 180 },
    { id: "nk-066", name: "Mushroom Panini", cat: "pizza-panini", price: 180 },
    { id: "nk-067", name: "Diwani Panini", cat: "pizza-panini", price: 200 },
    { id: "nk-068", name: "Smokey Charcoal Panini", cat: "pizza-panini", price: 200 },
    { id: "nk-069", name: "Extra Cheese A", cat: "addons", price: 40 },
    { id: "nk-070", name: "Extra Mayonnaise", cat: "addons", price: 40 },
    { id: "nk-071", name: "Extra Wafer", cat: "addons", price: 40 },
    { id: "nk-072", name: "Wafer with Cheese", cat: "addons", price: 80 },
    { id: "nk-073", name: "Melting Cheese", cat: "addons", price: 80 },
    { id: "nk-074", name: "Pani Puri", cat: "chaat-bread", price: 45 },
    { id: "nk-075", name: "Sev Puri", cat: "chaat-bread", price: 60 },
    { id: "nk-076", name: "Bhel Puri", cat: "chaat-bread", price: 60 },
    { id: "nk-077", name: "Kachori Sev Puri", cat: "chaat-bread", price: 70 },
    { id: "nk-078", name: "Kachori Bhel Puri", cat: "chaat-bread", price: 70 },
    { id: "nk-079", name: "Dry Bhel Puri", cat: "chaat-bread", price: 60 },
    { id: "nk-080", name: "Dahi Bhel Puri", cat: "chaat-bread", price: 70 },
    { id: "nk-081", name: "Cheese Sev Puri", cat: "chaat-bread", price: 80 },
    { id: "nk-082", name: "Cheese Bhel Puri", cat: "chaat-bread", price: 80 },
    { id: "nk-083", name: "Ragada Masala Puri", cat: "chaat-bread", price: 60 },
    { id: "nk-084", name: "Dahi Ragada Puri", cat: "chaat-bread", price: 70 },
    { id: "nk-085", name: "Dahi Batata Puri", cat: "chaat-bread", price: 70 },
    { id: "nk-086", name: "Ragada Pattice", cat: "chaat-bread", price: 70 },
    { id: "nk-087", name: "Dahi Papdi Chaat", cat: "chaat-bread", price: 80 },
    { id: "nk-088", name: "Sukha Masala Puri", cat: "chaat-bread", price: 45 },
    { id: "nk-089", name: "Garlic Bread", cat: "chaat-bread", price: 120 },
    { id: "nk-090", name: "Cheese Garlic Bread", cat: "chaat-bread", price: 140 },
    { id: "nk-091", name: "Corn Cheese Garlic Bread", cat: "chaat-bread", price: 150 },
    { id: "nk-092", name: "Mushroom Cheese Garlic Bread", cat: "chaat-bread", price: 160 },
    { id: "nk-093", name: "Paneer Cheese Garlic Bread", cat: "chaat-bread", price: 170 },
    { id: "nk-094", name: "Pizza Style Garlic Bread", cat: "chaat-bread", price: 170 },
    { id: "nk-095", name: "Mint Mojito", cat: "drinks", price: 110 },
    { id: "nk-096", name: "Watermelon Mojito", cat: "drinks", price: 110 },
    { id: "nk-097", name: "Blue Curacao", cat: "drinks", price: 110 },
    { id: "nk-098", name: "Kala Khata", cat: "drinks", price: 110 },
    { id: "nk-099", name: "Chilli Guava", cat: "drinks", price: 110 },
    { id: "nk-100", name: "Masala Lemonade", cat: "drinks", price: 110 },
    { id: "nk-101", name: "Iced Lemon Tea", cat: "drinks", price: 110 },
    { id: "nk-102", name: "Peach Lemon Tea", cat: "drinks", price: 110 },
    { id: "nk-103", name: "Mosambi Juice", cat: "drinks", price: 110 },
    { id: "nk-104", name: "Orange Juice", cat: "drinks", price: 110 },
    { id: "nk-105", name: "Watermelon Juice", cat: "drinks", price: 110 },
    { id: "nk-106", name: "Pineapple Juice", cat: "drinks", price: 110 },
    { id: "nk-107", name: "Kiwi Juice", cat: "drinks", price: 170 },
    { id: "nk-108", name: "Mango Juice", cat: "drinks", price: 170 },
    { id: "nk-109", name: "Litchi Juice", cat: "drinks", price: 170 },
    { id: "nk-110", name: "Kala Jamun Juice", cat: "drinks", price: 170 },
    { id: "nk-111", name: "Strawberry Juice", cat: "drinks", price: 170 },
    { id: "nk-112", name: "Mango Milkshake", cat: "shakes-desserts", price: 180 },
    { id: "nk-113", name: "Strawberry Milkshake", cat: "shakes-desserts", price: 180 },
    { id: "nk-114", name: "Sitafal Milkshake", cat: "shakes-desserts", price: 180 },
    { id: "nk-115", name: "Chikoo Milkshake", cat: "shakes-desserts", price: 150 },
    { id: "nk-116", name: "Chikoo Chocolate Milkshake", cat: "shakes-desserts", price: 170 },
    { id: "nk-117", name: "Rose Milkshake", cat: "shakes-desserts", price: 150 },
    { id: "nk-118", name: "Cold Coffee", cat: "shakes-desserts", price: 150, featured: true, img: "assets/dish-05.jpg" },
    { id: "nk-119", name: "Chocolate Milkshake", cat: "shakes-desserts", price: 150 },
    { id: "nk-120", name: "Oreo Milkshake", cat: "shakes-desserts", price: 150 },
    { id: "nk-121", name: "Coconut Milkshake", cat: "shakes-desserts", price: 170 },
    { id: "nk-122", name: "Blueberry Boba", cat: "shakes-desserts", price: 210 },
    { id: "nk-123", name: "Chocolate Boba", cat: "shakes-desserts", price: 210 },
    { id: "nk-124", name: "Litchi Boba", cat: "shakes-desserts", price: 210 },
    { id: "nk-125", name: "Mango Boba", cat: "shakes-desserts", price: 210 },
    { id: "nk-126", name: "Kiwi Boba", cat: "shakes-desserts", price: 210 },
    { id: "nk-127", name: "Strawberry Boba", cat: "shakes-desserts", price: 210 },
    { id: "nk-128", name: "Peach Boba", cat: "shakes-desserts", price: 210 },
    { id: "nk-129", name: "Coffee Jelly Shake", cat: "shakes-desserts", price: 210 },
    { id: "nk-130", name: "Rose Falooda", cat: "shakes-desserts", price: 190 },
    { id: "nk-131", name: "Mango Falooda", cat: "shakes-desserts", price: 220 },
    { id: "nk-132", name: "Strawberry Falooda", cat: "shakes-desserts", price: 220 },
    { id: "nk-133", name: "Double Chocolate Brownie", cat: "shakes-desserts", price: 90 },
    { id: "nk-134", name: "Nutty Walnut Brownie", cat: "shakes-desserts", price: 90 },
    { id: "nk-135", name: "Molten Choco Lava Brownie", cat: "shakes-desserts", price: 90 }
  ],
  ulwe: [
    { id: "u-001", name: "Veg Toast Sandwich", cat: "sandwiches", price: 80, featured: true, img: "assets/dish-01.jpg" },
    { id: "u-002", name: "Veg Sada Sandwich", cat: "sandwiches", price: 70 },
    { id: "u-003", name: "Masala Toast Sandwich", cat: "sandwiches", price: 90, featured: true, img: "assets/dish-02.jpg" },
    { id: "u-004", name: "Chocolate Toast Sandwich", cat: "sandwiches", price: 90 },
    { id: "u-005", name: "Diet Toast Sandwich", cat: "sandwiches", price: 80 },
    { id: "u-006", name: "Diet Paneer Toast Sandwich", cat: "sandwiches", price: 100 },
    { id: "u-007", name: "Mayonnaise Toast Sandwich", cat: "sandwiches", price: 100 },
    { id: "u-008", name: "Mayonnaise Cheese Toast Sandwich", cat: "sandwiches", price: 120 },
    { id: "u-009", name: "Masala Cheese Toast Sandwich", cat: "sandwiches", price: 120 },
    { id: "u-010", name: "Chilli Cheese Toast Sandwich", cat: "sandwiches", price: 120 },
    { id: "u-011", name: "Open Chilli Cheese Toast Sandwich", cat: "sandwiches", price: 120 },
    { id: "u-012", name: "Corn Toast Sandwich", cat: "sandwiches", price: 100 },
    { id: "u-013", name: "Corn Cheese Toast Sandwich", cat: "sandwiches", price: 125 },
    { id: "u-014", name: "Alu Butter Slice", cat: "sandwiches", price: 60 },
    { id: "u-015", name: "Butter Bread Slice", cat: "sandwiches", price: 50 },
    { id: "u-016", name: "Alu Chatni Toast Sandwich", cat: "sandwiches", price: 80 },
    { id: "u-017", name: "Alu Chatni Cheese Toast Sandwich", cat: "sandwiches", price: 100 },
    { id: "u-018", name: "Jam Butter Toast Sandwich", cat: "sandwiches", price: 70 },
    { id: "u-019", name: "Jam Cheese Toast Sandwich", cat: "sandwiches", price: 90 },
    { id: "u-020", name: "Only Cheese Butter Toast Sandwich", cat: "sandwiches", price: 100 },
    { id: "u-021", name: "Veg Sada Cheese Sandwich", cat: "sandwiches", price: 90 },
    { id: "u-022", name: "Veg Cheese Toast Sandwich", cat: "sandwiches", price: 100 },
    { id: "u-023", name: "Veg Cheese Grilled Sandwich", cat: "grilled", price: 190, featured: true, img: "assets/dish-04.jpg" },
    { id: "u-024", name: "Veg Mayo Cheese Grilled Sandwich", cat: "grilled", price: 200 },
    { id: "u-025", name: "Chilli Cheese Grilled Sandwich", cat: "grilled", price: 200 },
    { id: "u-026", name: "Veg Masala Cheese Grilled Sandwich", cat: "grilled", price: 200 },
    { id: "u-027", name: "Mushroom Cheese Grilled Sandwich", cat: "grilled", price: 210 },
    { id: "u-028", name: "Corn Cheese Grilled Sandwich", cat: "grilled", price: 210 },
    { id: "u-029", name: "Veg Mayo Masala Cheese Grilled Sandwich", cat: "grilled", price: 220 },
    { id: "u-030", name: "Chilli Paneer Cheese Grilled Sandwich", cat: "grilled", price: 220 },
    { id: "u-031", name: "Diwani Cheese Grilled Sandwich", cat: "grilled", price: 250 },
    { id: "u-032", name: "Smokey Charcoal Cheese Grilled Sandwich", cat: "grilled", price: 250 },
    { id: "u-033", name: "Tandoori Paneer Cheese Grilled Sandwich", cat: "grilled", price: 230 },
    { id: "u-034", name: "Veg Grilled Sandwich (without Cheese)", cat: "grilled", price: 180 },
    { id: "u-035", name: "Diet Grilled Sandwich", cat: "grilled", price: 180 },
    { id: "u-036", name: "Diet Paneer Grilled Sandwich", cat: "grilled", price: 210 },
    { id: "u-037", name: "Mini Veg Cheese Grilled Sandwich", cat: "grilled", price: 160 },
    { id: "u-038", name: "Mini Veg Mayo Cheese Grilled Sandwich", cat: "grilled", price: 170 },
    { id: "u-039", name: "Mini Chilli Cheese Grilled Sandwich", cat: "grilled", price: 170 },
    { id: "u-040", name: "Mini Veg Masala Cheese Grilled Sandwich", cat: "grilled", price: 160 },
    { id: "u-041", name: "Mini Mushroom Cheese Grilled Sandwich", cat: "grilled", price: 180 },
    { id: "u-042", name: "Mini Corn Cheese Grilled Sandwich", cat: "grilled", price: 180 },
    { id: "u-043", name: "Mini Veg Mayo Masala Cheese Grilled Sandwich", cat: "grilled", price: 190 },
    { id: "u-044", name: "Mini Chilli Paneer Cheese Grilled Sandwich", cat: "grilled", price: 180 },
    { id: "u-045", name: "Mini Diwani Cheese Grilled Sandwich", cat: "grilled", price: 220 },
    { id: "u-046", name: "Mini Smokey Charcoal Cheese Grilled Sandwich", cat: "grilled", price: 220 },
    { id: "u-047", name: "Mini Tandoori Paneer Cheese Grilled Sandwich", cat: "grilled", price: 200 },
    { id: "u-048", name: "Mini Veg Grilled Sandwich (without Cheese)", cat: "grilled", price: 150 },
    { id: "u-049", name: "Mini Diet Grilled Sandwich", cat: "grilled", price: 150 },
    { id: "u-050", name: "Mini Diet Paneer Grilled Sandwich", cat: "grilled", price: 180 },
    { id: "u-051", name: "Veg Cheese Pizza", cat: "pizza-panini", price: 180 },
    { id: "u-052", name: "Veg Paneer Cheese Pizza", cat: "pizza-panini", price: 210 },
    { id: "u-053", name: "Mushroom Cheese Pizza", cat: "pizza-panini", price: 210 },
    { id: "u-054", name: "Corn Cheese Pizza", cat: "pizza-panini", price: 210 },
    { id: "u-055", name: "Mushroom Paneer Cheese Pizza", cat: "pizza-panini", price: 230 },
    { id: "u-056", name: "Corn Paneer Cheese Pizza", cat: "pizza-panini", price: 230 },
    { id: "u-057", name: "Mayonnaise Paneer Cheese Pizza", cat: "pizza-panini", price: 230 },
    { id: "u-058", name: "Only Cheese Pizza", cat: "pizza-panini", price: 170 },
    { id: "u-059", name: "Only Paneer Cheese Pizza", cat: "pizza-panini", price: 190 },
    { id: "u-060", name: "Veg Cheese Panini", cat: "pizza-panini", price: 170 },
    { id: "u-061", name: "Mexican Cheese Panini", cat: "pizza-panini", price: 180 },
    { id: "u-062", name: "Corn Cheese Panini", cat: "pizza-panini", price: 180 },
    { id: "u-063", name: "Paneer Tikka Panini", cat: "pizza-panini", price: 200 },
    { id: "u-064", name: "Tandoori Paneer Panini", cat: "pizza-panini", price: 200 },
    { id: "u-065", name: "Mushroom Panini", cat: "pizza-panini", price: 200 },
    { id: "u-066", name: "Diwani Panini", cat: "pizza-panini", price: 220 },
    { id: "u-067", name: "Smokey Charcoal Panini", cat: "pizza-panini", price: 220 },
    { id: "u-068", name: "Pani Puri", cat: "snacks-chaat", price: 50 },
    { id: "u-069", name: "Sev Puri", cat: "snacks-chaat", price: 70 },
    { id: "u-070", name: "Bhel Puri", cat: "snacks-chaat", price: 70 },
    { id: "u-071", name: "Kachori Sev Puri", cat: "snacks-chaat", price: 80 },
    { id: "u-072", name: "Kachori Bhel Puri", cat: "snacks-chaat", price: 80 },
    { id: "u-073", name: "Dry Bhel Puri", cat: "snacks-chaat", price: 70 },
    { id: "u-074", name: "Dahi Bhel Puri", cat: "snacks-chaat", price: 80 },
    { id: "u-075", name: "Cheese Sev Puri", cat: "snacks-chaat", price: 100 },
    { id: "u-076", name: "Cheese Bhel Puri", cat: "snacks-chaat", price: 100 },
    { id: "u-077", name: "Ragada Masala Puri", cat: "snacks-chaat", price: 70 },
    { id: "u-078", name: "Dahi Ragada Puri", cat: "snacks-chaat", price: 80 },
    { id: "u-079", name: "Dahi Batata Puri", cat: "snacks-chaat", price: 80 },
    { id: "u-080", name: "Ragada Pattice", cat: "snacks-chaat", price: 80 },
    { id: "u-081", name: "Dahi Papdi Chaat", cat: "snacks-chaat", price: 90 },
    { id: "u-082", name: "Sukha Masala Puri", cat: "snacks-chaat", price: 60 },
    { id: "u-083", name: "Garlic Bread", cat: "snacks-chaat", price: 140 },
    { id: "u-084", name: "Cheese Garlic Bread", cat: "snacks-chaat", price: 160 },
    { id: "u-085", name: "Corn Cheese Garlic Bread", cat: "snacks-chaat", price: 170 },
    { id: "u-086", name: "Mushroom Cheese Garlic Bread", cat: "snacks-chaat", price: 180 },
    { id: "u-087", name: "Paneer Cheese Garlic Bread", cat: "snacks-chaat", price: 190 },
    { id: "u-088", name: "Pizza Style Garlic Bread", cat: "snacks-chaat", price: 190 },
    { id: "u-089", name: "Salted Fries", cat: "snacks-chaat", price: 150 },
    { id: "u-090", name: "Peri Peri Fries", cat: "snacks-chaat", price: 170, featured: true, img: "assets/dish-06.jpg" },
    { id: "u-091", name: "Chessy Fries", cat: "snacks-chaat", price: 250 },
    { id: "u-092", name: "Peri Peri Cheesey Fries", cat: "snacks-chaat", price: 200 },
    { id: "u-093", name: "Banana Fries (Jain)", cat: "snacks-chaat", price: 200 },
    { id: "u-094", name: "Plain Maggi", cat: "snacks-chaat", price: 70 },
    { id: "u-095", name: "Masala Maggi", cat: "snacks-chaat", price: 80 },
    { id: "u-096", name: "Schezwan Maggi", cat: "snacks-chaat", price: 100 },
    { id: "u-097", name: "Peri Peri Cheese Maggi", cat: "snacks-chaat", price: 120 },
    { id: "u-098", name: "Cheese Masala Maggi", cat: "snacks-chaat", price: 120 },
    { id: "u-099", name: "Aglio Olio Pasta", cat: "snacks-chaat", price: 190 },
    { id: "u-100", name: "Red Sauce Pasta", cat: "snacks-chaat", price: 200 },
    { id: "u-101", name: "White Sauce Pasta", cat: "snacks-chaat", price: 210 },
    { id: "u-102", name: "Pink Sauce Pasta", cat: "snacks-chaat", price: 230 },
    { id: "u-103", name: "Peri Peri Fries Pasta", cat: "snacks-chaat", price: 250 },
    { id: "u-104", name: "Jalapeno Nachos", cat: "snacks-chaat", price: 180 },
    { id: "u-105", name: "Peri Peri Nachos", cat: "snacks-chaat", price: 180 },
    { id: "u-106", name: "Cheese & Herbs Nachos", cat: "snacks-chaat", price: 200 },
    { id: "u-107", name: "Nutty Walnut Brownie", cat: "snacks-chaat", price: 120 },
    { id: "u-108", name: "Brownie With Ice Cream", cat: "snacks-chaat", price: 150 },
    { id: "u-109", name: "Molten Choco Lava Brownie", cat: "snacks-chaat", price: 120 },
    { id: "u-110", name: "Bun Maska", cat: "snacks-chaat", price: 50 },
    { id: "u-111", name: "Bun Maska Jam", cat: "snacks-chaat", price: 70 },
    { id: "u-112", name: "Nutella Bun", cat: "snacks-chaat", price: 80 },
    { id: "u-113", name: "Mint Mojito", cat: "drinks", price: 130 },
    { id: "u-114", name: "Watermelon Mojito", cat: "drinks", price: 130 },
    { id: "u-115", name: "Blue Curacao", cat: "drinks", price: 130 },
    { id: "u-116", name: "Kala Khata", cat: "drinks", price: 130 },
    { id: "u-117", name: "Chilli Guava", cat: "drinks", price: 130 },
    { id: "u-118", name: "Masala Lemonade", cat: "drinks", price: 130 },
    { id: "u-119", name: "Iced Lemon Tea", cat: "drinks", price: 130 },
    { id: "u-120", name: "Peach Lemon Tea", cat: "drinks", price: 130 },
    { id: "u-121", name: "Adrak Tea", cat: "drinks", price: 60 },
    { id: "u-122", name: "Elaichi Tea", cat: "drinks", price: 70 },
    { id: "u-123", name: "Black Tea", cat: "drinks", price: 50 },
    { id: "u-124", name: "Lemon Black Tea", cat: "drinks", price: 70 },
    { id: "u-125", name: "Lemon Black Tea (Honey Extra 10)", cat: "drinks", price: 80 },
    { id: "u-126", name: "Blue Tea", cat: "drinks", price: 70 },
    { id: "u-127", name: "Rose Tea", cat: "drinks", price: 70 },
    { id: "u-128", name: "Ukala", cat: "drinks", price: 70 },
    { id: "u-129", name: "Black Coffee", cat: "drinks", price: 60 },
    { id: "u-130", name: "Hot Coffee", cat: "drinks", price: 70 },
    { id: "u-131", name: "Hot Chocolate", cat: "drinks", price: 90 },
    { id: "u-132", name: "Mango Juice", cat: "drinks", price: 180 },
    { id: "u-133", name: "Kala Jamun Juice", cat: "drinks", price: 180 },
    { id: "u-134", name: "Mango Milkshake", cat: "drinks", price: 200 },
    { id: "u-135", name: "Strawberry Milkshake", cat: "drinks", price: 200 },
    { id: "u-136", name: "Sitafal Milkshake", cat: "drinks", price: 200 },
    { id: "u-137", name: "Chikoo Milkshake", cat: "drinks", price: 170 },
    { id: "u-138", name: "Chikoo Chocolate Milkshake", cat: "drinks", price: 190 },
    { id: "u-139", name: "Rose Milkshake", cat: "drinks", price: 170 },
    { id: "u-140", name: "Cold Coffee", cat: "drinks", price: 170, featured: true, img: "assets/dish-05.jpg" },
    { id: "u-141", name: "Chocolate Milkshake", cat: "drinks", price: 170 },
    { id: "u-142", name: "Oreo Milkshake", cat: "drinks", price: 170 },
    { id: "u-143", name: "Blueberry Boba", cat: "drinks", price: 230 },
    { id: "u-144", name: "Chocolate Boba", cat: "drinks", price: 230 },
    { id: "u-145", name: "Strawberry Boba", cat: "drinks", price: 230 }
  ]
};

const GALLERY_PHOTOS = Array.from({ length: 28 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  return { src: `assets/dish-${num}.jpg`, label: `Dish Photo #${idx + 1}` };
});

let selectedBranch = localStorage.getItem("gupta_branch") || "nerul";
if (!BRANCHES[selectedBranch]) selectedBranch = "nerul";
let cart = JSON.parse(localStorage.getItem("gupta_cart") || "{}");

function saveState() {
  localStorage.setItem("gupta_branch", selectedBranch);
  localStorage.setItem("gupta_cart", JSON.stringify(cart));
}

function getActiveMenu() {
  return MENUS_BY_GROUP[BRANCHES[selectedBranch].menuGroup] || [];
}

function findItemById(id) {
  for (const list of Object.values(MENUS_BY_GROUP)) {
    const found = list.find(item => item.id === id);
    if (found) return found;
  }
  return null;
}

function setBranch(branchKey) {
  if (!BRANCHES[branchKey]) return;
  const oldGroup = BRANCHES[selectedBranch].menuGroup;
  const newGroup = BRANCHES[branchKey].menuGroup;
  selectedBranch = branchKey;
  if (oldGroup !== newGroup) cart = {};
  saveState();
  updateBranchUI();
  if (typeof onBranchChanged === "function") onBranchChanged();
  updateCartBar();
}

function updateBranchUI() {
  document.querySelectorAll(".loc-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.branch === selectedBranch);
  });
  const branch = BRANCHES[selectedBranch];
  const label = document.getElementById("active-branch-label");
  if (label) {
    const modeText = branch.menuGroup === "ulwe" ? "Ulwe Menu" : "Nerul & Kharghar Menu";
    label.innerText = `Selected: ${branch.name} (${modeText})`;
  }
}

function updateQty(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  saveState();
  if (typeof renderCurrentPageMenu === "function") renderCurrentPageMenu();
  updateCartBar();
}

function createCardHTML(item) {
  const qty = cart[item.id] || 0;
  const actionHTML = qty === 0
    ? `<button class="add-btn" onclick="updateQty('${item.id}', 1)">+ ADD</button>`
    : `<div class="qty-box">
         <button onclick="updateQty('${item.id}', -1)">−</button>
         <span>${qty}</span>
         <button onclick="updateQty('${item.id}', 1)">+</button>
       </div>`;

  const imgHTML = item.img
    ? `<img class="dish-thumb" src="${item.img}" alt="${item.name}" loading="lazy" />`
    : "";

  return `
    <div class="card">
      <div class="card-top">
        ${imgHTML}
        <div>
          <h3><span class="veg-dot" title="Pure Veg"></span>${item.name}</h3>
          <p>Fresh at ${BRANCHES[selectedBranch].name}</p>
        </div>
      </div>
      <div class="card-footer">
        <span class="price">₹${item.price}</span>
        ${actionHTML}
      </div>
    </div>`;
}

function updateCartBar() {
  let count = 0, total = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const item = findItemById(id);
    if (item) { count += qty; total += item.price * qty; }
  }
  const bar = document.getElementById("cart-bar");
  if (!bar) return;
  if (count > 0) {
    bar.classList.add("visible");
    document.getElementById("cart-count").innerText = `${count} Item${count > 1 ? "s" : ""} • ${BRANCHES[selectedBranch].name}`;
    document.getElementById("cart-total").innerText = `₹${total}`;
  } else {
    bar.classList.remove("visible");
  }
}

function sendWhatsAppOrder() {
  const branch = BRANCHES[selectedBranch];
  const lines = [`*New Order — Gupta Sandwich (${branch.name} Outlet)*`, ""];
  let total = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const item = findItemById(id);
    if (item) {
      const sub = item.price * qty;
      total += sub;
      lines.push(`• ${qty}x ${item.name} — ₹${sub}`);
    }
  }
  lines.push("", `*Total Bill: ₹${total}*`, "Customer Name: ", "Delivery Address / Pickup: ");
  window.open(`https://wa.me/${branch.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
}

document.addEventListener("DOMContentLoaded", () => {
  updateBranchUI();
  updateCartBar();
});
