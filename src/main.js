// Ultimate Ragu Studio - Main JavaScript
import './style.css';

// ----------------------------------------------------
// CONFIGURATION (Email & WhatsApp Integration)
// ----------------------------------------------------
const CONFIG = {
  // Replace with your Web3Forms Access Key (Get one free at https://web3forms.com/)
  web3formsAccessKey: '8c808a3b-2a03-482b-91b3-17067e3b1944', 
  
  // WhatsApp phone number with country code (e.g. 919750055501 for India)
  whatsappNumber: '919750055501'
};

// Send booking notification via Web3Forms
function sendBookingEmail(state) {
  if (!CONFIG.web3formsAccessKey || CONFIG.web3formsAccessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
    console.warn("Web3Forms Access Key is not configured. Email will not be sent.");
    return;
  }

  const packageNames = {
    mixing: 'Mixing Unit Setup',
    led: 'LED Wall & TV Display',
    livestream: 'Live Streaming',
    wedding_photoshoot: 'Wedding Photoshoot',
    pregnancy_photoshoot: 'Pregnancy Photoshoot',
    child_photoshoot: 'Child Photoshoot',
    puberty_photoshoot: 'Puberty Photoshoot'
  };
  
  const pkgName = packageNames[state.package] || state.package;
  const dateStr = state.date ? state.date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A';
  const timeStr = state.time || 'N/A';

  const formData = {
    access_key: CONFIG.web3formsAccessKey,
    subject: `New Session Booking: ${state.clientName} - ${pkgName}`,
    from_name: 'Ultimate Ragu Studio Website',
    name: state.clientName,
    email: state.clientEmail,
    phone: state.clientPhone,
    package: pkgName,
    date: dateStr,
    time: timeStr,
    location: state.clientLocation || 'N/A',
    notes: state.clientNotes || 'N/A'
  };

  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(formData)
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      console.log('Booking email sent successfully!');
    } else {
      console.error('Error sending booking email:', data.message);
    }
  })
  .catch(err => console.error('Error sending booking email:', err));
}

// Generate pre-filled WhatsApp text for session bookings
function getBookingWhatsAppLink(state) {
  const packageNames = {
    mixing: 'Mixing Unit Setup',
    led: 'LED Wall & TV Display',
    livestream: 'Live Streaming',
    wedding_photoshoot: 'Wedding Photoshoot',
    pregnancy_photoshoot: 'Pregnancy Photoshoot',
    child_photoshoot: 'Child Photoshoot',
    puberty_photoshoot: 'Puberty Photoshoot'
  };
  
  const pkgName = packageNames[state.package] || state.package;
  const dateStr = state.date ? state.date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A';
  const timeStr = state.time || 'N/A';
  
  let msg = `Hello Ultimate Ragu Studio! I would like to book a session.\n\n`;
  msg += `*Booking Details:*\n`;
  msg += `• *Package:* ${pkgName}\n`;
  msg += `• *Date:* ${dateStr}\n`;
  msg += `• *Time:* ${timeStr}\n\n`;
  msg += `*Contact Information:*\n`;
  msg += `• *Name:* ${state.clientName}\n`;
  msg += `• *Email:* ${state.clientEmail}\n`;
  msg += `• *Phone:* ${state.clientPhone}\n`;
  if (state.clientLocation) {
    msg += `• *Location:* ${state.clientLocation}\n`;
  }
  if (state.clientNotes) {
    msg += `• *Notes:* ${state.clientNotes}\n`;
  }
  
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

// Send cart prints inquiry via Web3Forms
function sendCartEmail(cartItems) {
  if (!CONFIG.web3formsAccessKey || CONFIG.web3formsAccessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
    console.warn("Web3Forms Access Key is not configured. Email will not be sent.");
    return;
  }

  let itemsSummary = '';
  cartItems.forEach((item, index) => {
    itemsSummary += `${index + 1}. ${item.product.title} (Size: ${item.size}, Framing: ${item.framed ? 'Yes' : 'No'}, Qty: ${item.qty})\n`;
  });

  const formData = {
    access_key: CONFIG.web3formsAccessKey,
    subject: `New Prints Shop Inquiry`,
    from_name: 'Ultimate Ragu Studio Website',
    cart_items: itemsSummary
  };

  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(formData)
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      console.log('Prints inquiry email sent successfully!');
    } else {
      console.error('Error sending prints inquiry email:', data.message);
    }
  })
  .catch(err => console.error('Error sending prints inquiry email:', err));
}

// Generate pre-filled WhatsApp text for cart prints inquiries
function getCartWhatsAppLink(cartItems) {
  let msg = `Hello Ultimate Ragu Studio! I would like to request a quote for the following prints:\n\n`;
  msg += `*Items in Inquiry:*\n`;
  
  cartItems.forEach((item, index) => {
    msg += `${index + 1}. *${item.product.title}*\n`;
    msg += `   • Size: ${item.size}\n`;
    msg += `   • Framing: ${item.framed ? 'Custom Frame' : 'No Frame'}\n`;
    msg += `   • Quantity: ${item.qty}\n\n`;
  });
  
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

// Send contact form message via Web3Forms
function sendContactEmail(name, email, subject, message) {
  if (!CONFIG.web3formsAccessKey || CONFIG.web3formsAccessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
    console.warn("Web3Forms Access Key is not configured. Email will not be sent.");
    return;
  }

  const formData = {
    access_key: CONFIG.web3formsAccessKey,
    subject: `New Contact Form Inquiry: ${subject}`,
    from_name: 'Ultimate Ragu Studio Website',
    name: name,
    email: email,
    message: message
  };

  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(formData)
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      console.log('Contact form email sent successfully!');
    } else {
      console.error('Error sending contact form email:', data.message);
    }
  })
  .catch(err => console.error('Error sending contact form email:', err));
}

// ----------------------------------------------------
// STATE & DATA
// ----------------------------------------------------

// Cart State
let cart = [];

// Booking Wizard State
let bookingState = {
  step: 1,
  package: 'wedding_photoshoot',
  date: null,
  time: null,
  clientName: '',
  clientEmail: '',
  clientPhone: '',
  clientLocation: '',
  clientNotes: ''
};

// Calendar Helper State
let currentCalendarDate = new Date(2026, 5, 1); // June 2026

// Portfolio Items Data
const portfolioData = [
  {
    id: 1,
    title: "Indian Bridal Radiance",
    category: "portrait",
    imgUrl: "/images/indian_wedding_muhurtham.png",
    meta: "Muhurtham Studio Portrait"
  },
  {
    id: 2,
    title: "Saffron Sunset Blessings",
    category: "wedding",
    imgUrl: "/images/indian_prewedding_haldi.png",
    meta: "Haldi Pre-Wedding Cover"
  },
  {
    id: 3,
    title: "Traditional Seemantham Grace",
    category: "portrait",
    imgUrl: "/images/indian_maternity_seemantham.png",
    meta: "Traditional South Indian Seemantham"
  },
  {
    id: 4,
    title: "Milestone Puberty Glimmer",
    category: "portrait",
    imgUrl: "/images/indian_puberty_ceremony.png",
    meta: "Manjal Neerattu Vizha Portrait"
  },
  {
    id: 5,
    title: "Haldi Color Splashes",
    category: "wedding",
    imgUrl: "/images/indian_prewedding_haldi.png",
    meta: "Candid Pre-Wedding Shoot"
  },
  {
    id: 6,
    title: "Divine Muhurtham Union",
    category: "wedding",
    imgUrl: "/images/indian_wedding_muhurtham.png",
    meta: "Muhurtham Garland Exchange"
  },
  {
    id: 7,
    title: "Silk Saree Maternity Aesthetics",
    category: "portrait",
    imgUrl: "/images/indian_maternity_seemantham.png",
    meta: "Fine Art Motherhood Shoot"
  },
  {
    id: 8,
    title: "Festive Langa Voni Milestones",
    category: "portrait",
    imgUrl: "/images/indian_puberty_ceremony.png",
    meta: "Traditional Puberty Studio Cover"
  }
];

// E-commerce Products Data
const productsData = [
  {
    id: 1,
    title: "Muhurtham Garlands Framed Print",
    desc: "Archival print of the sacred Muhurtham garland exchange, printed on museum grade Hahnemühle paper.",
    basePrice: 89,
    imgUrl: "/images/indian_wedding_muhurtham.png",
    category: "Wedding Print"
  },
  {
    id: 2,
    title: "Saffron Haldi Joy Print",
    desc: "Vibrant print capturing the playful splashes and laughter of the traditional Haldi ritual.",
    basePrice: 75,
    imgUrl: "/images/indian_prewedding_haldi.png",
    category: "Festival Print"
  },
  {
    id: 3,
    title: "Jasmine Blossom Seemantham Print",
    desc: "A stylized maternity portrait showcasing silk sarees, mehndi hands, and traditional glass bangles.",
    basePrice: 95,
    imgUrl: "/images/indian_maternity_seemantham.png",
    category: "Maternity Print"
  },
  {
    id: 4,
    title: "Traditional Puberty Milestone Print",
    desc: "An elegant studio portrait capturing the puberty transition, ethnic jewelry, and langa voni attire.",
    basePrice: 110,
    imgUrl: "/images/indian_puberty_ceremony.png",
    category: "Milestone Print"
  }
];

// Active Lightbox index
let activeLightboxIndex = 0;
let filteredPortfolio = [...portfolioData];

// ----------------------------------------------------
// INITIALIZATION & DYNAMIC RENDERS
// ----------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeroSlider();
  renderPortfolio();
  initLightbox();
  renderShop();
  initBookingWizard();
  initFAQ();
  initContactForm();
  updateCartUI();
  initHomeFilterButtons();
});

// ----------------------------------------------------
// HOME INFORMATIONAL FILTER BUTTONS
// ----------------------------------------------------
function initHomeFilterButtons() {
  const filterBtns = document.querySelectorAll('.home-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const category = e.target.dataset.portfolioFilter;
      if (!category) return;
      
      // Scroll to Portfolio section
      const portfolioSec = document.getElementById('portfolio');
      if (portfolioSec) {
        portfolioSec.scrollIntoView({ behavior: 'smooth' });
      }
      
      // Select the filter button in Portfolio
      const portfolioFilterBtns = document.querySelectorAll('.filter-btn');
      portfolioFilterBtns.forEach(pBtn => {
        if (pBtn.dataset.filter === category) {
          pBtn.click(); // Trigger category selection click event
        }
      });
    });
  });

  // Services scroll buttons (LED Wall & Live Streaming)
  const serviceScrollBtns = document.querySelectorAll('.home-services-scroll-btn');
  serviceScrollBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const servicesSec = document.getElementById('services');
      if (servicesSec) {
        servicesSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ----------------------------------------------------
// HEADER & MOBILE NAVBAR
// ----------------------------------------------------
function initNavbar() {
  const header = document.getElementById('main-header');
  const menuToggle = document.getElementById('menu-toggle-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Change nav style on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll Spy active navigation indicator
    let currentSection = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      const height = sec.offsetHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        currentSection = sec.getAttribute('id');
      }
    });

    if (window.scrollY < 200) {
      currentSection = 'hero';
    }

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile menu toggle
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  // Close mobile menu when nav link clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });
}

// ----------------------------------------------------
// HERO SLIDER CAROUSEL
// ----------------------------------------------------
function initHeroSlider() {
  const slides = document.querySelectorAll('.slide');
  const progressBar = document.getElementById('slider-progress-bar');
  const prevBtn = document.getElementById('prev-slide-btn');
  const nextBtn = document.getElementById('next-slide-btn');
  
  if (!slides.length || !progressBar || !prevBtn || !nextBtn) {
    console.log("No hero slider present on page, skipping slider initialization.");
    return;
  }
  
  let currentSlide = 0;
  let slideInterval;
  const slideDuration = 6000; // 6 seconds per slide
  let startTime;
  let animationFrameId;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    
    // Reset Progress Bar
    resetProgressBar();
  }

  function resetProgressBar() {
    cancelAnimationFrame(animationFrameId);
    progressBar.style.width = '0%';
    startTime = Date.now();
    animateProgressBar();
  }

  function animateProgressBar() {
    const elapsed = Date.now() - startTime;
    const progress = Math.min((elapsed / slideDuration) * 100, 100);
    progressBar.style.width = `${progress}%`;

    if (progress < 100) {
      animationFrameId = requestAnimationFrame(animateProgressBar);
    } else {
      nextSlide();
    }
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  // Event listeners
  nextBtn.addEventListener('click', () => {
    nextSlide();
  });
  
  prevBtn.addEventListener('click', () => {
    prevSlide();
  });

  // Start slider
  showSlide(0);
}

// ----------------------------------------------------
// PORTFOLIO GALLERY & LIGHTBOX
// ----------------------------------------------------
function renderPortfolio(filter = 'all') {
  const grid = document.getElementById('portfolio-grid');
  grid.innerHTML = '';
  
  filteredPortfolio = filter === 'all' 
    ? portfolioData 
    : portfolioData.filter(item => item.category === filter);

  filteredPortfolio.forEach((item, index) => {
    const el = document.createElement('div');
    el.className = 'portfolio-item';
    el.innerHTML = `
      <img src="${item.imgUrl}" alt="${item.title}" class="portfolio-img" loading="lazy" />
      <div class="portfolio-overlay">
        <span class="portfolio-category">${item.category}</span>
        <h3 class="portfolio-title">${item.title}</h3>
      </div>
    `;
    
    el.addEventListener('click', () => {
      openLightbox(index);
    });

    grid.appendChild(el);
  });
}

function initLightbox() {
  const filtersContainer = document.getElementById('portfolio-filters');
  const closeBtn = document.getElementById('close-lightbox-btn');
  const prevBtn = document.getElementById('prev-lightbox-btn');
  const nextBtn = document.getElementById('next-lightbox-btn');
  const lightbox = document.getElementById('lightbox');

  // Portfolio tab clicks
  filtersContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
      document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');
      renderPortfolio(e.target.dataset.filter);
    }
  });

  // Lightbox Close
  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Lightbox navigation
  prevBtn.addEventListener('click', () => {
    openLightbox(activeLightboxIndex - 1);
  });

  nextBtn.addEventListener('click', () => {
    openLightbox(activeLightboxIndex + 1);
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') openLightbox(activeLightboxIndex + 1);
    if (e.key === 'ArrowLeft') openLightbox(activeLightboxIndex - 1);
  });
}

function openLightbox(index) {
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const meta = document.getElementById('lightbox-meta');

  activeLightboxIndex = (index + filteredPortfolio.length) % filteredPortfolio.length;
  const item = filteredPortfolio[activeLightboxIndex];

  img.src = item.imgUrl;
  img.alt = item.title;
  caption.textContent = item.title;
  meta.textContent = `${item.category.toUpperCase()} • ${item.meta}`;

  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

// ----------------------------------------------------
// PRINT SHOP & CART MODULE
// ----------------------------------------------------
function renderShop() {
  const shopGrid = document.getElementById('shop-grid');
  shopGrid.innerHTML = '';

  productsData.forEach(prod => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-img-box">
        <span class="product-badge">${prod.category}</span>
        <img src="${prod.imgUrl}" alt="${prod.title}" class="product-img" loading="lazy" />
      </div>
      <div class="product-info">
        <h3 class="product-title">${prod.title}</h3>
        <p class="product-desc">${prod.desc}</p>
        <div class="product-options">
          <select class="size-select" id="size-select-${prod.id}">
            <option value="8x10">Size: 8" x 10"</option>
            <option value="12x18">Size: 12" x 18"</option>
            <option value="16x24">Size: 16" x 24"</option>
          </select>
          <label class="frame-option">
            <input type="checkbox" class="frame-checkbox" id="frame-check-${prod.id}" />
            Add Custom Frame
          </label>
        </div>
        <div class="product-price-row">
          <span class="product-price" id="prod-price-${prod.id}">Quote on Request</span>
          <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${prod.id}">Add to Inquiry</button>
        </div>
      </div>
    `;

    const sizeSelect = card.querySelector(`#size-select-${prod.id}`);
    const frameCheck = card.querySelector(`#frame-check-${prod.id}`);

    // Add to cart click
    card.querySelector('.add-to-cart-btn').addEventListener('click', () => {
      const selectedSize = sizeSelect.value;
      const hasFrame = frameCheck.checked;

      addToCart(prod, selectedSize, hasFrame);
    });

    shopGrid.appendChild(card);
  });

  // Cart open/close triggers
  const openCartBtn = document.getElementById('open-cart-btn');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartSidebar = document.getElementById('cart-sidebar');
  const checkoutBtn = document.getElementById('cart-checkout-btn');
  const purchaseSuccessCloseBtn = document.getElementById('purchase-success-close-btn');

  openCartBtn.addEventListener('click', openCart);
  closeCartBtn.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;
    
    // Generate WhatsApp link BEFORE clearing cart
    const whatsappLink = getCartWhatsAppLink(cart);
    const whatsappBtn = document.getElementById('purchase-whatsapp-btn');
    if (whatsappBtn) {
      whatsappBtn.href = whatsappLink;
    }

    // Send email using Web3Forms
    sendCartEmail(cart);

    // Clear cart and show purchase success modal
    cart = [];
    updateCartUI();
    closeCart();
    document.getElementById('purchase-success-modal').classList.add('active');
  });

  purchaseSuccessCloseBtn.addEventListener('click', () => {
    document.getElementById('purchase-success-modal').classList.remove('active');
  });
}

function openCart() {
  document.getElementById('cart-sidebar').classList.add('active');
  document.getElementById('cart-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-sidebar').classList.remove('active');
  document.getElementById('cart-overlay').classList.remove('active');
  document.body.style.overflow = '';
}

function addToCart(product, size, framed) {
  // Check if item already in cart with same configurations
  const existingIdx = cart.findIndex(item => 
    item.product.id === product.id && 
    item.size === size && 
    item.framed === framed
  );

  if (existingIdx > -1) {
    cart[existingIdx].qty += 1;
  } else {
    cart.push({
      product,
      size,
      framed,
      qty: 1
    });
  }

  updateCartUI();
  showToast(`Added "${product.title}" to inquiry cart!`);
}

function updateCartUI() {
  const countBadge = document.getElementById('cart-badge-count');
  const itemsContainer = document.getElementById('cart-items-container');
  const emptyMsg = document.getElementById('cart-empty-msg');
  const cartFooter = document.getElementById('cart-footer');

  // Badge count total quantity
  const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
  countBadge.textContent = totalQty;
  countBadge.style.display = totalQty > 0 ? 'flex' : 'none';

  // Clear existing items in container
  itemsContainer.querySelectorAll('.cart-item').forEach(el => el.remove());

  if (cart.length === 0) {
    emptyMsg.style.display = 'flex';
    cartFooter.style.display = 'none';
  } else {
    emptyMsg.style.display = 'none';
    cartFooter.style.display = 'block';

    cart.forEach((item, index) => {
      const itemEl = document.createElement('div');
      itemEl.className = 'cart-item';
      itemEl.innerHTML = `
        <div class="cart-item-img-box">
          <img src="${item.product.imgUrl}" alt="${item.product.title}" class="cart-item-img" />
        </div>
        <div class="cart-item-info">
          <div>
            <h4 class="cart-item-title">${item.product.title}</h4>
            <span class="cart-item-meta">Size: ${item.size} | ${item.framed ? 'Framed' : 'Unframed'}</span>
          </div>
          <div class="cart-item-controls">
            <div class="qty-controls">
              <button class="qty-btn dec-qty-btn" data-index="${index}">&minus;</button>
              <span class="qty-val">${item.qty}</span>
              <button class="qty-btn inc-qty-btn" data-index="${index}">&plus;</button>
            </div>
            <span class="cart-item-price">Inquiry Basis</span>
          </div>
          <div>
            <button class="cart-item-remove" data-index="${index}">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
              Remove
            </button>
          </div>
        </div>
      `;

      // Event Listeners for quantity adjust & delete
      itemEl.querySelector('.dec-qty-btn').addEventListener('click', () => {
        if (item.qty > 1) {
          item.qty -= 1;
        } else {
          cart.splice(index, 1);
        }
        updateCartUI();
      });

      itemEl.querySelector('.inc-qty-btn').addEventListener('click', () => {
        item.qty += 1;
        updateCartUI();
      });

      itemEl.querySelector('.cart-item-remove').addEventListener('click', () => {
        cart.splice(index, 1);
        updateCartUI();
      });

      itemsContainer.appendChild(itemEl);
    });
  }
}

function showToast(message) {
  const toast = document.getElementById('toast-notification');
  const toastMsg = document.getElementById('toast-message');

  toastMsg.textContent = message;
  toast.classList.add('active');

  setTimeout(() => {
    toast.classList.remove('active');
  }, 3500);
}

// ----------------------------------------------------
// INTERACTIVE BOOKING WIZARD SCHEDULER
// ----------------------------------------------------
function initBookingWizard() {
  // Navigation Buttons
  const step1Next = document.getElementById('step1-next-btn');
  const step2Prev = document.getElementById('step2-prev-btn');
  const step2Next = document.getElementById('step2-next-btn');
  const step3Prev = document.getElementById('step3-prev-btn');
  const step3Next = document.getElementById('step3-next-btn');
  const step4Prev = document.getElementById('step4-prev-btn');
  const bookingSubmit = document.getElementById('booking-submit-btn');

  // Card triggers under "Services" section
  const servicePackageBtns = document.querySelectorAll('.service-btn');
  servicePackageBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const packageType = e.target.dataset.bookingService;
      selectPackageOption(packageType);
      
      // Navigate to booking form
      const bookingSec = document.getElementById('booking-section');
      bookingSec.scrollIntoView({ behavior: 'smooth' });

      // If they clicked the general photoshoot package, show Step 1 so they can pick a specific photoshoot option
      if (packageType === 'photoshoot') {
        goToWizardStep(1);
      } else {
        // Otherwise, auto push to Step 2 (Schedule)
        goToWizardStep(2);
      }
    });
  });

  // Step 1: Package Options click
  const packageOptions = document.querySelectorAll('.package-option');
  packageOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      packageOptions.forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      
      const pkg = opt.dataset.package;
      bookingState.package = pkg;
    });
  });

  // Step 1 -> Step 2
  step1Next.addEventListener('click', () => {
    goToWizardStep(2);
  });

  // Step 2 Calendar Navigation
  document.getElementById('prev-month-btn').addEventListener('click', () => {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
    renderCalendar();
  });

  document.getElementById('next-month-btn').addEventListener('click', () => {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
    renderCalendar();
  });

  // Step 2 -> Step 3
  step2Next.addEventListener('click', () => {
    if (!bookingState.date || !bookingState.time) {
      alert("Please select both a date and a preferred time range before continuing.");
      return;
    }
    goToWizardStep(3);
  });

  step2Prev.addEventListener('click', () => {
    goToWizardStep(1);
  });

  // Step 3 -> Step 4
  const bookingForm = document.getElementById('booking-info-form');
  step3Next.addEventListener('click', (e) => {
    e.preventDefault();
    
    const nameInput = document.getElementById('booking-name');
    const emailInput = document.getElementById('booking-email');
    const phoneInput = document.getElementById('booking-phone');

    if (!nameInput.value || !emailInput.value || !phoneInput.value) {
      alert("Please fill in all required fields marked with *");
      return;
    }

    bookingState.clientName = nameInput.value;
    bookingState.clientEmail = emailInput.value;
    bookingState.clientPhone = phoneInput.value;
    bookingState.clientLocation = document.getElementById('booking-location').value;
    bookingState.clientNotes = document.getElementById('booking-notes').value;

    compileBookingSummary();
    goToWizardStep(4);
  });

  step3Prev.addEventListener('click', () => {
    goToWizardStep(2);
  });

  // Step 4 -> Step 3
  step4Prev.addEventListener('click', () => {
    goToWizardStep(3);
  });

  // Booking submit completion
  bookingSubmit.addEventListener('click', () => {
    // Generate WhatsApp link BEFORE resetting state
    const whatsappLink = getBookingWhatsAppLink(bookingState);
    const whatsappBtn = document.getElementById('booking-whatsapp-btn');
    if (whatsappBtn) {
      whatsappBtn.href = whatsappLink;
    }

    // Send email using Web3Forms
    sendBookingEmail(bookingState);

    // Show success popup modal
    const bookingSuccessModal = document.getElementById('booking-success-modal');
    bookingSuccessModal.classList.add('active');

    // Reset Booking Wizard state
    resetBookingWizard();
  });

  // Success modal close btn
  document.getElementById('booking-success-close-btn').addEventListener('click', () => {
    document.getElementById('booking-success-modal').classList.remove('active');
  });

  // Initialize Step 2 calendar render
  renderCalendar();
}

function selectPackageOption(packageType) {
  const packageOptions = document.querySelectorAll('.package-option');
  packageOptions.forEach(opt => {
    opt.classList.remove('selected');
    if (opt.dataset.package === packageType) {
      opt.classList.add('selected');
      bookingState.package = packageType;
    }
  });
}

function goToWizardStep(stepNum) {
  bookingState.step = stepNum;

  // Toggle active content divs
  document.querySelectorAll('.wizard-step').forEach(div => div.classList.remove('active'));
  document.getElementById(`step-${stepNum}-content`).classList.add('active');

  // Toggle progress steps UI
  const progressSteps = document.querySelectorAll('.progress-step');
  progressSteps.forEach((stepEl, idx) => {
    stepEl.classList.remove('active', 'completed');
    const stepIdx = idx + 1;
    if (stepIdx === stepNum) {
      stepEl.classList.add('active');
    } else if (stepIdx < stepNum) {
      stepEl.classList.add('completed');
    }
  });

  // Progress line fill percentage
  const line = document.getElementById('wizard-progress-line');
  const percent = ((stepNum - 1) / (progressSteps.length - 1)) * 100;
  line.style.width = `${percent}%`;
}

function renderCalendar() {
  const monthName = document.getElementById('calendar-month-name');
  const daysGrid = document.getElementById('calendar-days-grid');
  
  daysGrid.innerHTML = '';
  
  const year = currentCalendarDate.getFullYear();
  const month = currentCalendarDate.getMonth();
  
  // Format Month Title
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  monthName.textContent = `${monthNames[month]} ${year}`;

  // Weekday labels
  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  daysOfWeek.forEach(d => {
    const label = document.createElement('span');
    label.className = 'calendar-day-label';
    label.textContent = d;
    daysGrid.appendChild(label);
  });

  // Calculate calendar days
  const firstDayIndex = new Date(year, month, 1).getDay();
  const lastDayDate = new Date(year, month + 1, 0).getDate();
  
  // Pad previous month days
  for (let i = 0; i < firstDayIndex; i++) {
    const emptyDay = document.createElement('span');
    emptyDay.className = 'calendar-day disabled';
    daysGrid.appendChild(emptyDay);
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
 
  // Populate days of month
  for (let d = 1; d <= lastDayDate; d++) {
    const dayBtn = document.createElement('span');
    dayBtn.className = 'calendar-day';
    dayBtn.textContent = d;
 
    const cellDate = new Date(year, month, d);
 
    // Disable past dates, enable Sundays and today
    if (cellDate < today) {
      dayBtn.classList.add('disabled');
    } else {
      // Highlight selected date
      if (bookingState.date && 
          bookingState.date.getDate() === d && 
          bookingState.date.getMonth() === month && 
          bookingState.date.getFullYear() === year) {
        dayBtn.classList.add('selected');
      }

      dayBtn.addEventListener('click', () => {
        // Toggle selected state
        document.querySelectorAll('.calendar-day').forEach(el => el.classList.remove('selected'));
        dayBtn.classList.add('selected');

        bookingState.date = cellDate;
        bookingState.time = null; // Reset time slot on date change

        renderTimeSlots(cellDate);
      });
    }

    daysGrid.appendChild(dayBtn);
  }

  // Load time slots
  renderTimeSlots(bookingState.date);
}

function renderTimeSlots(date) {
  const container = document.getElementById('time-slots-container');
  container.innerHTML = '';

  if (!date) {
    container.innerHTML = `<p style="text-align: center; color: var(--text-muted); font-size: 0.85rem; margin-top: 2rem;">Please select a date on the calendar first.</p>`;
    return;
  }

  if (!bookingState.time || !bookingState.time.includes(' to ')) {
    bookingState.time = '10:00 AM to 12:00 PM';
  }

  // Parse bookingState.time e.g., "10:00 AM to 12:00 PM"
  const rangeRegex = /^(\d{2}):(\d{2})\s*(AM|PM)\s*to\s*(\d{2}):(\d{2})\s*(AM|PM)$/i;
  const match = bookingState.time.match(rangeRegex);
  
  let defaultFromHour = '10';
  let defaultFromMinute = '00';
  let defaultFromAmpm = 'AM';
  
  let defaultToHour = '12';
  let defaultToMinute = '00';
  let defaultToAmpm = 'PM';

  if (match) {
    defaultFromHour = match[1];
    defaultFromMinute = match[2];
    defaultFromAmpm = match[3].toUpperCase();
    defaultToHour = match[4];
    defaultToMinute = match[5];
    defaultToAmpm = match[6].toUpperCase();
  }

  const timeDiv = document.createElement('div');
  timeDiv.className = 'time-range-picker';
  timeDiv.innerHTML = `
    <div class="time-picker-row">
      <span class="time-row-label">From Time</span>
      <div class="custom-time-picker">
        <div class="time-select-group">
          <select id="from-hour" class="form-input" aria-label="From Hour">
            ${['01','02','03','04','05','06','07','08','09','10','11','12'].map(h => 
              `<option value="${h}" ${h === defaultFromHour ? 'selected' : ''}>${h}</option>`
            ).join('')}
          </select>
        </div>
        <div class="time-select-group">
          <select id="from-minute" class="form-input" aria-label="From Minute">
            ${['00','15','30','45'].map(m => 
              `<option value="${m}" ${m === defaultFromMinute ? 'selected' : ''}>${m}</option>`
            ).join('')}
          </select>
        </div>
        <div class="time-select-group" style="flex: 1.2;">
          <div class="ampm-toggle" id="from-ampm-toggle">
            <button type="button" class="ampm-btn ${defaultFromAmpm === 'AM' ? 'active' : ''}" data-ampm="AM">AM</button>
            <button type="button" class="ampm-btn ${defaultFromAmpm === 'PM' ? 'active' : ''}" data-ampm="PM">PM</button>
          </div>
        </div>
      </div>
    </div>

    <div class="time-picker-row">
      <span class="time-row-label">To Time</span>
      <div class="custom-time-picker">
        <div class="time-select-group">
          <select id="to-hour" class="form-input" aria-label="To Hour">
            ${['01','02','03','04','05','06','07','08','09','10','11','12'].map(h => 
              `<option value="${h}" ${h === defaultToHour ? 'selected' : ''}>${h}</option>`
            ).join('')}
          </select>
        </div>
        <div class="time-select-group">
          <select id="to-minute" class="form-input" aria-label="To Minute">
            ${['00','15','30','45'].map(m => 
              `<option value="${m}" ${m === defaultToMinute ? 'selected' : ''}>${m}</option>`
            ).join('')}
          </select>
        </div>
        <div class="time-select-group" style="flex: 1.2;">
          <div class="ampm-toggle" id="to-ampm-toggle">
            <button type="button" class="ampm-btn ${defaultToAmpm === 'AM' ? 'active' : ''}" data-ampm="AM">AM</button>
            <button type="button" class="ampm-btn ${defaultToAmpm === 'PM' ? 'active' : ''}" data-ampm="PM">PM</button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Hour/Minute change handlers
  function updateTimeState() {
    const fromHr = timeDiv.querySelector('#from-hour').value;
    const fromMin = timeDiv.querySelector('#from-minute').value;
    const fromActiveBtn = timeDiv.querySelector('#from-ampm-toggle .ampm-btn.active');
    const fromAmpm = fromActiveBtn ? fromActiveBtn.dataset.ampm : 'AM';

    const toHr = timeDiv.querySelector('#to-hour').value;
    const toMin = timeDiv.querySelector('#to-minute').value;
    const toActiveBtn = timeDiv.querySelector('#to-ampm-toggle .ampm-btn.active');
    const toAmpm = toActiveBtn ? toActiveBtn.dataset.ampm : 'PM';

    bookingState.time = `${fromHr}:${fromMin} ${fromAmpm} to ${toHr}:${toMin} ${toAmpm}`;
  }

  timeDiv.querySelector('#from-hour').addEventListener('change', updateTimeState);
  timeDiv.querySelector('#from-minute').addEventListener('change', updateTimeState);
  timeDiv.querySelector('#to-hour').addEventListener('change', updateTimeState);
  timeDiv.querySelector('#to-minute').addEventListener('change', updateTimeState);

  // AM/PM click handlers
  const setupAmpmHandlers = (toggleId) => {
    const toggle = timeDiv.querySelector(toggleId);
    const btns = toggle.querySelectorAll('.ampm-btn');
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        updateTimeState();
      });
    });
  };

  setupAmpmHandlers('#from-ampm-toggle');
  setupAmpmHandlers('#to-ampm-toggle');

  // Initialize bookingState.time with current selector state
  updateTimeState();

  container.appendChild(timeDiv);
}

function compileBookingSummary() {
  const packageNames = {
    mixing: 'Mixing Unit Setup',
    led: 'LED Wall & TV Display',
    livestream: 'Live Streaming',
    wedding_photoshoot: 'Wedding Photoshoot',
    pregnancy_photoshoot: 'Pregnancy Photoshoot',
    child_photoshoot: 'Child Photoshoot',
    puberty_photoshoot: 'Puberty Photoshoot'
  };

  document.getElementById('sum-pkg-name').textContent = packageNames[bookingState.package] || bookingState.package;
  document.getElementById('sum-client-name').textContent = bookingState.clientName;
  
  if (bookingState.date) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('sum-date').textContent = bookingState.date.toLocaleDateString('en-US', options);
  }
  document.getElementById('sum-time').textContent = bookingState.time;
  document.getElementById('sum-email').textContent = bookingState.clientEmail;
  document.getElementById('sum-phone').textContent = bookingState.clientPhone;
  
  const sumTotalEl = document.getElementById('sum-total');
  if (sumTotalEl) {
    sumTotalEl.textContent = 'Quote on Request';
  }
}

function resetBookingWizard() {
  bookingState = {
    step: 1,
    package: 'wedding_photoshoot',
    date: null,
    time: null,
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    clientLocation: '',
    clientNotes: ''
  };

  // Reset inputs
  document.getElementById('booking-name').value = '';
  document.getElementById('booking-email').value = '';
  document.getElementById('booking-phone').value = '';
  document.getElementById('booking-location').value = '';
  document.getElementById('booking-notes').value = '';

  // Select wedding photoshoot package by default
  selectPackageOption('wedding_photoshoot');

  // Go to step 1
  goToWizardStep(1);
  renderCalendar();
}

// ----------------------------------------------------
// FAQ ACCORDION HANDLERS
// ----------------------------------------------------
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all open FAQs
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

// ----------------------------------------------------
// CONTACT FORM HANDLERS
// ----------------------------------------------------
function initContactForm() {
  const form = document.getElementById('studio-contact-form');
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const subjectSelect = document.getElementById('contact-subject');
    const subject = subjectSelect ? subjectSelect.value : 'General Inquiry';
    const msg = document.getElementById('contact-message').value;

    if (!name || !email || !msg) {
      alert("Please fill out all required fields.");
      return;
    }

    // Send email via Web3Forms
    sendContactEmail(name, email, subject, msg);

    // Simulated email success feedback
    showToast("Message sent successfully! We'll reply within 24h.");
    form.reset();
  });
}
