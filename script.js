/* =======================================================================
   GLOBAL URL VIEW OVERRIDE GUARD (MUST BE FIRST)
   ======================================================================= */
function getUrlViewOverride() {
  try {
    const params = new URLSearchParams(location.search || "");
    const v = String(params.get("view") || "").trim().toLowerCase();
    if (v === "html" || v === "menu") return "html";
    if (v === "pdf") return "pdf";
    return "";
  } catch (_) {
    return "";
  }
}
window.getUrlViewOverride = getUrlViewOverride;

function syncPdfUploadInputs(allowed) {
  document.querySelectorAll('input[type="file"][accept*="pdf"]').forEach((input) => {
    input.disabled = !allowed;
  });
}

/* =======================================================================
   4A. BACKEND SETTINGS & PERMISSIONS (EASY EDIT SECTION)
   ======================================================================= */
const DEFAULT_BRAND = "allahMalak"; // "allahMalak" | "continental"
const OUTPUT_DISPLAY_MODE = "auto";  // "auto" | "pdf" | "html"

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

const LIVE_BASE_URL = "https://ahmed-8899.github.io/amrmenu/";
const EMBEDDED_PDFS = { allahMalak: "", continental: "" };
const HOSTED_PDF_URLS = { allahMalak: "", continental: "./continental-menu.pdf" };

/* =======================================================================
   4B. BRAND DETAILS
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
   4C & 4D. MENU DATA
   ======================================================================= */
const CONTINENTAL_MENU_PAGES = [
  { page: 1, title: "Cover", kind: "cover" },
  {
    page: 2, title: "Appetizers, Soup & Pizza", kind: "menu", num: "1",
    sections: [
      { heading: "Appetizers", items: [["Jalapeno Rolls (4 Pieces)", "900"], ["Dynamite Chicken", "1050"], ["Dynamite Prawns", "2028"], ["Finger Fish (6 Pieces)", "1310"], ["Chicken Tempura", "890"], ["Crispy Chickn Wings (8 Pieces)", "890", "BBQ, Honey Mustard, Spicy Hot"], ["Chicken Strips", "890"], ["Mozzarella Cheese Stick", "990"], ["(4 Pieces) Fries", "520", "Garlic Mayo, Cheese, BBQ"]] },
      { heading: "Soup & Salad", items: [["Grilled Chicken Salad", "810"], ["Cream of Chicken Soup", "480", "Single Serving"], ["Cream of Mushroom Soup", "480", "Single Serving"], ["Cream of Broccoli Soup", "480", "Single Serving"], ["Creamy Sea Food Chowder Soup", "580", "Single Serving"]] },
      { heading: "Pizza (10inch)", items: [["Tikka Pizza", "1460"], ["Fajita Pizza", "1460"], ["Supreme Pizza", "1460"], ["Malai Pizza", "1580"], ["Kabab Pizza", "1580"], ["Beef Special Pizza", "1580"]] }
    ]
  },
  {
    page: 3, title: "Burgers & Paninis", kind: "menu", num: "2",
    sections: [
      { heading: "Burgers", sub: "Served with French Fries and Cole Slaw", items: [["Beef Burger", "760", "Mexican, BBQ, Spicy Jerk, Jalapeno, Royal Mushroom"], ["Lounge Zinger Burger", "570", "Served with Fries Coleslaw & Tin Pack"], ["Grill Chicken Burger", "700", "Mexican, BBQ, Spicy Jerk, Jalapeno, Royal Mushroom"], ["Lounge Special Beef Burger", "950", "Double Patty"], ["Lounge Special Chicken Burger", "920", "Double Patty"], ["Kids Happy Meal", "900", "Burger + Fries + Nuggets"]] },
      { heading: "Panini Sandwiches", items: [["Chicken Maxicana Sandwich", "800"], ["Chicken Mushroom Sandwich", "800"], ["Club Sandwich", "800"], ["Grill Chicken Sandwich", "800"], ["Pizza Sandwich", "800"], ["Tikka Sandwich", "800"], ["Malai Sandwich", "800"]] }
    ]
  },
  {
    page: 4, title: "Steaks & Main Course", kind: "menu", num: "3",
    sections: [
      { heading: "Chicken Steaks", sub: "Served with Sauteed Vegetables & Mashed Potato/Rice", items: [["Mexican Steak", "1499"], ["Black Pepper Steak", "1499"], ["Jalapeno Steak", "1499"], ["Mushroom Steak", "1499"], ["BBQ Steak", "1499"], ["Tarragon Steak", "1499"], ["Moroccan Steak", "1499"], ["Grilled Chicken (with Caper Sauce)", "1499"], ["Red Dragon Steak", "1499"], ["Spicy Mustard Steak", "1499"]] },
      { heading: "Main Course", items: [["Grilled Stuff Chicken (With Rice)", "1499"], ["Grill Thai with Spicy Red Sauce (With Rice)", "1499"], ["Marco Polo Chicken (With Rice)", "1499"], ["Parmesan Crispy Chicken (With Pasta)", "1499"], ["Swiss Polo Chicken (With Rice)", "1499"], ["Mutton Chops (With Rice)", "1499"]] },
      { heading: "Beef Steak", sub: "Served with Sauteed Vegetables & Mashed Potato", items: [["Beef Fillet Steak (250 gram Beef)", "2450", "BBQ, Mushroom, Black Pepper, Jalapeno, Mexican"], ["Ribeye Beef Steak (with Bone 500gram)", "2450", "BBQ, Mushroom, Black Pepper, Jalapeno, Tarragon and Moroccan"]] }
    ]
  },
  {
    page: 5, title: "Pasta, Wraps & Seafood", kind: "menu", num: "4",
    sections: [
      { heading: "Pasta", items: [["Red Sause Pasta", "1100"], ["Spicy Fettuccine Pasta", "1100"], ["Mushroom Pasta", "1100"], ["Alfredo Pasta", "1100"], ["Beef Bolgnese Pasta (Spaghetti)", "1100"]] },
      { heading: "Wraps", sub: "Served with Fries", items: [["Malai Wrap", "680"], ["Kabab Wrap", "680"]] },
      { heading: "Seafood Special", items: [["Fish and Chips", "1730"], ["Fish Steak", "1900"], ["Baked Fish", "1900"], ["Crusted Fish (With Rice)", "1900"]] },
      { heading: "Side Orders", items: [["Mashed Potato", "210"], ["Sauteed Vegetable", "210"], ["Extra Cheese", "210"], ["Sause", "210"], ["Rice", "210"]] }
    ]
  },
  {
    page: 6, title: "Mocktails & Desserts", kind: "menu", num: "5",
    sections: [
      { heading: "Mocktails", items: [["Pina Colada", "580"], ["Mint Margarita", "350"], ["Blue Lagoon", "580"], ["Purple Heaven", "525"], ["Lady in Red", "525"], ["Electric Lemonade", "525"], ["Angel Kiss", "525"], ["Lovely Day", "525"], ["Blue Heaven", "525"], ["Apple Mint", "525"], ["Cold Coffee", "525"]] },
      { heading: "Desserts & Chillers", items: [["Mango Chillers", "630"], ["Mix Berry Peach Chillers", "630"], ["Strawberry Chillers", "630"], ["Molten Lava (with Ice Cream)", "750"], ["Brownie (with Ice Cream)", "750"]] }
    ]
  },
  {
    page: 7, title: "Shakes & Beverages", kind: "menu", num: "6",
    sections: [
      { heading: "Milky Shakes", items: [["Mango Shake with ice creem", ""], ["Banana Shake with ice creem", ""], ["Banana Dates", "680"], ["Kit Kat Shake", "680"], ["Cookie & Cream Shake", "680"], ["OMG Shake", "680"], ["Chocolate Shake", "680"], ["Vanilla Shake", "680"], ["CoCo Loco Shake", "680"]] },
      { heading: "Beverages", items: [["Latte", "400"], ["Cappuccino", "400"], ["Cardamom Tea", "400"], ["Cold Drink", "150"], ["Water Large", "150"], ["Water Small", "75"]] },
      { heading: "Hi Tea Platter", items: [["Hi Tea Platter", "Platter"]] }
    ]
  },
  { page: 8, title: "Back Cover", kind: "back" }
];

const AMFR_MENU_PAGES = [
  { page: 1, title: "Cover", kind: "cover" },
  { page: 2, title: "Starters, Soups & Salads", kind: "menu", num: "1", sections: [{ heading: "AMFR Starters", items: [["Chicken Pakora (12 Pieces)", "750"], ["Fish Pakora (Seasonal)", "1250"], ["Crispy Finger Fish (6 Pieces)", "1290"], ["Chicken Samosa (4 Pieces)", "420"], ["Masala Fries", "450", "Chatpata Special Spice"], ["Dahi Bhallay", "380"]] }, { heading: "Traditional Soups & Salads", items: [["Chicken Corn Soup", "450", "Single Bowl / Family Bowl Rs. 1150"], ["Hot & Sour Soup", "480", "Single Bowl / Family Bowl Rs. 1200"], ["Fresh Green Salad", "220"], ["Kachumar Salad", "250"], ["Russian Salad", "520"], ["Mint Raita / Zeera Raita", "180"]] }] },
  { page: 3, title: "Chicken & Mutton Karahi", kind: "menu", num: "2", sections: [{ heading: "Chicken Karahi Special", sub: "Prepared Fresh in Desi Ghee / Cooking Oil (Half / Full)", items: [["AMFR Special Chicken Karahi", "1350", "Half / Full Rs. 2450"], ["Chicken Makhni Karahi", "1450", "Half / Full Rs. 2650"], ["Chicken White Karahi", "1450", "Half / Full Rs. 2650"], ["Chicken Achari Karahi", "1380", "Half / Full Rs. 2500"], ["Chicken Shinwari Karahi", "1400", "Half / Full Rs. 2550"], ["Chicken Peshawari Karahi", "1380", "Half / Full Rs. 2500"]] }, { heading: "Mutton Karahi Special", sub: "Fresh Tender Mutton (Half / Full)", items: [["AMFR Special Mutton Karahi", "2350", "Half / Full Rs. 4450"], ["Mutton Shinwari Karahi", "2450", "Half / Full Rs. 4600"], ["Mutton White Karahi", "2500", "Half / Full Rs. 4700"], ["Mutton Makhni Karahi", "2500", "Half / Full Rs. 4700"]] }] },
  { page: 4, title: "Boneless Handi & Desi Curries", kind: "menu", num: "3", sections: [{ heading: "Boneless Chicken Handi", sub: "Served Hot in Clay Handi", items: [["AMFR Special Reshmi Handi", "1580"], ["Chicken Makhni Handi", "1550"], ["Chicken Malai Boti Handi", "1620"], ["Chicken Jalfrezi", "1350"], ["Chicken Shashlik with Rice", "1420"], ["Chicken Ginger", "1380"]] }, { heading: "Desi Specialties", items: [["Mutton Kunna (Special)", "2450"], ["Mutton Qorma", "2250"], ["Chicken Qorma", "1290"], ["Dal Mash Fry (Desi Ghee)", "650"], ["Dal Chana Fry", "580"], ["Mix Vegetable Bhujia", "550"]] }] },
  { page: 5, title: "Live BBQ & Family Platters", kind: "menu", num: "4", sections: [{ heading: "Charcoal BBQ", items: [["Chicken Tikka Piece (Leg / Chest)", "480"], ["Chicken Malai Boti (12 Pieces)", "1150"], ["Chicken Tikka Boti (12 Pieces)", "1050"], ["Chicken Reshmi Kabab (4 Seekh)", "980"], ["Beef Seekh Kabab (4 Seekh)", "1050"], ["Mutton Chops BBQ (6 Pieces)", "1950"], ["Grilled Fish Tikka (Seasonal)", "1650"]] }, { heading: "AMFR Family BBQ Platters", items: [["AMFR Mini Platter (Serves 2-3)", "2650", "Tikka, Malai Boti, Seekh Kabab, 2 Naan & Raita"], ["AMFR Royal Family Platter (Serves 5-6)", "5200", "Full BBQ Assortment, Chicken Karahi, Biryani & Naan"]] }] },
  { page: 6, title: "Biryani, Pulao & Tandoor", kind: "menu", num: "5", sections: [{ heading: "Rice, Biryani & Pulao", items: [["AMFR Special Chicken Biryani", "650", "Served with Raita & Salad"], ["Mutton Pulao", "1150", "Traditional Yakhni Pulao"], ["Chicken Egg Fried Rice", "780"], ["Chicken Manchurian with Rice", "1290"], ["Plain Steamed Basmati Rice", "420"]] }, { heading: "Live Tandoor (Naan & Roti)", items: [["Roghni Naan", "120"], ["Garlic Naan", "140"], ["Kalonji Naan", "130"], ["Cheese Naan", "350"], ["Chicken Qeema Naan", "420"], ["Khamiri Roti / Sada Roti", "50"]] }] },
  { page: 7, title: "Desserts, Lassi & Beverages", kind: "menu", num: "6", sections: [{ heading: "Traditional Desserts", items: [["Shahi Kheer (Special)", "380"], ["Hot Gulab Jamun (2 Pieces)", "260"], ["Gajar Halwa (Seasonal)", "450"], ["Kulfi Falooda", "420"]] }, { heading: "Lassi & Beverages", items: [["Sweet / Salted Punjabi Lassi", "320"], ["Mango Lassi", "380"], ["Fresh Mint Margarita", "340"], ["Peshawari Kehwa (Green Tea)", "160"], ["Doodh Patti Chai", "200"], ["Soft Drink (Reg / 1.5 Ltr)", "140"], ["Mineral Water (Small / Large)", "75"]] }] },
  { page: 8, title: "Back Cover", kind: "back" }
];

const BRAND_MENUS = { continental: CONTINENTAL_MENU_PAGES, allahMalak: AMFR_MENU_PAGES };

/* =======================================================================
   4E. PDF STORAGE (HOSTED FALLBACK + UPLOADED / INDEXEDDB)
   ======================================================================= */
const PDF_DB_NAME = "MenuPdfStoreDB";
const PDF_DB_STORE = "pdfs";
const AMFR_DELETED_STORAGE_KEY = "amfr_pdf_deleted_flag";
const CONTINENTAL_DELETED_STORAGE_KEY = "continental_pdf_deleted_flag";
const PDF_FLAG_STORAGE_PREFIX = "menu_has_pdf_";
const PDF_RENDER_SCALE = window.innerWidth < 920 ? 1.15 : 1.00;
const LOCAL_PDF_WORKER_SRC = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

let brandKey = "allahMalak";
let currentPage = 1;
let showAll = false;
let customUrl = "";
let forceHtmlFromLink = false;
let outputGen = 0;
let stream = null;
let raf = null;

const linkHtmlBrands = { allahMalak: true, continental: false };
const uploadedPdfBlobUrls = { allahMalak: "", continental: "" };
const uploadedPdfs = {
  allahMalak: { file: null, bytes: null, url: null, name: "", pdfDoc: null, page: 1, totalPages: 0, renderSeq: 0, source: "", pageCache: null, docPromise: null, pageRenderPromises: null, _backgroundPreRenderStarted: false },
  continental: { file: null, bytes: null, url: null, name: "", pdfDoc: null, page: 1, totalPages: 0, renderSeq: 0, source: "", pageCache: null, docPromise: null, pageRenderPromises: null, _backgroundPreRenderStarted: false }
};
const deletedBrands = { allahMalak: false, continental: false };
const hostedPdfFetchPromises = { allahMalak: null, continental: null };
const hostedPdfLoading = { allahMalak: false, continental: false };

function getUrlBrandKey() {
  try {
    const params = new URLSearchParams(location.search || "");
    const raw = String(params.get("brand") || "").trim().toLowerCase();
    if (raw === "amfr" || raw === "allahmalak" || raw === "allah_malak") return "allahMalak";
    if (raw === "continental") return "continental";
    return "";
  } catch (_) {
    return "";
  }
}

function markLinkHtmlBrand(key, enabled = true) {
  if (key === "allahMalak") {
    linkHtmlBrands.allahMalak = true;
    return;
  }
  if (key === "continental") {
    linkHtmlBrands.continental = Boolean(enabled);
  }
}

function isBrandHtmlLockedFromLink(key = brandKey) {
  if (key === "allahMalak") return true;
  const override = typeof getUrlViewOverride === "function" ? getUrlViewOverride() : "";
  const urlBrand = getUrlBrandKey();
  if (override === "html" && (!urlBrand || urlBrand === key)) return true;
  if (linkHtmlBrands[key]) return true;
  if (key === brandKey && forceHtmlFromLink) {
    return !urlBrand || urlBrand === key;
  }
  return false;
}

function getPdfFlagStorageKey(key) { return `${PDF_FLAG_STORAGE_PREFIX}${key}`; }
function setSyncPdfFlag(key, hasPdfFlag) {
  try { hasPdfFlag ? localStorage.setItem(getPdfFlagStorageKey(key), "1") : localStorage.removeItem(getPdfFlagStorageKey(key)); } catch (_) {}
}
function getSyncPdfFlag(key) {
  try { return localStorage.getItem(getPdfFlagStorageKey(key)) === "1"; } catch (_) { return false; }
}
function isAmfrDeletedPersisted() {
  try { return localStorage.getItem(AMFR_DELETED_STORAGE_KEY) === "true"; } catch (_) { return false; }
}
function setAmfrDeletedPersisted(deleted) {
  try { deleted ? localStorage.setItem(AMFR_DELETED_STORAGE_KEY, "true") : localStorage.removeItem(AMFR_DELETED_STORAGE_KEY); } catch (_) {}
}
function isContinentalDeletedPersisted() {
  try { return localStorage.getItem(CONTINENTAL_DELETED_STORAGE_KEY) === "true"; } catch (_) { return false; }
}
function setContinentalDeletedPersisted(deleted) {
  try { deleted ? localStorage.setItem(CONTINENTAL_DELETED_STORAGE_KEY, "true") : localStorage.removeItem(CONTINENTAL_DELETED_STORAGE_KEY); } catch (_) {}
}
function isBrandDeletedPersisted(key) {
  return key === "continental" ? isContinentalDeletedPersisted() : isAmfrDeletedPersisted();
}
function setBrandDeletedPersisted(key, deleted) {
  if (key === "continental") setContinentalDeletedPersisted(deleted);
  else setAmfrDeletedPersisted(deleted);
}
function isAmfrPdfBlocked() { return Boolean(deletedBrands.allahMalak || isAmfrDeletedPersisted()); }
function isBrandPdfBlocked(key) {
  return Boolean(deletedBrands[key] || isBrandDeletedPersisted(key));
}
function getActiveMenuPages(key = brandKey) { return BRAND_MENUS[key] || CONTINENTAL_MENU_PAGES; }

function isHtmlRequestedInUrl() {
  return isBrandHtmlLockedFromLink(brandKey);
}

function isAmfrHtmlLocked() {
  return brandKey === "allahMalak";
}

function hardLockHtmlView() {
  outputGen++;
  forceHtmlFromLink = brandKey === "allahMalak" ? true : forceHtmlFromLink;
  if (brandKey === "allahMalak") {
    markLinkHtmlBrand("allahMalak", true);
  }
  const upBox = document.getElementById("uploaded-pages");
  const builtInEl = document.getElementById("builtin-pages");
  if (upBox) {
    upBox.classList.add("hidden");
    upBox.innerHTML = "";
  }
  renderBuiltInPages();
  if (builtInEl) builtInEl.classList.remove("hidden");
  updatePageVisibility();
}

function showPdfLoadingPlaceholder(key = "continental") {
  const builtInEl = document.getElementById("builtin-pages");
  const upBox = document.getElementById("uploaded-pages");
  if (builtInEl) builtInEl.classList.add("hidden");
  if (!upBox) return;
  upBox.classList.remove("hidden");
  const hasCanvas = Boolean(upBox.querySelector("canvas"));
  if (!hasCanvas) {
    const label = BRANDS[key]?.short || "Continental";
    upBox.innerHTML = `<div class="pdf-sheet-frame"><div class="pdf-sheet-label">Loading ${esc(label)} PDF…</div></div>`;
  }
}

function openPdfDb() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return reject(new Error("IndexedDB not supported"));
    const req = indexedDB.open(PDF_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(PDF_DB_STORE)) db.createObjectStore(PDF_DB_STORE, { keyPath: "brand" });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function savePdfToDb(brand, file, bytesCopy) {
  const db = await openPdfDb();
  const payloadBlob = bytesCopy ? new Blob([bytesCopy], { type: file.type || "application/pdf" }) : file;
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PDF_DB_STORE, "readwrite");
    tx.objectStore(PDF_DB_STORE).put({ brand, name: file.name || `${brand}-menu.pdf`, type: file.type || "application/pdf", blob: payloadBlob });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function getPdfFromDb(brand) {
  const db = await openPdfDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PDF_DB_STORE, "readonly");
    const req = tx.objectStore(PDF_DB_STORE).get(brand);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

async function deletePdfFromDb(brand) {
  const db = await openPdfDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PDF_DB_STORE, "readwrite");
    tx.objectStore(PDF_DB_STORE).delete(brand);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function setBrandPdfEntry(key, blob, bytes, name, source = "upload") {
  const existing = uploadedPdfs[key];
  if (existing && existing.url && existing.file !== blob) { try { URL.revokeObjectURL(existing.url); } catch (_) {} }
  const blobUrl = URL.createObjectURL(blob);
  if (uploadedPdfBlobUrls[key] && uploadedPdfBlobUrls[key] !== blobUrl) { try { URL.revokeObjectURL(uploadedPdfBlobUrls[key]); } catch (_) {} }
  uploadedPdfBlobUrls[key] = blobUrl;
  uploadedPdfs[key] = {
    file: blob, bytes: bytes || null, url: blobUrl, name: name || `${key}-menu.pdf`,
    pdfDoc: null, page: 1, totalPages: 0, renderSeq: 0, source,
    pageCache: new Map(), docPromise: null, pageRenderPromises: new Map(), _backgroundPreRenderStarted: false
  };
  setSyncPdfFlag(key, true);
}

function clearBrandPdfEntry(key) {
  const existing = uploadedPdfs[key];
  if (existing && existing.url) { try { URL.revokeObjectURL(existing.url); } catch (_) {} }
  if (uploadedPdfBlobUrls[key]) { try { URL.revokeObjectURL(uploadedPdfBlobUrls[key]); } catch (_) {} uploadedPdfBlobUrls[key] = ""; }
  uploadedPdfs[key] = {
    file: null, bytes: null, url: null, name: "", pdfDoc: null, page: 1, totalPages: 0, renderSeq: 0,
    source: "", pageCache: null, docPromise: null, pageRenderPromises: null, _backgroundPreRenderStarted: false
  };
  setSyncPdfFlag(key, false);
}

function hasAvailablePdf(key = brandKey) {
  if (key === "allahMalak") return false;
  if (isBrandPdfBlocked(key)) return false;
  const cur = uploadedPdfs[key];
  if (!cur || (!cur.file && !cur.bytes)) return false;
  return cur.source === "upload" || cur.source === "db" || cur.source === "hosted";
}

function hasUploadedPdf(key = brandKey) {
  return hasAvailablePdf(key);
}

function canHaveHostedPdf(key = brandKey) {
  if (key === "allahMalak") return false;
  if (isBrandPdfBlocked(key)) return false;
  return Boolean(String(HOSTED_PDF_URLS[key] || "").trim());
}

async function tryFetchHostedPdf(key = brandKey) {
  if (!canHaveHostedPdf(key)) return false;
  if (hostedPdfFetchPromises[key]) return hostedPdfFetchPromises[key];

  hostedPdfLoading[key] = true;
  hostedPdfFetchPromises[key] = (async () => {
    try {
      const rawUrl = String(HOSTED_PDF_URLS[key] || "").trim();
      const url = new URL(rawUrl, location.href);
      const res = await fetch(url.toString(), { cache: "default" });
      if (!res.ok) return false;
      const buf = await res.arrayBuffer();
      const bytes = new Uint8Array(buf);
      const blob = new Blob([bytes], { type: "application/pdf" });
      setBrandPdfEntry(key, blob, bytes, `${key}-menu.pdf`, "hosted");
      await ensurePdfDocument(uploadedPdfs[key]).catch(() => {});
      return true;
    } catch (_) {
      return false;
    } finally {
      hostedPdfLoading[key] = false;
      hostedPdfFetchPromises[key] = null;
    }
  })();

  return hostedPdfFetchPromises[key];
}

async function loadSavedPdfsFromStorage() {
  deletedBrands.allahMalak = true;
  deletedBrands.continental = isContinentalDeletedPersisted();
  linkHtmlBrands.allahMalak = true;
  linkHtmlBrands.continental = false;
  clearBrandPdfEntry("allahMalak");

  const key = "continental";
  if (brandKey === key && canHaveHostedPdf(key) && !hasAvailablePdf(key)) {
    showPdfLoadingPlaceholder(key);
  }

  let activeBrandChanged = false;
  if (!isBrandPdfBlocked(key)) {
    let loadedFromDb = false;
    try {
      const record = await getPdfFromDb(key);
      if (record && record.blob) {
        const blob = record.blob instanceof Blob ? record.blob : new Blob([record.blob], { type: record.type || "application/pdf" });
        setBrandPdfEntry(key, blob, null, record.name || `${key}-menu.pdf`, "db");
        await ensurePdfDocument(uploadedPdfs[key]).catch(() => {});
        loadedFromDb = true;
        if (key === brandKey) activeBrandChanged = true;
      }
    } catch (_) {}

    if (!loadedFromDb) {
      const loadedHosted = await tryFetchHostedPdf(key);
      if (loadedHosted && key === brandKey) activeBrandChanged = true;
    }
  }

  if (isBrandHtmlLockedFromLink(brandKey)) {
    hardLockHtmlView();
    renderQr();
    return;
  }

  if (activeBrandChanged) { applyBrand(); renderQr(); }
  syncOutputView();
  prewarmPdfDocuments();
}

/* =======================================================================
   4F. PERMISSIONS & FEATURE FLAGS
   ======================================================================= */
function isButtonAllowed(permissionName) {
  if (!BACKEND_ACCESS_CONFIG || !(permissionName in BACKEND_ACCESS_CONFIG)) return true;
  return BACKEND_ACCESS_CONFIG[permissionName] === true;
}

function applyBackendFeatureFlags() {
  const map = [
    ["btn-amfr", "allowBrandAmfrButton"],
    ["btn-continental", "allowBrandContinentalButton"],
    ["btn-qr-scan", "allowQrScanButton"],
    ["btn-prev-page", "allowPrevPageButton"],
    ["btn-next-page", "allowNextPageButton"],
    ["btn-view-all", "allowShowAllButton"],
    ["label-upload-amfr", "allowUploadAmfrButton"],
    ["label-upload-continental", "allowUploadContinentalButton"],
    ["btn-delete-amfr", "allowDeleteAmfrButton"],
    ["btn-delete-continental", "allowDeleteContinentalButton"]
  ];

  map.forEach(([id, perm]) => {
    const el = document.getElementById(id);
    if (!el) return;
    const allowed = isButtonAllowed(perm);
    el.classList.toggle("hidden", !allowed);
    if ("disabled" in el) el.disabled = !allowed;
    const inp = el.querySelector("input");
    if (inp) inp.disabled = !allowed;
  });

  const allowAmfrUpload = isButtonAllowed("allowUploadAmfrButton");
  const allowContinentalUpload = isButtonAllowed("allowUploadContinentalButton");
  syncPdfUploadInputs(allowAmfrUpload || allowContinentalUpload);
  const amfrInput = document.querySelector('input[type="file"][onchange*="allahMalak"]');
  const continentalInput = document.querySelector('input[type="file"][onchange*="continental"]');
  if (amfrInput) amfrInput.disabled = !allowAmfrUpload;
  if (continentalInput) continentalInput.disabled = !allowContinentalUpload;

  const brandGroup = document.getElementById("brand-switcher-group");
  if (brandGroup) {
    brandGroup.classList.toggle(
      "hidden",
      !isButtonAllowed("allowBrandAmfrButton") && !isButtonAllowed("allowBrandContinentalButton")
    );
  }

  const pdfGroup = document.getElementById("pdf-action-buttons");
  if (pdfGroup) {
    pdfGroup.classList.toggle(
      "hidden",
      !allowAmfrUpload &&
      !allowContinentalUpload &&
      !isButtonAllowed("allowDeleteAmfrButton") &&
      !isButtonAllowed("allowDeleteContinentalButton")
    );
  }

  if (!isButtonAllowed("allowQrScanButton")) closeQrModal();
}

/* =======================================================================
   4G. BRAND SWITCHING, PAGINATION & MENU RENDERING
   ======================================================================= */
function esc(s) { return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])); }
function toast(msg) {
  const el = document.getElementById("toast"), txt = document.getElementById("toast-text");
  if (!el || !txt) return;
  txt.textContent = msg;
  el.classList.remove("opacity-0");
  clearTimeout(window._t);
  window._t = setTimeout(() => el.classList.add("opacity-0"), 2400);
}

function selectBrand(nextKey) {
  if (nextKey === "allahMalak" && !isButtonAllowed("allowBrandAmfrButton")) return;
  if (nextKey === "continental" && !isButtonAllowed("allowBrandContinentalButton")) return;
  if (!BRANDS[nextKey]) return;

  brandKey = nextKey;
  currentPage = 1;
  showAll = false;

  if (nextKey === "allahMalak") {
    linkHtmlBrands.allahMalak = true;
    forceHtmlFromLink = true;
  } else {
    linkHtmlBrands.continental = false;
    forceHtmlFromLink = false;
  }

  try {
    const nextUrl = new URL(location.href);
    nextUrl.searchParams.set("brand", nextKey === "allahMalak" ? "amfr" : "continental");
    if (nextKey === "allahMalak") {
      nextUrl.searchParams.set("view", "html");
    } else {
      nextUrl.searchParams.delete("view");
    }
    history.replaceState(null, "", `${nextUrl.pathname}${nextUrl.search}`);
  } catch (_) {}

  applyBrand();
  if (nextKey === "allahMalak") {
    hardLockHtmlView();
  } else if (hasAvailablePdf("continental")) {
    syncOutputView();
  } else if (canHaveHostedPdf("continental")) {
    showPdfLoadingPlaceholder("continental");
    tryFetchHostedPdf("continental").then((ok) => {
      if (brandKey !== "continental") return;
      if (ok) {
        syncOutputView();
        prewarmPdfDocuments();
      } else {
        showBuiltInHtmlFallback(document.getElementById("uploaded-pages"));
      }
    });
  } else {
    syncOutputView();
  }
  renderQr();
  toast(`Switched to ${BRANDS[brandKey].short} Menu`);
}

function shouldShowPdfOutput(key = brandKey) {
  if (key === "allahMalak") return false;
  if (isBrandHtmlLockedFromLink(key)) return false;
  const mode = String(OUTPUT_DISPLAY_MODE || "auto").toLowerCase();
  if (mode === "html") return false;
  return hasAvailablePdf(key) || (canHaveHostedPdf(key) && (hostedPdfLoading[key] || Boolean(hostedPdfFetchPromises[key])));
}

function hasPdf(key = brandKey) { return hasAvailablePdf(key); }
function hasPendingSyncPdf() { return false; }
function isPdfCheckPending() { return false; }

function getTotalPagesForView() {
  if (hasAvailablePdf(brandKey)) {
    return Math.max(1, Number(uploadedPdfs[brandKey]?.totalPages) || 1);
  }
  return Math.max(1, getActiveMenuPages(brandKey).length);
}

function getCurrentPageForView() {
  if (hasAvailablePdf(brandKey)) {
    return Math.max(1, Number(uploadedPdfs[brandKey]?.page) || 1);
  }
  return Math.max(1, Number(currentPage) || 1);
}

function syncMidArrows() {
  const total = getTotalPagesForView();
  const cur = getCurrentPageForView();
  const prevBtn = document.getElementById("btn-mid-prev");
  const nextBtn = document.getElementById("btn-mid-next");
  if (prevBtn) prevBtn.classList.toggle("hidden", showAll || cur <= 1 || !isButtonAllowed("allowPrevPageButton"));
  if (nextBtn) nextBtn.classList.toggle("hidden", showAll || cur >= total || !isButtonAllowed("allowNextPageButton"));
}

function updatePageVisibility() {
  const isPdfView = hasAvailablePdf(brandKey) && !isBrandHtmlLockedFromLink(brandKey);
  const total = getTotalPagesForView();
  const cur = isPdfView
    ? Math.max(1, Math.min(total, Number(uploadedPdfs[brandKey]?.page) || 1))
    : Math.max(1, Math.min(total, Number(currentPage) || 1));

  if (!isPdfView) currentPage = cur;

  const pageText = document.getElementById("page-text");
  if (pageText) pageText.textContent = showAll ? `All Pages (${total})` : `Page ${cur} / ${total}`;

  const btnPrev = document.getElementById("btn-prev-page");
  const btnNext = document.getElementById("btn-next-page");
  const btnAll = document.getElementById("btn-view-all");
  if (btnPrev) btnPrev.disabled = showAll || cur <= 1 || !isButtonAllowed("allowPrevPageButton");
  if (btnNext) btnNext.disabled = showAll || cur >= total || !isButtonAllowed("allowNextPageButton");
  if (btnAll) btnAll.textContent = showAll ? "Single Page" : "Show All Pages";

  if (!isPdfView) {
    const builtInEl = document.getElementById("builtin-pages");
    if (builtInEl) {
      const pages = Array.from(builtInEl.children);
      pages.forEach((node, idx) => {
        node.classList.toggle("hidden", !showAll && idx !== cur - 1);
      });
    }
  }

  syncMidArrows();
}

function goPage(targetPage) {
  const total = getTotalPagesForView();
  const clamped = Math.max(1, Math.min(total, Number(targetPage) || 1));
  showAll = false;
  if (hasAvailablePdf(brandKey) && !isBrandHtmlLockedFromLink(brandKey)) {
    const cur = uploadedPdfs[brandKey];
    if (cur) {
      cur.page = clamped;
      updatePageVisibility();
      renderPdfToStage(brandKey, cur);
      return;
    }
  }
  currentPage = clamped;
  updatePageVisibility();
}

function changePage(d) {
  if (d < 0 && !isButtonAllowed("allowPrevPageButton")) return;
  if (d > 0 && !isButtonAllowed("allowNextPageButton")) return;
  showAll = false;
  if (hasAvailablePdf(brandKey) && !isBrandHtmlLockedFromLink(brandKey)) {
    const cur = uploadedPdfs[brandKey];
    let target = Math.max(1, (Number(cur?.page) || 1) + Number(d || 0));
    if (cur?.totalPages > 0) target = Math.min(cur.totalPages, target);
    if (cur) cur.page = target;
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
  if (hasAvailablePdf(brandKey) && !isBrandHtmlLockedFromLink(brandKey)) renderPdfToStage(brandKey, uploadedPdfs[brandKey]);
}

function applyBrand() {
  const isAmfr = brandKey === "allahMalak";
  document.body.classList.toggle("allah-malak", isAmfr);
  const b = BRANDS[brandKey];
  const hdrNameEl = document.getElementById("hdr-name"), hdrUrduEl = document.getElementById("hdr-urdu");
  if (hdrNameEl) hdrNameEl.textContent = b.name;
  if (hdrUrduEl) hdrUrduEl.textContent = b.urdu;
  document.title = `${b.name} ${b.urdu} — Menu App`;

  const btnAmfr = document.getElementById("btn-amfr"), btnCont = document.getElementById("btn-continental");
  if (btnAmfr) btnAmfr.className = isAmfr ? "px-3 py-1 rounded-lg text-xs font-extrabold bg-amber-400 text-[#062111] cursor-pointer" : "px-3 py-1 rounded-lg text-xs font-bold text-white/85 hover:text-white cursor-pointer";
  if (btnCont) btnCont.className = !isAmfr ? "px-3 py-1 rounded-lg text-xs font-extrabold bg-white text-[#2A0808] cursor-pointer" : "px-3 py-1 rounded-lg text-xs font-bold text-white/85 hover:text-white cursor-pointer";

  if (!isAmfr && !hasAvailablePdf("continental") && canHaveHostedPdf("continental")) {
    showPdfLoadingPlaceholder("continental");
  } else if (!shouldShowPdfOutput(brandKey)) {
    renderBuiltInPages();
  }
  syncOutputView();
  applyBackendFeatureFlags();
}

function amfrCrestFlourishSvg() {
  return `<svg class="amfr-lh-emblem-svg" viewBox="0 0 120 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M27 8 C27 5, 34 5, 34 8 L34 21 C34 23, 32 24, 30.5 24 L30.5 40 L29.5 40 L29.5 24 C28 24, 27 23, 27 21 Z" fill="#E7C948"/><ellipse cx="30.5" cy="10" rx="3.6" ry="5.5" fill="#E7C948"/><path d="M60 5 C53 15, 52 25, 60 35 C68 25, 67 15, 60 5 Z" fill="#D8B843"/><path d="M54 22 C47 20, 44 25, 48 31 C51 33, 54 29, 54 22 Z" fill="#C4A647"/><path d="M66 22 C73 20, 76 25, 72 31 C69 33, 66 29, 66 22 Z" fill="#C4A647"/><path d="M84 6 L84 18 M89.5 6 L89.5 18 M95 6 L95 18" stroke="#E7C948" stroke-width="1.8" stroke-linecap="round"/><path d="M84 18 C84 22.5, 89.5 23.5, 89.5 23.5 C89.5 23.5, 95 22.5, 95 18 L91.5 23 L91.5 40 L87.5 40 L87.5 23 Z" fill="#E7C948"/></svg>`;
}

function amfrGoldDividerSvg(variant = "page") {
  const cls = variant === "banner" ? "amfr-lh-divider-svg amfr-lh-divider-svg--banner" : variant === "compact" ? "amfr-lh-divider-svg amfr-lh-divider-svg--compact" : "amfr-lh-divider-svg";
  return `<svg class="${cls}" viewBox="0 0 580 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M46 13 C38 13, 35 19, 41 22 C46 24, 50 19, 47 15" stroke="#C4A647" stroke-width="1.5" stroke-linecap="round"/><path d="M47 13 L266 13" stroke="#C4A647" stroke-width="1.6" stroke-linecap="round"/><polygon points="290,6 297,13 290,20 283,13" fill="#B89735"/><path d="M314 13 L533 13" stroke="#C4A647" stroke-width="1.6" stroke-linecap="round"/><path d="M534 13 C542 13, 545 19, 539 22 C534 24, 530 19, 533 15" stroke="#C4A647" stroke-width="1.5" stroke-linecap="round"/></svg>`;
}

function renderAmfrLetterheadFullPage(p, b, totalPagesCount, innerHtml, isCompact) {
  const bandCls = isCompact ? "amfr-lh-top-band amfr-lh-top-band--compact" : "amfr-lh-top-band";
  const footCls = isCompact ? "amfr-lh-bottom-block amfr-lh-bottom-block--compact" : "amfr-lh-bottom-block";
  const ruleVariant = isCompact ? "compact" : "page";
  return `<article class="pdf-page amfr-lh-sheet"><div><div class="${bandCls}">${amfrCrestFlourishSvg()}<div class="amfr-lh-top-title">${esc(b.name)}</div><div class="amfr-lh-top-sub">${esc(b.urdu)}</div>${amfrGoldDividerSvg("banner")}</div><div class="amfr-lh-page-rule-wrap">${amfrGoldDividerSvg(ruleVariant)}</div></div>${innerHtml}<div class="${footCls}"><div class="amfr-lh-bottom-title">${esc(b.name)}</div><div class="amfr-lh-bottom-sub">${esc(b.urdu)}</div>${amfrGoldDividerSvg(ruleVariant)}${p.kind === "back" ? `<div class="text-[10px] font-bold opacity-65 mt-2">Page ${totalPagesCount} of ${totalPagesCount}</div>` : ""}</div></article>`;
}

function renderPageCard(p, b, totalPagesCount) {
  if (brandKey === "allahMalak") {
    if (p.kind === "cover" || p.kind === "back") {
      const body = `<div class="amfr-lh-cover-center"><div class="text-xs font-bold uppercase tracking-widest opacity-75">${p.kind === "cover" ? "Official Menu" : "Thank You"}</div><h1 class="font-montserrat font-black text-2xl sm:text-3xl" style="color:var(--primary)">${esc(b.name)}</h1><p class="font-cormorant italic text-lg font-semibold opacity-90 max-w-md mx-auto">${esc(b.tagline)}</p><div class="text-xs font-semibold space-y-1 opacity-85"><div>${esc(b.address)}</div><div>Tel / WhatsApp: ${esc(b.phone)}</div></div></div>`;
      return renderAmfrLetterheadFullPage(p, b, totalPagesCount, body, false);
    }
    const secs = p.sections.map((s) => `<div class="menu-box p-3.5 space-y-1.5"><div class="flex items-baseline justify-between gap-2 border-b border-black/15 pb-1"><h3 class="font-cinzel font-bold text-sm uppercase" style="color:var(--primary)">${esc(s.heading)}</h3>${s.sub ? `<span class="text-[10px] italic opacity-75">${esc(s.sub)}</span>` : ""}</div><div>${s.items.map(([name, price, note]) => `<div class="py-1.5 border-b border-dashed border-black/10 last:border-b-0 flex items-start justify-between gap-3"><div><div class="text-xs font-bold">${esc(name)}</div>${note ? `<div class="text-[10px] opacity-70">${esc(note)}</div>` : ""}</div><div class="text-xs font-extrabold tabular-nums shrink-0" style="color:var(--primary)">${price ? (isNaN(Number(price)) ? esc(price) : `Rs. ${esc(price)}`) : "Ask"}</div></div>`).join("")}</div></div>`).join("");
    return renderAmfrLetterheadFullPage(p, b, totalPagesCount, `<div class="amfr-lh-menu-content">${secs}<div class="flex justify-between text-[10px] font-semibold opacity-80 px-1 pt-1"><span>${esc(b.tax)}</span><span>Page ${esc(p.num)}</span></div></div>`, true);
  }
  if (p.kind === "cover" || p.kind === "back") {
    return `<article class="pdf-page p-8 text-center flex flex-col justify-between min-h-[560px]"><div class="text-xs font-bold uppercase tracking-widest opacity-70">${esc(b.short)} Menu</div><div class="my-auto space-y-2"><h1 class="font-montserrat font-black text-3xl sm:text-4xl" style="color:var(--primary)">${esc(b.name)}</h1><div class="font-urdu text-2xl font-bold" style="color:var(--accent)">${esc(b.urdu)}</div><p class="font-cormorant italic text-lg font-semibold opacity-85">${esc(b.tagline)}</p></div><div class="text-xs space-y-1 opacity-85"><div>${esc(b.address)}</div><div>Tel / WhatsApp: ${esc(b.phone)}</div></div></article>`;
  }
  const secs = p.sections.map((s) => `<div class="menu-box p-3.5 space-y-1.5"><div class="flex items-baseline justify-between gap-2 border-b border-black/15 pb-1"><h3 class="font-cinzel font-bold text-sm uppercase" style="color:var(--primary)">${esc(s.heading)}</h3>${s.sub ? `<span class="text-[10px] italic opacity-75">${esc(s.sub)}</span>` : ""}</div><div>${s.items.map(([name, price, note]) => `<div class="py-1.5 border-b border-dashed border-black/10 last:border-b-0 flex items-start justify-between gap-3"><div><div class="text-xs font-bold">${esc(name)}</div>${note ? `<div class="text-[10px] opacity-70">${esc(note)}</div>` : ""}</div><div class="text-xs font-extrabold tabular-nums shrink-0" style="color:var(--primary)">${price ? (isNaN(Number(price)) ? esc(price) : `Rs. ${esc(price)}`) : "Ask"}</div></div>`).join("")}</div></div>`).join("");
  return `<article class="pdf-page flex flex-col justify-between"><div class="px-6 py-4 text-center border-b border-black/10"><div class="font-montserrat font-black text-lg" style="color:var(--primary)">${esc(b.name)} <span class="font-urdu text-base" style="color:var(--accent)">${esc(b.urdu)}</span></div><div class="text-[11px] opacity-75">${esc(b.address)}</div></div><div class="p-5 space-y-3 flex-1">${secs}</div><div class="px-6 py-2.5 border-t border-black/10 bg-white/60 flex justify-between text-[10px] font-semibold opacity-80"><span>${esc(b.tax)}</span><span>Page ${esc(p.num)}</span></div></article>`;
}

function renderBuiltInPages() {
  const b = BRANDS[brandKey], activePages = getActiveMenuPages(brandKey), box = document.getElementById("builtin-pages");
  if (!box) return;
  box.innerHTML = activePages.map((p) => renderPageCard(p, b, activePages.length)).join("");
  updatePageVisibility();
}

/* =======================================================================
   4H. PDF RENDERING, PREWARMING & UPLOAD / DELETE
   ======================================================================= */
function bindMidPageArrows() {
  const prevArrow = document.getElementById("btn-mid-prev"), nextArrow = document.getElementById("btn-mid-next");
  if (prevArrow && !prevArrow.dataset.bound) { prevArrow.dataset.bound = "1"; prevArrow.addEventListener("click", (e) => { e.preventDefault(); changePage(-1); }); }
  if (nextArrow && !nextArrow.dataset.bound) { nextArrow.dataset.bound = "1"; nextArrow.addEventListener("click", (e) => { e.preventDefault(); changePage(1); }); }
  syncMidArrows();
}

async function getPdfBytes(pdfData) {
  if (pdfData.bytes && pdfData.bytes.byteLength > 0) return pdfData.bytes;
  const buf = await pdfData.file.arrayBuffer();
  const copy = new Uint8Array(buf.byteLength);
  copy.set(new Uint8Array(buf));
  pdfData.bytes = copy;
  return copy;
}

async function ensurePdfDocument(pdfData) {
  if (pdfData.pdfDoc) return pdfData.pdfDoc;
  if (pdfData.docPromise) return pdfData.docPromise;
  if (!window.pdfjsLib || !pdfData.file) return null;
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = LOCAL_PDF_WORKER_SRC;
  pdfData.docPromise = (async () => {
    try {
      const dataCopy = await getPdfBytes(pdfData);
      const doc = await window.pdfjsLib.getDocument({ data: dataCopy.slice(0) }).promise;
      pdfData.pdfDoc = doc;
      pdfData.totalPages = Number(doc.numPages) || 0;
      return doc;
    } finally { pdfData.docPromise = null; }
  })();
  return pdfData.docPromise;
}

async function buildPdfPageFrame(pdf, pdfData, pNum, totalPages) {
  if (!pdfData.pageCache) pdfData.pageCache = new Map();
  if (pdfData.pageCache.has(pNum)) return pdfData.pageCache.get(pNum);
  const page = await pdf.getPage(pNum);
  const vp = page.getViewport({ scale: PDF_RENDER_SCALE });
  const frame = document.createElement("div");
  frame.className = "pdf-sheet-frame";
  const label = document.createElement("div");
  label.className = "pdf-sheet-label";
  label.textContent = totalPages > 0 ? `Page ${pNum} of ${totalPages}` : `Page ${pNum}`;
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.floor(vp.width));
  canvas.height = Math.max(1, Math.floor(vp.height));
  canvas.className = "mx-auto block rounded-xl bg-white max-w-full h-auto";
  await page.render({ canvasContext: canvas.getContext("2d", { alpha: false }), viewport: vp }).promise;
  frame.append(label, canvas);
  pdfData.pageCache.set(pNum, frame);
  return frame;
}

function preRenderRemainingPdfPages(pdf, pdfData, totalPages, skipPage) {
  if (!pdf || !pdfData || totalPages <= 1 || pdfData._backgroundPreRenderStarted) return;
  pdfData._backgroundPreRenderStarted = true;
  (async () => {
    for (let pNum = 1; pNum <= totalPages; pNum++) {
      if (pNum === skipPage) continue;
      if (!pdfData.pageCache || !pdfData.pageCache.has(pNum)) {
        try { await buildPdfPageFrame(pdf, pdfData, pNum, totalPages); } catch (_) {}
        await new Promise((r) => setTimeout(r, 25));
      }
    }
  })();
}

function prewarmPdfDocuments() {
  const key = "continental";
  const cur = uploadedPdfs[key];
  if (!hasAvailablePdf(key) || !cur || !cur.file) return;
  ensurePdfDocument(cur)
    .then((doc) => {
      if (doc && doc.numPages > 0) {
        preRenderRemainingPdfPages(doc, cur, doc.numPages, key === brandKey ? cur.page : 0);
      }
    })
    .catch(() => {});
}

function isHtmlForcedNow(targetBrand) {
  if (targetBrand === "allahMalak") return true;
  return isBrandHtmlLockedFromLink(targetBrand);
}

async function renderPdfToStage(targetBrand, pdfData) {
  const upBox = document.getElementById("uploaded-pages");
  if (!upBox || !pdfData || !pdfData.file) return;

  if (isHtmlForcedNow(targetBrand)) {
    hardLockHtmlView();
    return;
  }

  if (!window.pdfjsLib) {
    upBox.innerHTML = `<div class="pdf-sheet-frame"><div class="pdf-sheet-label">PDF viewer library failed to load.</div></div>`;
    toast("PDF.js not loaded");
    return;
  }

  outputGen++;
  const myGen = outputGen;
  pdfData.renderSeq = (Number(pdfData.renderSeq) || 0) + 1;
  const mySeq = pdfData.renderSeq;
  const requestedPage = Math.max(1, Number(pdfData.page) || 1);

  if (!showAll && pdfData.pageCache && pdfData.pageCache.has(requestedPage)) {
    upBox.classList.remove("hidden");
    document.getElementById("builtin-pages")?.classList.add("hidden");
    upBox.replaceChildren(pdfData.pageCache.get(requestedPage));
    updatePageVisibility();
    return;
  }

  const isStuckPlaceholder = !upBox.children.length || /Loading PDF/i.test(upBox.textContent || "");
  if (isStuckPlaceholder) {
    upBox.innerHTML = `<div class="pdf-sheet-frame"><div class="pdf-sheet-label">Loading PDF…</div></div>`;
  }

  try {
    const pdf = await ensurePdfDocument(pdfData);
    if (isHtmlForcedNow(targetBrand)) {
      hardLockHtmlView();
      return;
    }
    if (!pdf || !pdf.numPages) {
      throw new Error("PDF document could not be parsed.");
    }

    const total = Number(pdf.numPages) || 0;
    pdfData.totalPages = total;
    const clampedPage = Math.max(1, Math.min(total, requestedPage));
    pdfData.page = clampedPage;

    if (brandKey !== targetBrand || uploadedPdfs[targetBrand] !== pdfData) return;
    updatePageVisibility();

    if (showAll) {
      const frames = [];
      for (let pNum = 1; pNum <= total; pNum++) {
        const frame = await buildPdfPageFrame(pdf, pdfData, pNum, total);
        if (isHtmlForcedNow(targetBrand)) {
          hardLockHtmlView();
          return;
        }
        if (brandKey !== targetBrand || !showAll) return;
        frames.push(frame);
      }
      upBox.classList.remove("hidden");
      document.getElementById("builtin-pages")?.classList.add("hidden");
      upBox.replaceChildren(...frames);
      updatePageVisibility();
      return;
    }

    const firstFrame = await buildPdfPageFrame(pdf, pdfData, clampedPage, total);
    if (isHtmlForcedNow(targetBrand)) {
      hardLockHtmlView();
      return;
    }
    if (brandKey !== targetBrand || showAll) return;

    const hasRealFrame = Boolean(upBox.querySelector("canvas, .pdf-sheet-frame:not(:has(.pdf-sheet-label:only-child))"));
    if (myGen === outputGen && pdfData.renderSeq === mySeq || !hasRealFrame) {
      upBox.classList.remove("hidden");
      document.getElementById("builtin-pages")?.classList.add("hidden");
      upBox.replaceChildren(firstFrame);
      updatePageVisibility();
    }

    preRenderRemainingPdfPages(pdf, pdfData, total, clampedPage);
  } catch (err) {
    console.error(`[PDF render error: ${targetBrand}]`, err);
    if (brandKey === targetBrand) {
      upBox.innerHTML = `<div class="pdf-sheet-frame"><div class="pdf-sheet-label">Could not render PDF: ${esc(err?.message || "Unknown error")}</div></div>`;
      toast("PDF render failed — check console");
    }
  }
}

function showBuiltInHtmlFallback(upBox) {
  outputGen++;
  renderBuiltInPages();
  if (upBox) {
    upBox.classList.add("hidden");
    upBox.innerHTML = "";
  }
  const builtInEl = document.getElementById("builtin-pages");
  if (builtInEl) builtInEl.classList.remove("hidden");
  updatePageVisibility();
}

function syncOutputView() {
  const builtInEl = document.getElementById("builtin-pages");
  const upBox = document.getElementById("uploaded-pages");
  if (!builtInEl || !upBox) return;

  const activeBrand = brandKey;
  if (activeBrand === "allahMalak") {
    hardLockHtmlView();
    return;
  }

  const override = typeof getUrlViewOverride === "function" ? getUrlViewOverride() : "";
  if (!linkHtmlBrands[activeBrand] && override !== "html") {
    forceHtmlFromLink = false;
  }

  if (isHtmlForcedNow(activeBrand)) {
    hardLockHtmlView();
    return;
  }

  const cur = uploadedPdfs[activeBrand];
  const hasBufferedPdf = hasAvailablePdf(activeBrand) && Boolean(cur && (cur.file || cur.bytes));

  if (hasBufferedPdf) {
    outputGen++;
    builtInEl.classList.add("hidden");
    upBox.classList.remove("hidden");
    renderPdfToStage(activeBrand, cur);
  } else if (canHaveHostedPdf(activeBrand)) {
    showPdfLoadingPlaceholder(activeBrand);
  } else {
    upBox.classList.add("hidden");
    upBox.innerHTML = "";
    showBuiltInHtmlFallback(upBox);
  }
}

async function loadUploadedPdf(targetBrand, e) {
  const file = e && e.target && e.target.files && e.target.files[0];
  if (e && e.target) e.target.value = "";
  if (!file || !BRANDS[targetBrand]) return;
  if (targetBrand === "allahMalak") {
    hardLockHtmlView();
    toast("AMFR is locked to HTML menu");
    return;
  }

  markLinkHtmlBrand(targetBrand, false);
  if (brandKey === targetBrand) forceHtmlFromLink = false;
  outputGen++;
  deletedBrands[targetBrand] = false;
  setBrandDeletedPersisted(targetBrand, false);

  try {
    const nextUrl = new URL(location.href);
    nextUrl.searchParams.set("brand", "continental");
    nextUrl.searchParams.delete("view");
    history.replaceState(null, "", `${nextUrl.pathname}${nextUrl.search}`);
  } catch (_) {}

  let bytes = null;
  try {
    const buf = await file.arrayBuffer();
    bytes = new Uint8Array(buf.byteLength);
    bytes.set(new Uint8Array(buf));
  } catch (err) {
    console.error(`[PDF read error: ${targetBrand}]`, err);
    toast("Could not read selected PDF");
    return;
  }

  if (typeof setBrandPdfEntry === "function") {
    setBrandPdfEntry(targetBrand, file, bytes, file.name, "upload");
  }

  showAll = false;
  if (brandKey !== targetBrand) {
    brandKey = targetBrand;
    applyBrand();
  } else {
    syncOutputView();
  }
  renderQr();

  try {
    if (typeof savePdfToDb === "function") {
      await savePdfToDb(targetBrand, file, bytes);
    }
  } catch (err) {
    console.warn(`[PDF IndexedDB save warning: ${targetBrand}]`, err);
    toast("PDF shown for session (storage save failed)");
    return;
  }

  toast(`Uploaded ${BRANDS[targetBrand].short} PDF: ${file.name}`);
}

async function deleteUploadedPdf(targetBrand) {
  if (!BRANDS[targetBrand]) return;
  outputGen++;
  deletedBrands[targetBrand] = true;
  setBrandDeletedPersisted(targetBrand, true);
  if (typeof clearBrandPdfEntry === "function") clearBrandPdfEntry(targetBrand);
  try {
    if (typeof deletePdfFromDb === "function") await deletePdfFromDb(targetBrand);
  } catch (err) {
    console.warn(`[PDF IndexedDB delete warning: ${targetBrand}]`, err);
  }

  showAll = false;
  currentPage = 1;
  if (brandKey === targetBrand) {
    syncOutputView();
    renderQr();
  }
  toast(`Deleted ${BRANDS[targetBrand].short} PDF`);
}

window.loadUploadedPdf = loadUploadedPdf;
window.deleteUploadedPdf = deleteUploadedPdf;

/* =======================================================================
   4J. QR CODE GENERATOR & CAMERA / IMAGE SCANNER
   ======================================================================= */
let isHandlingScan = false;

function normalizeQrBrandKey(raw) {
  const cleaned = String(raw || "").trim().toLowerCase();
  if (cleaned === "amfr" || cleaned === "allahmalak" || cleaned === "allah_malak") return "allahMalak";
  if (cleaned === "continental") return "continental";
  return "";
}

function getRequestedViewMode() {
  return typeof getUrlViewOverride === "function" ? getUrlViewOverride() : "";
}

function forceAmfrHtmlFromScanOrQuery(rawBrand = "", rawView = "") {
  const mappedBrand = normalizeQrBrandKey(rawBrand);
  const v = String(rawView || "").trim().toLowerCase();
  markLinkHtmlBrand("allahMalak", true);
  if (mappedBrand === "allahMalak" || v === "html" || v === "menu") {
    const target = mappedBrand || "allahMalak";
    if (BRANDS[target] && isBrandAllowed(target)) {
      markLinkHtmlBrand(target, true);
      if (target === "allahMalak") {
        brandKey = "allahMalak";
        forceHtmlFromLink = true;
      }
    }
    currentPage = 1;
    showAll = false;
  }
}

function applyLinkViewOverrideOnLoad() {
  try {
    markLinkHtmlBrand("allahMalak", true);
    const params = new URLSearchParams(location.search || "");
    const rawView = String(params.get("view") || "").trim().toLowerCase();
    if (brandKey === "allahMalak") {
      forceHtmlFromLink = true;
      return;
    }
    if (rawView === "html" || rawView === "menu") {
      forceAmfrHtmlFromScanOrQuery(params.get("brand"), rawView);
    } else if (rawView === "pdf") {
      markLinkHtmlBrand("continental", false);
      forceHtmlFromLink = false;
    }
  } catch (_) {}
}

function getDefaultHostedUrl() {
  const base = (location.protocol === "http:" || location.protocol === "https:")
    ? location.href.split("#")[0].split("?")[0]
    : LIVE_BASE_URL;
  if (!base) return "";
  try {
    const u = new URL(base);
    if (brandKey === "allahMalak") {
      u.searchParams.set("brand", "amfr");
      u.searchParams.set("view", "html");
    } else {
      u.searchParams.set("brand", "continental");
      const hasPdfAvailable = hasAvailablePdf("continental") || canHaveHostedPdf("continental");
      const mode = String(OUTPUT_DISPLAY_MODE || "auto").toLowerCase();
      u.searchParams.set("view", (mode === "html" || !hasPdfAvailable) ? "html" : "pdf");
    }
    return u.href;
  } catch (_) {
    return "";
  }
}

function normalizeLink(raw) {
  const cleaned = String(raw || "").trim();
  if (!cleaned) return "";
  if (/^(?:\.\/|\.\.\/|\/)/.test(cleaned)) {
    try { return new URL(cleaned, location.href).href; } catch (_) { return cleaned; }
  }
  return /^https?:\/\//i.test(cleaned) ? cleaned : "https://" + cleaned;
}

function getQrPayload() {
  return normalizeLink(customUrl) || getDefaultHostedUrl();
}

function onQrUrlInput(v) {
  const el = document.getElementById("qr-url-input");
  customUrl = String((el ? el.value : v) || "").trim();
  renderQr();
}

function renderQr() {
  const b = BRANDS[brandKey] || BRANDS.allahMalak;
  const qrLabelEl = document.getElementById("qr-label");
  if (qrLabelEl && b) qrLabelEl.textContent = `${b.name} ${b.urdu}`;
  const urlInput = document.getElementById("qr-url-input");
  if (urlInput && document.activeElement !== urlInput && urlInput.value !== customUrl) urlInput.value = customUrl;
  const payload = getQrPayload();
  const box = document.getElementById("qr-payload-box");
  if (box) box.value = payload;
  const note = document.getElementById("qr-type-note");
  const canvas = document.getElementById("qr-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = 240; canvas.height = 240;
  ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, 240, 240);
  if (!payload) { if (note) note.textContent = "Enter a link above."; return; }
  if (window.QRCode && typeof window.QRCode.toCanvas === "function") {
    window.QRCode.toCanvas(canvas, payload, { width: 240, margin: 4, color: { dark: "#000000", light: "#FFFFFF" } }, (err) => {
      if (note) note.textContent = err ? "QR error: " + err.message : "Phone-ready menu link: " + payload;
    });
  }
}

function openQrModal() {
  if (!isButtonAllowed("allowQrScanButton")) return;
  const m = document.getElementById("qr-modal");
  if (!m) return;
  m.classList.remove("hidden"); m.classList.add("flex");
  renderQr();
}

function closeQrModal() {
  stopCam();
  const m = document.getElementById("qr-modal");
  if (!m) return;
  m.classList.add("hidden"); m.classList.remove("flex");
}

function downloadQrPng() {
  const canvas = document.getElementById("qr-canvas");
  if (!canvas) return;
  const a = document.createElement("a");
  a.download = `${brandKey}-menu-qr.png`;
  a.href = canvas.toDataURL("image/png");
  a.click();
  toast("QR PNG saved");
}

async function startCam() {
  const msg = document.getElementById("cam-msg"), badge = document.getElementById("cam-status"), video = document.getElementById("cam-video");
  if (!msg || !badge || !video || !navigator.mediaDevices?.getUserMedia) return;
  try {
    stopCam();
    const nextStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
    stream = nextStream; video.srcObject = stream; video.classList.remove("hidden"); msg.classList.add("hidden");
    await video.play(); badge.textContent = "Scanning";
    const det = typeof window.BarcodeDetector === "function" ? new window.BarcodeDetector({ formats: ["qr_code"] }) : null;
    const loop = async () => {
      if (!stream || stream !== nextStream || isHandlingScan) return;
      if (det && video.readyState >= 2) {
        try {
          const res = await det.detect(video);
          if (res?.[0]?.rawValue) {
            await onScanned(res[0].rawValue);
            return;
          }
        } catch (_) {}
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  } catch (_) {
    badge.textContent = "Unavailable";
    msg.classList.remove("hidden");
    msg.textContent = "Camera blocked. Use 'Test Scan'.";
  }
}

function stopCam() {
  if (raf) cancelAnimationFrame(raf); raf = null;
  if (stream) { stream.getTracks().forEach((t) => t.stop()); stream = null; }
  const v = document.getElementById("cam-video"), msg = document.getElementById("cam-msg"), badge = document.getElementById("cam-status");
  if (v) { v.pause(); v.srcObject = null; v.classList.add("hidden"); }
  if (msg) msg.classList.remove("hidden");
  if (badge) badge.textContent = "Ready";
}

async function scanImageFile(e) {
  const f = e?.target?.files?.[0];
  if (!f) return;
  if (typeof window.BarcodeDetector === "function") {
    try {
      const bmp = await createImageBitmap(f);
      const res = await new window.BarcodeDetector({ formats: ["qr_code"] }).detect(bmp);
      if (res?.[0]?.rawValue) {
        e.target.value = "";
        await onScanned(res[0].rawValue);
        return;
      }
    } catch (_) {}
  }
  e.target.value = "";
  await onScanned(getQrPayload());
}

function simulateScanOpenPdf() {
  onScanned(getQrPayload());
}

function inspectQrRouting(rawVal) {
  const raw = String(rawVal ?? "");
  const cleaned = raw.trim();

  let parsed = null;
  let parseError = "";
  if (/^https?:\/\//i.test(cleaned)) {
    try { parsed = new URL(cleaned); } catch (err) { parseError = err?.message || "Invalid URL"; }
  }

  let liveParsed = null;
  let liveBasePath = "";
  try {
    liveParsed = new URL(LIVE_BASE_URL);
    liveBasePath = liveParsed.pathname.endsWith("/") ? liveParsed.pathname : `${liveParsed.pathname}/`;
  } catch (_) {}

  const sameOrigin = Boolean(parsed && parsed.origin === location.origin);
  const matchesLiveRepo = Boolean(
    parsed &&
    liveParsed &&
    parsed.origin === liveParsed.origin &&
    (
      (parsed.pathname.endsWith("/") ? parsed.pathname : `${parsed.pathname}/`) === liveBasePath ||
      parsed.pathname.startsWith(liveBasePath)
    )
  );

  const info = {
    rawLength: raw.length,
    cleaned,
    isHttpUrl: /^https?:\/\//i.test(cleaned),
    parseError,
    currentOrigin: location.origin,
    currentPathname: location.pathname,
    liveBaseUrl: LIVE_BASE_URL,
    scannedOrigin: parsed ? parsed.origin : "",
    scannedPathname: parsed ? parsed.pathname : "",
    scannedSearch: parsed ? parsed.search : "",
    sameOrigin,
    matchesLiveRepo,
    isHostedMatch: sameOrigin || matchesLiveRepo,
    brandParam: parsed ? parsed.searchParams.get("brand") : "",
    viewParam: parsed ? parsed.searchParams.get("view") : ""
  };

  console.groupCollapsed("[QR Scan Debug]");
  console.log("Raw payload:", JSON.stringify(raw));
  console.table(info);
  console.groupEnd();

  return { raw, cleaned, parsed, info };
}

function isAmrmenuHostedUrl(parsed) {
  if (!parsed) return false;
  if (parsed.origin === location.origin) return true;
  try {
    const live = new URL(LIVE_BASE_URL);
    const liveBase = live.pathname.endsWith("/") ? live.pathname : `${live.pathname}/`;
    const targetPath = parsed.pathname.endsWith("/") ? parsed.pathname : `${parsed.pathname}/`;
    const matchesSubpath = targetPath === liveBase || parsed.pathname.startsWith(liveBase);
    return parsed.origin === live.origin && matchesSubpath;
  } catch (_) {
    return false;
  }
}

async function onScanned(val) {
  if (isHandlingScan) return;
  isHandlingScan = true;

  try {
    stopCam();
    const { cleaned, parsed, info } = inspectQrRouting(val);

    const lastScanEl = document.getElementById("last-scan");
    if (lastScanEl) {
      lastScanEl.textContent = cleaned
        ? `Last scan: ${cleaned} [${info.isHostedMatch ? "HOSTED" : "EXTERNAL"}]`
        : "Last scan: (empty)";
    }

    if (!cleaned) {
      toast("QR payload was empty");
      closeQrModal();
      syncOutputView();
      return;
    }

    if (/^https?:\/\//i.test(cleaned)) {
      if (!parsed) {
        toast(`Invalid QR URL: ${info.parseError || "parse failed"}`);
        closeQrModal();
        showBuiltInHtmlFallback(document.getElementById("uploaded-pages"));
        return;
      }

      if (!isAmrmenuHostedUrl(parsed)) {
        console.warn("[QR Scan] External/non-hosted URL; opening new tab:", cleaned);
        const win = window.open(cleaned, "_blank", "noopener,noreferrer");
        if (!win) toast("Popup blocked — copy link from Last scan");
        closeQrModal();
        return;
      }

      const mappedBrand = normalizeQrBrandKey(parsed.searchParams.get("brand"));
      const rawView = String(parsed.searchParams.get("view") || "").trim().toLowerCase();

      if (mappedBrand && BRANDS[mappedBrand] && isBrandAllowed(mappedBrand)) {
        brandKey = mappedBrand;
      }

      markLinkHtmlBrand("allahMalak", true);
      if (brandKey === "allahMalak") {
        forceHtmlFromLink = true;
      } else if (rawView === "html" || rawView === "menu") {
        markLinkHtmlBrand("continental", true);
        forceHtmlFromLink = true;
      } else {
        markLinkHtmlBrand("continental", false);
        forceHtmlFromLink = false;
      }

      try {
        const nextUrl = new URL(location.href);
        if (mappedBrand) {
          nextUrl.searchParams.set("brand", mappedBrand === "allahMalak" ? "amfr" : "continental");
        }
        if (brandKey === "allahMalak" || forceHtmlFromLink) {
          nextUrl.searchParams.set("view", "html");
        } else if (rawView === "pdf") {
          nextUrl.searchParams.set("view", "pdf");
        } else {
          nextUrl.searchParams.delete("view");
        }
        history.replaceState(null, "", `${nextUrl.pathname}${nextUrl.search}`);
      } catch (err) {
        console.warn("[QR Scan] history.replaceState failed:", err);
      }

      currentPage = 1;
      showAll = false;
      closeQrModal();
      applyBrand();
      if (brandKey === "continental" && !hasAvailablePdf("continental")) {
        await tryFetchHostedPdf("continental");
        syncOutputView();
      }
      renderQr();
      ensureMenuStageVisible("onScanned");

      const builtInEl = document.getElementById("builtin-pages");
      const upBox = document.getElementById("uploaded-pages");
      if (builtInEl && upBox && builtInEl.classList.contains("hidden") && upBox.classList.contains("hidden")) {
        showBuiltInHtmlFallback(upBox);
      }

      toast(forceHtmlFromLink ? "Showing HTML Menu" : "Updated Menu View");
      return;
    }

    closeQrModal();
    syncOutputView();
  } finally {
    setTimeout(() => { isHandlingScan = false; }, 350);
  }
}

/* =======================================================================
   4K. INIT & PERMISSIONS
   ======================================================================= */
window.__lastMenuError = window.__lastMenuError || null;
if (!window.__menuErrorListenersAttached) {
  window.__menuErrorListenersAttached = true;
  window.addEventListener("error", (e) => {
    window.__lastMenuError = e?.message || e?.error?.message || String(e || "Error");
  });
  window.addEventListener("unhandledrejection", (e) => {
    window.__lastMenuError = e?.reason?.message || String(e?.reason || "Unhandled rejection");
  });
}

function normalizeBrandKey(raw) { return normalizeQrBrandKey(raw); }

function isBrandAllowed(key) {
  if (key === "allahMalak") return isButtonAllowed("allowBrandAmfrButton");
  if (key === "continental") return isButtonAllowed("allowBrandContinentalButton");
  return false;
}

function reconcileBrandWithPermissions(preferredRaw) {
  const prev = brandKey;
  const candidates = [
    normalizeBrandKey(preferredRaw),
    brandKey,
    normalizeBrandKey(DEFAULT_BRAND),
    "allahMalak",
    "continental"
  ].filter(Boolean);
  const allowed = candidates.find((k) => BRANDS[k] && isBrandAllowed(k));
  if (allowed) brandKey = allowed;
  return brandKey !== prev;
}

function ensureMenuStageVisible(reason = "qr-guard") {
  if (document.body) {
    document.body.classList.add("ui-ready");
  }

  if (typeof shouldShowPdfOutput === "function" && shouldShowPdfOutput(brandKey)) {
    const builtInEl = document.getElementById("builtin-pages");
    const upBox = document.getElementById("uploaded-pages");
    if (builtInEl) builtInEl.classList.add("hidden");
    if (upBox) upBox.classList.remove("hidden");
    if (brandKey === "continental" && !hasAvailablePdf("continental") && canHaveHostedPdf("continental") && typeof showPdfLoadingPlaceholder === "function") {
      showPdfLoadingPlaceholder("continental");
    }
    return;
  }

  const builtInEl = document.getElementById("builtin-pages");
  const upBox = document.getElementById("uploaded-pages");
  if (!builtInEl) return;

  const hasVisibleUploaded = upBox && !upBox.classList.contains("hidden") && upBox.children.length > 0 && upBox.offsetHeight > 0;
  if (hasVisibleUploaded) return;

  if (typeof renderBuiltInPages === "function" && builtInEl.children.length === 0) {
    try {
      renderBuiltInPages();
    } catch (err) {
      console.error("[Menu Guard] renderBuiltInPages failed:", err);
    }
  }

  if (upBox) {
    upBox.classList.add("hidden");
    upBox.innerHTML = "";
  }

  builtInEl.classList.remove("hidden");
  builtInEl.style.display = "flex";
  builtInEl.style.flexDirection = "column";
  builtInEl.style.alignItems = "center";
  builtInEl.style.marginLeft = "auto";
  builtInEl.style.marginRight = "auto";
  builtInEl.style.visibility = "visible";
  builtInEl.style.opacity = "1";

  const pages = Array.from(builtInEl.querySelectorAll(".pdf-page, .menu-page, article"));
  if (pages.length > 0) {
    const anyVisible = pages.some((el) => getComputedStyle(el).display !== "none");
    if (!anyVisible) {
      pages.forEach((el, idx) => {
        el.style.display = (showAll || idx === 0) ? "" : "none";
      });
    }
  }

  if (builtInEl.offsetHeight === 0 || builtInEl.children.length === 0) {
    const b = (typeof BRANDS !== "undefined" && BRANDS[brandKey]) || { name: "Menu", address: "" };
    const safeEsc = typeof esc === "function" ? esc : (s) => String(s ?? "");
    builtInEl.innerHTML = `
      <div style="padding:24px;margin:16px auto;max-width:640px;background:#fff;color:#111;border:1px solid #ddd;border-radius:12px;font-family:sans-serif;">
        <h2 style="margin:0 0 8px;">${safeEsc(b.name)}</h2>
        <p style="margin:0 0 8px;font-size:14px;">Fallback view triggered (${safeEsc(reason)}).</p>
        <p style="margin:0;font-size:12px;opacity:.75;">URL: ${safeEsc(location.href)}</p>
        ${window.__lastMenuError ? `<p style="margin:8px 0 0;font-size:12px;color:#b91c1c;">Error: ${safeEsc(window.__lastMenuError)}</p>` : ""}
      </div>
    `;
  }
}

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
window.ensureMenuStageVisible = ensureMenuStageVisible;

async function loadRemoteButtonPermissions() {
  try {
    const res = await fetch(`./config.json?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const remoteFlags = await res.json();
    if (!remoteFlags || typeof remoteFlags !== "object") return;
    Object.assign(BACKEND_ACCESS_CONFIG, remoteFlags);
    if (reconcileBrandWithPermissions(remoteFlags.defaultBrand)) {
      applyBrand();
      renderQr();
    }
    applyBackendFeatureFlags();
  } catch (_) {
    applyBackendFeatureFlags();
  }
}

function applyQueryBrandImmediate() {
  try {
    const params = new URLSearchParams(location.search || "");
    const mapped = normalizeBrandKey(params.get("brand"));
    if (mapped && BRANDS[mapped] && isBrandAllowed(mapped)) brandKey = mapped;
    applyLinkViewOverrideOnLoad();
    reconcileBrandWithPermissions();
  } catch (_) {}
}

function initMenuApp() {
  applyQueryBrandImmediate();
  bindMidPageArrows();
  applyBrand();
  applyBackendFeatureFlags();
  renderQr();
  if (brandKey === "continental" && canHaveHostedPdf("continental")) {
    showPdfLoadingPlaceholder("continental");
  }
  ensureMenuStageVisible("init-sync");

  const hostedPrefetch = canHaveHostedPdf("continental")
    ? tryFetchHostedPdf("continental").catch(() => false)
    : Promise.resolve(false);

  (async () => {
    await loadRemoteButtonPermissions().catch(() => {});
    await Promise.allSettled([
      loadSavedPdfsFromStorage().catch(() => {}),
      hostedPrefetch
    ]);
    applyQueryBrandImmediate();
    applyBrand();
    applyBackendFeatureFlags();
    renderQr();
    ensureMenuStageVisible("init-async");
  })();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMenuApp, { once: true });
} else {
  initMenuApp();
}