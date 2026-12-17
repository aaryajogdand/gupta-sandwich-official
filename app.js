(function () {
  const OUTLET_META = {
    Nerul: {
      label: "Nerul",
      menuGroup: "kharghar",
      pdfFile: "assets/menu-kharghar.pdf",
      menuNote: "Nerul & Kharghar Menu",
      phone: "9920294267",
      phones: ["9920294267", "7738602425"]
    },
    Kharghar: {
      label: "Kharghar",
      menuGroup: "kharghar",
      pdfFile: "assets/menu-kharghar.pdf",
      menuNote: "Nerul & Kharghar Menu",
      phone: "9702942672",
      phones: ["9702942672"]
    },
    Ulwe: {
      label: "Ulwe",
      menuGroup: "ulwe",
      pdfFile: "assets/menu-ulwe.pdf",
      menuNote: "Ulwe Menu",
      phone: "9136464267",
      phones: ["9136464267", "9136464268"]
    }
  };

  // Maps normalized dish name -> dish number(s) from the 28-dish sheet
  const DISH_PHOTO_NUMBERS = {
    "chilli cheese toast sandwich": ["01"],
    "masala toast sandwich": ["02"],
    "diet mint grill sandwich": ["03"],
    "alu butter slice": ["04"],
    "panini": ["05"],
    "veg cheese panini": ["05"],
    "multigrain panini": ["05"],
    "mushroom cheese garlic bread": ["06"],
    "paneer cheese garlic bread": ["07"],
    "watermelon juice": ["08"],
    "pineapple juice": ["09"],
    "mango juice": ["10"],
    "veg cheese pizza": ["11"],
    "corn cheese garlic bread": ["12"],
    "mint mojito": ["13"],
    "blue curacao": ["14"],
    "bhel puri": ["15", "28"],
    "veg mayo cheese grill sandwich": ["16"],
    "veg mayo cheese grilled sandwich": ["16"],
    "tandoori paneer cheese grill sandwich": ["17", "22"],
    "tandoori paneer cheese grill": ["17", "22"],
    "ragada masala puri": ["18"],
    "pani puri": ["19"],
    "dahi batata puri": ["20"],
    "veg masala cheese grill sandwich": ["21"],
    "veg masala cheese grilled sandwich": ["21"],
    "veg cheese grill sandwich": ["23"],
    "veg cheese grilled sandwich": ["23"],
    "diwani cheese grill sandwich": ["24"],
    "diwani cheese grilled sandwich": ["24"],
    "jam toast sandwich": ["25"],
    "jam cheese toast sandwich": ["25"],
    "jam butter toast sandwich": ["25"],
    "chocolate toast sandwich": ["26"],
    "veg toast sandwich": ["27"],
    "sev puri": ["28"]
  };

  function normalizeName(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function getDishNums(dishName) {
    return DISH_PHOTO_NUMBERS[normalizeName(dishName)] || [];
  }

  function getDishImage(dishName) {
    const nums = getDishNums(dishName);
    if (!nums.length) return "";
    return `assets/dish-${nums[0]}.jpg`;
  }

  function getDishTagText(dishName) {
    const nums = getDishNums(dishName);
    if (!nums.length) return "";
    return nums.map((n) => `Dish #${n}`).join(" • ");
  }

  const MENUS_BY_GROUP = {
    kharghar: [
      {
        category: "Sandwiches",
        items: [
          ["nk-001", "Veg Toast Sandwich", 65],
          ["nk-002", "Veg Sada Sandwich", 60],
          ["nk-003", "Masala Toast Sandwich", 80],
          ["nk-004", "Chocolate Toast Sandwich", 80],
          ["nk-005", "Diet Toast Sandwich", 70],
          ["nk-006", "Diet Paneer Toast Sandwich", 90],
          ["nk-007", "Mayonnaise Toast Sandwich", 90],
          ["nk-008", "Mayonnaise Cheese Toast Sandwich", 110],
          ["nk-009", "Masala Cheese Toast Sandwich", 110],
          ["nk-010", "Chilli Cheese Toast Sandwich", 110],
          ["nk-011", "Open Chilli Cheese Toast Sandwich", 110],
          ["nk-012", "Corn Toast Sandwich", 90],
          ["nk-013", "Corn Cheese Toast Sandwich", 110],
          ["nk-014", "Alu Butter Slice", 50],
          ["nk-015", "Butter Bread Slice", 40],
          ["nk-016", "Alu Chatni Toast Sandwich", 65],
          ["nk-017", "Alu Chatni Cheese Toast Sandwich", 95],
          ["nk-018", "Jam Butter Toast Sandwich", 60],
          ["nk-019", "Jam Cheese Toast Sandwich", 80],
          ["nk-020", "Only Cheese Butter Toast Sandwich", 90],
          ["nk-021", "Veg Sada Cheese Sandwich", 80],
          ["nk-022", "Veg Cheese Toast Sandwich", 85]
        ]
      },
      {
        category: "Jumbo Grilled Sandwiches",
        items: [
          ["nk-023", "Veg Cheese Grilled Sandwich", 170],
          ["nk-024", "Veg Mayo Cheese Grilled Sandwich", 180],
          ["nk-025", "Chilli Cheese Grill Sandwich", 180],
          ["nk-026", "Veg Masala Cheese Grilled Sandwich", 180],
          ["nk-027", "Mushroom Cheese Grill Sandwich", 190],
          ["nk-028", "Corn Cheese Grill Sandwich", 190],
          ["nk-029", "Veg Mayo Masala Cheese Grill", 200],
          ["nk-030", "Chilli Paneer Cheese Grill Sandwich", 200],
          ["nk-031", "Diwani Cheese Grill Sandwich", 230],
          ["nk-032", "Smokey Charcoal Cheese Grill", 230],
          ["nk-033", "Tandoori Paneer Cheese Grill", 210],
          ["nk-034", "Veg Grill (without Cheese)", 160],
          ["nk-035", "Diet Grill Sandwich", 160],
          ["nk-036", "Diet Paneer Grill Sandwich", 190]
        ]
      },
      {
        category: "Mini Grilled Sandwiches",
        items: [
          ["nk-037", "Mini Veg Cheese Grilled Sandwich", 140],
          ["nk-038", "Mini Veg Mayo Cheese Grilled Sand.", 150],
          ["nk-039", "Mini Chilli Cheese Grill Sandwich", 150],
          ["nk-040", "Mini Veg Masala Cheese Grilled Sand.", 150],
          ["nk-041", "Mini Mushroom Cheese Grill Sand.", 160],
          ["nk-042", "Mini Corn Cheese Grill Sandwich", 160],
          ["nk-043", "Mini Veg Mayo Masala Cheese Grill", 170],
          ["nk-044", "Mini Chilli Paneer Cheese Grill Sand.", 170],
          ["nk-045", "Mini Diwani Cheese Grill Sandwich", 200],
          ["nk-046", "Mini Smokey Charcoal Cheese Grill", 200],
          ["nk-047", "Mini Tandoori Paneer Cheese Grill", 180],
          ["nk-048", "Mini Veg Grill (without Cheese)", 130],
          ["nk-049", "Mini Diet Grill Sandwich", 130],
          ["nk-050", "Mini Diet Paneer Grill Sandwich", 160]
        ]
      },
      {
        category: "Special Pizza",
        items: [
          ["nk-051", "Veg Cheese Pizza", 160],
          ["nk-052", "Mediterranean Cheese Pizza", 190],
          ["nk-053", "Veg Paneer Cheese Pizza", 190],
          ["nk-054", "Mushroom Cheese Pizza", 190],
          ["nk-055", "Corn Cheese Pizza", 190],
          ["nk-056", "Mushroom Paneer Cheese Pizza", 210],
          ["nk-057", "Corn Paneer Cheese Pizza", 210],
          ["nk-058", "Mayonnaise Paneer Cheese Pizza", 210],
          ["nk-059", "Only Cheese Pizza", 150],
          ["nk-060", "Only Paneer Cheese Pizza", 170]
        ]
      },
      {
        category: "Panini",
        items: [
          ["nk-061", "Veg Cheese Panini", 150],
          ["nk-062", "Mexican Cheese Panini", 160],
          ["nk-063", "Corn Cheese Panini", 160],
          ["nk-064", "Paneer Tikka Panini", 180],
          ["nk-065", "Tandoori Paneer Panini", 180],
          ["nk-066", "Mushroom Panini", 180],
          ["nk-067", "Diwani Panini", 200],
          ["nk-068", "Smokey Charcoal Panini", 200]
        ]
      },
      {
        category: "Add Ons",
        items: [
          ["nk-069", "Extra Cheese", 40],
          ["nk-070", "Extra Mayonnaise", 40],
          ["nk-071", "Extra Wafer", 40],
          ["nk-072", "Wafer with Cheese", 80],
          ["nk-073", "Melting Cheese", 80]
        ]
      },
      {
        category: "Chaat",
        items: [
          ["nk-074", "Pani Puri", 45],
          ["nk-075", "Sev Puri", 60],
          ["nk-076", "Bhel Puri", 60],
          ["nk-077", "Kachori Sev Puri", 70],
          ["nk-078", "Kachori Bhel Puri", 70],
          ["nk-079", "Dry Bhel Puri", 60],
          ["nk-080", "Dahi Bhel Puri", 70],
          ["nk-081", "Cheese Sev Puri", 80],
          ["nk-082", "Cheese Bhel Puri", 80],
          ["nk-083", "Ragada Masala Puri", 60],
          ["nk-084", "Dahi Ragada Puri", 70],
          ["nk-085", "Dahi Batata Puri", 70],
          ["nk-086", "Ragada Pattice", 70],
          ["nk-087", "Dahi Papdi Chaat", 80],
          ["nk-088", "Sukha Masala Puri", 45]
        ]
      },
      {
        category: "Garlic Bread",
        items: [
          ["nk-089", "Garlic Bread", 120],
          ["nk-090", "Cheese Garlic Bread", 140],
          ["nk-091", "Corn Cheese Garlic Bread", 150],
          ["nk-092", "Mushroom Cheese Garlic Bread", 160],
          ["nk-093", "Paneer Cheese Garlic Bread", 170],
          ["nk-094", "Pizza Style Garlic Bread", 170]
        ]
      },
      {
        category: "Mocktail",
        items: [
          ["nk-095", "Mint Mojito", 110],
          ["nk-096", "Watermelon Mojito", 110],
          ["nk-097", "Blue Curacao", 110],
          ["nk-098", "Kala Khata", 110],
          ["nk-099", "Chilli Guava", 110],
          ["nk-100", "Masala Lemonade", 110],
          ["nk-101", "Iced Lemon Tea", 110],
          ["nk-102", "Peach Lemon Tea", 110]
        ]
      },
      {
        category: "Juice",
        items: [
          ["nk-103", "Mosambi Juice", 110],
          ["nk-104", "Orange Juice", 110],
          ["nk-105", "Watermelon Juice", 110],
          ["nk-106", "Pineapple Juice", 110],
          ["nk-107", "Kiwi Juice", 170],
          ["nk-108", "Mango Juice", 170],
          ["nk-109", "Litchi Juice", 170],
          ["nk-110", "Kala Jamun Juice", 170],
          ["nk-111", "Strawberry Juice", 170]
        ]
      },
      {
        category: "Milkshake",
        items: [
          ["nk-112", "Mango Milkshake", 180],
          ["nk-113", "Strawberry Milkshake", 180],
          ["nk-114", "Sitafal Milkshake", 180],
          ["nk-115", "Chikoo Milkshake", 150],
          ["nk-116", "Chikoo Chocolate Milkshake", 170],
          ["nk-117", "Rose Milkshake", 150],
          ["nk-118", "Cold Coffee", 150],
          ["nk-119", "Chocolate Milkshake", 150],
          ["nk-120", "Oreo Milkshake", 150],
          ["nk-121", "Coconut Milkshake", 170]
        ]
      },
      {
        category: "Popping Bobas",
        items: [
          ["nk-122", "Blueberry Boba", 210],
          ["nk-123", "Chocolate Boba", 210],
          ["nk-124", "Litchi Boba", 210],
          ["nk-125", "Mango Boba", 210],
          ["nk-126", "Kiwi Boba", 210],
          ["nk-127", "Strawberry Boba", 210],
          ["nk-128", "Peach Boba", 210],
          ["nk-129", "Coffee Jelly Shake", 210]
        ]
      },
      {
        category: "Falooda",
        items: [
          ["nk-130", "Rose Falooda", 190],
          ["nk-131", "Mango Falooda", 220],
          ["nk-132", "Strawberry Falooda", 220]
        ]
      },
      {
        category: "Brownie",
        items: [
          ["nk-133", "Double Chocolate Brownie", 90],
          ["nk-134", "Nutty Walnut Brownie", 90],
          ["nk-135", "Molten Choco Lava Brownie", 90]
        ]
      }
    ],
    ulwe: [
      {
        category: "Sandwiches",
        items: [
          ["ul-001", "Veg Toast Sandwich", 80],
          ["ul-002", "Veg Sada Sandwich", 70],
          ["ul-003", "Masala Toast Sandwich", 90],
          ["ul-004", "Chocolate Toast Sandwich", 90],
          ["ul-005", "Diet Toast Sandwich", 80],
          ["ul-006", "Diet Paneer Toast Sandwich", 100],
          ["ul-007", "Mayonnaise Toast Sandwich", 100],
          ["ul-008", "Mayonnaise Cheese Toast Sandwich", 120],
          ["ul-009", "Masala Cheese Toast Sandwich", 120],
          ["ul-010", "Chilli Cheese Toast Sandwich", 120],
          ["ul-011", "Open Chilli Cheese Toast Sandwich", 120],
          ["ul-012", "Corn Toast Sandwich", 100],
          ["ul-013", "Corn Cheese Toast Sandwich", 125],
          ["ul-014", "Alu Butter Slice", 60],
          ["ul-015", "Butter Bread Slice", 50],
          ["ul-016", "Alu Chatni Toast Sandwich", 80],
          ["ul-017", "Alu Chatni Cheese Toast Sandwich", 100],
          ["ul-018", "Jam Butter Toast Sandwich", 70],
          ["ul-019", "Jam Cheese Toast Sandwich", 90],
          ["ul-020", "Only Cheese Butter Toast Sandwich", 100],
          ["ul-021", "Veg Sada Cheese Sandwich", 90],
          ["ul-022", "Veg Cheese Toast Sandwich", 100]
        ]
      },
      {
        category: "Jumbo Grilled Sandwiches",
        items: [
          ["ul-023", "Veg Cheese Grilled Sandwich", 190],
          ["ul-024", "Veg Mayo Cheese Grilled Sandwich", 200],
          ["ul-025", "Chilli Cheese Grilled Sandwich", 200],
          ["ul-026", "Veg Masala Cheese Grilled Sandwich", 200],
          ["ul-027", "Mushroom Cheese Grilled Sandwich", 210],
          ["ul-028", "Corn Cheese Grilled Sandwich", 210],
          ["ul-029", "Veg Mayo Masala Cheese Grilled Sandwich", 220],
          ["ul-030", "Chilli Paneer Cheese Grilled Sandwich", 220],
          ["ul-031", "Diwani Cheese Grilled Sandwich", 250],
          ["ul-032", "Smokey Charcoal Cheese Grilled Sandwich", 250],
          ["ul-033", "Tandoori Paneer Cheese Grilled Sandwich", 230],
          ["ul-034", "Veg Grilled Sandwich (without Cheese)", 180],
          ["ul-035", "Diet Grilled Sandwich", 180],
          ["ul-036", "Diet Paneer Grilled Sandwich", 210]
        ]
      },
      {
        category: "Mini Grilled Sandwiches",
        items: [
          ["ul-037", "Mini Veg Cheese Grilled Sandwich", 160],
          ["ul-038", "Mini Veg Mayo Cheese Grilled Sandwich", 170],
          ["ul-039", "Mini Chilli Cheese Grilled Sandwich", 170],
          ["ul-040", "Mini Veg Masala Cheese Grilled Sandwich", 160],
          ["ul-041", "Mini Mushroom Cheese Grilled Sandwich", 180],
          ["ul-042", "Mini Corn Cheese Grilled Sandwich", 180],
          ["ul-043", "Mini Veg Mayo Masala Cheese Grilled Sandwich", 190],
          ["ul-044", "Mini Chilli Paneer Cheese Grilled Sandwich", 180],
          ["ul-045", "Mini Diwani Cheese Grilled Sandwich", 220],
          ["ul-046", "Mini Smokey Charcoal Cheese Grilled Sandwich", 220],
          ["ul-047", "Mini Tandoori Paneer Cheese Grilled Sandwich", 200],
          ["ul-048", "Mini Veg Grilled Sandwich (without Cheese)", 150],
          ["ul-049", "Mini Diet Grilled Sandwich", 150],
          ["ul-050", "Mini Diet Paneer Grilled Sandwich", 180]
        ]
      },
      {
        category: "Pizzas",
        items: [
          ["ul-051", "Veg Cheese Pizza", 180],
          ["ul-052", "Veg Paneer Cheese Pizza", 210],
          ["ul-053", "Mushroom Cheese Pizza", 210],
          ["ul-054", "Corn Cheese Pizza", 210],
          ["ul-055", "Mushroom Paneer Cheese Pizza", 230],
          ["ul-056", "Corn Paneer Cheese Pizza", 230],
          ["ul-057", "Mayonnaise Paneer Cheese Pizza", 230],
          ["ul-058", "Only Cheese Pizza", 170],
          ["ul-059", "Only Paneer Cheese Pizza", 190]
        ]
      },
      {
        category: "Multigrain Panini",
        items: [
          ["ul-060", "Veg Cheese Panini", 170],
          ["ul-061", "Mexican Cheese Panini", 180],
          ["ul-062", "Corn Cheese Panini", 180],
          ["ul-063", "Paneer Tikka Panini", 200],
          ["ul-064", "Tandoori Paneer Panini", 200],
          ["ul-065", "Mushroom Panini", 200],
          ["ul-066", "Diwani Panini", 220],
          ["ul-067", "Smokey Charcoal Panini", 220]
        ]
      },
      {
        category: "Chaat",
        items: [
          ["ul-068", "Pani Puri", 50],
          ["ul-069", "Sev Puri", 70],
          ["ul-070", "Bhel Puri", 70],
          ["ul-071", "Kachori Sev Puri", 80],
          ["ul-072", "Kachori Bhel Puri", 80],
          ["ul-073", "Dry Bhel Puri", 70],
          ["ul-074", "Dahi Bhel Puri", 80],
          ["ul-075", "Cheese Sev Puri", 100],
          ["ul-076", "Cheese Bhel Puri", 100],
          ["ul-077", "Ragada Masala Puri", 70],
          ["ul-078", "Dahi Ragada Puri", 80],
          ["ul-079", "Dahi Batata Puri", 80],
          ["ul-080", "Ragada Pattice", 80],
          ["ul-081", "Dahi Papdi Chaat", 90],
          ["ul-082", "Sukha Masala Puri", 60]
        ]
      },
      {
        category: "Garlic Bread",
        items: [
          ["ul-083", "Garlic Bread", 140],
          ["ul-084", "Cheese Garlic Bread", 160],
          ["ul-085", "Corn Cheese Garlic Bread", 170],
          ["ul-086", "Mushroom Cheese Garlic Bread", 180],
          ["ul-087", "Paneer Cheese Garlic Bread", 190],
          ["ul-088", "Pizza Style Garlic Bread", 190]
        ]
      },
      {
        category: "Fries",
        items: [
          ["ul-089", "Salted Fries", 150],
          ["ul-090", "Peri Peri Fries", 170],
          ["ul-091", "Chessy Fries", 250],
          ["ul-092", "Peri Peri Cheesey Fries", 200],
          ["ul-093", "Banana Fries (jain)", 200]
        ]
      },
      {
        category: "Maggie",
        items: [
          ["ul-094", "Plain Maggi", 70],
          ["ul-095", "Masala Maggi", 80],
          ["ul-096", "Schewzan Maggi", 100],
          ["ul-097", "Peri Peri Cheese Maggi", 120],
          ["ul-098", "Cheese Masala Maggi", 120]
        ]
      },
      {
        category: "Penne Pasta",
        items: [
          ["ul-099", "Aglio Olio Pasta", 190],
          ["ul-100", "Red Sauce Pasta", 200],
          ["ul-101", "White Sauce Pasta", 210],
          ["ul-102", "Pink Sauce Pasta", 230],
          ["ul-103", "Peri Peri Fries Pasta", 250]
        ]
      },
      {
        category: "Nachos",
        items: [
          ["ul-104", "Jalapeno Nachos", 180],
          ["ul-105", "Peri Peri Nachos", 180],
          ["ul-106", "Cheese & Herbs Nachos", 200]
        ]
      },
      {
        category: "Brownie",
        items: [
          ["ul-107", "Nutty Walnut Brownie", 120],
          ["ul-108", "Brownie With Ice Cream", 150],
          ["ul-109", "Molten Choco Lava Brownie", 120]
        ]
      },
      {
        category: "Buns",
        items: [
          ["ul-110", "Bun Maska", 50],
          ["ul-111", "Bun Maska Jam", 70],
          ["ul-112", "Nutella Bun", 80]
        ]
      },
      {
        category: "Mocktails",
        items: [
          ["ul-113", "Mint Mojito", 130],
          ["ul-114", "Watermelon Mojito", 130],
          ["ul-115", "Blue Curacao", 130],
          ["ul-116", "Kala Khata", 130],
          ["ul-117", "Chilli Guava", 130],
          ["ul-118", "Masala Lemonade", 130],
          ["ul-119", "Iced Lemon Tea", 130],
          ["ul-120", "Peach Lemon Tea", 130]
        ]
      },
      {
        category: "Hot Beverages",
        items: [
          ["ul-121", "Adrak Tea", 60],
          ["ul-122", "Elaichi Tea", 70],
          ["ul-123", "Black Tea", 50],
          ["ul-124", "Lemon Black Tea", 70],
          ["ul-125", "Lemon Black Tea (with Honey Extra)", 10],
          ["ul-126", "Blue Tea", 70],
          ["ul-127", "Rose Tea", 70],
          ["ul-128", "Ukala", 70],
          ["ul-129", "Black Coffee", 60],
          ["ul-130", "Hot Coffee", 70],
          ["ul-131", "Hot Chocolate", 90]
        ]
      },
      {
        category: "Juice and Shakes",
        items: [
          ["ul-132", "Mango Juice", 180],
          ["ul-133", "Kala Jamun Juice", 180],
          ["ul-134", "Mango Milkshake", 200],
          ["ul-135", "Strawberry Milkshake", 200],
          ["ul-136", "Sitafal Milkshake", 200],
          ["ul-137", "Chikoo Milkshake", 170],
          ["ul-138", "Chikoo Chocolate Milkshake", 190],
          ["ul-139", "Rose Milkshake", 170],
          ["ul-140", "Cold Coffee", 170],
          ["ul-141", "Chocolate Milkshake", 170],
          ["ul-142", "Oreo Milkshake", 170]
        ]
      },
      {
        category: "Popping Bobas",
        items: [
          ["ul-143", "Blueberry Boba", 230],
          ["ul-144", "Chocolate Boba", 230],
          ["ul-145", "Strawberry Boba", 230]
        ]
      }
    ]
  };

  const LOC_KEY = "gupta_selected_location";
  const CART_KEY = "gupta_cart_by_location";

  function getLoc() {
    const saved = localStorage.getItem(LOC_KEY);
    return OUTLET_META[saved] ? saved : "Nerul";
  }

  function setLoc(loc) {
    if (!OUTLET_META[loc]) return;
    localStorage.setItem(LOC_KEY, loc);
    refreshAll();
  }

  function readCarts() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }

  function getCartForLoc(loc) {
    const carts = readCarts();
    return carts[loc] || {};
  }

  function changeQty(itemId, delta) {
    const loc = getLoc();
    const carts = readCarts();
    if (!carts[loc]) carts[loc] = {};
    const next = (carts[loc][itemId] || 0) + delta;
    if (next <= 0) {
      delete carts[loc][itemId];
    } else {
      carts[loc][itemId] = next;
    }
    localStorage.setItem(CART_KEY, JSON.stringify(carts));
    renderDishes();
    renderSummary();
  }

  function findDish(groupKey, itemId) {
    const cats = MENUS_BY_GROUP[groupKey] || [];
    for (let c = 0; c < cats.length; c++) {
      const list = cats[c].items;
      for (let i = 0; i < list.length; i++) {
        if (list[i][0] === itemId) {
          return { id: list[i][0], name: list[i][1], price: list[i][2] };
        }
      }
    }
    return null;
  }

  function getBreakdown(loc) {
    const meta = OUTLET_META[loc];
    const cart = getCartForLoc(loc);
    const items = [];
    let count = 0;
    let total = 0;

    Object.keys(cart).forEach((id) => {
      const qty = Number(cart[id]) || 0;
      const dish = findDish(meta.menuGroup, id);
      if (dish && qty > 0) {
        const sub = dish.price * qty;
        items.push({ id: dish.id, name: dish.name, price: dish.price, qty: qty, subtotal: sub });
        count += qty;
        total += sub;
      }
    });

    return { loc, meta, items, count, total };
  }

  function renderDishes() {
    const container = document.getElementById("menu-items-container");
    if (!container) return;

    const loc = getLoc();
    const meta = OUTLET_META[loc];
    const cart = getCartForLoc(loc);
    const cats = MENUS_BY_GROUP[meta.menuGroup] || [];

    container.innerHTML = "";

    cats.forEach((cat) => {
      const block = document.createElement("div");
      block.className = "menu-section-block";

      const h3 = document.createElement("h3");
      h3.className = "menu-category-heading";
      h3.textContent = cat.category;
      block.appendChild(h3);

      const grid = document.createElement("div");
      grid.className = "dish-price-grid";

      cat.items.forEach(([id, name, price]) => {
        const qty = cart[id] || 0;
        const dishImgSrc = getDishImage(name);
        const dishTag = getDishTagText(name);

        const card = document.createElement("div");
        card.className = "dish-price-card";
        card.style.display = "flex";
        card.style.alignItems = "center";
        card.style.justifyContent = "space-between";
        card.style.gap = "12px";

        const leftWrap = document.createElement("div");
        leftWrap.style.display = "flex";
        leftWrap.style.alignItems = "center";
        leftWrap.style.gap = "12px";

        if (dishImgSrc) {
          const thumb = document.createElement("img");
          thumb.src = dishImgSrc;
          thumb.alt = name;
          thumb.loading = "lazy";
          thumb.style.width = "64px";
          thumb.style.height = "64px";
          thumb.style.objectFit = "cover";
          thumb.style.borderRadius = "10px";
          thumb.style.flexShrink = "0";
          thumb.onerror = function () {
            this.remove();
          };
          leftWrap.appendChild(thumb);
        }

        const info = document.createElement("div");
        info.className = "dish-info";

        const nameRow = document.createElement("div");
        nameRow.className = "veg-dish-name";
        nameRow.textContent = name;

        const priceEl = document.createElement("div");
        priceEl.className = "dish-price-tag";
        priceEl.textContent = `₹${price}`;

        info.appendChild(nameRow);
        if (dishTag) {
          const tagEl = document.createElement("div");
          tagEl.style.fontSize = "0.75rem";
          tagEl.style.fontWeight = "800";
          tagEl.style.color = "#b45309";
          tagEl.textContent = dishTag;
          info.appendChild(tagEl);
        }
        info.appendChild(priceEl);

        leftWrap.appendChild(info);

        const stepper = document.createElement("div");
        stepper.className = "qty-stepper";

        const minusBtn = document.createElement("button");
        minusBtn.type = "button";
        minusBtn.className = "qty-btn";
        minusBtn.textContent = "−";
        minusBtn.setAttribute("aria-label", `Decrease ${name}`);
        minusBtn.addEventListener("click", () => changeQty(id, -1));

        const countSpan = document.createElement("span");
        countSpan.className = "qty-count";
        countSpan.textContent = String(qty);

        const plusBtn = document.createElement("button");
        plusBtn.type = "button";
        plusBtn.className = "qty-btn plus";
        plusBtn.textContent = "+";
        plusBtn.setAttribute("aria-label", `Increase ${name}`);
        plusBtn.addEventListener("click", () => changeQty(id, 1));

        stepper.appendChild(minusBtn);
        stepper.appendChild(countSpan);
        stepper.appendChild(plusBtn);

        card.appendChild(leftWrap);
        card.appendChild(stepper);
        grid.appendChild(card);
      });

      block.appendChild(grid);
      container.appendChild(block);
    });
  }

  function renderPdf() {
    const loc = getLoc();
    const meta = OUTLET_META[loc];
    const iframe = document.getElementById("menu-pdf-frame");
    const link = document.getElementById("open-pdf-direct");
    const label = document.getElementById("active-pdf-outlet");

    if (iframe) iframe.src = meta.pdfFile;
    if (link) link.href = meta.pdfFile;
    if (label) label.textContent = `${meta.label} (${meta.menuNote})`;
  }

  function renderSummary() {
    const loc = getLoc();
    const { items, count, total } = getBreakdown(loc);
    const barEl = document.getElementById("bar-order-summary");
    if (barEl) {
      barEl.innerHTML = `<strong>${loc}</strong> • ${count} item${count === 1 ? "" : "s"} • <strong>₹${total}</strong>`;
    }

    const detailEl = document.getElementById("selected-items-preview");
    if (detailEl) {
      if (!items.length) {
        detailEl.innerHTML = `<p style="opacity:0.75;">No items added yet for <strong>${loc}</strong>.</p>`;
      } else {
        detailEl.innerHTML = items
          .map((it) => {
            const tag = getDishTagText(it.name);
            const tagLabel = tag ? ` [${tag}]` : "";
            return `<div style="padding:4px 0; border-bottom:1px solid #e6d8c5;">${it.qty}x <strong>${it.name}</strong>${tagLabel} — ₹${it.subtotal}</div>`;
          })
          .join("");
      }
    }
  }

  function buildMessage(opts) {
    const loc = opts && opts.loc ? opts.loc : getLoc();
    const { items, total } = getBreakdown(loc);
    const customerName = (opts && opts.customerName) || "";
    const customerAddress = (opts && opts.customerAddress) || "";
    const paymentNote = (opts && opts.paymentNote) || "";

    const lines = [`*New Order — Gupta Sandwich (${loc} Outlet)*`, ""];
    if (items.length > 0) {
      items.forEach((it) => {
        const tag = getDishTagText(it.name);
        const tagLabel = tag ? ` (${tag})` : "";
        lines.push(`• ${it.qty}x ${it.name}${tagLabel} — ₹${it.subtotal}`);
      });
      lines.push("", `*Total Bill: ₹${total}*`);
    } else {
      lines.push("• (No items selected yet)");
    }
    if (paymentNote) lines.push(`Payment Method: ${paymentNote}`);
    lines.push(`Customer Name: ${customerName}`);
    lines.push(`Delivery Address / Pickup: ${customerAddress}`);
    return lines.join("\n");
  }

  function sendWhatsApp(opts) {
    const loc = opts && opts.loc ? opts.loc : getLoc();
    const phone = OUTLET_META[loc].phone;
    const text = encodeURIComponent(buildMessage(opts));
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank", "noopener,noreferrer");
  }

  function refreshAll() {
    const loc = getLoc();
    document.querySelectorAll("[data-select-location]").forEach((btn) => {
      const match = btn.getAttribute("data-select-location") === loc;
      btn.classList.toggle("active", match);
      btn.setAttribute("aria-pressed", String(match));
    });

    const locLabel = document.getElementById("current-location-label");
    if (locLabel) locLabel.textContent = loc;

    renderDishes();
    renderPdf();
    renderSummary();
  }

  function bindLocationButtons() {
    document.querySelectorAll("[data-select-location]").forEach((btn) => {
      if (btn.dataset.boundLoc === "1") return;
      btn.dataset.boundLoc = "1";
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const targetLoc = btn.getAttribute("data-select-location");
        setLoc(targetLoc);
      });
    });
  }

  function init() {
    bindLocationButtons();
    refreshAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.getSelectedLocation = getLoc;
  window.setSelectedLocation = setLoc;
  window.sendWhatsAppOrder = sendWhatsApp;
})();
