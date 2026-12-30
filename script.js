/**
 * OBEDIENCE AND CONTROL - CORE INTERACTION ENGINE
 * Handles: Web Audio API sound effects, navigation, package filtering,
 * modal workflows, particle atmosphere, tribute & gift systems, and FAQ accordion.
 */

// ==========================================================================
// 1. SOUND SYNTHESIS ENGINE (Web Audio API - 100% offline & self-contained)
// ==========================================================================
class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = localStorage.getItem('sound_enabled') === 'true';
    this.initAudioContext = this.initAudioContext.bind(this);
  }

  initAudioContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem('sound_enabled', this.enabled);
    if (this.enabled) {
      this.initAudioContext();
      this.playSnap();
    }
    return this.enabled;
  }

  playHover() {
    if (!this.enabled) return;
    this.initAudioContext();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(480, now + 0.08);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.08);
    } catch (e) {}
  }

  playClick() {
    if (!this.enabled) return;
    this.initAudioContext();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(580, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.14);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.14);
    } catch (e) {}
  }

  playSnap() {
    if (!this.enabled) return;
    this.initAudioContext();
    if (!this.ctx) return;

    try {
      // Leather collar metallic snap sound
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.09);

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.09);
    } catch (e) {}
  }

  playSuccess() {
    if (!this.enabled) return;
    this.initAudioContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      [440, 554, 659, 880].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const start = now + (idx * 0.07);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.08, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.3);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(start);
        osc.stop(start + 0.3);
      });
    } catch (e) {}
  }

  playGold() {
    if (!this.enabled) return;
    this.initAudioContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const start = now + (idx * 0.06);

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.1, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(start);
        osc.stop(start + 0.35);
      });
    } catch (e) {}
  }
}

const sfx = new SoundFX();

// ==========================================================================
// 2. DOM INITIALIZATION & EVENT LISTENERS
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSoundToggle();
  initSeeButton();
  initPackageCards();
  initFilters();
  initModals();
  initTributeModal();
  initPromoAnnouncement();
  initFAQ();
  initAtmosphericCanvas();
});

// Navbar scroll effects
function initNavbar() {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });
}

// Sound toggle button in header (English)
function initSoundToggle() {
  const toggleBtn = document.getElementById('soundToggleBtn');
  if (!toggleBtn) return;

  const updateUI = () => {
    if (sfx.enabled) {
      toggleBtn.classList.add('active');
      toggleBtn.innerHTML = '<span>🔊</span> Sound: ON';
    } else {
      toggleBtn.classList.remove('active');
      toggleBtn.innerHTML = '<span>🔇</span> Sound: OFF';
    }
  };

  updateUI();

  toggleBtn.addEventListener('click', (e) => {
    e.preventDefault();
    sfx.toggle();
    updateUI();
  });
}

// ==========================================================================
// 3. "SEE" BUTTON - DIRECTS HOME PAGE TO PACKAGES PAGE
// ==========================================================================
function initSeeButton() {
  const seeBtn = document.getElementById('seeButton');
  if (!seeBtn) return;

  seeBtn.addEventListener('mouseenter', () => {
    sfx.playHover();
  });

  seeBtn.addEventListener('click', (e) => {
    sfx.playSnap();
    seeBtn.style.transform = 'scale(0.94)';
    setTimeout(() => {
      window.location.href = 'paquetes.html';
    }, 120);
    e.preventDefault();
  });
}

// ==========================================================================
// 4. PACKAGE CARDS — DIRECT PAYMENT LINKS
// ==========================================================================
// ⚙️  PAYMENT LINKS — Replace each placeholder URL with your real Mercado Pago / PayPal payment link.
//     Each key matches the data-package-title attribute on the card.
//     Mercado Pago links: https://mpago.la/XXXXXXX  (or the full URL from your MP dashboard)
//     PayPal links:       https://www.paypal.com/paypalme/YOURUSERNAME/AMOUNT  (or a direct checkout link)
const PAYMENT_LINKS = {
  "GOD'S EYE MODE (15 Days)":  "https://mpago.li/1h8VMDr",
  "GOD'S EYE MODE (1 Month)":  "https://mpago.li/1BhHZi8",
  "ASSESSMENT":                 "https://mpago.li/1vPvpr8",
  "LEVEL UP YOUR GAINS":        "https://mpago.li/27c3uSS",
  "CONFIDENT":                  "https://mpago.li/2D3Q5HP",
  "LET'S TALK (30 Min)":        "https://PLACEHOLDER-MERCADOPAGO-LETS-TALK-30MIN.com",     // ← replace with your MP link
  "LET'S TALK (1 Hour)":        "https://PLACEHOLDER-MERCADOPAGO-LETS-TALK-1HR.com",       // ← replace with your MP link
};

// Optional PayPal links (if you want a separate PayPal option per package)
const PAYPAL_LINKS = {
  "GOD'S EYE MODE (15 Days)":  "https://PLACEHOLDER-PAYPAL-GODS-EYE-15DAYS.com",   // ← replace with your PayPal link
  "GOD'S EYE MODE (1 Month)":  "https://PLACEHOLDER-PAYPAL-GODS-EYE-1MONTH.com",   // ← replace with your PayPal link
  "ASSESSMENT":                 "https://PLACEHOLDER-PAYPAL-ASSESSMENT.com",          // ← replace with your PayPal link
  "LEVEL UP YOUR GAINS":        "https://PLACEHOLDER-PAYPAL-LEVEL-UP-GAINS.com",     // ← replace with your PayPal link
  "CONFIDENT":                  "https://PLACEHOLDER-PAYPAL-CONFIDENT.com",           // ← replace with your PayPal link
  "LET'S TALK (30 Min)":        "https://PLACEHOLDER-PAYPAL-LETS-TALK-30MIN.com",     // ← replace with your PayPal link
  "LET'S TALK (1 Hour)":        "https://PLACEHOLDER-PAYPAL-LETS-TALK-1HR.com",       // ← replace with your PayPal link
};

function initPackageCards() {
  // Direct payment link buttons (a.btn-pay-link) — navigate to external checkout
  const payLinks = document.querySelectorAll('a.btn-pay-link');
  payLinks.forEach(link => {
    link.addEventListener('mouseenter', () => sfx.playHover());
    link.addEventListener('click', (e) => {
      sfx.playSnap();
      // Link follows naturally via href — no preventDefault needed
    });
  });

  // VIP Tribute card CTA still opens tribute modal
  const tributeVipBtn = document.querySelector('.btn-tribute-vip-cta');
  if (tributeVipBtn) {
    tributeVipBtn.addEventListener('mouseenter', () => sfx.playHover());
    tributeVipBtn.addEventListener('click', (e) => {
      e.preventDefault();
      sfx.playGold();
      openTributeModal();
    });
  }

  // Tip trigger buttons in each card
  const tipTriggers = document.querySelectorAll('.btn-card-tip-trigger');
  tipTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      sfx.playClick();
      openTributeModal();
    });
  });
}

// Package Filters on paquetes.html
function initFilters() {
  const tabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.pkg-card');
  if (!tabs.length || !cards.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      sfx.playClick();
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      cards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}


// ==========================================================================
// 5. MODAL SYSTEM (BOOKING / BLUEPRINT / TRIBUTES)
// ==========================================================================
function initModals() {
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.classList.contains('modal-close-btn')) {
        closeAllModals();
      }
    });
  });

  // Escape key to close
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });

  // Blueprint trigger buttons
  const bpButtons = document.querySelectorAll('.btn-open-blueprint');
  const blueprintModal = document.getElementById('blueprintModal');
  bpButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      sfx.playClick();
      if (blueprintModal) {
        blueprintModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Booking Payment Method Selector (Visa, Mastercard, PayPal)
  const bookingPaymentPills = document.querySelectorAll('.booking-payment-pill');
  const selectedPaymentInput = document.getElementById('selectedPaymentMethod');
  const cardNetworkBadge = document.getElementById('bookingCardNetworkBadge');
  const cardNetworkName = document.getElementById('bookingCardNetworkName');
  let selectedBookingMethod = 'visa';

  bookingPaymentPills.forEach(pill => {
    pill.addEventListener('click', () => {
      sfx.playClick();
      bookingPaymentPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const method = pill.getAttribute('data-booking-method');
      selectedBookingMethod = method;
      const label = pill.getAttribute('data-method-label') || method;
      if (selectedPaymentInput) selectedPaymentInput.value = label;

      document.querySelectorAll('.booking-pay-pane').forEach(pane => {
        pane.classList.remove('active');
      });

      if (method === 'visa' || method === 'mastercard') {
        const cardPane = document.getElementById('bookingPayDetailsCard');
        if (cardPane) cardPane.classList.add('active');
        const isVisa = method === 'visa';
        if (cardNetworkBadge) cardNetworkBadge.innerText = isVisa ? 'VISA' : 'MASTERCARD';
        if (cardNetworkName) cardNetworkName.innerText = isVisa ? 'Visa' : 'Mastercard';
      } else {
        const targetId = 'bookingPayDetails' + method.charAt(0).toUpperCase() + method.slice(1);
        const targetPane = document.getElementById(targetId);
        if (targetPane) targetPane.classList.add('active');
      }
    });
  });

  // Booking Form Submission
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      sfx.playSuccess();

      const formBox = document.getElementById('modalFormState');
      const successBox = document.getElementById('modalSuccessState');

      if (formBox && successBox) {
        formBox.style.display = 'none';
        successBox.style.display = 'block';

        const tokenElem = document.getElementById('confirmationToken');
        if (tokenElem) {
          tokenElem.innerText = 'OBD-' + Math.floor(100000 + Math.random() * 900000);
        }

        const confirmPaymentEl = document.getElementById('confirmPaymentMethod');
        if (confirmPaymentEl && selectedPaymentInput) {
          confirmPaymentEl.innerText = selectedPaymentInput.value || 'Visa (Credit / Debit)';
        }

        const mpActionBox = document.getElementById('mercadoPagoActionBox');
        const mpPayLink = document.getElementById('mercadoPagoPayLink');
        const pkgTitle = (document.getElementById('modalPkgTitle')?.textContent || '').trim();
        const mpUrl = PAYMENT_LINKS[pkgTitle] || '';

        if (mpActionBox && mpPayLink) {
          if ((selectedBookingMethod === 'visa' || selectedBookingMethod === 'mastercard') && mpUrl) {
            mpPayLink.href = mpUrl;
            mpActionBox.style.display = 'block';
          } else {
            mpActionBox.style.display = 'none';
          }
        }
      }
    });
  }

  // Reset booking modal button
  const resetBtn = document.getElementById('btnResetBooking');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      closeAllModals();
    });
  }
}

function openBookingModal(title, price, subtitle) {
  const modal = document.getElementById('bookingModal');
  if (!modal) return;

  const titleEl = document.getElementById('modalPkgTitle');
  const priceEl = document.getElementById('modalPkgPrice');
  const subEl = document.getElementById('modalPkgSub');
  const hiddenInput = document.getElementById('selectedPackageInput');

  if (titleEl) titleEl.innerText = title;
  if (priceEl) priceEl.innerText = price;
  if (subEl) subEl.innerText = subtitle;
  if (hiddenInput) hiddenInput.value = title + ' - ' + price;

  const formBox = document.getElementById('modalFormState');
  const successBox = document.getElementById('modalSuccessState');
  if (formBox) formBox.style.display = 'flex';
  if (successBox) successBox.style.display = 'none';

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// ==========================================================================
// 6. GLAMOUR TRIBUTES & GIFTS MODAL SYSTEM
// ==========================================================================
function initTributeModal() {
  const tributeModal = document.getElementById('tributeModal');
  if (!tributeModal) return;

  // Global trigger buttons for tributes
  document.querySelectorAll('.btn-open-tribute').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      sfx.playClick();
      openTributeModal();
    });
  });

  // Tribute State
  let currentTipAmount = 50;
  let customTipVal = 0;
  let selectedGiftsTotal = 0;

  const totalDisplay = document.getElementById('tributeTotalDisplay');

  const recalculateTotal = () => {
    const activeTab = document.querySelector('.tribute-tab.active')?.getAttribute('data-tribute-tab') || 'tip';
    let total = 0;

    if (activeTab === 'tip') {
      total = customTipVal > 0 ? customTipVal : currentTipAmount;
    } else {
      total = selectedGiftsTotal > 0 ? selectedGiftsTotal : currentTipAmount;
    }

    if (totalDisplay) {
      totalDisplay.innerText = '$' + total.toLocaleString() + ' USD';
    }
  };

  // 1. Tip Presets
  const presetBtns = tributeModal.querySelectorAll('.tip-preset-btn');
  const customInput = tributeModal.querySelector('#customTipInput');

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sfx.playClick();
      presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTipAmount = parseInt(btn.getAttribute('data-amount') || '50', 10);
      if (customInput) customInput.value = '';
      customTipVal = 0;
      recalculateTotal();
    });
  });

  if (customInput) {
    customInput.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      if (!isNaN(val) && val > 0) {
        presetBtns.forEach(b => b.classList.remove('active'));
        customTipVal = val;
      } else {
        customTipVal = 0;
      }
      recalculateTotal();
    });
  }

  // 2. Tribute Tabs
  const tributeTabs = tributeModal.querySelectorAll('.tribute-tab');
  const tabTip = tributeModal.querySelector('#tributeTabTip');
  const tabGifts = tributeModal.querySelector('#tributeTabGifts');

  tributeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      sfx.playClick();
      tributeTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const target = tab.getAttribute('data-tribute-tab');
      if (target === 'tip') {
        if (tabTip) tabTip.classList.add('active');
        if (tabGifts) tabGifts.classList.remove('active');
      } else {
        if (tabTip) tabTip.classList.remove('active');
        if (tabGifts) tabGifts.classList.add('active');
      }
      recalculateTotal();
    });
  });

  // 3. Luxury Wishlist Gift Cards Selection
  const giftCards = tributeModal.querySelectorAll('.gift-card');
  giftCards.forEach(card => {
    const btn = card.querySelector('.btn-select-gift');
    const toggleSelect = () => {
      sfx.playSnap();
      card.classList.toggle('selected');
      const isSel = card.classList.contains('selected');
      if (btn) btn.innerText = isSel ? 'Selected ✓' : 'Select';

      // Sum all selected
      let sum = 0;
      tributeModal.querySelectorAll('.gift-card.selected').forEach(c => {
        sum += parseInt(c.getAttribute('data-gift-price') || '0', 10);
      });
      selectedGiftsTotal = sum;
      recalculateTotal();
    };

    if (btn) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSelect();
      });
    }
    card.addEventListener('click', toggleSelect);
  });

  // 4. Payment Method Pills
  const methodPills = tributeModal.querySelectorAll('.pill-method');
  methodPills.forEach(pill => {
    pill.addEventListener('click', () => {
      sfx.playClick();
      methodPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const method = pill.getAttribute('data-method');
      tributeModal.querySelectorAll('.method-details-pane').forEach(pane => {
        pane.classList.remove('active');
      });

      const activePane = tributeModal.querySelector('#methodDetails' + method.charAt(0).toUpperCase() + method.slice(1));
      if (activePane) activePane.classList.add('active');
    });
  });

  // 5. Copy to clipboard (shared across Tribute & Booking modals)
  document.querySelectorAll('.btn-copy-addr').forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy && navigator.clipboard) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          sfx.playClick();
          const orig = btn.innerText;
          btn.innerText = 'Copied! ✓';
          btn.style.background = '#ffd32a';
          btn.style.color = '#000';
          setTimeout(() => {
            btn.innerText = orig;
            btn.style.background = '';
            btn.style.color = '';
          }, 2000);
        });
      }
    });
  });

  // 6. Confirm Tribute & Submit
  const confirmBtn = tributeModal.querySelector('#btnConfirmTribute');
  const tributeFormState = tributeModal.querySelector('#tributeFormState');
  const tributeSuccessState = tributeModal.querySelector('#tributeSuccessState');
  const refTokenElem = tributeModal.querySelector('#tributeRefToken');

  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      sfx.playGold();
      if (tributeFormState) tributeFormState.style.display = 'none';
      if (tributeSuccessState) tributeSuccessState.style.display = 'block';

      if (refTokenElem) {
        refTokenElem.innerText = 'TRB-' + Math.floor(100000 + Math.random() * 900000);
      }
    });
  }

  // Close success state
  const closeSuccessBtn = tributeModal.querySelector('#btnCloseTributeSuccess');
  if (closeSuccessBtn) {
    closeSuccessBtn.addEventListener('click', () => {
      closeAllModals();
    });
  }
}

function openTributeModal() {
  const modal = document.getElementById('tributeModal');
  if (!modal) return;

  const formBox = modal.querySelector('#tributeFormState');
  const successBox = modal.querySelector('#tributeSuccessState');
  if (formBox) formBox.style.display = 'block';
  if (successBox) successBox.style.display = 'none';

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
  });
  document.body.style.overflow = '';
}

// ==========================================================================
// 6.5. OFFICIAL PACKAGES ANNOUNCEMENT BAR & PROMO AD MODAL
// ==========================================================================
function initPromoAnnouncement() {
  const bar = document.getElementById('promoAnnounceBar');
  const closeBarBtn = document.getElementById('closeAnnounceBar');
  const adModal = document.getElementById('packagesAdModal');

  if (bar && sessionStorage.getItem('promo_bar_dismissed') === 'true') {
    bar.classList.add('dismissed');
  }

  if (closeBarBtn && bar) {
    closeBarBtn.addEventListener('click', () => {
      sfx.playClick();
      bar.classList.add('dismissed');
      sessionStorage.setItem('promo_bar_dismissed', 'true');
    });
  }

  const openAdModal = () => {
    if (!adModal) return;
    adModal.classList.add('active');
    adModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  document.querySelectorAll('.btn-open-ad').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      sfx.playGold();
      openAdModal();
    });
  });

  if (adModal && adModal.getAttribute('data-auto-open') === 'true') {
    if (sessionStorage.getItem('packages_ad_seen') !== 'true') {
      setTimeout(() => {
        const anyOpen = document.querySelector('.modal-overlay.active');
        if (!anyOpen) {
          openAdModal();
          sessionStorage.setItem('packages_ad_seen', 'true');
        }
      }, 900);
    }
  }
}

// ==========================================================================
// 7. FAQ ACCORDION
// ==========================================================================
function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      sfx.playClick();

      items.forEach(i => i.classList.remove('open'));
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

// ==========================================================================
// 8. ATMOSPHERIC PARTICLE CANVAS (Dark embers & subtle dust)
// ==========================================================================
function initAtmosphericCanvas() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }, { passive: true });

  const particleCount = 40;
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.8,
      speedY: -(Math.random() * 0.45 + 0.15),
      speedX: (Math.random() - 0.5) * 0.25,
      opacity: Math.random() * 0.5 + 0.15,
      fadeSpeed: Math.random() * 0.005 + 0.002,
      color: Math.random() > 0.6 ? 'rgba(234, 95, 181,' : 'rgba(184, 38, 51,'
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.y += p.speedY;
      p.x += p.speedX;

      if (p.y < 0) {
        p.y = height + 5;
        p.x = Math.random() * width;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.opacity + ')';
      ctx.shadowBlur = 6;
      ctx.shadowColor = p.color + '0.6)';
      ctx.fill();
    });

    requestAnimationFrame(render);
  }

  render();
}
