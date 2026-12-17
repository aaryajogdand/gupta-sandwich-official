const OUTLET_META = {
  Nerul: {
    label: "Nerul",
    menuGroup: "kharghar",
    pdfFile: "assets/menu-kharghar.pdf",
    menuNote: "Nerul & Kharghar Menu",
    phone: "919702942672",
    address: "Sector 20, Nerul, Navi Mumbai"
  },
  Kharghar: {
    label: "Kharghar",
    menuGroup: "kharghar",
    pdfFile: "assets/menu-kharghar.pdf",
    menuNote: "Nerul & Kharghar Menu",
    phone: "919702942672",
    address: "Sector 12, Kharghar, Navi Mumbai"
  },
  Ulwe: {
    label: "Ulwe",
    menuGroup: "ulwe",
    pdfFile: "assets/menu-ulwe.pdf",
    menuNote: "Ulwe Menu",
    phone: "919702942672",
    address: "Sector 19, Ulwe, Navi Mumbai"
  }
};

const MENUS_BY_GROUP = {
  kharghar: [
    {
      category: "Sandwiches",
      items: [
        { id: "nk-001", name: "Veg Toast Sandwich", price: 65 },
        { id: "nk-002", name: "Veg Sada Sandwich", price: 60 },
        { id: "nk-003", name: "Masala Toast Sandwich", price: 80 },
        { id: "nk-004", name: "Chocolate Toast Sandwich", price: 80 },
        { id: "nk-005", name: "Diet Toast Sandwich", price: 70 },
        { id: "nk-006", name: "Diet Paneer Toast Sandwich", price: 90 },
        { id: "nk-007", name: "Mayonnaise Toast Sandwich", price: 90 },
        { id: "nk-008", name: "Mayonnaise Cheese Toast Sandwich", price: 110 },
        { id: "nk-009", name: "Masala Cheese Toast Sandwich", price: 110 },
        { id: "nk-010", name: "Chilli Cheese Toast Sandwich", price: 110 },
        { id: "nk-011", name: "Open Chilli Cheese Toast Sandwich", price: 110 },
        { id: "nk-012", name: "Corn Toast Sandwich", price: 90 },
        { id: "nk-013", name: "Corn Cheese Toast Sandwich", price: 110 },
        { id: "nk-014", name: "Alu Butter Slice", price: 50 },
        { id: "nk-015", name: "Butter Bread Slice", price: 40 },
        { id: "nk-016", name: "Alu Chatni Toast Sandwich", price: 65 },
        { id: "nk-017", name: "Alu Chatni Cheese Toast Sandwich", price: 95 },
        { id: "nk-018", name: "Jam Butter Toast Sandwich", price: 60 },
        { id: "nk-019", name: "Jam Cheese Toast Sandwich", price: 80 },
        { id: "nk-020", name: "Only Cheese Butter Toast Sandwich", price: 90 },
        { id: "nk-021", name: "Veg Sada Cheese Sandwich", price: 80 },
        { id: "nk-022", name: "Veg Cheese Toast Sandwich", price: 85 }
      ]
    },
    {
      category: "Jumbo Grilled Sandwiches",
      items: [
        { id: "nk-023", name: "Veg Cheese Grilled Sandwich", price: 170 },
        { id: "nk-024", name: "Veg Mayo Cheese Grilled Sandwich", price: 180 },
        { id: "nk-025", name: "Chilli Cheese Grill Sandwich", price: 180 },
        { id: "nk-026", name: "Veg Masala Cheese Grilled Sandwich", price: 180 },
        { id: "nk-027", name: "Mushroom Cheese Grill Sandwich", price: 190 },
        { id: "nk-028", name: "Corn Cheese Grill Sandwich", price: 190 },
        { id: "nk-029", name: "Veg Mayo Masala Cheese Grill", price: 200 },
        { id: "nk-030", name: "Chilli Paneer Cheese Grill Sandwich", price: 200 },
        { id: "nk-031", name: "Diwani Cheese Grill Sandwich", price: 230 },
        { id: "nk-032", name: "Smokey Charcoal Cheese Grill", price: 230 },
        { id: "nk-033", name: "Tandoori Paneer Cheese Grill", price: 210 },
        { id: "nk-034", name: "Veg Grill (without Cheese)", price: 160 },
        { id: "nk-035", name: "Diet Grill Sandwich", price: 160 },
        { id: "nk-036", name: "Diet Paneer Grill Sandwich", price: 190 }
      ]
    },
    {
      category: "Mini Grilled Sandwiches",
      items: [
        { id: "nk-037", name: "Mini Veg Cheese Grilled Sandwich", price: 140 },
        { id: "nk-038", name: "Mini Veg Mayo Cheese Grilled Sand.", price: 150 },
        { id: "nk-039", name: "Mini Chilli Cheese Grill Sandwich", price: 150 },
        { id: "nk-040", name: "Mini Veg Masala Cheese Grilled Sand.", price: 150 },
        { id: "nk-041", name: "Mini Mushroom Cheese Grill Sand.", price: 160 },
        { id: "nk-042", name: "Mini Corn Cheese Grill Sandwich", price: 160 },
        { id: "nk-043", name: "Mini Veg Mayo Masala Cheese Grill", price: 170 },
        { id: "nk-044", name: "Mini Chilli Paneer Cheese Grill Sand.", price: 170 },
        { id: "nk-045", name: "Mini Diwani Cheese Grill Sandwich", price: 200 },
        { id: "nk-046", name: "Mini Smokey Charcoal Cheese Grill", price: 200 },
        { id: "nk-047", name: "Mini Tandoori Paneer Cheese Grill", price: 180 },
        { id: "nk-048", name: "Mini Veg Grill (without Cheese)", price: 130 },
        { id: "nk-049", name: "Mini Diet Grill Sandwich", price: 130 },
        { id: "nk-050", name: "Mini Diet Paneer Grill Sandwich", price: 160 }
      ]
    },
    {
      category: "Special Pizza",
      items: [
        { id: "nk-051", name: "Veg Cheese Pizza", price: 160 },
        { id: "nk-052", name: "Mediterranean Cheese Pizza", price: 190 },
        { id: "nk-053", name: "Veg Paneer Cheese Pizza", price: 190 },
        { id: "nk-054", name: "Mushroom Cheese Pizza", price: 190 },
        { id: "nk-055", name: "Corn Cheese Pizza", price: 190 },
        { id: "nk-056", name: "Mushroom Paneer Cheese Pizza", price: 210 },
        { id: "nk-057", name: "Corn Paneer Cheese Pizza", price: 210 },
        { id: "nk-058", name: "Mayonnaise Paneer Cheese Pizza", price: 210 },
        { id: "nk-059", name: "Only Cheese Pizza", price: 150 },
        { id: "nk-060", name: "Only Paneer Cheese Pizza", price: 170 }
      ]
    },
    {
      category: "Panini",
      items: [
        { id: "nk-061", name: "Veg Cheese Panini", price: 150 },
        { id: "nk-062", name: "Mexican Cheese Panini", price: 160 },
        { id: "nk-063", name: "Corn Cheese Panini", price: 160 },
        { id: "nk-064", name: "Paneer Tikka Panini", price: 180 },
        { id: "nk-065", name: "Tandoori Paneer Panini", price: 180 },
        { id: "nk-066", name: "Mushroom Panini", price: 180 },
        { id: "nk-067", name: "Diwani Panini", price: 200 },
        { id: "nk-068", name: "Smokey Charcoal Panini", price: 200 }
      ]
    },
    {
      category: "Add Ons",
      items: [
        { id: "nk-069", name: "Extra Cheese", price: 40 },
        { id: "nk-070", name: "Extra Mayonnaise", price: 40 },
        { id: "nk-071", name: "Extra Wafer", price: 40 },
        { id: "nk-072", name: "Wafer with Cheese", price: 80 },
        { id: "nk-073", name: "Melting Cheese", price: 80 }
      ]
    },
    {
      category: "Chaat",
      items: [
        { id: "nk-074", name: "Pani Puri", price: 45 },
        { id: "nk-075", name: "Sev Puri", price: 60 },
        { id: "nk-076", name: "Bhel Puri", price: 60 },
        { id: "nk-077", name: "Kachori Sev Puri", price: 70 },
        { id: "nk-078", name: "Kachori Bhel Puri", price: 70 },
        { id: "nk-079", name: "Dry Bhel Puri", price: 60 },
        { id: "nk-080", name: "Dahi Bhel Puri", price: 70 },
        { id: "nk-081", name: "Cheese Sev Puri", price: 80 },
        { id: "nk-082", name: "Cheese Bhel Puri", price: 80 },
        { id: "nk-083", name: "Ragada Masala Puri", price: 60 },
        { id: "nk-084", name: "Dahi Ragada Puri", price: 70 },
        { id: "nk-085", name: "Dahi Batata Puri", price: 70 },
        { id: "nk-086", name: "Ragada Pattice", price: 70 },
        { id: "nk-087", name: "Dahi Papdi Chaat", price: 80 },
        { id: "nk-088", name: "Sukha Masala Puri", price: 45 }
      ]
    },
    {
      category: "Garlic Bread",
      items: [
        { id: "nk-089", name: "Garlic Bread", price: 120 },
        { id: "nk-090", name: "Cheese Garlic Bread", price: 140 },
        { id: "nk-091", name: "Corn Cheese Garlic Bread", price: 150 },
        { id: "nk-092", name: "Mushroom Cheese Garlic Bread", price: 160 },
        { id: "nk-093", name: "Paneer Cheese Garlic Bread", price: 170 },
        { id: "nk-094", name: "Pizza Style Garlic Bread", price: 170 }
      ]
    },
    {
      category: "Mocktail",
      items: [
        { id: "nk-095", name: "Mint Mojito", price: 110 },
        { id: "nk-096", name: "Watermelon Mojito", price: 110 },
        { id: "nk-097", name: "Blue Curacao", price: 110 },
        { id: "nk-098", name: "Kala Khata", price: 110 },
        { id: "nk-099", name: "Chilli Guava", price: 110 },
        { id: "nk-100", name: "Masala Lemonade", price: 110 },
        { id: "nk-101", name: "Iced Lemon Tea", price: 110 },
        { id: "nk-102", name: "Peach Lemon Tea", price: 110 }
      ]
    },
    {
      category: "Juice",
      items: [
        { id: "nk-103", name: "Mosambi Juice", price: 110 },
        { id: "nk-104", name: "Orange Juice", price: 110 },
        { id: "nk-105", name: "Watermelon Juice", price: 110 },
        { id: "nk-106", name: "Pineapple Juice", price: 110 },
        { id: "nk-107", name: "Kiwi Juice", price: 170 },
        { id: "nk-108", name: "Mango Juice", price: 170 },
        { id: "nk-109", name: "Litchi Juice", price: 170 },
        { id: "nk-110", name: "Kala Jamun Juice", price: 170 },
        { id: "nk-111", name: "Strawberry Juice", price: 170 }
      ]
    },
    {
      category: "Milkshake",
      items: [
        { id: "nk-112", name: "Mango Milkshake", price: 180 },
        { id: "nk-113", name: "Strawberry Milkshake", price: 180 },
        { id: "nk-114", name: "Sitafal Milkshake", price: 180 },
        { id: "nk-115", name: "Chikoo Milkshake", price: 150 },
        { id: "nk-116", name: "Chikoo Chocolate Milkshake", price: 170 },
        { id: "nk-117", name: "Rose Milkshake", price: 150 },
        { id: "nk-118", name: "Cold Coffee", price: 150 },
        { id: "nk-119", name: "Chocolate Milkshake", price: 150 },
        { id: "nk-120", name: "Oreo Milkshake", price: 150 },
        { id: "nk-121", name: "Coconut Milkshake", price: 170 }
      ]
    },
    {
      category: "Popping Bobas",
      items: [
        { id: "nk-122", name: "Blueberry Boba", price: 210 },
        { id: "nk-123", name: "Chocolate Boba", price: 210 },
        { id: "nk-124", name: "Litchi Boba", price: 210 },
        { id: "nk-125", name: "Mango Boba", price: 210 },
        { id: "nk-126", name: "Kiwi Boba", price: 210 },
        { id: "nk-127", name: "Strawberry Boba", price: 210 },
        { id: "nk-128", name: "Peach Boba", price: 210 },
        { id: "nk-129", name: "Coffee Jelly Shake", price: 210 }
      ]
    },
    {
      category: "Falooda",
      items: [
        { id: "nk-130", name: "Rose Falooda", price: 190 },
        { id: "nk-131", name: "Mango Falooda", price: 220 },
        { id: "nk-132", name: "Strawberry Falooda", price: 220 }
      ]
    },
    {
      category: "Brownie",
      items: [
        { id: "nk-133", name: "Double Chocolate Brownie", price: 90 },
        { id: "nk-134", name: "Nutty Walnut Brownie", price: 90 },
        { id: "nk-135", name: "Molten Choco Lava Brownie", price: 90 }
      ]
    }
  ],

  ulwe: [
    {
      category: "Sandwiches",
      items: [
        { id: "ul-001", name: "Veg Toast Sandwich", price: 80 },
        { id: "ul-002", name: "Veg Sada Sandwich", price: 70 },
        { id: "ul-003", name: "Masala Toast Sandwich", price: 90 },
        { id: "ul-004", name: "Chocolate Toast Sandwich", price: 90 },
        { id: "ul-005", name: "Diet Toast Sandwich", price: 80 },
        { id: "ul-006", name: "Diet Paneer Toast Sandwich", price: 100 },
        { id: "ul-007", name: "Mayonnaise Toast Sandwich", price: 100 },
        { id: "ul-008", name: "Mayonnaise Cheese Toast Sandwich", price: 120 },
        { id: "ul-009", name: "Masala Cheese Toast Sandwich", price: 120 },
        { id: "ul-010", name: "Chilli Cheese Toast Sandwich", price: 120 },
        { id: "ul-011", name: "Open Chilli Cheese Toast Sandwich", price: 120 },
        { id: "ul-012", name: "Corn Toast Sandwich", price: 100 },
        { id: "ul-013", name: "Corn Cheese Toast Sandwich", price: 125 },
        { id: "ul-014", name: "Alu Butter Slice", price: 60 },
        { id: "ul-015", name: "Butter Bread Slice", price: 50 },
        { id: "ul-016", name: "Alu Chatni Toast Sandwich", price: 80 },
        { id: "ul-017", name: "Alu Chatni Cheese Toast Sandwich", price: 100 },
        { id: "ul-018", name: "Jam Butter Toast Sandwich", price: 70 },
        { id: "ul-019", name: "Jam Cheese Toast Sandwich", price: 90 },
        { id: "ul-020", name: "Only Cheese Butter Toast Sandwich", price: 100 },
        { id: "ul-021", name: "Veg Sada Cheese Sandwich", price: 90 },
        { id: "ul-022", name: "Veg Cheese Toast Sandwich", price: 100 }
      ]
    },
    {
      category: "Jumbo Grilled Sandwiches",
      items: [
        { id: "ul-023", name: "Veg Cheese Grilled Sandwich", price: 190 },
        { id: "ul-024", name: "Veg Mayo Cheese Grilled Sandwich", price: 200 },
        { id: "ul-025", name: "Chilli Cheese Grilled Sandwich", price: 200 },
        { id: "ul-026", name: "Veg Masala Cheese Grilled Sandwich", price: 200 },
        { id: "ul-027", name: "Mushroom Cheese Grilled Sandwich", price: 210 },
        { id: "ul-028", name: "Corn Cheese Grilled Sandwich", price: 210 },
        { id: "ul-029", name: "Veg Mayo Masala Cheese Grilled Sandwich", price: 220 },
        { id: "ul-030", name: "Chilli Paneer Cheese Grilled Sandwich", price: 220 },
        { id: "ul-031", name: "Diwani Cheese Grilled Sandwich", price: 250 },
        { id: "ul-032", name: "Smokey Charcoal Cheese Grilled Sandwich", price: 250 },
        { id: "ul-033", name: "Tandoori Paneer Cheese Grilled Sandwich", price: 230 },
        { id: "ul-034", name: "Veg Grilled Sandwich (without Cheese)", price: 180 },
        { id: "ul-035", name: "Diet Grilled Sandwich", price: 180 },
        { id: "ul-036", name: "Diet Paneer Grilled Sandwich", price: 210 }
      ]
    },
    {
      category: "Mini Grilled Sandwiches",
      items: [
        { id: "ul-037", name: "Mini Veg Cheese Grilled Sandwich", price: 160 },
        { id: "ul-038", name: "Mini Veg Mayo Cheese Grilled Sandwich", price: 170 },
        { id: "ul-039", name: "Mini Chilli Cheese Grilled Sandwich", price: 170 },
        { id: "ul-040", name: "Mini Veg Masala Cheese Grilled Sandwich", price: 160 },
        { id: "ul-041", name: "Mini Mushroom Cheese Grilled Sandwich", price: 180 },
        { id: "ul-042", name: "Mini Corn Cheese Grilled Sandwich", price: 180 },
        { id: "ul-043", name: "Mini Veg Mayo Masala Cheese Grilled Sandwich", price: 190 },
        { id: "ul-044", name: "Mini Chilli Paneer Cheese Grilled Sandwich", price: 180 },
        { id: "ul-045", name: "Mini Diwani Cheese Grilled Sandwich", price: 220 },
        { id: "ul-046", name: "Mini Smokey Charcoal Cheese Grilled Sandwich", price: 220 },
        { id: "ul-047", name: "Mini Tandoori Paneer Cheese Grilled Sandwich", price: 200 },
        { id: "ul-048", name: "Mini Veg Grilled Sandwich (without Cheese)", price: 150 },
        { id: "ul-049", name: "Mini Diet Grilled Sandwich", price: 150 },
        { id: "ul-050", name: "Mini Diet Paneer Grilled Sandwich", price: 180 }
      ]
    },
    {
      category: "Pizzas",
      items: [
        { id: "ul-051", name: "Veg Cheese Pizza", price: 180 },
        { id: "ul-052", name: "Veg Paneer Cheese Pizza", price: 210 },
        { id: "ul-053", name: "Mushroom Cheese Pizza", price: 210 },
        { id: "ul-054", name: "Corn Cheese Pizza", price: 210 },
        { id: "ul-055", name: "Mushroom Paneer Cheese Pizza", price: 230 },
        { id: "ul-056", name: "Corn Paneer Cheese Pizza", price: 230 },
        { id: "ul-057", name: "Mayonnaise Paneer Cheese Pizza", price: 230 },
        { id: "ul-058", name: "Only Cheese Pizza", price: 170 },
        { id: "ul-059", name: "Only Paneer Cheese Pizza", price: 190 }
      ]
    },
    {
      category: "Multigrain Panini",
      items: [
        { id: "ul-060", name: "Veg Cheese Panini", price: 170 },
        { id: "ul-061", name: "Mexican Cheese Panini", price: 180 },
        { id: "ul-062", name: "Corn Cheese Panini", price: 180 },
        { id: "ul-063", name: "Paneer Tikka Panini", price: 200 },
        { id: "ul-064", name: "Tandoori Paneer Panini", price: 200 },
        { id: "ul-065", name: "Mushroom Panini", price: 200 },
        { id: "ul-066", name: "Diwani Panini", price: 220 },
        { id: "ul-067", name: "Smokey Charcoal Panini", price: 220 }
      ]
    },
    {
      category: "Chaat",
      items: [
        { id: "ul-068", name: "Pani Puri", price: 50 },
        { id: "ul-069", name: "Sev Puri", price: 70 },
        { id: "ul-070", name: "Bhel Puri", price: 70 },
        { id: "ul-071", name: "Kachori Sev Puri", price: 80 },
        { id: "ul-072", name: "Kachori Bhel Puri", price: 80 },
        { id: "ul-073", name: "Dry Bhel Puri", price: 70 },
        { id: "ul-074", name: "Dahi Bhel Puri", price: 80 },
        { id: "ul-075", name: "Cheese Sev Puri", price: 100 },
        { id: "ul-076", name: "Cheese Bhel Puri", price: 100 },
        { id: "ul-077", name: "Ragada Masala Puri", price: 70 },
        { id: "ul-078", name: "Dahi Ragada Puri", price: 80 },
        { id: "ul-079", name: "Dahi Batata Puri", price: 80 },
        { id: "ul-080", name: "Ragada Pattice", price: 80 },
        { id: "ul-081", name: "Dahi Papdi Chaat", price: 90 },
        { id: "ul-082", name: "Sukha Masala Puri", price: 60 }
      ]
    },
    {
      category: "Garlic Bread",
      items: [
        { id: "ul-083", name: "Garlic Bread", price: 140 },
        { id: "ul-084", name: "Cheese Garlic Bread", price: 160 },
        { id: "ul-085", name: "Corn Cheese Garlic Bread", price: 170 },
        { id: "ul-086", name: "Mushroom Cheese Garlic Bread", price: 180 },
        { id: "ul-087", name: "Paneer Cheese Garlic Bread", price: 190 },
        { id: "ul-088", name: "Pizza Style Garlic Bread", price: 190 }
      ]
    },
    {
      category: "Fries",
      items: [
        { id: "ul-089", name: "Salted Fries", price: 150 },
        { id: "ul-090", name: "Peri Peri Fries", price: 170 },
        { id: "ul-091", name: "Chessy Fries", price: 250 },
        { id: "ul-092", name: "Peri Peri Cheesey Fries", price: 200 },
        { id: "ul-093", name: "Banana Fries (jain)", price: 200 }
      ]
    },
    {
      category: "Maggie",
      items: [
        { id: "ul-094", name: "Plain Maggi", price: 70 },
        { id: "ul-095", name: "Masala Maggi", price: 80 },
        { id: "ul-096", name: "Schewzan Maggi", price: 100 },
        { id: "ul-097", name: "Peri Peri Cheese Maggi", price: 120 },
        { id: "ul-098", name: "Cheese Masala Maggi", price: 120 }
      ]
    },
    {
      category: "Penne Pasta",
      items: [
        { id: "ul-099", name: "Aglio Olio Pasta", price: 190 },
        { id: "ul-100", name: "Red Sauce Pasta", price: 200 },
        { id: "ul-101", name: "White Sauce Pasta", price: 210 },
        { id: "ul-102", name: "Pink Sauce Pasta", price: 230 },
        { id: "ul-103", name: "Peri Peri Fries Pasta", price: 250 }
      ]
    },
    {
      category: "Nachos",
      items: [
        { id: "ul-104", name: "Jalapeno Nachos", price: 180 },
        { id: "ul-105", name: "Peri Peri Nachos", price: 180 },
        { id: "ul-106", name: "Cheese & Herbs Nachos", price: 200 }
      ]
    },
    {
      category: "Brownie",
      items: [
        { id: "ul-107", name: "Nutty Walnut Brownie", price: 120 },
        { id: "ul-108", name: "Brownie With Ice Cream", price: 150 },
        { id: "ul-109", name: "Molten Choco Lava Brownie", price: 120 }
      ]
    },
    {
      category: "Buns",
      items: [
        { id: "ul-110", name: "Bun Maska", price: 50 },
        { id: "ul-111", name: "Bun Maska Jam", price: 70 },
        { id: "ul-112", name: "Nutella Bun", price: 80 }
      ]
    },
    {
      category: "Mocktails",
      items: [
        { id: "ul-113", name: "Mint Mojito", price: 130 },
        { id: "ul-114", name: "Watermelon Mojito", price: 130 },
        { id: "ul-115", name: "Blue Curacao", price: 130 },
        { id: "ul-116", name: "Kala Khata", price: 130 },
        { id: "ul-117", name: "Chilli Guava", price: 130 },
        { id: "ul-118", name: "Masala Lemonade", price: 130 },
        { id: "ul-119", name: "Iced Lemon Tea", price: 130 },
        { id: "ul-120", name: "Peach Lemon Tea", price: 130 }
      ]
    },
    {
      category: "Hot Beverages",
      items: [
        { id: "ul-121", name: "Adrak Tea", price: 60 },
        { id: "ul-122", name: "Elaichi Tea", price: 70 },
        { id: "ul-123", name: "Black Tea", price: 50 },
        { id: "ul-124", name: "Lemon Black Tea", price: 70 },
        { id: "ul-125", name: "Lemon Black Tea (with Honey Extra)", price: 10 },
        { id: "ul-126", name: "Blue Tea", price: 70 },
        { id: "ul-127", name: "Rose Tea", price: 70 },
        { id: "ul-128", name: "Ukala", price: 70 },
        { id: "ul-129", name: "Black Coffee", price: 60 },
        { id: "ul-130", name: "Hot Coffee", price: 70 },
        { id: "ul-131", name: "Hot Chocolate", price: 90 }
      ]
    },
    {
      category: "Juice and Shakes",
      items: [
        { id: "ul-132", name: "Mango Juice", price: 180 },
        { id: "ul-133", name: "Kala Jamun Juice", price: 180 },
        { id: "ul-134", name: "Mango Milkshake", price: 200 },
        { id: "ul-135", name: "Strawberry Milkshake", price: 200 },
        { id: "ul-136", name: "Sitafal Milkshake", price: 200 },
        { id: "ul-137", name: "Chikoo Milkshake", price: 170 },
        { id: "ul-138", name: "Chikoo Chocolate Milkshake", price: 190 },
        { id: "ul-139", name: "Rose Milkshake", price: 170 },
        { id: "ul-140", name: "Cold Coffee", price: 170 },
        { id: "ul-141", name: "Chocolate Milkshake", price: 170 },
        { id: "ul-142", name: "Oreo Milkshake", price: 170 }
      ]
    },
    {
      category: "Popping Bobas",
      items: [
        { id: "ul-143", name: "Blueberry Boba", price: 230 },
        { id: "ul-144", name: "Chocolate Boba", price: 230 },
        { id: "ul-145", name: "Strawberry Boba", price: 230 }
      ]
    }
  ]
};

const STORAGE_LOCATION_KEY = "gupta_selected_location";
const STORAGE_CART_KEY = "gupta_cart_by_location";

function getSelectedLocation() {
  const saved = localStorage.getItem(STORAGE_LOCATION_KEY);
  return OUTLET_META[saved] ? saved : "Nerul";
}

function setSelectedLocation(loc) {
  if (!OUTLET_META[loc]) return;
  localStorage.setItem(STORAGE_LOCATION_KEY, loc);
  syncLocationUI();
}

function getAllCarts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_CART_KEY) || "{}");
  } catch {
    return {};
  }
}

function getLocationCart(loc = getSelectedLocation()) {
  const all = getAllCarts();
  return all[loc] || {};
}

function updateItemQty(itemId, delta, loc = getSelectedLocation()) {
  const all = getAllCarts();
  if (!all[loc]) all[loc] = {};
  const nextQty = (all[loc][itemId] || 0) + delta;
  if (nextQty <= 0) {
    delete all[loc][itemId];
  } else {
    all[loc][itemId] = nextQty;
  }
  localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(all));
  renderMenuItems();
  updateOrderSummaryBar();
}

function findItemById(groupKey, itemId) {
  const cats = MENUS_BY_GROUP[groupKey] || [];
  for (const cat of cats) {
    const found = cat.items.find((it) => it.id === itemId);
    if (found) return found;
  }
  return null;
}

function getCartBreakdown(loc = getSelectedLocation()) {
  const meta = OUTLET_META[loc];
  const cart = getLocationCart(loc);
  const items = [];
  let totalCount = 0;
  let totalAmount = 0;

  Object.entries(cart).forEach(([id, qty]) => {
    const dish = findItemById(meta.menuGroup, id);
    if (dish && qty > 0) {
      const subtotal = dish.price * qty;
      items.push({ id: dish.id, name: dish.name, price: dish.price, qty, subtotal });
      totalCount += qty;
      totalAmount += subtotal;
    }
  });

  return { location: loc, meta, items, totalCount, totalAmount };
}

function renderMenuItems() {
  const container = document.getElementById("menu-items-container");
  if (!container) return;

  const loc = getSelectedLocation();
  const meta = OUTLET_META[loc];
  const cart = getLocationCart(loc);
  const categories = MENUS_BY_GROUP[meta.menuGroup] || [];

  container.innerHTML = "";

  categories.forEach((cat) => {
    const block = document.createElement("div");
    block.className = "menu-section-block";

    const heading = document.createElement("h3");
    heading.className = "menu-category-heading";
    heading.textContent = cat.category;
    block.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "dish-price-grid";

    cat.items.forEach((dish) => {
      const qty = cart[dish.id] || 0;
      const card = document.createElement("div");
      card.className = "dish-price-card";
      card.innerHTML = `
        <div class="dish-info">
          <div class="veg-dish-name">
            <span class="veg-dot" aria-hidden="true"></span>
            <span>${dish.name}</span>
          </div>
          <div class="dish-price-tag">₹${dish.price}</div>
        </div>
        <div class="qty-stepper" aria-label="Quantity for ${dish.name}">
          <button type="button" class="qty-btn" onclick="updateItemQty('${dish.id}', -1)" aria-label="Decrease ${dish.name}">−</button>
          <span class="qty-count">${qty}</span>
          <button type="button" class="qty-btn plus" onclick="updateItemQty('${dish.id}', 1)" aria-label="Increase ${dish.name}">+</button>
        </div>
      `;
      grid.appendChild(card);
    });

    block.appendChild(grid);
    container.appendChild(block);
  });
}

function syncPdfViewer() {
  const loc = getSelectedLocation();
  const meta = OUTLET_META[loc];

  const iframe = document.getElementById("menu-pdf-frame");
  const openLink = document.getElementById("open-pdf-direct");
  const label = document.getElementById("active-pdf-outlet");

  if (iframe) iframe.src = meta.pdfFile;
  if (openLink) openLink.href = meta.pdfFile;
  if (label) label.textContent = `${meta.label} (${meta.menuNote})`;
}

function updateOrderSummaryBar() {
  const barText = document.getElementById("bar-order-summary");
  const loc = getSelectedLocation();
  const meta = OUTLET_META[loc];
  const { totalCount, totalAmount } = getCartBreakdown(loc);

  if (barText) {
    barText.innerHTML = `<strong>${meta.label}</strong> • ${totalCount} item${totalCount === 1 ? "" : "s"} • <strong>₹${totalAmount}</strong>`;
  }
}

function buildWhatsAppMessage({ loc, customerName = "", customerAddress = "", paymentNote = "" }) {
  const meta = OUTLET_META[loc];
  const { items, totalAmount } = getCartBreakdown(loc);

  const lines = [`*New Order — Gupta Sandwich (${meta.label} Outlet)*`, ""];

  if (items.length > 0) {
    items.forEach((it) => {
      lines.push(`• ${it.qty}x ${it.name} — ₹${it.subtotal}`);
    });
    lines.push("", `*Total Bill: ₹${totalAmount}*`);
  } else {
    lines.push("• (No items selected yet — please confirm items)");
  }

  if (paymentNote) lines.push(`Payment Mode: ${paymentNote}`);
  lines.push(`Customer Name: ${customerName}`);
  lines.push(`Delivery Address / Pickup: ${customerAddress}`);

  return lines.join("\n");
}

function sendWhatsAppOrder(customOptions = {}) {
  const loc = customOptions.loc || getSelectedLocation();
  const meta = OUTLET_META[loc];
  const message = buildWhatsAppMessage({ ...customOptions, loc });
  const url = `https://wa.me/${meta.phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function syncLocationUI() {
  const loc = getSelectedLocation();

  document.querySelectorAll("[data-select-location]").forEach((btn) => {
    const isCurrent = btn.getAttribute("data-select-location") === loc;
    btn.classList.toggle("active", isCurrent);
    btn.setAttribute("aria-pressed", String(isCurrent));
  });

  const activeLocSpan = document.getElementById("current-location-label");
  if (activeLocSpan) activeLocSpan.textContent = loc;

  renderMenuItems();
  syncPdfViewer();
  updateOrderSummaryBar();
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-select-location]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setSelectedLocation(btn.getAttribute("data-select-location"));
    });
  });
  syncLocationUI();
});
```[cite: 8, 10, 11, 12]

Paste this into `app.js` on GitHub and click **Commit changes**—every dish, price, and `+` / `−` quantity button will update live on `menu.html` and `contact.html`[cite: 8, 10, 11, 12].
