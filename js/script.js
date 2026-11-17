/* ==========================================================================
   STARS TOURS & TRAVELS — PREMIER INTERACTIVE & DYNAMIC SYSTEM
   - Multi-page Stable Header & Responsive Drawer
   - Dynamic Live Fare / Cost Estimator
   - Real-Time Recent Bookings Ticker (Social Proof)
   - Staggered Scroll Reveal Animations
   - Instant Route & Fleet Filtering
   - Interactive Booking Engine Tabs & Quick Date Chips
   - Animated Stats Counters
   - WhatsApp Dispatch & Live Ticket Generator
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. DYNAMIC FOOTER YEAR
  // ==========================================================================
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  // ==========================================================================
  // 2. NAVBAR SCROLL EFFECT
  // ==========================================================================
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 35) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  }, { passive: true });


  // ==========================================================================
  // 3. ENHANCED STAGGERED SCROLL REVEAL OBSERVER
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.07,
      rootMargin: '0px 0px -30px 0px'
    });

    revealElements.forEach((el, idx) => {
      // Auto-assign staggered delays to consecutive grid items
      const parentGrid = el.closest('.form-grid, .fleet-grid, .pkg-grid, .route-grid, .features-grid, .reviews-grid, .steps-grid');
      if (parentGrid && !el.classList.contains('reveal-delay-1') && !el.classList.contains('reveal-delay-2') && !el.classList.contains('reveal-delay-3')) {
        const siblings = Array.from(parentGrid.children);
        const itemIdx = siblings.indexOf(el);
        if (itemIdx % 3 === 1) el.classList.add('reveal-delay-1');
        else if (itemIdx % 3 === 2) el.classList.add('reveal-delay-2');
      }
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(el => el.classList.add('visible'));
  }


  // ==========================================================================
  // 4. ANIMATED NUMBER COUNTERS (SMOOTH EASING)
  // ==========================================================================
  const statNumbers = document.querySelectorAll('.stat-number');
  if ('IntersectionObserver' in window && statNumbers.length > 0) {
    const statObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const text = el.textContent.trim();
          const match = text.match(/([\d,]+)(\+?%?)/);
          if (match) {
            const rawTarget = parseInt(match[1].replace(/,/g, ''), 10);
            const suffix = match[2] || '';
            let count = 0;
            const duration = 1600;
            const stepTime = 25;
            const steps = duration / stepTime;
            const increment = rawTarget / steps;
            const timer = setInterval(() => {
              count += increment;
              if (count >= rawTarget) {
                el.textContent = rawTarget.toLocaleString('en-IN') + suffix;
                clearInterval(timer);
              } else {
                el.textContent = Math.floor(count).toLocaleString('en-IN') + suffix;
              }
            }, stepTime);
          }
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.25 });

    statNumbers.forEach(stat => statObserver.observe(stat));
  }


  // ==========================================================================
  // 5. MOBILE MENU DRAWER (ZERO JUMP & SMOOTH TOUCH SLIDE)
  // ==========================================================================
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileClose = document.getElementById('mobileClose');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function openDrawer() {
    if (mobileDrawer && mobileOverlay) {
      mobileDrawer.classList.add('active');
      mobileOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeDrawer() {
    if (mobileDrawer && mobileOverlay) {
      mobileDrawer.classList.remove('active');
      mobileOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (mobileClose) mobileClose.addEventListener('click', closeDrawer);
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeDrawer);

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });


  // ==========================================================================
  // 6. TOAST NOTIFICATION SYSTEM
  // ==========================================================================
  let toastEl = document.getElementById('toastMsg');
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.id = 'toastMsg';
    toastEl.className = 'toast-msg';
    toastEl.innerHTML = '<i class="fa-solid fa-circle-check"></i> <span class="toast-text"></span>';
    document.body.appendChild(toastEl);
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.querySelector('.toast-text').textContent = message;
    toastEl.classList.add('show');
    setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3400);
  }


  // ==========================================================================
  // 7. DYNAMIC LIVE FARE / ESTIMATOR ENGINE
  // ==========================================================================
  const TARIFFS = {
    outstation: {
      'Sedan (Dzire / Etios)': { rate: '₹13/km', min: '300 km/day min (₹3,900/day + Allowance)', allowance: '₹400/day' },
      'SUV (Ertiga / Rumion)': { rate: '₹16/km', min: '300 km/day min (₹4,800/day + Allowance)', allowance: '₹450/day' },
      'Innova Crysta (Luxury 7-Seater)': { rate: '₹21/km', min: '300 km/day min (₹6,300/day + Allowance)', allowance: '₹500/day' },
      'Tempo Traveller 12-Seater': { rate: '₹25/km', min: '300 km/day min (₹7,500/day + Allowance)', allowance: '₹600/day' },
      'Tempo Traveller 17-Seater': { rate: '₹28/km', min: '300 km/day min (₹8,400/day + Allowance)', allowance: '₹700/day' }
    },
    local: {
      '4 Hours / 40 KM': {
        'Sedan (Dzire / Etios)': '₹1,100 (₹13/extra km)',
        'SUV (Ertiga / Rumion)': '₹1,500 (₹16/extra km)',
        'Innova Crysta (Luxury 7-Seater)': '₹2,100 (₹21/extra km)',
        'Tempo Traveller 12-Seater': '₹2,800 (₹25/extra km)',
        'Tempo Traveller 17-Seater': '₹3,500 (₹28/extra km)'
      },
      '8 Hours / 80 KM (Full Day)': {
        'Sedan (Dzire / Etios)': '₹1,800 (₹13/extra km)',
        'SUV (Ertiga / Rumion)': '₹2,400 (₹16/extra km)',
        'Innova Crysta (Luxury 7-Seater)': '₹3,200 (₹21/extra km)',
        'Tempo Traveller 12-Seater': '₹4,500 (₹25/extra km)',
        'Tempo Traveller 17-Seater': '₹5,500 (₹28/extra km)'
      },
      '12 Hours / 120 KM': {
        'Sedan (Dzire / Etios)': '₹2,600 (₹13/extra km)',
        'SUV (Ertiga / Rumion)': '₹3,400 (₹16/extra km)',
        'Innova Crysta (Luxury 7-Seater)': '₹4,400 (₹21/extra km)',
        'Tempo Traveller 12-Seater': '₹6,000 (₹25/extra km)',
        'Tempo Traveller 17-Seater': '₹7,500 (₹28/extra km)'
      }
    },
    airport: {
      'Drop to BLR Airport': {
        'Sedan (Dzire / Etios)': '₹1,099 Flat (Toll Extra)',
        'SUV (Ertiga / Rumion)': '₹1,499 Flat (Toll Extra)',
        'Innova Crysta (Luxury 7-Seater)': '₹1,999 Flat (Toll Extra)',
        'Tempo Traveller 12-Seater': '₹2,799 Flat (Toll Extra)',
        'Tempo Traveller 17-Seater': '₹3,499 Flat (Toll Extra)'
      },
      'Pickup from BLR Airport': {
        'Sedan (Dzire / Etios)': '₹1,299 Flat (Toll & Parking Inc.)',
        'SUV (Ertiga / Rumion)': '₹1,699 Flat (Toll & Parking Inc.)',
        'Innova Crysta (Luxury 7-Seater)': '₹2,299 Flat (Toll & Parking Inc.)',
        'Tempo Traveller 12-Seater': '₹3,199 Flat (Toll & Parking Inc.)',
        'Tempo Traveller 17-Seater': '₹3,899 Flat (Toll & Parking Inc.)'
      },
      'Round Trip (Airport Drop & Pickup)': {
        'Sedan (Dzire / Etios)': '₹2,199 Round Trip',
        'SUV (Ertiga / Rumion)': '₹2,899 Round Trip',
        'Innova Crysta (Luxury 7-Seater)': '₹3,899 Round Trip',
        'Tempo Traveller 12-Seater': '₹5,499 Round Trip',
        'Tempo Traveller 17-Seater': '₹6,899 Round Trip'
      }
    },
    packages: {
      'Mysore Day Tour Package (1 Day)': 'From ₹3,800 (Sedan) / ₹5,200 (Innova)',
      'Coorg Coffee Country Tour (2D / 1N)': 'From ₹8,500 (Sedan) / ₹11,500 (Innova)',
      'Ooty Queen of Hills Tour (3D / 2N)': 'From ₹11,500 (Sedan) / ₹15,800 (Innova)',
      'Hampi UNESCO Special Tour (3D / 2N)': 'From ₹11,999 (Sedan) / ₹16,999 (Innova)',
      'Chikmagalur Peak & Waterfalls (2D / 1N)': 'From ₹8,200 (Sedan) / ₹11,200 (Innova)',
      'Tirupati Balaji Darshan (2D / 1N)': 'From ₹7,800 (Sedan) / ₹10,500 (Innova)'
    }
  };

  function injectOrUpdateFareEstimator(form, category) {
    if (!form) return;

    let estBox = form.querySelector('.dynamic-fare-estimator');
    if (!estBox) {
      estBox = document.createElement('div');
      estBox.className = 'dynamic-fare-estimator';
      estBox.innerHTML = `
        <div class="fare-est-header">
          <div class="fare-est-title">
            <span class="live-pulse-dot"></span>
            <span class="est-label">Estimated Fare:</span>
            <span class="est-amount">Calculating...</span>
            <span class="est-sub"></span>
          </div>
          <div class="fare-est-badge">
            <i class="fa-solid fa-shield-halved"></i> All-Inclusive • Zero Hidden Tolls
          </div>
        </div>
        <div class="fare-est-breakdown">
          <span class="est-chip vehicle-chip"><i class="fa-solid fa-car"></i> <span class="val">Sedan</span></span>
          <span class="est-chip fuel-chip"><i class="fa-solid fa-gas-pump"></i> Fuel Included</span>
          <span class="est-chip driver-chip"><i class="fa-solid fa-user-tie"></i> Chauffeur Allowance</span>
          <span class="est-chip highlight"><i class="fa-solid fa-bolt"></i> Instant Confirmation</span>
        </div>
      `;

      const bottomRow = form.querySelector('.booking-bottom-row');
      if (bottomRow) {
        bottomRow.parentNode.insertBefore(estBox, bottomRow);
      } else {
        form.appendChild(estBox);
      }
    }

    const amountEl = estBox.querySelector('.est-amount');
    const subEl = estBox.querySelector('.est-sub');
    const vehicleVal = estBox.querySelector('.vehicle-chip .val');

    const vehicleSelect = form.querySelector('[name="vehicle_type"]');
    const selectedVehicle = vehicleSelect ? vehicleSelect.value : 'Sedan (Dzire / Etios)';
    if (vehicleVal) vehicleVal.textContent = selectedVehicle.split('(')[0].trim();

    let displayAmount = '₹13 / km';
    let displaySub = '(300 km/day min)';

    if (category === 'outstation') {
      const data = TARIFFS.outstation[selectedVehicle] || { rate: '₹13/km', min: '300 km/day min' };
      displayAmount = data.rate;
      displaySub = data.min;
    } else if (category === 'local') {
      const pkgSelect = form.querySelector('[name="local_package"]');
      const selectedPkg = pkgSelect ? pkgSelect.value : '8 Hours / 80 KM (Full Day)';
      const pkgData = TARIFFS.local[selectedPkg] || TARIFFS.local['8 Hours / 80 KM (Full Day)'];
      displayAmount = pkgData[selectedVehicle] || '₹1,800';
      displaySub = `Includes ${selectedPkg.split('(')[0].trim()}`;
    } else if (category === 'airport') {
      const airportTripRadio = form.querySelector('input[name="airport_type"]:checked');
      const tripType = airportTripRadio ? airportTripRadio.value : 'Drop to BLR Airport';
      const airportData = TARIFFS.airport[tripType] || TARIFFS.airport['Drop to BLR Airport'];
      displayAmount = airportData[selectedVehicle] || '₹1,099 Flat';
      displaySub = tripType;
    } else if (category === 'packages') {
      const pkgSelect = form.querySelector('[name="package_name"]') || document.getElementById('packageSelect');
      const selectedPkg = pkgSelect ? pkgSelect.value : 'Mysore Day Tour Package (1 Day)';
      displayAmount = TARIFFS.packages[selectedPkg] || 'From ₹3,800';
      displaySub = selectedPkg.split('(')[0].trim();
    }

    if (amountEl) {
      amountEl.textContent = displayAmount;
      amountEl.classList.add('updated');
      setTimeout(() => amountEl.classList.remove('updated'), 280);
    }
    if (subEl) subEl.textContent = displaySub;
  }

  // Bind dynamic calculation to all form inputs
  const outstationForm = document.getElementById('outstationForm');
  const localForm = document.getElementById('localForm');
  const airportForm = document.getElementById('airportForm');
  const packageForm = document.getElementById('packageForm');

  if (outstationForm) {
    injectOrUpdateFareEstimator(outstationForm, 'outstation');
    outstationForm.addEventListener('change', () => injectOrUpdateFareEstimator(outstationForm, 'outstation'));
  }
  if (localForm) {
    injectOrUpdateFareEstimator(localForm, 'local');
    localForm.addEventListener('change', () => injectOrUpdateFareEstimator(localForm, 'local'));
  }
  if (airportForm) {
    injectOrUpdateFareEstimator(airportForm, 'airport');
    airportForm.addEventListener('change', () => injectOrUpdateFareEstimator(airportForm, 'airport'));
  }
  if (packageForm) {
    injectOrUpdateFareEstimator(packageForm, 'packages');
    packageForm.addEventListener('change', () => injectOrUpdateFareEstimator(packageForm, 'packages'));
  }


  // ==========================================================================
  // 8. DYNAMIC RECENT BOOKINGS TICKER (SOCIAL PROOF TOAST)
  // ==========================================================================
  const RECENT_BOOKINGS = [
    { name: 'Suresh Kumar', vehicle: 'Innova Crysta', route: 'Bangalore ➔ Mysore (Round Trip)', time: '2 mins ago', icon: 'fa-taxi' },
    { name: 'Ananya Sharma', vehicle: 'Dzire Sedan', route: 'Whitefield ➔ BLR Airport Drop', time: '4 mins ago', icon: 'fa-plane-departure' },
    { name: 'Dr. Venkatesh & Family', vehicle: 'Innova Crysta', route: 'Hampi Special Tour (3D / 2N)', time: '6 mins ago', icon: 'fa-monument' },
    { name: 'Infosys Team', vehicle: '17-Seater Tempo', route: 'Bangalore ➔ Coorg Coffee County', time: '9 mins ago', icon: 'fa-van-shuttle' },
    { name: 'Praveen Gowda', vehicle: 'Ertiga SUV', route: 'Local 8hr/80km Rental • City Travel', time: '12 mins ago', icon: 'fa-city' },
    { name: 'Meera Iyer', vehicle: 'Etios Sedan', route: 'BLR Airport Pickup ➔ Makali / Tumkur Rd', time: '15 mins ago', icon: 'fa-plane-arrival' },
    { name: 'Arun K. Nair', vehicle: 'Innova Crysta', route: 'Bangalore ➔ Ooty Hill Station Tour', time: '18 mins ago', icon: 'fa-mountain' },
    { name: 'Ramesh Reddy', vehicle: 'Dzire Sedan', route: 'One-Way Drop • Bangalore ➔ Tirupati', time: '22 mins ago', icon: 'fa-route' }
  ];

  let currentTickerIdx = 0;
  let tickerDismissed = false;

  const tickerEl = document.createElement('div');
  tickerEl.className = 'booking-live-ticker';
  tickerEl.id = 'liveBookingTicker';
  tickerEl.innerHTML = `
    <div class="ticker-icon-box">
      <i class="fa-solid fa-taxi"></i>
    </div>
    <div class="ticker-content">
      <div class="ticker-header">
        <span class="live-pulse-dot" style="width:7px;height:7px;"></span>
        <span class="ticker-tag">Live Booking</span>
        <span class="ticker-time" id="tickerTime">Just now</span>
      </div>
      <div class="ticker-title" id="tickerTitle">...</div>
      <div class="ticker-route" id="tickerRoute">...</div>
    </div>
    <button class="ticker-close" id="tickerCloseBtn" aria-label="Dismiss notification">&times;</button>
  `;
  document.body.appendChild(tickerEl);

  const tickerCloseBtn = document.getElementById('tickerCloseBtn');
  if (tickerCloseBtn) {
    tickerCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      tickerEl.classList.remove('active');
      tickerDismissed = true;
    });
  }

  function showNextTicker() {
    if (tickerDismissed || !tickerEl) return;
    const b = RECENT_BOOKINGS[currentTickerIdx];
    currentTickerIdx = (currentTickerIdx + 1) % RECENT_BOOKINGS.length;

    const iconBox = tickerEl.querySelector('.ticker-icon-box i');
    const titleEl = document.getElementById('tickerTitle');
    const routeEl = document.getElementById('tickerRoute');
    const timeEl = document.getElementById('tickerTime');

    if (iconBox) iconBox.className = `fa-solid ${b.icon}`;
    if (titleEl) titleEl.textContent = `${b.name} booked ${b.vehicle}`;
    if (routeEl) routeEl.textContent = b.route;
    if (timeEl) timeEl.textContent = b.time;

    tickerEl.classList.add('active');

    setTimeout(() => {
      if (!tickerDismissed) {
        tickerEl.classList.remove('active');
      }
    }, 4500);
  }

  // Start ticker rotation after 2.5s initial delay
  setTimeout(() => {
    showNextTicker();
    setInterval(showNextTicker, 11000);
  }, 2500);


  // ==========================================================================
  // 9. INSTANT ROUTE SEARCH & FILTER (OUTSTATION & PACKAGES)
  // ==========================================================================
  const routeGrid = document.querySelector('.route-grid');
  if (routeGrid && !document.getElementById('routeSearchInput')) {
    const searchContainer = document.createElement('div');
    searchContainer.className = 'interactive-search-bar reveal';
    searchContainer.innerHTML = `
      <i class="fa-solid fa-magnifying-glass search-icon"></i>
      <input type="text" id="routeSearchInput" placeholder="Quick search destination (e.g. Mysore, Coorg, Ooty, Hampi, Tirupati)..." aria-label="Search destination routes">
      <button class="clear-search" id="clearRouteSearch" aria-label="Clear search">&times;</button>
    `;
    routeGrid.parentNode.insertBefore(searchContainer, routeGrid);

    const searchInput = document.getElementById('routeSearchInput');
    const clearBtn = document.getElementById('clearRouteSearch');
    const routeCards = routeGrid.querySelectorAll('.route-card');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (clearBtn) clearBtn.style.display = query.length > 0 ? 'inline-flex' : 'none';

        routeCards.forEach(card => {
          const text = card.textContent.toLowerCase();
          if (text.includes(query)) {
            card.style.display = '';
            card.style.animation = 'pageEnterFade 0.3s ease forwards';
          } else {
            card.style.display = 'none';
          }
        });
      });

      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          searchInput.value = '';
          clearBtn.style.display = 'none';
          routeCards.forEach(card => card.style.display = '');
          searchInput.focus();
        });
      }
    }
  }


  // ==========================================================================
  // 10. FLEET CATEGORY FILTER CHIPS
  // ==========================================================================
  const fleetGrid = document.querySelector('.fleet-grid');
  if (fleetGrid && !document.getElementById('fleetFilterTabs')) {
    const filterBox = document.createElement('div');
    filterBox.id = 'fleetFilterTabs';
    filterBox.className = 'filter-tabs reveal';
    filterBox.innerHTML = `
      <button class="filter-btn active" data-filter="all">All Vehicles (8)</button>
      <button class="filter-btn" data-filter="sedan">Sedans (Dzire/Etios)</button>
      <button class="filter-btn" data-filter="suv">SUVs (Ertiga/Crysta)</button>
      <button class="filter-btn" data-filter="tempo">Tempo Travellers</button>
    `;
    fleetGrid.parentNode.insertBefore(filterBox, fleetGrid);

    const filterBtns = filterBox.querySelectorAll('.filter-btn');
    const fleetCards = fleetGrid.querySelectorAll('.fleet-card');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        fleetCards.forEach(card => {
          const cardText = card.textContent.toLowerCase();
          let match = false;
          if (filter === 'all') match = true;
          else if (filter === 'sedan') match = cardText.includes('sedan') || cardText.includes('dzire') || cardText.includes('etios');
          else if (filter === 'suv') match = cardText.includes('suv') || cardText.includes('ertiga') || cardText.includes('innova') || cardText.includes('crysta') || cardText.includes('rumion');
          else if (filter === 'tempo') match = cardText.includes('tempo') || cardText.includes('traveller') || cardText.includes('seater');

          if (match) {
            card.style.display = '';
            card.style.animation = 'pageEnterFade 0.35s ease forwards';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }


  // ==========================================================================
  // 11. DATE PICKER DEFAULTS & QUICK CHIPS
  // ==========================================================================
  const today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach(input => {
    input.min = today;
    if (!input.value) input.value = today;
  });

  document.querySelectorAll('.quick-date-chip').forEach(chip => {
    chip.addEventListener('click', function() {
      const parentForm = this.closest('form');
      if (!parentForm) return;
      const dateInput = parentForm.querySelector('input[type="date"]');
      const chips = parentForm.querySelectorAll('.quick-date-chip');
      chips.forEach(c => c.classList.remove('active'));
      this.classList.add('active');

      const choice = this.dataset.date;
      const targetDate = new Date();

      if (choice === 'today') {
        // Today
      } else if (choice === 'tomorrow') {
        targetDate.setDate(targetDate.getDate() + 1);
      } else if (choice === 'weekend') {
        const day = targetDate.getDay();
        const diff = (6 - day + 7) % 7 || 7;
        targetDate.setDate(targetDate.getDate() + diff);
      }

      const yyyy = targetDate.getFullYear();
      const mm = String(targetDate.getMonth() + 1).padStart(2, '0');
      const dd = String(targetDate.getDate()).padStart(2, '0');
      if (dateInput) {
        dateInput.value = `${yyyy}-${mm}-${dd}`;
        showToast(`Travel date set to ${dd}/${mm}/${yyyy}`);
      }
    });
  });


  // ==========================================================================
  // 12. INTERACTIVE BOOKING ENGINE TABS
  // ==========================================================================
  const tabBtns = document.querySelectorAll('.booking-tabs .tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-tab');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
        const activeForm = targetPane.querySelector('form');
        if (activeForm) {
          const category = targetId.replace('tab-', '');
          injectOrUpdateFareEstimator(activeForm, category);
        }
      }
    });
  });


  // ==========================================================================
  // 13. SUB-TRIP SELECTORS (Round Trip vs One Way Drop)
  // ==========================================================================
  document.querySelectorAll('input[name="outstation-type"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      const returnDateGroup = document.getElementById('outstationReturnGroup');
      if (returnDateGroup) {
        returnDateGroup.style.display = e.target.value === 'Round Trip' ? 'flex' : 'none';
      }
      const parentForm = radio.closest('form');
      if (parentForm) injectOrUpdateFareEstimator(parentForm, 'outstation');
    });
  });


  // ==========================================================================
  // 14. BOOKING FORM DISPATCH TO WHATSAPP
  // ==========================================================================
  const WHATSAPP_PHONE = '919591744528';

  function handleBookingSubmit(form, tripCategory) {
    const name = form.querySelector('[name="customer_name"]').value.trim();
    const phone = form.querySelector('[name="customer_phone"]').value.trim();
    const pickup = form.querySelector('[name="pickup_location"]')?.value.trim() || 'Bangalore';
    const drop = form.querySelector('[name="drop_location"]')?.value.trim() || '';
    const date = form.querySelector('[name="travel_date"]')?.value || '';
    const time = form.querySelector('[name="pickup_time"]')?.value || 'Morning';
    const vehicle = form.querySelector('[name="vehicle_type"]')?.value || 'Sedan (Dzire / Etios)';
    const returnDate = form.querySelector('[name="return_date"]')?.value || '';
    const outstationType = form.querySelector('input[name="outstation-type"]:checked')?.value || 'Round Trip';
    const localPackage = form.querySelector('[name="local_package"]')?.value || '';
    const airportTripType = form.querySelector('input[name="airport_type"]:checked')?.value || '';
    const flightNumber = form.querySelector('[name="flight_number"]')?.value.trim() || '';
    const packageName = form.querySelector('[name="package_name"]')?.value || form.querySelector('#packageSelect')?.value || '';
    const passengers = form.querySelector('[name="passengers"]')?.value || '';
    const notes = form.querySelector('[name="customer_notes"]')?.value.trim() || '';

    let message = `🌟 *NEW CAB BOOKING ENQUIRY — STARS TOURS & TRAVELS* 🌟\n\n`;
    message += `👤 *Customer Name:* ${name}\n`;
    message += `📞 *Mobile Phone:* +91 ${phone}\n`;
    message += `🚗 *Service Category:* ${tripCategory.toUpperCase()}\n`;
    message += `🚙 *Selected Vehicle:* ${vehicle}\n\n`;

    if (tripCategory === 'Outstation Cabs') {
      message += `🔄 *Trip Type:* ${outstationType}\n`;
      message += `📍 *Pickup:* ${pickup}\n`;
      message += `🏁 *Destination:* ${drop}\n`;
      message += `📅 *Departure Date:* ${date} (Time: ${time})\n`;
      if (outstationType === 'Round Trip' && returnDate) {
        message += `🔙 *Return Date:* ${returnDate}\n`;
      }
    } else if (tripCategory === 'Local City Rental') {
      message += `⏱️ *Package Plan:* ${localPackage}\n`;
      message += `📍 *Pickup Area:* ${pickup}\n`;
      message += `📅 *Date:* ${date} (Time: ${time})\n`;
    } else if (tripCategory === 'Airport Taxi') {
      message += `✈️ *Airport Trip:* ${airportTripType}\n`;
      message += `📍 *City Location:* ${pickup}\n`;
      message += `📅 *Date:* ${date} (Time: ${time})\n`;
      if (flightNumber) message += `🛬 *Flight No:* ${flightNumber}\n`;
    } else if (tripCategory === 'Tour Package') {
      message += `🗺️ *Tour Package:* ${packageName}\n`;
      message += `📍 *Pickup:* ${pickup}\n`;
      message += `📅 *Travel Date:* ${date}\n`;
      if (passengers) message += `👥 *No. of Passengers:* ${passengers}\n`;
    }

    if (notes) {
      message += `\n📝 *Special Request:* ${notes}\n`;
    }

    message += `\n_Sent from Stars Tours & Travels Online Booking Portal_`;

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMessage}`;

    showToast('Redirecting to WhatsApp to confirm your booking...');
    setTimeout(() => {
      window.open(waUrl, '_blank', 'noopener');
    }, 700);
  }

  if (outstationForm) {
    outstationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleBookingSubmit(outstationForm, 'Outstation Cabs');
    });
  }
  if (localForm) {
    localForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleBookingSubmit(localForm, 'Local City Rental');
    });
  }
  if (airportForm) {
    airportForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleBookingSubmit(airportForm, 'Airport Taxi');
    });
  }
  if (packageForm) {
    packageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleBookingSubmit(packageForm, 'Tour Package');
    });
  }

  const directForm = document.getElementById('bookingFormDirect');
  if (directForm) {
    directForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleBookingSubmit(directForm, 'Direct Cab Booking');
    });
  }


  // ==========================================================================
  // 15. PRE-FILL VEHICLE & PACKAGE IN BOOKING FORMS FROM CARDS
  // ==========================================================================
  document.querySelectorAll('[data-book-vehicle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const vehicleName = btn.getAttribute('data-book-vehicle');
      const bookingSection = document.getElementById('bookingSection');
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }

      document.querySelectorAll('select[name="vehicle_type"]').forEach(sel => {
        for (let i = 0; i < sel.options.length; i++) {
          if (sel.options[i].text.includes(vehicleName) || sel.options[i].value.includes(vehicleName)) {
            sel.selectedIndex = i;
            break;
          }
        }
      });
      showToast(`Selected ${vehicleName}! Updating live fare...`);
    });
  });

  document.querySelectorAll('[data-book-package]').forEach(btn => {
    btn.addEventListener('click', () => {
      const packageName = btn.getAttribute('data-book-package');
      const bookingSection = document.getElementById('bookingSection');
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }

      const pkgTabBtn = document.querySelector('[data-tab="tab-packages"]');
      if (pkgTabBtn) pkgTabBtn.click();

      const pkgSelect = document.getElementById('packageSelect');
      if (pkgSelect) {
        for (let i = 0; i < pkgSelect.options.length; i++) {
          if (pkgSelect.options[i].text.includes(packageName) || pkgSelect.options[i].value.includes(packageName)) {
            pkgSelect.selectedIndex = i;
            break;
          }
        }
      }
      showToast(`Selected ${packageName}!`);
    });
  });


  // ==========================================================================
  // 16. FAQ ACCORDION INTERACTION WITH ANIMATED CHEVRON
  // ==========================================================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (questionBtn && answer) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        faqItems.forEach(otherItem => {
          otherItem.classList.remove('active');
          const otherAnswer = otherItem.querySelector('.faq-answer');
          if (otherAnswer) otherAnswer.style.maxHeight = null;
        });

        if (!isActive) {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    }
  });

  if (faqItems[0]) {
    const firstAns = faqItems[0].querySelector('.faq-answer');
    faqItems[0].classList.add('active');
    if (firstAns) firstAns.style.maxHeight = firstAns.scrollHeight + 'px';
  }

});
