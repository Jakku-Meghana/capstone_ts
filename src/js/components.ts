import data from "../data/data.json" assert { type: "json" };

// Type Definitions
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  img: string;
  stock?: boolean;
}

interface BlogPost {
  id: number;
  title: string;
  date: string;
  categories: string[];
  excerpt: string;
  img: string;
  link: string;
}

interface InstagramPost {
  id: number;
  img: string;
  link: string;
}

interface DataStructure {
  trendingProducts: Product[];
  deals: Product[];
  products2: Product[];
  newArrivals: Product[];
  threeColumns: Product[];
  blogs: BlogPost[];
  instagram: InstagramPost[];
}

// Type Guard
function isHTMLElement(element: Element | null): element is HTMLElement {
  return element !== null && element instanceof HTMLElement;
}

// Generic Debounce Function
function debounce<T extends (...args: any[]) => any>(
  fn: T,
  wait: number = 300
): (...args: Parameters<T>) => void {
  let t: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

/* small helpers */
const resolve = (p: string): string => new URL(p, import.meta.url).href;
const htmlToFragment = (html: string): DocumentFragment => {
  const template = document.createElement("template");
  template.innerHTML = html.trim();
  return template.content;
};
const imgAttrs = (src: string, { alt = "", srcset = "", sizes = "" } = {}): string =>
  `src="${src}" ${srcset ? `srcset="${srcset}"` : ""} ${sizes ? `sizes="${sizes}"` : ""} alt="${alt.replace(/"/g,'')}" loading="lazy" decoding="async"`;

/* Modularization Helpers (SRP Enhancement) */

/**
 * Generates the HTML string for the product's old/list price display.
 * @param oldPriceValue - The price before discount.
 * @param cls - Optional Tailwind classes.
 * @returns The formatted price span or an empty string.
 */
const getOldPriceHtml = (oldPriceValue: string | number, cls: string = 'text-gray-400 line-through text-sm'): string => {
    return oldPriceValue ? `<span class='${cls}'>${fmt(oldPriceValue)}</span>` : '';
};

/**
 * Generates the HTML badge for product status (e.g., Out-of-Stock).
 * @param stockStatus - The product's stock status (true/false).
 * @returns The stock badge HTML or an empty string.
 */
const getProductBadgeHtml = (stockStatus: boolean): string => {
    // Only display badge if stock is explicitly false
    if (stockStatus === false) {
        return `<span class='absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded'>Out-Of-Stock</span>`;
    }
    return '';
};

/**
 * Generates the static HTML template for a generic countdown timer (DAY, HRS, etc.).
 * @returns The HTML string for the timer display.
 */
const getCountdownHtml = (): string => {
    const labels = ["DAY", "HRS", "MIN", "SEC"];
    return `<div class="flex space-x-3">${labels.map(l => 
        `<div class="w-12 h-12 border border-[#E4E5E9] rounded-md flex flex-col items-center justify-center">
            <span class="font-bold text-lg text-[#010F1C]">00</span>
            <span class="text-[10px] text-[#55585B] uppercase">${l}</span>
        </div>`
    ).join('')}</div>`;
};

/* Exported dynamic renderers only (static HTML moved to index.html) */

/* --------- ADDED HELPERS (prevent runtime errors & handle image paths) ----------
/**
 * Simple price formatter fallback.
 * Attempts to format a value as a dollar currency with two decimal places.
 * Falls back to the original string if conversion to a finite number fails.
 * @param {number|string} v - The value to format.
 * @returns {string} The formatted price string (e.g., "$19.99").
 */
const fmt = (v: number | string): string => {
  if (v == null || v === "") return "";
  const n = Number(v);
  // Check if the number is valid and finite before formatting to prevent NaNs/Infinity
  return Number.isFinite(n) ? `$${n.toFixed(2)}` : String(v);
};

/**
 * Renders a set of 5 star icons based on a rating value (0-5).
 * Uses Font Awesome icons. Rounds the rating to the nearest integer.
 * @param {number} [rating=0] - The rating score (0 to 5).
 * @param {string} [cls=""] - Optional extra CSS classes for the icons.
 * @returns {string} HTML string containing the star icons.
 */
const starsHtml = (rating: number = 0, cls: string = ""): string => {
  // Ensure rating is within 0-5 and rounded to determine solid/regular stars
  const r = Math.round(Math.max(0, Math.min(5, Number(rating) || 0)));
  return Array.from({ length: 5 }, (_, i) =>
    // Render a solid star if the index is less than the rounded rating
    i < r ? `<i class="fa-solid fa-star ${cls} text-[#FFB21D]"></i>` : `<i class="fa-regular fa-star ${cls} text-[#FFB21D]"></i>`
  ).join("");
};

/**
 * Resolve asset URL consistently for module bundlers/environments.
 * - If path already absolute (starts with /) or fully qualified (http(s):) or data: => return as-is
 * - Otherwise, convert relative module path via new URL(...) to get a full path.
 * @param {string} p - The potential asset path.
 * @returns {string} The resolved, absolute asset URL.
 */
const assetUrl = (p: string): string => {
  if (!p) return "";
  // Regex checks for absolute paths (starts with /), fully qualified URLs, or data URIs.
  if (/^(https?:|data:|\/)/.test(p)) return p;
  return resolve(p);
};
// ----------------------------------------------------------------------------- */

/**
 * Renders the list of trending products into the 'productGrid' element.
 * Note: This uses .innerHTML = html for performance when rendering a full list refresh.
 * @param {Array<Object>|null} products - Optional list of products to render (e.g., filtered results).
 */
export function renderTrendingProducts(products: Product[] | null = null): void {
  // Use provided list or fallback to trendingProducts data
  const list = Array.isArray(products) ? products : (data.trendingProducts || []);
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  
  const html = list.map(p => {
    const s = starsHtml(p.rating, "text-[12px]");
    // Use dedicated helpers for clean conditional HTML generation
    const oldPrice = getOldPriceHtml(p.oldPrice);
    const stock = getProductBadgeHtml(p.stock);
    const imgSrc = assetUrl(p.img);
    
    return `
      <div class='relative bg-white border border-[#EAEBED] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all'>
        ${stock}
        <div class='border-b border-[#EAEBED]'>
          <img src='${imgSrc}' alt='${p.name}' class='w-full h-64 object-contain p-4' loading="lazy" decoding="async">
        </div>
        <div class='p-4'>
          <p class='text-[#55585B] text-xs font-medium mb-1'>${p.category}</p>
          <h3 class='text-[#010F1C] text-[15px] font-medium mb-2'>${p.name}</h3>
          <div class='flex items-center space-x-1 mb-1'>${s}</div>
          <p class='text-[#55585B] text-xs mb-1'>(${p.reviews} Review)</p>
          <p class='text-[#405FF2] text-[15px] font-bold'>${fmt(p.price)} ${oldPrice}</p>
        </div>
      </div>
    `;
  }).join('');
  grid.innerHTML = html;
}

/**
 * Renders the "Deal of the Day" products into the 'dealGrid' element.
 * Uses .textContent = "" to clear safely, and htmlToFragment/appendChild for individual item rendering.
 * @param {Array<Object>|null} deals - Optional list of deals to render.
 */
export function renderDailyDeals(deals: Product[] | null = null): void {
  const list = Array.isArray(deals) ? deals : (data.deals || []);
  const grid = document.getElementById("dealGrid");
  if (!grid) return;
  grid.textContent = ""; // clear safely by removing all child nodes
  
  // Use helper for countdown timer HTML
  const countdownHtml = getCountdownHtml();

  list.forEach(d => {
    const s = starsHtml(d.rating, "text-xs");
    // Use dedicated helper for old price, with custom class for this section
    const oldPrice = getOldPriceHtml(d.oldPrice, "text-[#55585B] text-sm line-through mr-2");
    const imgSrc = assetUrl(d.img);
    
    // Prepare responsive image attributes using the helper
    const srcset = `${imgSrc} 600w, ${imgSrc} 1200w`;
    const html = `
      <div class="bg-white rounded-lg border border-[#EAEBED] shadow-sm hover:shadow-md transition-all">
        <div class="border-b border-[#EAEBED]"><img ${imgAttrs(imgSrc, { alt: d.name, srcset, sizes: "(max-width: 768px) 100vw, 33vw" })} class="w-full h-[342px] object-cover rounded-t-lg"></div>
        <div class="p-6">
          <p class="text-[#55585B] text-sm font-medium mb-1">${d.category}</p>
          <h3 class="text-[#010F1C] font-medium mb-2">${d.name}</h3>
          <div class="flex items-center mb-2"><div class="flex text-[#FFB21D] text-xs">${s}</div><span class="text-[#55585B] text-xs ml-2">(${d.reviews} Review)</span></div>
          <div class="flex items-center mb-4">${oldPrice}<span class="text-[#405FF2] font-bold">${fmt(d.price)}</span></div>
                    ${countdownHtml} 
        </div>
      </div>
    `;
    // Append the content safely as a fragment
    grid.appendChild(htmlToFragment(html));
  });
}

/**
 * Renders a second, general list of products (often used for a main product grid)
 * into the 'productsGrid' element.
 * @param {Array<Object>|null} products - Optional list of products to render.
 */
export function renderFeaturedProducts(products: Product[] | null = null): void {
  const list = Array.isArray(products) ? products : (data.products2 || []);
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  // Use .innerHTML for mass DOM update for efficiency in a single operation
  grid.innerHTML = list.map(p => {
    const s = starsHtml(p.rating, "text-xs");
    // Use dedicated helper for old price, with custom class for this section
    const old = getOldPriceHtml(p.oldPrice, "text-[#55585B] text-sm line-through mr-2");
    const imgSrc = assetUrl(p.img);
    return `
      <div class="bg-white rounded-lg border border-[#EAEBED] hover:shadow-md transition-all">
        <div class="h-72 flex items-center justify-center bg-white"><img src="${imgSrc}" alt="${p.name}" class="max-h-64 object-contain"></div>
        <div class="px-5 py-4">
          <p class="text-[#55585B] text-xs">${p.category}</p>
          <h4 class="font-semibold text-[#010F1C] mt-1 mb-2">${p.name}</h4>
          <div class="flex items-center gap-2">
            <div class="flex">${s}</div>
            <span class="text-xs text-[#55585B]">(${p.reviews} Review)</span>
          </div>
          <div class="mt-3 flex items-end gap-3">${old}<span class="text-[#405FF2] font-bold">${fmt(p.price)}</span></div>
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Renders the new arrival products into the 'newArrivalsGrid' element.
 * @param {Array<Object>|null} products - Optional list of products to render.
 */
export function renderLatestArrivals(products: Product[] | null = null): void {
  const list = Array.isArray(products) ? products : (data.newArrivals || []);
  const grid = document.getElementById('newArrivalsGrid');
  if (!grid) return;
  grid.innerHTML = list.map(p => {
    const s = starsHtml(p.rating, "text-[12px]");
    // Use dedicated helper for old price, with custom class for this section
    const old = getOldPriceHtml(p.oldPrice, "text-[#55585B] text-[12px] line-through");
    const imgSrc = assetUrl(p.img);
    return `
      <div class="bg-white border border-[#EAEBED] rounded-lg overflow-hidden hover:shadow-md transition">
        <div class="h-[346px] border-b border-[#EAEBED] flex items-center justify-center"><img src="${imgSrc}" alt="${p.name}" class="max-h-[320px] object-contain"></div>
        <div class="p-5">
          <p class="text-[#55585B] text-[12px] font-medium mb-1">${p.category}</p>
          <h3 class="text-[#010F1C] font-medium text-[15px] leading-[20px] mb-2">${p.name}</h3>
          <div class="flex items-center gap-1 mb-2">${s}<span class="text-[#55585B] text-[12px] font-medium ml-2">(${p.reviews} Review)</span></div>
          <div class="flex items-end gap-2">${old}<span class="text-[#405FF2] text-[15px] font-bold">${fmt(p.price)}</span></div>
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Renders a set of three vertical product lists (often top-rated/best sellers)
 * into the 'threeColumnGrid' element, reading structure from data.threeColumns.
 * @param {Array<Object>|null} dataOverride - Optional data override for the three columns.
 */
export function renderTopRatedProducts(dataOverride: Product[] | null = null): void {
  const cols = Array.isArray(dataOverride) ? dataOverride : (data.threeColumns || []);
  const container = document.getElementById('threeColumnGrid');
  if (!container) return;
  
  container.innerHTML = cols.map(col => {
    // Map over the individual product items within each column
    const items = (col.items || []).map(p => {
      const s = starsHtml(p.rating, "text-[12px]");
      const imgSrc = assetUrl(p.img);
      return `<div class="relative flex items-center border-b border-[#EAEBED] pb-4">
        <div class="w-[121px] h-[141px] bg-[#ECEFF4] rounded-md flex items-center justify-center overflow-hidden"><img src="${imgSrc}" alt="${p.name}" class="h-[140px] object-contain"/></div>
        <div class="ml-6"><p class="text-[#55585B] text-[12px] font-medium">${p.category}</p><h4 class="text-[#010F1C] text-[15px] font-medium mt-1">${p.name}</h4><div class="flex items-center space-x-1 mt-2">${s}<span class="text-[#55585B] text-[12px] ml-1">(${p.reviews} Review)</span></div><p class="text-[#405FF2] text-[15px] font-bold tracking-[-0.3px] mt-2">${fmt(p.price)}</p></div></div>`;
    }).join('');
    // Structure for the column header and the list of items
    return `<div class="relative"><h3 class="text-[24px] font-bold text-[#021D35] flex items-center mb-6"><span class="relative">${col.title}<span class="absolute left-0 -bottom-1 w-16 h-[3px] border-b-[3px] border-[#FF296A]"></span></span></h3><div class="space-y-6">${items}</div></div>`;
  }).join('');
}

/**
 * Renders the blog posts into the 'blogGrid' element.
 * @param {Array<Object>|null} posts - Optional list of blog posts to render.
 */
export function renderLatestBlogs(posts: BlogPost[] | null = null): void {
  const list = Array.isArray(posts) ? posts : (data.blogs || []);
  const container = document.getElementById('blogGrid');
  if (!container) return;
  container.innerHTML = list.map(post => {
    // Format categories into a space-separated string with commas
    const cats = (post.categories || []).map((c,i) => `<span class="text-[#55585B] text-[14px] font-medium">${c}${i < post.categories.length-1 ? ',' : ''}</span>`).join(' ');
    const imgSrc = assetUrl(post.img);
    return `<div class="relative rounded-lg overflow-hidden shadow-sm bg-white">
      <div class="relative">
        <img src="${imgSrc}" alt="${post.title}" class="w-full h-[270px] object-cover rounded-t-lg">
        <div class="absolute top-0 left-0 bg-[#010F1C] w-[155px] h-[31px] flex items-center"><span class="text-white text-[14px] font-medium ml-6 leading-[26px]">${post.date}</span></div>
        </div>
      <div class="mt-4 p-4">
        <h4 class="text-[#010F1C] font-medium text-[18px] leading-[22px]">${post.title}</h4>
        <div class="flex items-center mt-2 space-x-2"><img src="/src/assets/images/tag-symbol.svg" alt="tag icon" class="w-[12px] h-[12px]" />${cats}</div>
        <p class="text-[#55585B] text-[14px] leading-[20px] mt-2">${post.excerpt}</p>
        <a href="${post.link}" class="mt-4 inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#405FF2] text-white rounded-md font-roboto font-medium text-sm">
          Read More
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </div>`; 
  }).join('');
}

/**
 * Renders images from the 'data.instagram' array into the 'instagramGrid' element.
 * Clears the container and appends content using htmlToFragment for safety and efficiency.
 * @param {Array<string>|null} images - Optional list of image filenames to render.
 */
export function renderInstagramFeed(images: InstagramPost[] | null = null): void {
  const list = Array.isArray(images) ? images : (data.instagram || []);
  const grid = document.getElementById('instagramGrid');
  if (!grid) return;
  grid.textContent = ""; // Safely clear all content before rendering
  
  list.forEach(file => {
    const src = assetUrl(`/src/assets/images/${file}`);
    // Generate alt text from filename by removing extension for accessibility
    const altText = file.replace(/\.(jpg|png|jpeg)$/, '' ).replace(/[-_]/g, ' ');
    const frag = htmlToFragment(`<div class="h-[160px] sm:h-[180px] md:h-[160px] rounded-[8px] overflow-hidden shadow-md"><img ${imgAttrs(src, { alt: altText })} class="h-full w-full object-cover" /></div>`);
    grid.appendChild(frag);
  });
}

/**
 * Attaches a submit handler to the 'subscribeForm' element.
 * Includes client-side email validation and logic to handle custom submission
 * or fallback to a generic API POST request.
 * @param {function(string): Promise<void>|null} onSubmit - Optional custom handler for subscription logic.
 */
export function initializeSubscriptionForm(onSubmit = null) {
  const form = document.getElementById('subscribeForm');
  const status = document.getElementById('subscribeStatus'); // Element to display success/error messages
  if (!form) return;
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = document.getElementById('subscribeEmail');
    const email = (input && input.value || '').trim();
    
    // Simple client validation for email format using regex
    const isValid = /^\S+@\S+\.\S+$/.test(email);
    if (!isValid) {
      if (status) { 
        status.textContent = 'Please enter a valid email address.'; 
        status.classList.remove('sr-only'); 
      }
      input?.focus();
      return;
    }
    
    // Execution of a custom subscription handler provided by the caller
    if (typeof onSubmit === 'function') {
      try {
        await onSubmit(email);
        if (status) { status.textContent = 'Subscribed successfully.'; status.classList.remove('sr-only'); }
        form.reset();
      } catch (err) {
        if (status) { status.textContent = 'Subscription failed. Please try again.'; status.classList.remove('sr-only'); }
      }
      return;
    }
    
    // Default Fallback: Attempt a POST request to a standard API endpoint
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      if (res.ok) {
        if (status) { status.textContent = 'Subscribed successfully.'; status.classList.remove('sr-only'); }
        form.reset();
      } else {
        // Handle non-200 responses (e.g., 400, 500)
        if (status) { status.textContent = 'Subscription failed. Please try again.'; status.classList.remove('sr-only'); }
      }
    } catch (err) {
      // Handle network errors (e.g., failed connection)
      if (status) { status.textContent = 'Network error. Please try again later.'; status.classList.remove('sr-only'); }
    }
  });
}