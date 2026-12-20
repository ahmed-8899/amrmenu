/* =======================================================================
   4A. BACKEND SETTINGS & PERMISSIONS (EASY EDIT SECTION)
   ======================================================================= */

// 1. OUTPUT DISPLAY MODE:
//    - "pdf"  : Shows uploaded/hosted PDF if available (otherwise shows built-in HTML menu).
//    - "html" : Always shows built-in HTML menu cards, ignoring PDFs.
const OUTPUT_DISPLAY_MODE = "pdf"; // Options: "pdf" | "html"

// 2. BUTTON PERMISSIONS (ONE BY ONE):
//    - Set to `true`  = ALLOW permission (SHOW button in front end).
//    - Set to `false` = REMOVE permission (HIDE button in front end).
//    - Hiding an Upload or Delete button does NOT remove already-uploaded PDFs.
const BACKEND_ACCESS_CONFIG = {
  allowBrandAmfrButton: true,
  allowBrandContinentalButton: true,
  allowQrScanButton: false,
  allowPrevPageButton: true,
  allowNextPageButton: true,
  allowShowAllButton: true,
  allowUploadAmfrButton: false,
  allowUploadContinentalButton: false,
  allowDeleteAmfrButton: false,
  allowDeleteContinentalButton: false
};

// 3. HOSTED & EMBEDDED PDF FILES (Optional):
//    - LIVE_BASE_URL: Used as fallback when opened via file:// or local preview.
//    - EMBEDDED_PDFS: Paste Base64 Data URL ("data:application/pdf;base64,...") if desired.
//    - HOSTED_PDF_URLS: Relative PDF filenames placed next to index.html on GitHub Pages.
const LIVE_BASE_URL = "https://ahmed-8899.github.io/amrmenu/";

const EMBEDDED_PDFS = {
  allahMalak: "",
  continental: ""
};

const HOSTED_PDF_URLS = {
  allahMalak: "",
  continental: "./continental-menu.pdf"
};

/* =======================================================================
   4B. BRAND DETAILS (NAME, TAGLINE, ADDRESS, PHONE, TAX NOTE)
   ======================================================================= */
const BRANDS = {
  continental: {
    short: "Continental",
    name: "The Continental",
    urdu: "لاؤنج",
    tagline: "Steaks, Burgers, Paninis, Pizzas, Mocktails & Hi-Tea",
    address: "Khawaja Safdar Road, Sialkot Cantt.",
    phone: "0320-6366417",
    tax: "*All Price are Subject to Applicable Govt. Taxes"
  },
  allahMalak: {
    short: "AMFR",
    name: "ALLAH MALAK",
    urdu: "FAMILY RESTAURANT",
    tagline: "Desi Karahi, BBQ, Handi, Biryani, Rice, Naan & Family Platters",
    address: "Khawaja Safdar Road, Sialkot Cantt.",
    phone: "0324-4230259",
    tax: "*All Price are Subject to Applicable Govt. Taxes"
  }
};


/* =======================================================================
   4C. CONTINENTAL SEPARATE MENU DATA (EDIT CONTINENTAL ITEMS & PRICES)
   Format: ["Item Name", "Price", "Optional Subtitle / Note"]
   ======================================================================= */
const CONTINENTAL_MENU_PAGES = [
  { page: 1, title: "Cover", kind: "cover" },
  {
    page: 2,
    title: "Appetizers, Soup & Pizza",
    kind: "menu",
    num: "1",
    sections: [
      {
        heading: "Appetizers",
        items: [
          ["Jalapeno Rolls (4 Pieces)", "900"],
          ["Dynamite Chicken", "1050"],
          ["Dynamite Prawns", "2028"],
          ["Finger Fish (6 Pieces)", "1310"],
          ["Chicken Tempura", "890"],
          ["Crispy Chickn Wings (8 Pieces)", "890", "BBQ, Honey Mustard, Spicy Hot"],
          ["Chicken Strips", "890"],
          ["Mozzarella Cheese Stick", "990"],
          ["(4 Pieces) Fries", "520", "Garlic Mayo, Cheese, BBQ"]
        ]
      },
      {
        heading: "Soup & Salad",
        items: [
          ["Grilled Chicken Salad", "810"],
          ["Cream of Chicken Soup", "480", "Single Serving"],
          ["Cream of Mushroom Soup", "480", "Single Serving"],
          ["Cream of Broccoli Soup", "480", "Single Serving"],
          ["Creamy Sea Food Chowder Soup", "580", "Single Serving"]
        ]
      },
      {
        heading: "Pizza (10inch)",
        items: [
          ["Tikka Pizza", "1460"],
          ["Fajita Pizza", "1460"],
          ["Supreme Pizza", "1460"],
          ["Malai Pizza", "1580"],
          ["Kabab Pizza", "1580"],
          ["Beef Special Pizza", "1580"]
        ]
      }
    ]
  },
  {
    page: 3,
    title: "Burgers & Paninis",
    kind: "menu",
    num: "2",
    sections: [
      {
        heading: "Burgers",
        sub: "Served with French Fries and Cole Slaw",
        items: [
          ["Beef Burger", "760", "Mexican, BBQ, Spicy Jerk, Jalapeno, Royal Mushroom"],
          ["Lounge Zinger Burger", "570", "Served with Fries Coleslaw & Tin Pack"],
          ["Grill Chicken Burger", "700", "Mexican, BBQ, Spicy Jerk, Jalapeno, Royal Mushroom"],
          ["Lounge Special Beef Burger", "950", "Double Patty"],
          ["Lounge Special Chicken Burger", "920", "Double Patty"],
          ["Kids Happy Meal", "900", "Burger + Fries + Nuggets"]
        ]
      },
      {
        heading: "Panini Sandwiches",
        items: [
          ["Chicken Maxicana Sandwich", "800"],
          ["Chicken Mushroom Sandwich", "800"],
          ["Club Sandwich", "800"],
          ["Grill Chicken Sandwich", "800"],
          ["Pizza Sandwich", "800"],
          ["Tikka Sandwich", "800"],
          ["Malai Sandwich", "800"]
        ]
      }
    ]
  },
  {
    page: 4,
    title: "Steaks & Main Course",
    kind: "menu",
    num: "3",
    sections: [
      {
        heading: "Chicken Steaks",
        sub: "Served with Sauteed Vegetables & Mashed Potato/Rice",
        items: [
          ["Mexican Steak", "1499"],
          ["Black Pepper Steak", "1499"],
          ["Jalapeno Steak", "1499"],
          ["Mushroom Steak", "1499"],
          ["BBQ Steak", "1499"],
          ["Tarragon Steak", "1499"],
          ["Moroccan Steak", "1499"],
          ["Grilled Chicken (with Caper Sauce)", "1499"],
          ["Red Dragon Steak", "1499"],
          ["Spicy Mustard Steak", "1499"]
        ]
      },
      {
        heading: "Main Course",
        items: [
          ["Grilled Stuff Chicken (With Rice)", "1499"],
          ["Grill Thai with Spicy Red Sauce (With Rice)", "1499"],
          ["Marco Polo Chicken (With Rice)", "1499"],
          ["Parmesan Crispy Chicken (With Pasta)", "1499"],
          ["Swiss Polo Chicken (With Rice)", "1499"],
          ["Mutton Chops (With Rice)", "1499"]
        ]
      },
      {
        heading: "Beef Steak",
        sub: "Served with Sauteed Vegetables & Mashed Potato",
        items: [
          ["Beef Fillet Steak (250 gram Beef)", "2450", "BBQ, Mushroom, Black Pepper, Jalapeno, Mexican"],
          ["Ribeye Beef Steak (with Bone 500gram)", "2450", "BBQ, Mushroom, Black Pepper, Jalapeno, Tarragon and Moroccan"]
        ]
      }
    ]
  },
  {
    page: 5,
    title: "Pasta, Wraps & Seafood",
    kind: "menu",
    num: "4",
    sections: [
      {
        heading: "Pasta",
        items: [
          ["Red Sause Pasta", "1100"],
          ["Spicy Fettuccine Pasta", "1100"],
          ["Mushroom Pasta", "1100"],
          ["Alfredo Pasta", "1100"],
          ["Beef Bolgnese Pasta (Spaghetti)", "1100"]
        ]
      },
      {
        heading: "Wraps",
        sub: "Served with Fries",
        items: [
          ["Malai Wrap", "680"],
          ["Kabab Wrap", "680"]
        ]
      },
      {
        heading: "Seafood Special",
        items: [
          ["Fish and Chips", "1730"],
          ["Fish Steak", "1900"],
          ["Baked Fish", "1900"],
          ["Crusted Fish (With Rice)", "1900"]
        ]
      },
      {
        heading: "Side Orders",
        items: [
          ["Mashed Potato", "210"],
          ["Sauteed Vegetable", "210"],
          ["Extra Cheese", "210"],
          ["Sause", "210"],
          ["Rice", "210"]
        ]
      }
    ]
  },
  {
    page: 6,
    title: "Mocktails & Desserts",
    kind: "menu",
    num: "5",
    sections: [
      {
        heading: "Mocktails",
        items: [
          ["Pina Colada", "580"],
          ["Mint Margarita", "350"],
          ["Blue Lagoon", "580"],
          ["Purple Heaven", "525"],
          ["Lady in Red", "525"],
          ["Electric Lemonade", "525"],
          ["Angel Kiss", "525"],
          ["Lovely Day", "525"],
          ["Blue Heaven", "525"],
          ["Apple Mint", "525"],
          ["Cold Coffee", "525"]
        ]
      },
      {
        heading: "Desserts & Chillers",
        items: [
          ["Mango Chillers", "630"],
          ["Mix Berry Peach Chillers", "630"],
          ["Strawberry Chillers", "630"],
          ["Molten Lava (with Ice Cream)", "750"],
          ["Brownie (with Ice Cream)", "750"]
        ]
      }
    ]
  },
  {
    page: 7,
    title: "Shakes & Beverages",
    kind: "menu",
    num: "6",
    sections: [
      {
        heading: "Milky Shakes",
        items: [
          ["Mango Shake with ice creem", ""],
          ["Banana Shake with ice creem", ""],
          ["Banana Dates", "680"],
          ["Kit Kat Shake", "680"],
          ["Cookie & Cream Shake", "680"],
          ["OMG Shake", "680"],
          ["Chocolate Shake", "680"],
          ["Vanilla Shake", "680"],
          ["CoCo Loco Shake", "680"]
        ]
      },
      {
        heading: "Beverages",
        items: [
          ["Latte", "400"],
          ["Cappuccino", "400"],
          ["Cardamom Tea", "400"],
          ["Cold Drink", "150"],
          ["Water Large", "150"],
          ["Water Small", "75"]
        ]
      },
      {
        heading: "Hi Tea Platter",
        items: [
          ["Hi Tea Platter", "Platter"]
        ]
      }
    ]
  },
  { page: 8, title: "Back Cover", kind: "back" }
];


/* =======================================================================
   4D. AMFR (ALLAH MALAK FAMILY RESTAURANT) SEPARATE MENU DATA
   Edit AMFR categories, items, and prices independently here!
   Format: ["Item Name", "Price", "Optional Subtitle / Note"]
   ======================================================================= */
const AMFR_MENU_PAGES = [
  { page: 1, title: "Cover", kind: "cover" },
  {
    page: 2,
    title: "Starters, Soups & Salads",
    kind: "menu",
    num: "1",
    sections: [
      {
        heading: "AMFR Starters",
        items: [
          ["Chicken Pakora (12 Pieces)", "750"],
          ["Fish Pakora (Seasonal)", "1250"],
          ["Crispy Finger Fish (6 Pieces)", "1290"],
          ["Chicken Samosa (4 Pieces)", "420"],
          ["Masala Fries", "450", "Chatpata Special Spice"],
          ["Dahi Bhallay", "380"]
        ]
      },
      {
        heading: "Traditional Soups & Salads",
        items: [
          ["Chicken Corn Soup", "450", "Single Bowl / Family Bowl Rs. 1150"],
          ["Hot & Sour Soup", "480", "Single Bowl / Family Bowl Rs. 1200"],
          ["Fresh Green Salad", "220"],
          ["Kachumar Salad", "250"],
          ["Russian Salad", "520"],
          ["Mint Raita / Zeera Raita", "180"]
        ]
      }
    ]
  },
  {
    page: 3,
    title: "Chicken & Mutton Karahi",
    kind: "menu",
    num: "2",
    sections: [
      {
        heading: "Chicken Karahi Special",
        sub: "Prepared Fresh in Desi Ghee / Cooking Oil (Half / Full)",
        items: [
          ["AMFR Special Chicken Karahi", "1350", "Half / Full Rs. 2450"],
          ["Chicken Makhni Karahi", "1450", "Half / Full Rs. 2650"],
          ["Chicken White Karahi", "1450", "Half / Full Rs. 2650"],
          ["Chicken Achari Karahi", "1380", "Half / Full Rs. 2500"],
          ["Chicken Shinwari Karahi", "1400", "Half / Full Rs. 2550"],
          ["Chicken Peshawari Karahi", "1380", "Half / Full Rs. 2500"]
        ]
      },
      {
        heading: "Mutton Karahi Special",
        sub: "Fresh Tender Mutton (Half / Full)",
        items: [
          ["AMFR Special Mutton Karahi", "2350", "Half / Full Rs. 4450"],
          ["Mutton Shinwari Karahi", "2450", "Half / Full Rs. 4600"],
          ["Mutton White Karahi", "2500", "Half / Full Rs. 4700"],
          ["Mutton Makhni Karahi", "2500", "Half / Full Rs. 4700"]
        ]
      }
    ]
  },
  {
    page: 4,
    title: "Boneless Handi & Desi Curries",
    kind: "menu",
    num: "3",
    sections: [
      {
        heading: "Boneless Chicken Handi",
        sub: "Served Hot in Clay Handi",
        items: [
          ["AMFR Special Reshmi Handi", "1580"],
          ["Chicken Makhni Handi", "1550"],
          ["Chicken Malai Boti Handi", "1620"],
          ["Chicken Jalfrezi", "1350"],
          ["Chicken Shashlik with Rice", "1420"],
          ["Chicken Ginger", "1380"]
        ]
      },
      {
        heading: "Desi Specialties",
        items: [
          ["Mutton Kunna (Special)", "2450"],
          ["Mutton Qorma", "2250"],
          ["Chicken Qorma", "1290"],
          ["Dal Mash Fry (Desi Ghee)", "650"],
          ["Dal Chana Fry", "580"],
          ["Mix Vegetable Bhujia", "550"]
        ]
      }
    ]
  },
  {
    page: 5,
    title: "Live BBQ & Family Platters",
    kind: "menu",
    num: "4",
    sections: [
      {
        heading: "Charcoal BBQ",
        items: [
          ["Chicken Tikka Piece (Leg / Chest)", "480"],
          ["Chicken Malai Boti (12 Pieces)", "1150"],
          ["Chicken Tikka Boti (12 Pieces)", "1050"],
          ["Chicken Reshmi Kabab (4 Seekh)", "980"],
          ["Beef Seekh Kabab (4 Seekh)", "1050"],
          ["Mutton Chops BBQ (6 Pieces)", "1950"],
          ["Grilled Fish Tikka (Seasonal)", "1650"]
        ]
      },
      {
        heading: "AMFR Family BBQ Platters",
        items: [
          ["AMFR Mini Platter (Serves 2-3)", "2650", "Tikka, Malai Boti, Seekh Kabab, 2 Naan & Raita"],
          ["AMFR Royal Family Platter (Serves 5-6)", "5200", "Full BBQ Assortment, Chicken Karahi, Biryani & Naan"]
        ]
      }
    ]
  },
  {
    page: 6,
    title: "Biryani, Pulao & Tandoor",
    kind: "menu",
    num: "5",
    sections: [
      {
        heading: "Rice, Biryani & Pulao",
        items: [
          ["AMFR Special Chicken Biryani", "650", "Served with Raita & Salad"],
          ["Mutton Pulao", "1150", "Traditional Yakhni Pulao"],
          ["Chicken Egg Fried Rice", "780"],
          ["Chicken Manchurian with Rice", "1290"],
          ["Plain Steamed Basmati Rice", "420"]
        ]
      },
      {
        heading: "Live Tandoor (Naan & Roti)",
        items: [
          ["Roghni Naan", "120"],
          ["Garlic Naan", "140"],
          ["Kalonji Naan", "130"],
          ["Cheese Naan", "350"],
          ["Chicken Qeema Naan", "420"],
          ["Khamiri Roti / Sada Roti", "50"]
        ]
      }
    ]
  },
  {
    page: 7,
    title: "Desserts, Lassi & Beverages",
    kind: "menu",
    num: "6",
    sections: [
      {
        heading: "Traditional Desserts",
        items: [
          ["Shahi Kheer (Special)", "380"],
          ["Hot Gulab Jamun (2 Pieces)", "260"],
          ["Gajar Halwa (Seasonal)", "450"],
          ["Kulfi Falooda", "420"]
        ]
      },
      {
        heading: "Lassi & Beverages",
        items: [
          ["Sweet / Salted Punjabi Lassi", "320"],
          ["Mango Lassi", "380"],
          ["Fresh Mint Margarita", "340"],
          ["Peshawari Kehwa (Green Tea)", "160"],
          ["Doodh Patti Chai", "200"],
          ["Soft Drink (Reg / 1.5 Ltr)", "140"],
          ["Mineral Water (Small / Large)", "75"]
        ]
      }
    ]
  },
  { page: 8, title: "Back Cover", kind: "back" }
];

const BRAND_MENUS = {
  continental: CONTINENTAL_MENU_PAGES,
  allahMalak: AMFR_MENU_PAGES
};

// =======================================================================
// SECTION E: PDF STORAGE, UPLOADED-ONLY CHECK & BRAND VIEW SYNC
// =======================================================================
const PDF_DB_NAME = "MenuPdfStoreDB";
const PDF_DB_STORE = "pdfs";
const AMFR_DELETED_STORAGE_KEY = "amfr_pdf_deleted_flag";
const PDF_FLAG_STORAGE_PREFIX = "menu_has_pdf_";

let brandKey = "continental";
let currentPage = 1;
let showAll = false;
let customUrl = "";

const uploadedPdfBlobUrls = {
  allahMalak: "",
  continental: ""
};

const uploadedPdfs = {
  allahMalak: { file: null, bytes: null, url: null, name: "", pdfDoc: null, page: 1, totalPages: 0, renderSeq: 0, source: "", pageCache: null, docPromise: null },
  continental: { file: null, bytes: null, url: null, name: "", pdfDoc: null, page: 1, totalPages: 0, renderSeq: 0, source: "", pageCache: null, docPromise: null }
};

const deletedBrands = {
  allahMalak: false,
  continental: false
};

let stream = null;
let raf = null;

function getPdfFlagStorageKey(key) {
  return `${PDF_FLAG_STORAGE_PREFIX}${key}`;
}

function setSyncPdfFlag(key, hasPdf) {
  try {
    if (hasPdf) {
      window.localStorage.setItem(getPdfFlagStorageKey(key), "1");
    } else {
      window.localStorage.removeItem(getPdfFlagStorageKey(key));
    }
  } catch (_) {}
}

function getSyncPdfFlag(key) {
  try {
    return window.localStorage.getItem(getPdfFlagStorageKey(key)) === "1";
  } catch (_) {
    return false;
  }
}

function isAmfrDeletedPersisted() {
  return false;
}

function setAmfrDeletedPersisted(deleted) {
  try {
    if (deleted) {
      window.localStorage.setItem(AMFR_DELETED_STORAGE_KEY, "true");
    } else {
      window.localStorage.removeItem(AMFR_DELETED_STORAGE_KEY);
    }
  } catch (_) {}
}

function isAmfrPdfBlocked() {
  return false;
}

function getActiveMenuPages(key = brandKey) {
  return BRAND_MENUS[key] || CONTINENTAL_MENU_PAGES;
}

function openPdfDb() {
  return new Promise((resolve, reject) => {
    try {
      if (!("indexedDB" in window)) {
        reject(new Error("IndexedDB not supported"));
        return;
      }
      const req = indexedDB.open(PDF_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(PDF_DB_STORE)) {
          db.createObjectStore(PDF_DB_STORE, { keyPath: "brand" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    } catch (err) {
      reject(err);
    }
  });
}

async function savePdfToDb(brand, file, bytesCopy) {
  const db = await openPdfDb();
  const payloadBlob = bytesCopy
    ? new Blob([bytesCopy], { type: file.type || "application/pdf" })
    : file;
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PDF_DB_STORE, "readwrite");
    const store = tx.objectStore(PDF_DB_STORE);
    store.put({
      brand,
      name: file.name,
      type: file.type || "application/pdf",
      blob: payloadBlob
    });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function getPdfFromDb(brand) {
  const db = await openPdfDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PDF_DB_STORE, "readonly");
    const store = tx.objectStore(PDF_DB_STORE);
    const req = store.get(brand);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

async function deletePdfFromDb(brand) {
  const db = await openPdfDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PDF_DB_STORE, "readwrite");
    const store = tx.objectStore(PDF_DB_STORE);
    store.delete(brand);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function setBrandPdfEntry(key, blob, bytes, name, source = "upload") {
  const existing = uploadedPdfs[key];
  if (existing && existing.url && existing.file !== blob) {
    try {
      URL.revokeObjectURL(existing.url);
    } catch (_) {}
  }
  const blobUrl = URL.createObjectURL(blob);
  if (uploadedPdfBlobUrls[key] && uploadedPdfBlobUrls[key] !== blobUrl) {
    try {
      URL.revokeObjectURL(uploadedPdfBlobUrls[key]);
    } catch (_) {}
  }
  uploadedPdfBlobUrls[key] = blobUrl;
  uploadedPdfs[key] = {
    file: blob,
    bytes: bytes || null,
    url: blobUrl,
    name: name || `${key}-menu.pdf`,
    pdfDoc: null,
    page: 1,
    totalPages: 0,
    renderSeq: 0,
    source,
    pageCache: new Map(),
    docPromise: null
  };
  if (source === "upload" || source === "db") {
    setSyncPdfFlag(key, true);
  }
}

function clearBrandPdfEntry(key) {
  const existing = uploadedPdfs[key];
  if (existing && existing.url) {
    try {
      URL.revokeObjectURL(existing.url);
    } catch (_) {}
  }
  if (uploadedPdfBlobUrls[key]) {
    try {
      URL.revokeObjectURL(uploadedPdfBlobUrls[key]);
    } catch (_) {}
    uploadedPdfBlobUrls[key] = "";
  }
  uploadedPdfs[key] = {
    file: null,
    bytes: null,
    url: null,
    name: "",
    pdfDoc: null,
    page: 1,
    totalPages: 0,
    renderSeq: 0,
    source: "",
    pageCache: null,
    docPromise: null
  };
  setSyncPdfFlag(key, false);
}

// Kept only for compatibility; not used in loadSavedPdfsFromStorage so
// un-uploaded brands always fall back to their built-in HTML menu.
async function tryFetchHostedPdf(_key) {
  return false;
}

async function loadSavedPdfsFromStorage() {
  const brands = ["allahMalak", "continental"];
  setAmfrDeletedPersisted(false);
  let activeBrandChanged = false;

  for (const key of brands) {
    if (deletedBrands[key]) {
      setSyncPdfFlag(key, false);
      continue;
    }
    try {
      const record = await getPdfFromDb(key);
      if (record && record.blob) {
        const blob = record.blob instanceof Blob
          ? record.blob
          : new Blob([record.blob], { type: record.type || "application/pdf" });
        setBrandPdfEntry(key, blob, null, record.name || `${key}-menu.pdf`, "db");
        if (key === brandKey) activeBrandChanged = true;
      } else {
        setSyncPdfFlag(key, false);
      }
    } catch (_) {
      setSyncPdfFlag(key, false);
    }
  }

  applyBrand();
  if (activeBrandChanged) {
    renderQr();
  }
  syncOutputView();
}

// =======================================================================
// SECTION F: PERMISSION & FEATURE FLAG HELPERS
// =======================================================================
function isButtonAllowed(permissionName) {
  if (
    typeof BACKEND_ACCESS_CONFIG === "undefined" ||
    !BACKEND_ACCESS_CONFIG ||
    !(permissionName in BACKEND_ACCESS_CONFIG)
  ) {
    return true;
  }
  return BACKEND_ACCESS_CONFIG[permissionName] === true;
}

function isButtonDisabled(permissionName) {
  return !isButtonAllowed(permissionName);
}

function applyBackendFeatureFlags() {
  const buttonMappings = [
    { id: "btn-amfr", permission: "allowBrandAmfrButton" },
    { id: "btn-continental", permission: "allowBrandContinentalButton" },
    { id: "btn-qr-scan", permission: "allowQrScanButton" },
    { id: "btn-prev-page", permission: "allowPrevPageButton" },
    { id: "btn-next-page", permission: "allowNextPageButton" },
    { id: "btn-view-all", permission: "allowShowAllButton" },
    { id: "label-upload-amfr", permission: "allowUploadAmfrButton" },
    { id: "label-upload-continental", permission: "allowUploadContinentalButton" },
    { id: "btn-delete-amfr", permission: "allowDeleteAmfrButton" },
    { id: "btn-delete-continental", permission: "allowDeleteContinentalButton" }
  ];

  buttonMappings.forEach(({ id, permission }) => {
    const el = document.getElementById(id);
    if (!el) return;
    const allowed = isButtonAllowed(permission);
    el.classList.toggle("hidden", !allowed);
    if ("disabled" in el) {
      el.disabled = !allowed;
    }
    const nestedInput = el.querySelector("input");
    if (nestedInput) {
      nestedInput.disabled = !allowed;
    }
  });

  const brandGroup = document.getElementById("brand-switcher-group");
  if (brandGroup) {
    const bothBrandsHidden =
      !isButtonAllowed("allowBrandAmfrButton") &&
      !isButtonAllowed("allowBrandContinentalButton");
    brandGroup.classList.toggle("hidden", bothBrandsHidden);
  }

  const pdfActionGroup = document.getElementById("pdf-action-buttons");
  if (pdfActionGroup) {
    const allActionsHidden =
      !isButtonAllowed("allowUploadAmfrButton") &&
      !isButtonAllowed("allowUploadContinentalButton") &&
      !isButtonAllowed("allowDeleteAmfrButton") &&
      !isButtonAllowed("allowDeleteContinentalButton");
    pdfActionGroup.classList.toggle("hidden", allActionsHidden);
  }

  if (!isButtonAllowed("allowQrScanButton")) {
    closeQrModal();
  }
}

// =======================================================================
// SECTION G: BRAND SWITCHING, PDF-VS-HTML GATE & MENU PAGE RENDERING
// =======================================================================
function esc(s) {
  return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

function toast(msg) {
  const el = document.getElementById("toast");
  const txt = document.getElementById("toast-text");
  if (!el || !txt) return;
  txt.textContent = msg;
  el.classList.remove("opacity-0");
  clearTimeout(window._t);
  window._t = setTimeout(() => el.classList.add("opacity-0"), 2400);
}

function hasUploadedPdf(key = brandKey) {
  const cur = uploadedPdfs[key];
  if (deletedBrands[key] || !cur || (!cur.file && !cur.bytes)) return false;
  return cur.source === "upload" || cur.source === "db";
}

function hasPendingSyncPdf(key = brandKey) {
  const mode = String(typeof OUTPUT_DISPLAY_MODE !== "undefined" ? OUTPUT_DISPLAY_MODE : "pdf").toLowerCase();
  if (mode === "html" || deletedBrands[key]) return false;
  return !hasUploadedPdf(key) && getSyncPdfFlag(key);
}

function shouldShowPdfOutput(key = brandKey) {
  const mode = String(typeof OUTPUT_DISPLAY_MODE !== "undefined" ? OUTPUT_DISPLAY_MODE : "pdf").toLowerCase();
  if (mode === "html") return false;
  return hasUploadedPdf(key);
}

function updateBrandButtonLabels() {
  const amfrHasPdf = hasUploadedPdf("allahMalak");
  const contHasPdf = hasUploadedPdf("continental");

  const btnAmfr = document.getElementById("btn-amfr");
  const btnCont = document.getElementById("btn-continental");

  if (btnAmfr) {
    btnAmfr.textContent = amfrHasPdf ? "AMFR (PDF)" : "AMFR (HTML)";
  }
  if (btnCont) {
    btnCont.textContent = contHasPdf ? "Continental (PDF)" : "Continental (HTML)";
  }
}

function selectBrand(nextKey) {
  if (nextKey === "allahMalak" && !isButtonAllowed("allowBrandAmfrButton")) return;
  if (nextKey === "continental" && !isButtonAllowed("allowBrandContinentalButton")) return;
  if (!BRANDS[nextKey]) return;
  brandKey = nextKey;
  currentPage = 1;
  showAll = false;
  applyBrand();
  renderQr();
  const modeLabel = shouldShowPdfOutput(brandKey) ? "PDF" : "HTML Menu";
  toast(`Switched to ${BRANDS[brandKey].short} (${modeLabel})`);
}

function applyBrand() {
  const isAmfr = brandKey === "allahMalak";
  document.body.classList.toggle("allah-malak", isAmfr);
  const b = BRANDS[brandKey];

  const hdrNameEl = document.getElementById("hdr-name");
  const hdrUrduEl = document.getElementById("hdr-urdu");
  if (hdrNameEl) hdrNameEl.textContent = b.name;
  if (hdrUrduEl) hdrUrduEl.textContent = b.urdu;
  document.title = `${b.name} ${b.urdu} — Menu App`;

  updateBrandButtonLabels();

  const btnAmfr = document.getElementById("btn-amfr");
  const btnCont = document.getElementById("btn-continental");
  if (btnAmfr) {
    btnAmfr.className = isAmfr
      ? "px-3 py-1 rounded-lg text-xs font-extrabold bg-amber-400 text-[#062111] cursor-pointer"
      : "px-3 py-1 rounded-lg text-xs font-bold text-white/85 hover:text-white cursor-pointer";
  }
  if (btnCont) {
    btnCont.className = !isAmfr
      ? "px-3 py-1 rounded-lg text-xs font-extrabold bg-white text-[#2A0808] cursor-pointer"
      : "px-3 py-1 rounded-lg text-xs font-bold text-white/85 hover:text-white cursor-pointer";
  }

  if (!shouldShowPdfOutput(brandKey) && !hasPendingSyncPdf(brandKey)) {
    renderBuiltInPages();
  }
  syncOutputView();
  applyBackendFeatureFlags();
}

function hasUploadedPdf(key = brandKey) {
  const cur = uploadedPdfs[key];
  return Boolean(!deletedBrands[key] && cur && (cur.file || cur.bytes));
}

function hasPendingSyncPdf(key = brandKey) {
  const mode = String(typeof OUTPUT_DISPLAY_MODE !== "undefined" ? OUTPUT_DISPLAY_MODE : "pdf").toLowerCase();
  if (mode === "html" || deletedBrands[key]) return false;
  return !hasUploadedPdf(key) && getSyncPdfFlag(key);
}

function shouldShowPdfOutput(key = brandKey) {
  const mode = String(typeof OUTPUT_DISPLAY_MODE !== "undefined" ? OUTPUT_DISPLAY_MODE : "pdf").toLowerCase();
  if (mode === "html") return false;
  return hasUploadedPdf(key);
}

function amfrCrestFlourishSvg() {
  return `
    <svg class="amfr-lh-emblem-svg" viewBox="0 0 120 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M27 8 C27 5, 34 5, 34 8 L34 21 C34 23, 32 24, 30.5 24 L30.5 40 L29.5 40 L29.5 24 C28 24, 27 23, 27 21 Z" fill="#E7C948"/>
      <ellipse cx="30.5" cy="10" rx="3.6" ry="5.5" fill="#E7C948"/>

      <path d="M60 5 C53 15, 52 25, 60 35 C68 25, 67 15, 60 5 Z" fill="#D8B843"/>
      <path d="M54 22 C47 20, 44 25, 48 31 C51 33, 54 29, 54 22 Z" fill="#C4A647"/>
      <path d="M66 22 C73 20, 76 25, 72 31 C69 33, 66 29, 66 22 Z" fill="#C4A647"/>

      <path d="M84 6 L84 18 M89.5 6 L89.5 18 M95 6 L95 18" stroke="#E7C948" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M84 18 C84 22.5, 89.5 23.5, 89.5 23.5 C89.5 23.5, 95 22.5, 95 18 L91.5 23 L91.5 40 L87.5 40 L87.5 23 Z" fill="#E7C948"/>
    </svg>
  `;
}

function amfrGoldDividerSvg(variant = "page") {
  const cls = variant === "banner"
    ? "amfr-lh-divider-svg amfr-lh-divider-svg--banner"
    : variant === "compact"
      ? "amfr-lh-divider-svg amfr-lh-divider-svg--compact"
      : "amfr-lh-divider-svg";

  return `
    <svg class="${cls}" viewBox="0 0 580 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M46 13 C38 13, 35 19, 41 22 C46 24, 50 19, 47 15" stroke="#C4A647" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M47 13 L266 13" stroke="#C4A647" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M214 13 C224 6, 240 5, 253 11 C242 12, 229 12, 214 13 Z" fill="#C4A647"/>
      <path d="M228 13 C237 18, 249 18, 259 14" stroke="#C4A647" stroke-width="1.2" stroke-linecap="round"/>

      <polygon points="290,6 297,13 290,20 283,13" fill="#B89735"/>
      <polygon points="274,10 279,13 274,16 269,13" fill="#C4A647"/>
      <polygon points="306,10 311,13 306,16 301,13" fill="#C4A647"/>

      <path d="M314 13 L533 13" stroke="#C4A647" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M366 13 C356 6, 340 5, 327 11 C338 12, 351 12, 366 13 Z" fill="#C4A647"/>
      <path d="M352 13 C343 18, 331 18, 321 14" stroke="#C4A647" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M534 13 C542 13, 545 19, 539 22 C534 24, 530 19, 533 15" stroke="#C4A647" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `;
}

function renderAmfrLetterheadFullPage(p, b, totalPagesCount, innerHtml, isCompact) {
  const bandCls = isCompact ? "amfr-lh-top-band amfr-lh-top-band--compact" : "amfr-lh-top-band";
  const footCls = isCompact ? "amfr-lh-bottom-block amfr-lh-bottom-block--compact" : "amfr-lh-bottom-block";
  const ruleVariant = isCompact ? "compact" : "page";

  return `
    <article class="pdf-page amfr-lh-sheet">
      <div>
        <div class="${bandCls}">
          ${amfrCrestFlourishSvg()}
          <div class="amfr-lh-top-title">${esc(b.name)}</div>
          <div class="amfr-lh-top-sub">${esc(b.urdu)}</div>
          ${amfrGoldDividerSvg("banner")}
        </div>
        <div class="amfr-lh-page-rule-wrap">
          ${amfrGoldDividerSvg(ruleVariant)}
        </div>
      </div>

      ${innerHtml}

      <div class="${footCls}">
        <div class="amfr-lh-bottom-title">${esc(b.name)}</div>
        <div class="amfr-lh-bottom-sub">${esc(b.urdu)}</div>
        ${amfrGoldDividerSvg(ruleVariant)}
        ${p.kind === "back" ? `<div class="text-[10px] font-bold opacity-65 mt-2">Page ${totalPagesCount} of ${totalPagesCount}</div>` : ""}
      </div>
    </article>
  `;
}

function renderPageCard(p, b, totalPagesCount) {
  if (brandKey === "allahMalak") {
    if (p.kind === "cover") {
      const coverBody = `
        <div class="amfr-lh-cover-center">
          <div class="text-xs font-bold uppercase tracking-widest opacity-75">Official Menu</div>
          <h1 class="font-montserrat font-black text-2xl sm:text-3xl" style="color:var(--primary)">${esc(b.name)}</h1>
          <p class="font-cormorant italic text-lg font-semibold opacity-90 max-w-md mx-auto">${esc(b.tagline)}</p>
          <div class="text-xs font-semibold space-y-1 opacity-85">
            <div>${esc(b.address)}</div>
            <div>Tel / WhatsApp: ${esc(b.phone)}</div>
            <div class="text-[11px] pt-1">${esc(b.tax)}</div>
          </div>
        </div>
      `;
      return renderAmfrLetterheadFullPage(p, b, totalPagesCount, coverBody, false);
    }

    if (p.kind === "back") {
      const backBody = `
        <div class="amfr-lh-cover-center">
          <div class="font-cinzel font-bold text-sm uppercase tracking-widest" style="color:var(--primary)">Thank You For Dining With Us</div>
          <p class="font-cormorant italic text-lg font-semibold opacity-90 max-w-md mx-auto">${esc(b.tagline)}</p>
          <div class="text-xs font-semibold space-y-1 opacity-85">
            <div>${esc(b.address)}</div>
            <div>Tel / WhatsApp: ${esc(b.phone)}</div>
            <div class="text-[11px] pt-1">${esc(b.tax)}</div>
          </div>
        </div>
      `;
      return renderAmfrLetterheadFullPage(p, b, totalPagesCount, backBody, false);
    }

    const amfrSecs = p.sections.map((s) => {
      const rows = s.items.map(([name, price, note]) => `
        <div class="py-1.5 border-b border-dashed border-black/10 last:border-b-0 flex items-start justify-between gap-3">
          <div>
            <div class="text-xs font-bold">${esc(name)}</div>
            ${note ? `<div class="text-[10px] opacity-70">${esc(note)}</div>` : ""}
          </div>
          <div class="text-xs font-extrabold tabular-nums shrink-0" style="color:var(--primary)">
            ${price ? (isNaN(Number(price)) ? esc(price) : `Rs. ${esc(price)}`) : "Ask"}
          </div>
        </div>
      `).join("");

      return `
        <div class="menu-box p-3.5 space-y-1.5">
          <div class="flex items-baseline justify-between gap-2 border-b border-black/15 pb-1">
            <h3 class="font-cinzel font-bold text-sm uppercase" style="color:var(--primary)">${esc(s.heading)}</h3>
            ${s.sub ? `<span class="text-[10px] italic opacity-75">${esc(s.sub)}</span>` : ""}
          </div>
          <div>${rows}</div>
        </div>
      `;
    }).join("");

    const menuBody = `
      <div class="amfr-lh-menu-content">
        ${amfrSecs}
        <div class="flex justify-between text-[10px] font-semibold opacity-80 px-1 pt-1">
          <span>${esc(b.tax)}</span>
          <span>Page ${esc(p.num)}</span>
        </div>
      </div>
    `;
    return renderAmfrLetterheadFullPage(p, b, totalPagesCount, menuBody, true);
  }

  if (p.kind === "cover") {
    return `
      <article class="pdf-page p-8 text-center flex flex-col justify-between min-h-[560px]">
        <div class="text-xs font-bold uppercase tracking-widest opacity-70">${esc(b.short)} Menu</div>
        <div class="my-auto space-y-2">
          <h1 class="font-montserrat font-black text-3xl sm:text-4xl" style="color:var(--primary)">${esc(b.name)}</h1>
          <div class="font-urdu text-2xl font-bold" style="color:var(--accent)">${esc(b.urdu)}</div>
          <p class="font-cormorant italic text-lg font-semibold opacity-85">${esc(b.tagline)}</p>
        </div>
        <div class="text-xs space-y-1 opacity-85">
          <div>${esc(b.address)}</div>
          <div>Tel / WhatsApp: ${esc(b.phone)}</div>
          <div class="text-[11px] font-semibold pt-1">${esc(b.tax)}</div>
        </div>
      </article>
    `;
  }

  if (p.kind === "back") {
    return `
      <article class="pdf-page p-8 text-center flex flex-col justify-between min-h-[560px]">
        <div class="font-montserrat font-black text-xl" style="color:var(--primary)">${esc(b.name)} <span class="font-urdu">${esc(b.urdu)}</span></div>
        <div class="menu-box p-6 max-w-md mx-auto w-full space-y-2">
          <div class="font-cinzel font-bold text-sm uppercase" style="color:var(--primary)">Thank You</div>
          <p class="text-xs opacity-80">${esc(b.address)}</p>
          <p class="text-xs font-bold">Phone: ${esc(b.phone)}</p>
          <p class="text-[11px] font-semibold pt-2 border-t border-black/10">${esc(b.tax)}</p>
        </div>
        <div class="text-[11px] opacity-70">Page ${totalPagesCount} of ${totalPagesCount}</div>
      </article>
    `;
  }

  const secs = p.sections.map((s) => {
    const rows = s.items.map(([name, price, note]) => `
      <div class="py-1.5 border-b border-dashed border-black/10 last:border-b-0 flex items-start justify-between gap-3">
        <div>
          <div class="text-xs font-bold">${esc(name)}</div>
          ${note ? `<div class="text-[10px] opacity-70">${esc(note)}</div>` : ""}
        </div>
        <div class="text-xs font-extrabold tabular-nums shrink-0" style="color:var(--primary)">
          ${price ? (isNaN(Number(price)) ? esc(price) : `Rs. ${esc(price)}`) : "Ask"}
        </div>
      </div>
    `).join("");

    return `
      <div class="menu-box p-3.5 space-y-1.5">
        <div class="flex items-baseline justify-between gap-2 border-b border-black/15 pb-1">
          <h3 class="font-cinzel font-bold text-sm uppercase" style="color:var(--primary)">${esc(s.heading)}</h3>
          ${s.sub ? `<span class="text-[10px] italic opacity-75">${esc(s.sub)}</span>` : ""}
        </div>
        <div>${rows}</div>
      </div>
    `;
  }).join("");

  return `
    <article class="pdf-page flex flex-col justify-between">
      <div class="px-6 py-4 text-center border-b border-black/10">
        <div class="font-montserrat font-black text-lg" style="color:var(--primary)">
          ${esc(b.name)} <span class="font-urdu text-base" style="color:var(--accent)">${esc(b.urdu)}</span>
        </div>
        <div class="text-[11px] opacity-75">${esc(b.address)}</div>
      </div>
      <div class="p-5 space-y-3 flex-1">${secs}</div>
      <div class="px-6 py-2.5 border-t border-black/10 bg-white/60 flex justify-between text-[10px] font-semibold opacity-80">
        <span>${esc(b.tax)}</span>
        <span>Page ${esc(p.num)}</span>
      </div>
    </article>
  `;
}

function renderBuiltInPages() {
  const b = BRANDS[brandKey];
  const activePages = getActiveMenuPages(brandKey);
  const box = document.getElementById("builtin-pages");
  if (!box) return;
  box.innerHTML = activePages.map((p) => renderPageCard(p, b, activePages.length)).join("");
  updatePageVisibility();
  renderPageButtons();
}

function syncMidArrows() {
  const leftArrow = document.getElementById("btn-mid-prev");
  const rightArrow = document.getElementById("btn-mid-next");
  if (!leftArrow && !rightArrow) return;

  const prevAllowed = isButtonAllowed("allowPrevPageButton");
  const nextAllowed = isButtonAllowed("allowNextPageButton");

  if (leftArrow) {
    leftArrow.classList.toggle("hidden", !prevAllowed);
    if (prevAllowed) {
      let atFirst = false;
      if (shouldShowPdfOutput(brandKey)) {
        atFirst = (Number(uploadedPdfs[brandKey].page) || 1) <= 1;
      } else {
        atFirst = currentPage <= 1;
      }
      leftArrow.classList.toggle("is-disabled", atFirst);
    }
  }

  if (rightArrow) {
    rightArrow.classList.toggle("hidden", !nextAllowed);
    if (nextAllowed) {
      let atLast = false;
      if (shouldShowPdfOutput(brandKey)) {
        const cur = uploadedPdfs[brandKey];
        const total = Number(cur.totalPages) || 0;
        atLast = total > 0 && (Number(cur.page) || 1) >= total;
      } else {
        const totalHtml = getActiveMenuPages(brandKey).length;
        atLast = currentPage >= totalHtml;
      }
      rightArrow.classList.toggle("is-disabled", atLast);
    }
  }
}

function updatePageVisibility() {
  const pageTextEl = document.getElementById("page-text");
  const viewAllBtn = document.getElementById("btn-view-all");

  if (shouldShowPdfOutput(brandKey)) {
    const cur = uploadedPdfs[brandKey];
    const total = Number(cur.totalPages) || 0;
    const activePage = Math.max(1, total > 0 ? Math.min(total, Number(cur.page) || 1) : (Number(cur.page) || 1));
    cur.page = activePage;
    if (pageTextEl) {
      if (!total) {
        pageTextEl.textContent = showAll ? `${BRANDS[brandKey].short}: All Pages` : `${BRANDS[brandKey].short}: Page ${activePage}`;
      } else {
        pageTextEl.textContent = showAll ? `All ${total} Pages` : `Page ${activePage} / ${total}`;
      }
    }
    if (viewAllBtn) {
      viewAllBtn.textContent = showAll ? "Single Page" : (total > 0 ? `Show All ${total} Pages` : "Show All Pages");
    }
    syncMidArrows();
    return;
  }

  const activePages = getActiveMenuPages(brandKey);
  const totalHtmlPages = activePages.length;
  currentPage = Math.max(1, Math.min(totalHtmlPages, currentPage));

  const cards = document.querySelectorAll("#builtin-pages .pdf-page");
  cards.forEach((el, idx) => {
    el.classList.toggle("hidden", !showAll && idx !== currentPage - 1);
  });
  if (pageTextEl) {
    pageTextEl.textContent = showAll ? `All ${totalHtmlPages} Pages` : `Page ${currentPage} / ${totalHtmlPages}`;
  }
  if (viewAllBtn) {
    viewAllBtn.textContent = showAll ? "Single Page" : `Show All ${totalHtmlPages} Pages`;
  }
  syncMidArrows();
}

function renderPageButtons() {
  const bar = document.getElementById("page-buttons");
  if (!bar) return;
  const activePages = getActiveMenuPages(brandKey);
  bar.innerHTML = activePages.filter((p) => p.page !== 1 && p.page !== 2).map((p) => {
    const active = !showAll && p.page === currentPage;
    return `<button type="button" onclick="goPage(${p.page})" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${active ? "brand-btn" : "bg-white/80 hover:bg-white border border-black/10"}">${p.page}. ${esc(p.title)}</button>`;
  }).join("");
}

function goPage(n) {
  showAll = false;
  if (shouldShowPdfOutput(brandKey)) {
    const cur = uploadedPdfs[brandKey];
    const requested = Math.max(1, Number(n) || 1);
    cur.page = cur.totalPages > 0 ? Math.min(cur.totalPages, requested) : requested;
    updatePageVisibility();
    renderPdfToStage(brandKey, cur);
    return;
  }
  const totalHtmlPages = getActiveMenuPages(brandKey).length;
  currentPage = Math.max(1, Math.min(totalHtmlPages, n));
  updatePageVisibility();
  renderPageButtons();
}

function changePage(d) {
  if (d < 0 && !isButtonAllowed("allowPrevPageButton")) return;
  if (d > 0 && !isButtonAllowed("allowNextPageButton")) return;
  showAll = false;
  if (shouldShowPdfOutput(brandKey)) {
    const cur = uploadedPdfs[brandKey];
    const basePage = Math.max(1, Number(cur.page) || 1);
    let targetPage = Math.max(1, basePage + Number(d || 0));
    if (cur.totalPages > 0) {
      targetPage = Math.max(1, Math.min(cur.totalPages, targetPage));
    }
    cur.page = targetPage;
    updatePageVisibility();
    renderPdfToStage(brandKey, cur);
    return;
  }
  goPage(currentPage + d);
}

function toggleShowAll() {
  if (!isButtonAllowed("allowShowAllButton")) return;
  showAll = !showAll;
  updatePageVisibility();
  if (shouldShowPdfOutput(brandKey)) {
    renderPdfToStage(brandKey, uploadedPdfs[brandKey]);
    return;
  }
  renderPageButtons();
}


/* =======================================================================
   4H. MID-LEFT & MID-RIGHT MENU PAGE NAVIGATION ARROWS
   ======================================================================= */
function bindMidPageArrows() {
  const prevArrow = document.getElementById("btn-mid-prev");
  const nextArrow = document.getElementById("btn-mid-next");
  if (prevArrow && !prevArrow.dataset.bound) {
    prevArrow.dataset.bound = "1";
    prevArrow.addEventListener("click", (ev) => {
      ev.preventDefault();
      changePage(-1);
    });
  }
  if (nextArrow && !nextArrow.dataset.bound) {
    nextArrow.dataset.bound = "1";
    nextArrow.addEventListener("click", (ev) => {
      ev.preventDefault();
      changePage(1);
    });
  }
  syncMidArrows();
}

function syncInstantQrWithUploadedPdf(targetBrand, file) {
  if (!file) return;
  if (uploadedPdfBlobUrls[targetBrand]) {
    try {
      URL.revokeObjectURL(uploadedPdfBlobUrls[targetBrand]);
    } catch (_) {}
  }
  const blobUrl = URL.createObjectURL(file);
  uploadedPdfBlobUrls[targetBrand] = blobUrl;
  if (uploadedPdfs[targetBrand]) {
    uploadedPdfs[targetBrand].url = blobUrl;
  }
  if (typeof customUrl !== "undefined" && !customUrl && brandKey === targetBrand) {
    customUrl = blobUrl;
  }
}

async function getPdfBytes(pdfData) {
  if (pdfData.bytes && pdfData.bytes.byteLength > 0) {
    return pdfData.bytes;
  }
  const rawBuf = await pdfData.file.arrayBuffer();
  const copy = new Uint8Array(rawBuf.byteLength);
  copy.set(new Uint8Array(rawBuf));
  pdfData.bytes = copy;
  return copy;
}

async function ensurePdfDocument(pdfData) {
  if (pdfData.pdfDoc) {
    if (!pdfData.totalPages && pdfData.pdfDoc.numPages) {
      pdfData.totalPages = Number(pdfData.pdfDoc.numPages) || 0;
    }
    return pdfData.pdfDoc;
  }
  if (pdfData.docPromise) {
    return pdfData.docPromise;
  }
  if (!window.pdfjsLib || !pdfData.file) return null;

  if (!window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  }

  pdfData.docPromise = (async () => {
    try {
      const dataCopy = await getPdfBytes(pdfData);
      const loadingTask = window.pdfjsLib.getDocument({
        data: dataCopy.slice(0),
        disableAutoFetch: false,
        disableStream: false
      });
      const doc = await loadingTask.promise;
      pdfData.pdfDoc = doc;
      pdfData.totalPages = Number(doc.numPages) || 0;
      return doc;
    } finally {
      pdfData.docPromise = null;
    }
  })();

  return pdfData.docPromise;
}

async function buildPdfPageFrame(pdf, pdfData, pNum, totalPages) {
  if (!pdfData.pageCache) {
    pdfData.pageCache = new Map();
  }
  if (pdfData.pageCache.has(pNum)) {
    return pdfData.pageCache.get(pNum);
  }
  if (!pdfData.pageRenderPromises) {
    pdfData.pageRenderPromises = new Map();
  }
  if (pdfData.pageRenderPromises.has(pNum)) {
    return pdfData.pageRenderPromises.get(pNum);
  }

  const renderPromise = (async () => {
    try {
      const page = await pdf.getPage(pNum);
      const vp = page.getViewport({ scale: 0.75 });

      const frame = document.createElement("div");
      frame.className = "pdf-sheet-frame";
      frame.setAttribute("data-pdf-page", String(pNum));

      const label = document.createElement("div");
      label.className = "pdf-sheet-label";
      label.textContent = totalPages > 0 ? `Page ${pNum} of ${totalPages}` : `Page ${pNum}`;

      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.floor(vp.width));
      canvas.height = Math.max(1, Math.floor(vp.height));
      canvas.className = "mx-auto block rounded-xl bg-white max-w-full h-auto";

      const ctx = canvas.getContext("2d", { alpha: false });
      await page.render({ canvasContext: ctx, viewport: vp }).promise;

      frame.appendChild(label);
      frame.appendChild(canvas);
      pdfData.pageCache.set(pNum, frame);
      return frame;
    } finally {
      pdfData.pageRenderPromises.delete(pNum);
    }
  })();

  pdfData.pageRenderPromises.set(pNum, renderPromise);
  return renderPromise;
}

function preRenderRemainingPdfPages(pdf, pdfData, totalPages, skipPage) {
  if (!pdf || !pdfData || totalPages <= 1) return;
  if (pdfData._backgroundPreRenderStarted) return;
  pdfData._backgroundPreRenderStarted = true;

  const scheduleNext = typeof window.requestIdleCallback === "function"
    ? (fn) => window.requestIdleCallback(fn, { timeout: 250 })
    : (fn) => setTimeout(fn, 20);

  (async () => {
    for (let pNum = 1; pNum <= totalPages; pNum++) {
      if (pNum === skipPage) continue;
      if (!pdfData.pageCache || !pdfData.pageCache.has(pNum)) {
        try {
          await buildPdfPageFrame(pdf, pdfData, pNum, totalPages);
        } catch (_) {}
        await new Promise((r) => scheduleNext(r));
      }
    }
  })();
}

async function renderPdfToStage(targetBrand, pdfData) {
  const upBox = document.getElementById("uploaded-pages");
  if (!upBox || !pdfData || !pdfData.file) return;
  if (!pdfData.url) {
    pdfData.url = URL.createObjectURL(pdfData.file);
  }
  if (!uploadedPdfBlobUrls[targetBrand]) {
    uploadedPdfBlobUrls[targetBrand] = pdfData.url;
  }

  if (!pdfData.pageCache) {
    pdfData.pageCache = new Map();
  }

  pdfData.renderSeq = (Number(pdfData.renderSeq) || 0) + 1;
  const mySeq = pdfData.renderSeq;
  const requestedModeAll = Boolean(showAll);
  const requestedPage = Math.max(1, Number(pdfData.page) || 1);

  if (!requestedModeAll && pdfData.pageCache.has(requestedPage)) {
    const cachedFrame = pdfData.pageCache.get(requestedPage);
    upBox.innerHTML = "";
    upBox.appendChild(cachedFrame);
    updatePageVisibility();
    if (pdfData.pdfDoc && pdfData.totalPages > 1) {
      preRenderRemainingPdfPages(pdfData.pdfDoc, pdfData, pdfData.totalPages, requestedPage);
    }
    return;
  }

  if (requestedModeAll && pdfData.totalPages > 0) {
    let allCached = true;
    for (let pNum = 1; pNum <= pdfData.totalPages; pNum++) {
      if (!pdfData.pageCache.has(pNum)) {
        allCached = false;
        break;
      }
    }
    if (allCached) {
      upBox.innerHTML = "";
      for (let pNum = 1; pNum <= pdfData.totalPages; pNum++) {
        upBox.appendChild(pdfData.pageCache.get(pNum));
      }
      updatePageVisibility();
      return;
    }
  }

  try {
    const pdf = await ensurePdfDocument(pdfData);
    if (pdf && pdf.numPages > 0) {
      const total = Number(pdf.numPages) || 0;
      pdfData.totalPages = total;
      const clampedPage = Math.max(1, Math.min(total, requestedPage));
      pdfData.page = clampedPage;

      if (brandKey !== targetBrand || uploadedPdfs[targetBrand] !== pdfData) return;
      updatePageVisibility();

      if (requestedModeAll) {
        const frag = document.createDocumentFragment();
        for (let pNum = 1; pNum <= total; pNum++) {
          const frame = await buildPdfPageFrame(pdf, pdfData, pNum, total);
          if (
            brandKey !== targetBrand ||
            uploadedPdfs[targetBrand] !== pdfData ||
            pdfData.renderSeq !== mySeq ||
            !showAll
          ) {
            return;
          }
          frag.appendChild(frame);
        }
        upBox.innerHTML = "";
        upBox.appendChild(frag);
        updatePageVisibility();
        return;
      }

      const firstFrame = await buildPdfPageFrame(pdf, pdfData, clampedPage, total);
      if (
        brandKey !== targetBrand ||
        uploadedPdfs[targetBrand] !== pdfData ||
        pdfData.renderSeq !== mySeq ||
        Boolean(showAll)
      ) {
        return;
      }

      upBox.innerHTML = "";
      upBox.appendChild(firstFrame);
      updatePageVisibility();

      if (total > 1) {
        preRenderRemainingPdfPages(pdf, pdfData, total, clampedPage);
      }
      return;
    }
  } catch (_) {}

  if (brandKey === targetBrand && uploadedPdfs[targetBrand] === pdfData && pdfData.url) {
    updatePageVisibility();
    const pageHash = `#page=${requestedPage}`;
    const nextSrc = `${pdfData.url}${pageHash}`;
    upBox.innerHTML = "";

    const frame = document.createElement("div");
    frame.className = "pdf-sheet-frame";
    frame.style.maxWidth = "920px";

    const label = document.createElement("div");
    label.className = "pdf-sheet-label";
    label.textContent = pdfData.totalPages > 0 ? `Page ${requestedPage} of ${pdfData.totalPages}` : `Page ${requestedPage}`;

    const iframe = document.createElement("iframe");
    iframe.src = nextSrc;
    iframe.className = "mx-auto block w-full h-[78vh] rounded-xl bg-white border border-black/15";

    frame.appendChild(label);
    frame.appendChild(iframe);
    upBox.appendChild(frame);
  }
}

function syncOutputView() {
  const builtInEl = document.getElementById("builtin-pages");
  const upBox = document.getElementById("uploaded-pages");
  if (!builtInEl || !upBox) return;

  if (shouldShowPdfOutput(brandKey)) {
    const cur = uploadedPdfs[brandKey];
    builtInEl.classList.add("hidden");
    upBox.classList.remove("hidden");
    renderPdfToStage(brandKey, cur);
  } else if (hasPendingSyncPdf(brandKey)) {
    builtInEl.classList.add("hidden");
    upBox.classList.remove("hidden");
  } else {
    renderBuiltInPages();
    builtInEl.classList.remove("hidden");
    upBox.classList.add("hidden");
    upBox.innerHTML = "";
    updatePageVisibility();
  }
}

async function loadUploadedPdf(targetBrand, e) {
  const file = e.target.files && e.target.files[0];
  e.target.value = "";
  if (!file || !BRANDS[targetBrand]) return;

  deletedBrands[targetBrand] = false;
  if (targetBrand === "allahMalak") {
    setAmfrDeletedPersisted(false);
  }
  setSyncPdfFlag(targetBrand, true);
  setBrandPdfEntry(targetBrand, file, null, file.name, "upload");
  showAll = false;
  syncInstantQrWithUploadedPdf(targetBrand, file);

  if (brandKey !== targetBrand) {
    brandKey = targetBrand;
    applyBrand();
  } else {
    syncOutputView();
  }
  if (typeof renderQr === "function") {
    renderQr();
  }

  let initialBytes = null;
  try {
    const buf = await file.arrayBuffer();
    initialBytes = new Uint8Array(buf.byteLength);
    initialBytes.set(new Uint8Array(buf));
    if (uploadedPdfs[targetBrand]) {
      uploadedPdfs[targetBrand].bytes = initialBytes;
    }
  } catch (_) {
    initialBytes = null;
  }

  try {
    await savePdfToDb(targetBrand, file, initialBytes);
  } catch (_) {}

  toast(`Uploaded ${BRANDS[targetBrand].short} PDF: ${file.name}`);
}

async function deleteUploadedPdf(targetBrand) {
  if (!BRANDS[targetBrand]) return;

  const hadPdf = hasUploadedPdf(targetBrand);
  deletedBrands[targetBrand] = true;
  if (targetBrand === "allahMalak") {
    setAmfrDeletedPersisted(true);
  }
  clearBrandPdfEntry(targetBrand);

  if (typeof customUrl !== "undefined" && brandKey === targetBrand) {
    customUrl = "";
  }

  try {
    await deletePdfFromDb(targetBrand);
  } catch (_) {}

  showAll = false;
  currentPage = 1;
  if (brandKey === targetBrand) {
    syncOutputView();
    if (typeof renderQr === "function") {
      renderQr();
    }
  }

  toast(
    targetBrand === "allahMalak"
      ? "Deleted AMFR PDF (showing AMFR HTML menu)"
      : hadPdf
        ? `Deleted ${BRANDS[targetBrand].short} PDF (switched to built-in HTML)`
        : `No ${BRANDS[targetBrand].short} PDF to delete`
  );
}

/* =======================================================================
   4J. QR CODE GENERATOR & CAMERA / IMAGE SCANNER
   ======================================================================= */
async function applyQrQueryParamsOnLoad() {
  try {
    var params = new URLSearchParams(window.location.search || "");
    var qBrand = String(params.get("brand") || "").trim().toLowerCase();
    var brandChanged = false;

    if (qBrand === "amfr" || qBrand === "allahmalak" || qBrand === "allah_malak") {
      if (isButtonAllowed("allowBrandAmfrButton")) {
        brandKey = "allahMalak";
        brandChanged = true;
      }
    } else if (qBrand === "continental") {
      if (isButtonAllowed("allowBrandContinentalButton")) {
        brandKey = "continental";
        brandChanged = true;
      }
    }

    if (brandChanged && typeof applyBrand === "function") {
      applyBrand();
    }

    var qPdf = String(params.get("pdf") || "").trim();
    if (qPdf) {
      var pdfUrl = normalizeLink(qPdf);
      customUrl = pdfUrl;
      await loadPdfFromScannedUrl(pdfUrl);
    }
  } catch (_) {}
}

function normalizeLink(raw) {
  var cleaned = String(raw || "").trim();
  if (!cleaned) return "";
  if (/^data:application\/pdf/i.test(cleaned)) return cleaned;
  if (/^blob:/i.test(cleaned)) return "";
  if (/^(?:\.\/|\.\.\/|\/)/.test(cleaned)) {
    try {
      return new URL(cleaned, window.location.href).href;
    } catch (_) {
      return cleaned;
    }
  }
  return /^https?:\/\//i.test(cleaned) ? cleaned : "https://" + cleaned;
}

function getUploadedPdfLink() {
  if (
    typeof hasUploadedPdf === "function" &&
    hasUploadedPdf(brandKey) &&
    typeof uploadedPdfBlobUrls === "object" &&
    uploadedPdfBlobUrls &&
    uploadedPdfBlobUrls[brandKey]
  ) {
    return uploadedPdfBlobUrls[brandKey];
  }
  return "";
}

function getBrandQuerySlug(key = brandKey) {
  return key === "allahMalak" ? "amfr" : "continental";
}

function getDefaultHostedUrl() {
  var isHtmlMode = String(typeof OUTPUT_DISPLAY_MODE !== "undefined" ? OUTPUT_DISPLAY_MODE : "").toLowerCase() === "html";
  var hasUploaded = typeof hasUploadedPdf === "function" ? hasUploadedPdf(brandKey) : false;
  var relativePdf =
    !isHtmlMode &&
    hasUploaded &&
    typeof HOSTED_PDF_URLS === "object" &&
    HOSTED_PDF_URLS &&
    HOSTED_PDF_URLS[brandKey]
      ? String(HOSTED_PDF_URLS[brandKey]).trim()
      : "";

  var baseHref = "";
  if (window.location.protocol === "http:" || window.location.protocol === "https:") {
    baseHref = window.location.href.split("#")[0];
  } else if (typeof LIVE_BASE_URL === "string" && LIVE_BASE_URL.trim()) {
    baseHref = LIVE_BASE_URL.trim();
  }

  if (baseHref) {
    try {
      var appUrl = new URL(baseHref);
      appUrl.searchParams.set("brand", getBrandQuerySlug(brandKey));
      if (relativePdf) {
        var resolvedPdf = new URL(relativePdf, appUrl.href);
        resolvedPdf.searchParams.set("v", String(Date.now()).slice(-6));
        appUrl.searchParams.set("pdf", resolvedPdf.href);
      } else {
        appUrl.searchParams.delete("pdf");
      }
      return appUrl.href;
    } catch (_) {}
  }

  return "";
}

function getQrPayload() {
  var customLink = normalizeLink(customUrl);
  if (customLink) {
    return customLink;
  }
  var hosted = getDefaultHostedUrl();
  if (hosted && /^https?:\/\//i.test(hosted)) {
    return hosted;
  }
  var uploadedLink = getUploadedPdfLink();
  if (uploadedLink) {
    return uploadedLink;
  }
  var b = BRANDS[brandKey];
  return b.name + " " + b.urdu + " | " + b.address + " | Tel: " + b.phone + " | " + b.tax;
}

function onQrUrlInput(v) {
  var inputEl = document.getElementById("qr-url-input");
  customUrl = String((inputEl ? inputEl.value : v) || "").trim();
  renderQr();
}

function renderQr() {
  var b = BRANDS[brandKey];
  var qrLabelEl = document.getElementById("qr-label");
  if (qrLabelEl) qrLabelEl.textContent = b.name + " " + b.urdu;

  var urlInput = document.getElementById("qr-url-input");
  if (urlInput && document.activeElement !== urlInput && urlInput.value !== customUrl) {
    urlInput.value = customUrl;
  }

  var payload = getQrPayload();
  var isShareableLink = /^https?:\/\//i.test(payload);

  var box = document.getElementById("qr-payload-box");
  if (box) {
    box.value = payload;
  }

  var typeNote = document.getElementById("qr-type-note");
  var canvas = document.getElementById("qr-canvas");
  if (!canvas) return;

  var baseSize = 240;
  canvas.width = baseSize;
  canvas.height = baseSize;

  var ctx = canvas.getContext("2d");
  var fg = "#000000";
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (!payload) {
    if (typeNote) {
      typeNote.textContent = "Enter a public https:// link above to generate a QR code.";
    }
    return;
  }

  function setStatusNote(errMsg) {
    if (!typeNote) return;
    if (errMsg) {
      typeNote.textContent = "QR error: " + errMsg;
      return;
    }
    if (isShareableLink) {
      var hasUploaded = typeof hasUploadedPdf === "function" ? hasUploadedPdf(brandKey) : false;
      typeNote.textContent = hasUploaded
        ? "Uploaded PDF active — phone-ready link: " + payload
        : "HTML menu active — phone-ready link: " + payload;
    } else {
      typeNote.textContent = "Local preview only: open on your live https:// site or paste a public https:// PDF link above for phone scanning.";
    }
  }

  if (window.QRCode && typeof window.QRCode.toCanvas === "function") {
    try {
      window.QRCode.toCanvas(
        canvas,
        payload,
        {
          width: baseSize,
          margin: 4,
          color: {
            dark: fg,
            light: "#FFFFFF"
          }
        },
        function (err) {
          if (err) {
            setStatusNote(err.message || String(err));
            return;
          }
          setStatusNote("");
        }
      );
      return;
    } catch (err) {
      setStatusNote(err.message || String(err));
      return;
    }
  }

  if (typeof window.QRCode === "function") {
    try {
      var tempHost = document.createElement("div");
      new window.QRCode(tempHost, {
        text: payload,
        width: baseSize,
        margin: 4,
        colorDark: fg,
        colorLight: "#FFFFFF"
      });
      var generatedImg = tempHost.querySelector("img");
      var generatedCanvas = tempHost.querySelector("canvas");
      if (generatedCanvas) {
        canvas.width = generatedCanvas.width || baseSize;
        canvas.height = generatedCanvas.height || baseSize;
        ctx.drawImage(generatedCanvas, 0, 0, canvas.width, canvas.height);
        setStatusNote("");
        return;
      }
      if (generatedImg) {
        var drawFromImg = function () {
          canvas.width = generatedImg.naturalWidth || baseSize;
          canvas.height = generatedImg.naturalHeight || baseSize;
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(generatedImg, 0, 0, canvas.width, canvas.height);
          setStatusNote("");
        };
        if (generatedImg.complete && generatedImg.naturalWidth > 0) {
          drawFromImg();
        } else {
          generatedImg.onload = drawFromImg;
          generatedImg.onerror = function () {
            setStatusNote("Could not render QR image.");
          };
        }
        return;
      }
    } catch (err) {
      setStatusNote(err.message || String(err));
      return;
    }
  }

  setStatusNote("QR library not loaded.");
}

function openQrModal() {
  if (!isButtonAllowed("allowQrScanButton")) return;
  var m = document.getElementById("qr-modal");
  if (!m) return;
  m.classList.remove("hidden");
  m.classList.add("flex");
  renderQr();
}

function closeQrModal() {
  stopCam();
  var m = document.getElementById("qr-modal");
  if (!m) return;
  m.classList.add("hidden");
  m.classList.remove("flex");
}

function downloadQrPng() {
  var canvas = document.getElementById("qr-canvas");
  if (!canvas) return;
  var a = document.createElement("a");
  a.download = brandKey + "-menu-qr.png";
  a.href = canvas.toDataURL("image/png");
  a.click();
  toast("QR PNG saved");
}

async function startCam() {
  var msg = document.getElementById("cam-msg");
  var badge = document.getElementById("cam-status");
  var video = document.getElementById("cam-video");
  if (!msg || !badge || !video) return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    msg.textContent = "Camera not available here. Use 'Test Scan → PDF'.";
    return;
  }
  try {
    stopCam();
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
    video.srcObject = stream;
    video.classList.remove("hidden");
    msg.classList.add("hidden");
    await video.play();
    badge.textContent = "Scanning";
    var det = typeof window.BarcodeDetector === "function" ? new window.BarcodeDetector({ formats: ["qr_code"] }) : null;
    var loop = async function () {
      if (!stream) return;
      if (det && video.readyState >= 2) {
        try {
          var res = await det.detect(video);
          if (res && res[0] && res[0].rawValue) {
            onScanned(res[0].rawValue);
            return;
          }
        } catch (e) {}
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  } catch (err) {
    badge.textContent = "Unavailable";
    msg.classList.remove("hidden");
    msg.textContent = "Camera blocked/unavailable (" + (err.message || "permission") + "). Use 'Test Scan → PDF'.";
  }
}

function stopCam() {
  if (raf) cancelAnimationFrame(raf);
  raf = null;
  if (stream) {
    stream.getTracks().forEach(function (t) {
      t.stop();
    });
    stream = null;
  }
  var v = document.getElementById("cam-video");
  var msg = document.getElementById("cam-msg");
  var badge = document.getElementById("cam-status");
  if (v) {
    v.pause();
    v.srcObject = null;
    v.classList.add("hidden");
  }
  if (msg) msg.classList.remove("hidden");
  if (badge) badge.textContent = "Ready";
}

async function scanImageFile(e) {
  var f = e.target.files && e.target.files[0];
  e.target.value = "";
  if (!f) return;

  if (typeof window.BarcodeDetector === "function") {
    try {
      var bmp = await createImageBitmap(f);
      var det = new window.BarcodeDetector({ formats: ["qr_code"] });
      var res = await det.detect(bmp);
      if (res && res[0] && res[0].rawValue) {
        onScanned(res[0].rawValue);
        return;
      }
    } catch (_) {}
  }

  toast("Could not read QR code from image; use 'Test Scan → PDF'");
}

function simulateScanOpenPdf() {
  onScanned(getQrPayload());
}

function buildCacheBustedPdfUrl(rawUrl) {
  try {
    var u = new URL(rawUrl, window.location.href);
    if (u.protocol === "http:" || u.protocol === "https:") {
      u.searchParams.set("t", String(Date.now()));
    }
    return u.href;
  } catch (_) {
    return rawUrl;
  }
}

async function loadPdfFromScannedUrl(scannedUrl, targetBrand = brandKey) {
  try {
    var fetchUrl = buildCacheBustedPdfUrl(scannedUrl);
    var res = await fetch(fetchUrl, { cache: "no-store" });
    if (!res.ok) return false;
    var buf = await res.arrayBuffer();
    if (!buf || buf.byteLength === 0) return false;
    var bytesCopy = new Uint8Array(buf.byteLength);
    bytesCopy.set(new Uint8Array(buf));
    var blob = new Blob([bytesCopy], { type: "application/pdf" });
    var fileName = (scannedUrl.split("/").pop() || (targetBrand + "-menu.pdf")).split("?")[0];
    deletedBrands[targetBrand] = false;
    if (targetBrand === "allahMalak" && typeof setAmfrDeletedPersisted === "function") {
      setAmfrDeletedPersisted(false);
    }
    setSyncPdfFlag(targetBrand, true);
    setBrandPdfEntry(targetBrand, blob, bytesCopy, fileName, "upload");
    if (typeof updateBrandButtonLabels === "function") {
      updateBrandButtonLabels();
    }
    showAll = false;
    currentPage = 1;
    syncOutputView();
    return true;
  } catch (_) {
    return false;
  }
}

async function onScanned(val) {
  stopCam();
  var cleaned = String(val || "").trim();
  var lastScanEl = document.getElementById("last-scan");
  if (lastScanEl) lastScanEl.textContent = "Last scan: " + cleaned;

  if (/^https?:\/\//i.test(cleaned)) {
    var targetPdfUrl = "";
    var scannedBrand = brandKey;
    try {
      var parsed = new URL(cleaned);
      var qBrand = String(parsed.searchParams.get("brand") || "").trim().toLowerCase();
      if ((qBrand === "amfr" || qBrand === "allahmalak" || qBrand === "allah_malak") && isButtonAllowed("allowBrandAmfrButton")) {
        scannedBrand = "allahMalak";
      } else if (qBrand === "continental" && isButtonAllowed("allowBrandContinentalButton")) {
        scannedBrand = "continental";
      }

      if (scannedBrand !== brandKey) {
        brandKey = scannedBrand;
        currentPage = 1;
        showAll = false;
        if (typeof applyBrand === "function") {
          applyBrand();
        }
      }

      var paramPdf = parsed.searchParams.get("pdf");
      if (paramPdf) {
        targetPdfUrl = new URL(paramPdf, parsed.href).href;
      } else if (/\.pdf$/i.test(parsed.pathname)) {
        targetPdfUrl = parsed.href;
      }
    } catch (_) {
      if (/\.pdf(\?|#|$)/i.test(cleaned)) {
        targetPdfUrl = cleaned;
      }
    }

    if (targetPdfUrl) {
      var loaded = await loadPdfFromScannedUrl(targetPdfUrl, scannedBrand);
      if (loaded) {
        closeQrModal();
        toast("Loaded updated PDF");
        return;
      }
    }

    // Same-device uploaded PDF fallback when scanning a link without a reachable remote PDF
    if (typeof shouldShowPdfOutput === "function" && shouldShowPdfOutput(scannedBrand)) {
      syncOutputView();
      closeQrModal();
      toast("Showing uploaded PDF");
      return;
    }

    window.open(cleaned, "_blank", "noopener,noreferrer");
    closeQrModal();
    toast("Opened scanned menu link");
    return;
  }

  if (/^data:application\/pdf/i.test(cleaned)) {
    try {
      var res = await fetch(cleaned);
      var blob = await res.blob();
      var buf = await blob.arrayBuffer();
      var bytesCopy = new Uint8Array(buf.byteLength);
      bytesCopy.set(new Uint8Array(buf));
      deletedBrands[brandKey] = false;
      setSyncPdfFlag(brandKey, true);
      setBrandPdfEntry(brandKey, blob, bytesCopy, brandKey + "-scanned.pdf", "upload");
      if (typeof updateBrandButtonLabels === "function") {
        updateBrandButtonLabels();
      }
      showAll = false;
      currentPage = 1;
      syncOutputView();
      closeQrModal();
      toast("Loaded scanned PDF");
      return;
    } catch (_) {}
  }

  if (shouldShowPdfOutput(brandKey)) {
    syncOutputView();
    toast("Showing uploaded PDF");
  } else {
    goPage(1);
    toast("Showing HTML Menu");
  }
  closeQrModal();
}

/* =======================================================================
   4K. EVENT BINDING & FAST APP INITIALIZATION
   ======================================================================= */
function bindUiControls() {}

window.selectBrand = selectBrand;
window.changePage = changePage;
window.goPage = goPage;
window.toggleShowAll = toggleShowAll;
window.loadUploadedPdf = loadUploadedPdf;
window.deleteUploadedPdf = deleteUploadedPdf;
window.openQrModal = openQrModal;
window.closeQrModal = closeQrModal;
window.onQrUrlInput = onQrUrlInput;
window.downloadQrPng = downloadQrPng;
window.startCam = startCam;
window.stopCam = stopCam;
window.scanImageFile = scanImageFile;
window.simulateScanOpenPdf = simulateScanOpenPdf;

async function loadRemoteButtonPermissions() {
  try {
    const res = await fetch(`./config.json?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const remoteFlags = await res.json();
    if (!remoteFlags || typeof remoteFlags !== "object") return;

    if (typeof BACKEND_ACCESS_CONFIG === "object" && BACKEND_ACCESS_CONFIG !== null) {
      Object.assign(BACKEND_ACCESS_CONFIG, remoteFlags);
    }
    applyBackendFeatureFlags();
  } catch (_) {
    applyBackendFeatureFlags();
  }
}

function applyQueryBrandImmediate() {
  try {
    const params = new URLSearchParams(window.location.search || "");
    const qBrand = String(params.get("brand") || "").trim().toLowerCase();
    if (qBrand === "amfr" || qBrand === "allahmalak" || qBrand === "allah_malak") {
      if (isButtonAllowed("allowBrandAmfrButton")) {
        brandKey = "allahMalak";
      }
    } else if (qBrand === "continental") {
      if (isButtonAllowed("allowBrandContinentalButton")) {
        brandKey = "continental";
      }
    }
  } catch (_) {}
}

function initMenuApp() {
  try {
    if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions && !window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    }
  } catch (_) {}

  try {
    applyQueryBrandImmediate();
    bindUiControls();
    bindMidPageArrows();
    applyBrand();
    applyBackendFeatureFlags();
    renderQr();
  } catch (_) {}

  document.body.classList.add("ui-ready");

  Promise.all([
    loadRemoteButtonPermissions().catch(function () {}),
    loadSavedPdfsFromStorage().catch(function () {}),
    Promise.resolve().then(function () {
      if (typeof applyQrQueryParamsOnLoad === "function") {
        return applyQrQueryParamsOnLoad();
      }
    }).catch(function () {})
  ]).finally(function () {
    try {
      applyBackendFeatureFlags();
      renderQr();
      syncOutputView();
    } catch (_) {}
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMenuApp, { once: true });
} else {
  initMenuApp();
}