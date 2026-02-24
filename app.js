/* ============================================================
   MEXICO CITY FAMILY VACATION PLANNER — app.js
   ============================================================ */

'use strict';

/* ── Utility Functions ────────────────────────────────────── */

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function formatAge(months) {
  if (months < 12) return `${months}mo+`;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  if (rem === 0) return `${years} yr${years !== 1 ? 's' : ''}+`;
  return `${years}y ${rem}mo+`;
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function daysBetween(start, end) {
  const a = new Date(start + 'T00:00:00');
  const b = new Date(end + 'T00:00:00');
  return Math.max(0, Math.round((b - a) / 86400000));
}

function addDays(dateStr, n) {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + n);
  return d.toISOString().split('T')[0];
}

/* ── Data ─────────────────────────────────────────────────── */

const ACTIVITIES = [
  {
    id: 'chapultepec-park',
    name: 'Bosque de Chapultepec',
    neighborhood: 'Chapultepec',
    category: 'Parks & Outdoors',
    duration: '2–4 hrs',
    strollerFriendly: true,
    ageMin: 0,
    description: 'Mexico City\'s beloved "Central Park" — sprawling forest with wide paved paths, a giant lake with rowboats, playgrounds, and street food vendors. The first section is free to enter.',
    tip: 'Tip: Enter from Av. Constituyentes for easiest stroller access. Weekends get crowded; aim for a weekday morning.',
  },
  {
    id: 'chapultepec-zoo',
    name: 'Zoológico de Chapultepec',
    neighborhood: 'Chapultepec',
    category: 'Parks & Outdoors',
    duration: '2–3 hrs',
    strollerFriendly: true,
    ageMin: 0,
    description: 'Free admission zoo inside Chapultepec Park with giant pandas, jaguars, polar bears, and more. Wide flat paths make it perfect for strollers.',
    tip: 'Tip: Free entry! Arrive early — it fills up by midday on weekends. Combine with the park on the same visit.',
  },
  {
    id: 'papalote',
    name: 'Papalote Museo del Niño',
    neighborhood: 'Chapultepec',
    category: 'Museums',
    duration: '3–4 hrs',
    strollerFriendly: true,
    ageMin: 12,
    description: 'Mexico\'s premier children\'s science museum with 300+ interactive exhibits, a giant IMAX dome, climbing structures, and a dedicated play area for toddlers under 3.',
    tip: 'Tip: Buy tickets online in advance to skip lines. The "Pequeños" zone for under-3s is a lifesaver for the youngest.',
  },
  {
    id: 'anthropology-museum',
    name: 'Museo Nacional de Antropología',
    neighborhood: 'Chapultepec',
    category: 'Museums',
    duration: '2–3 hrs',
    strollerFriendly: true,
    ageMin: 36,
    description: 'One of the world\'s great museums, home to the famous Aztec Sun Stone and treasures from every pre-Hispanic culture. Beautifully designed with a central fountain courtyard.',
    tip: 'Tip: You don\'t need to see everything! Focus on the Mexica (Aztec) and Maya rooms. The courtyard fountain is a hit with kids.',
  },
  {
    id: 'acuario-inbursa',
    name: 'Acuario Inbursa',
    neighborhood: 'Polanco',
    category: 'Entertainment',
    duration: '1.5–2 hrs',
    strollerFriendly: true,
    ageMin: 0,
    description: 'A compact but impressive aquarium in the Polanco area with sharks, rays, colorful tropical fish, and a floor-level tunnel. Kids go wild for the touch pools.',
    tip: 'Tip: Great rainy-day option. Pair it with lunch in Polanco afterward. Book tickets online.',
  },
  {
    id: 'parque-lincoln',
    name: 'Parque Lincoln',
    neighborhood: 'Polanco',
    category: 'Parks & Outdoors',
    duration: '1–2 hrs',
    strollerFriendly: true,
    ageMin: 0,
    description: 'A charming neighborhood park in the heart of Polanco with a free mini-zoo (ducks, deer, peacocks), a large playground, and a small train ride. Surrounded by great cafés.',
    tip: 'Tip: The animals in the mini-zoo are free to visit. Grab coffee at one of the surrounding Polanco cafés while kids play.',
  },
  {
    id: 'mercado-roma',
    name: 'Mercado Roma',
    neighborhood: 'Roma',
    category: 'Markets & Culture',
    duration: '1–2 hrs',
    strollerFriendly: true,
    ageMin: 0,
    description: 'A hip gourmet food market in Colonia Roma with two floors of artisan food stalls — tacos, ramen, craft beer, fresh juices, and excellent desserts. The rooftop terrace is lovely.',
    tip: 'Tip: Great for grazing lunch with picky kids. The ground floor is stroller-accessible; rooftop has an elevator.',
  },
  {
    id: 'viveros',
    name: 'Viveros de Coyoacán',
    neighborhood: 'Coyoacán',
    category: 'Parks & Outdoors',
    duration: '1–2 hrs',
    strollerFriendly: true,
    ageMin: 0,
    description: 'A peaceful tree nursery and park with shaded dirt paths — a local favorite for morning jogs, picnics, and letting kids run free among the trees.',
    tip: 'Tip: Lovely for a slow morning walk. Pick up fresh fruit from a vendor outside the gates.',
  },
  {
    id: 'coyoacan-market',
    name: 'Mercado de Coyoacán',
    neighborhood: 'Coyoacán',
    category: 'Markets & Culture',
    duration: '1–2 hrs',
    strollerFriendly: false,
    ageMin: 0,
    description: 'A vibrant, colorful traditional market in the heart of Coyoacán. Try the famous tostadas de tinga or ceviche at the seafood stalls, and don\'t miss the fresh-squeezed juices.',
    tip: 'Tip: It\'s tight and crowded — a carrier is better than a stroller here. Go in the morning for the freshest food.',
  },
  {
    id: 'casa-azul',
    name: 'Museo Casa Azul (Frida Kahlo)',
    neighborhood: 'Coyoacán',
    category: 'Museums',
    duration: '1.5–2 hrs',
    strollerFriendly: false,
    ageMin: 48,
    description: 'Frida Kahlo\'s iconic blue house, now a museum displaying her art, personal artifacts, and the vivid colors of her life. The garden is beautiful and the history is powerful.',
    tip: 'Tip: Book tickets weeks in advance — they sell out fast. Not ideal for toddlers; better for the 4-year-old who may find the colors captivating.',
  },
  {
    id: 'xochimilco',
    name: 'Trajineras de Xochimilco',
    neighborhood: 'Xochimilco',
    category: 'Day Trips',
    duration: '3–4 hrs',
    strollerFriendly: false,
    ageMin: 12,
    description: 'Rent a colorfully painted flat-bottomed boat (trajinera) and float through the ancient Aztec canals. Vendors in smaller boats will pull alongside selling food, drinks, and flowers.',
    tip: 'Tip: Hire a private trajinera rather than joining a group. Bring sun protection — there\'s no shade on the water. Life jackets for kids are standard.',
  },
  {
    id: 'teotihuacan',
    name: 'Teotihuacán Pyramids',
    neighborhood: 'Greater CDMX',
    category: 'Day Trips',
    duration: 'Full day',
    strollerFriendly: false,
    ageMin: 48,
    description: 'The spectacular ancient city of the gods, 45 minutes from CDMX, featuring the massive Pyramid of the Sun and Moon. An unforgettable sight even for young kids.',
    tip: 'Tip: Start early — it\'s hot and crowded by midday. Leave strollers behind (uneven terrain). Hire a guide for the best experience. A carrier for the youngest is essential.',
  },
  {
    id: 'tlalpan',
    name: 'Centro Histórico de Tlalpan',
    neighborhood: 'Greater CDMX',
    category: 'Markets & Culture',
    duration: '2–3 hrs',
    strollerFriendly: true,
    ageMin: 0,
    description: 'A beautifully preserved colonial town now within the southern edge of CDMX, with a lovely main plaza, charming cafés, weekend artisan market, and a more relaxed pace.',
    tip: 'Tip: Best on a weekend when the market is in full swing. Easy drive from Coyoacán.',
  },
  {
    id: 'six-flags',
    name: 'Six Flags México',
    neighborhood: 'Greater CDMX',
    category: 'Entertainment',
    duration: 'Full day',
    strollerFriendly: true,
    ageMin: 36,
    description: 'Latin America\'s largest theme park with rides for all ages, including a dedicated kids\' area with gentler attractions well-suited to 3–6 year olds.',
    tip: 'Tip: The youngest (16 months) won\'t be able to ride most things, but can enjoy the kids zone. Buy tickets online for a discount.',
  },
  {
    id: 'lucha-libre',
    name: 'Lucha Libre at Arena México',
    neighborhood: 'Centro Histórico',
    category: 'Entertainment',
    duration: '2–3 hrs',
    strollerFriendly: false,
    ageMin: 36,
    description: 'Mexico\'s iconic masked wrestling extravaganza — dramatic, theatrical, and wildly entertaining. Arena México is the legendary home of lucha libre.',
    tip: 'Tip: Tuesday and Friday evenings are the main shows. Book ringside seats online. Very loud — bring earplugs for kids.',
  },
];

const RESTAURANTS = [
  {
    id: 'entremar',
    name: 'Entremar',
    neighborhood: 'Polanco',
    type: 'Traditional',
    price: '$$',
    highChair: true,
    kidsMenu: false,
    description: 'Upscale seafood restaurant beloved by local families, with exceptional ceviche, aguachile, and whole fish. The patio is lovely for a relaxed dinner.',
    kidTip: 'Kid tip: The plain grilled fish and rice is simple and delicious for picky eaters.',
    mustOrder: 'Aguachile de camarón, whole grilled robalo',
  },
  {
    id: 'quintonil',
    name: 'Quintonil',
    neighborhood: 'Polanco',
    type: 'Traditional',
    price: '$$$',
    highChair: true,
    kidsMenu: false,
    description: 'One of Latin America\'s top restaurants, with refined Mexican cuisine using traditional ingredients in creative ways. A splurge-worthy dinner for a special night.',
    kidTip: 'Kid tip: Best for a grown-up night if you can arrange care; otherwise the welcoming staff will happily accommodate young ones.',
    mustOrder: 'Chef\'s tasting menu, heirloom corn tlayuda',
  },
  {
    id: 'dulce-patria',
    name: 'Dulce Patria',
    neighborhood: 'Polanco',
    type: 'Traditional',
    price: '$$$',
    highChair: true,
    kidsMenu: false,
    description: 'Chef Martha Ortiz\'s gorgeous, theatrical restaurant celebrating Mexican culture through bold, artistic dishes and a stunning interior.',
    kidTip: 'Kid tip: The colorful presentation captivates curious kids. Ask for plain rice and beans and they\'ll be happy.',
    mustOrder: 'Chiles en nogada (seasonal), traditional mole',
  },
  {
    id: 'el-turix',
    name: 'El Turix',
    neighborhood: 'Polanco',
    type: 'Casual & Market',
    price: '$',
    highChair: false,
    kidsMenu: false,
    description: 'A tiny, legendary Yucatecan taco stand in Polanco serving some of the best cochinita pibil in the city. Counter seating only, cash only, always a line.',
    kidTip: 'Kid tip: Great for a quick lunch. The cochinita is mild enough for adventurous toddlers. Eat early — they often sell out.',
    mustOrder: 'Taco de cochinita pibil, panuchos',
  },
  {
    id: 'contramar',
    name: 'Contramar',
    neighborhood: 'Roma',
    type: 'Traditional',
    price: '$$$',
    highChair: true,
    kidsMenu: false,
    description: 'The most celebrated seafood restaurant in CDMX — a bright, bustling institution in Roma Norte. The legendary red-and-green tuna tostadas are unmissable.',
    kidTip: 'Kid tip: Very kid-friendly vibe despite being a top restaurant. The tostadas are easy for kids to eat, and the fish tacos are mild.',
    mustOrder: 'Tuna tostadas, pescado a la talla (red & green whole fish)',
  },
  {
    id: 'los-loosers',
    name: 'Los Loosers',
    neighborhood: 'Condesa',
    type: 'Casual & Market',
    price: '$$',
    highChair: false,
    kidsMenu: false,
    description: 'A beloved local taqueria in Condesa with a relaxed, neighborhood vibe, excellent barbacoa and pastor tacos, and a tiny but charming indoor space.',
    kidTip: 'Kid tip: Very casual — perfect for a quick, relaxed family lunch. Order a quesadilla for picky eaters.',
    mustOrder: 'Tacos de barbacoa, tacos al pastor',
  },
  {
    id: 'el-pendulo',
    name: 'El Péndulo',
    neighborhood: 'Condesa',
    type: 'Casual & Market',
    price: '$$',
    highChair: true,
    kidsMenu: true,
    description: 'A beloved bookstore-café hybrid with a two-story interior full of plants and books. Excellent brunch, salads, and Mexican comfort food in a relaxed setting.',
    kidTip: 'Kid tip: One of the most family-friendly spots in the city. Kids can browse the children\'s book section. High chairs available.',
    mustOrder: 'Chilaquiles, enchiladas verdes, fresh-squeezed juice',
  },
  {
    id: 'al-andalus',
    name: 'Al Andalus',
    neighborhood: 'Centro Histórico',
    type: 'Traditional',
    price: '$$',
    highChair: true,
    kidsMenu: false,
    description: 'A gorgeous Lebanese restaurant in a colonial building in Centro Histórico, representing Mexico City\'s rich Lebanese immigrant heritage. Outstanding hummus, kibbeh, and shawarma.',
    kidTip: 'Kid tip: The pita bread, hummus, and rice dishes are universally loved by kids. Relaxed atmosphere with space to spread out.',
    mustOrder: 'Hummus, kibbeh, arayes, lamb shawarma plate',
  },
  {
    id: 'la-especial-de-paris',
    name: 'La Especial de París',
    neighborhood: 'Centro Histórico',
    type: 'Desserts & Snacks',
    price: '$',
    highChair: false,
    kidsMenu: false,
    description: 'A classic ice cream and sweets shop near the Zócalo, serving traditional Mexican flavors like tamarind, rose petal, and mamey. Has operated since 1921.',
    kidTip: 'Kid tip: Perfect post-sightseeing treat. The tamarind and cajeta flavors are local favorites. Cash only.',
    mustOrder: 'Tamarind sorbet, cajeta ice cream, Mexican hot chocolate',
  },
  {
    id: 'cafe-la-habana',
    name: 'Café La Habana',
    neighborhood: 'Centro Histórico',
    type: 'Casual & Market',
    price: '$',
    highChair: false,
    kidsMenu: false,
    description: 'A legendary old-school café that has served CDMX residents since 1952, with rich Cuban-style coffee, excellent tortas, and a timeless atmosphere.',
    kidTip: 'Kid tip: Great for a low-key breakfast. The hot chocolate is superb for kids, and the tortas are filling and easy to share.',
    mustOrder: 'Café de olla, Cuban hot chocolate, torta cubana',
  },
  {
    id: 'azul-historico',
    name: 'Azul Histórico',
    neighborhood: 'Centro Histórico',
    type: 'Traditional',
    price: '$$$',
    highChair: true,
    kidsMenu: true,
    description: 'Set in a stunning colonial courtyard in Centro Histórico, this upscale Mexican restaurant serves elevated traditional cuisine in one of the most beautiful settings in the city.',
    kidTip: 'Kid tip: The courtyard setting is magical and kids enjoy the open space. Has a proper kids\' menu. Great for a special family dinner.',
    mustOrder: 'Mole negro, chiles rellenos, house-made tortillas',
  },
  {
    id: 'taqueria-los-cocuyos',
    name: 'Taquería Los Cocuyos',
    neighborhood: 'Centro Histórico',
    type: 'Casual & Market',
    price: '$',
    highChair: false,
    kidsMenu: false,
    description: 'An iconic late-night taco stand near the Zócalo, famous for its unusual and adventurous offal tacos, but also serving perfectly excellent suadero and longaniza for the less adventurous.',
    kidTip: 'Kid tip: Best for older kids and adventurous eaters. The suadero taco is mild and delicious. Standing only, cash only — quick in-and-out.',
    mustOrder: 'Tacos de suadero, tacos de longaniza',
  },
];

/* ── Pace Configuration ──────────────────────────────────── */

const PACE_CONFIG = {
  relaxed:  { label: 'Relaxed',  activitiesPerDay: 1, restaurantsPerDay: 1 },
  moderate: { label: 'Moderate', activitiesPerDay: 2, restaurantsPerDay: 1 },
  active:   { label: 'Active',   activitiesPerDay: 3, restaurantsPerDay: 1 },
};

/* ── State ────────────────────────────────────────────────── */

const STATE_KEY = 'cdmx-planner';

const DEFAULT_STATE = {
  departureDate: '',
  returnDate: '',
  neighborhood: 'Not sure yet',
  pace: 'moderate',
  child1AgeMonths: 16,
  child2AgeMonths: 48,
  selectedActivities: [],
  selectedRestaurants: [],
  packedItems: {},
  currentStep: 1,
  activityFilter: 'all',
  restaurantNeighborhoodFilter: 'all',
  restaurantTypeFilter: 'all',
};

let state = { ...DEFAULT_STATE };

function loadState() {
  try {
    const saved = localStorage.getItem(STATE_KEY);
    if (saved) {
      state = { ...DEFAULT_STATE, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.warn('Could not load saved state:', e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Could not save state:', e);
  }
}

function resetState() {
  if (!confirm('Reset your trip and start over from Step 1?')) return;
  localStorage.removeItem(STATE_KEY);
  location.reload();
}

/* ── Step Navigation ─────────────────────────────────────── */

function goToStep(n) {
  document.querySelectorAll('.step').forEach(el => el.classList.remove('active'));
  const target = document.querySelector(`#step-${n}`);
  if (target) target.classList.add('active');

  // Update progress bar
  document.querySelectorAll('.progress-step').forEach(el => {
    const step = parseInt(el.dataset.step);
    el.classList.toggle('active', step === n);
    el.classList.toggle('completed', step < n);
  });

  state.currentStep = n;
  saveState();

  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Trigger renders on entry
  if (n === 2) renderActivities();
  if (n === 3) renderRestaurants();
  if (n === 4) { buildItinerary(); buildPackingList(); }
}

/* ── Form: Step 1 ────────────────────────────────────────── */

function initForm() {
  const form = document.getElementById('onboarding-form');

  // Pre-fill from state
  if (state.departureDate) document.getElementById('departureDate').value = state.departureDate;
  if (state.returnDate) document.getElementById('returnDate').value = state.returnDate;
  document.getElementById('child1Age').value = state.child1AgeMonths;
  document.getElementById('child2Age').value = state.child2AgeMonths;

  // Set neighborhood radio
  const nRadio = form.querySelector(`input[name="neighborhood"][value="${state.neighborhood}"]`);
  if (nRadio) nRadio.checked = true;

  // Set pace radio
  const pRadio = form.querySelector(`input[name="pace"][value="${state.pace}"]`);
  if (pRadio) pRadio.checked = true;

  // Age hints
  updateAgeHint('child1Age', 'child1AgeHint');
  updateAgeHint('child2Age', 'child2AgeHint');

  document.getElementById('child1Age').addEventListener('input', () => {
    updateAgeHint('child1Age', 'child1AgeHint');
  });
  document.getElementById('child2Age').addEventListener('input', () => {
    updateAgeHint('child2Age', 'child2AgeHint');
  });

  form.addEventListener('submit', handleFormSubmit);
}

function updateAgeHint(inputId, hintId) {
  const val = parseInt(document.getElementById(inputId).value);
  const hint = document.getElementById(hintId);
  if (!isNaN(val) && val >= 0) {
    hint.textContent = formatAge(val);
  } else {
    hint.textContent = '';
  }
}

function handleFormSubmit(e) {
  e.preventDefault();
  clearErrors();

  const dept = document.getElementById('departureDate').value;
  const ret = document.getElementById('returnDate').value;
  const pace = document.querySelector('input[name="pace"]:checked');
  const c1 = parseInt(document.getElementById('child1Age').value);
  const c2 = parseInt(document.getElementById('child2Age').value);

  let valid = true;

  if (!dept) {
    showError('err-departure', 'Please select a departure date.');
    valid = false;
  }
  if (!ret) {
    showError('err-return', 'Please select a return date.');
    valid = false;
  }
  if (dept && ret && ret <= dept) {
    showError('err-return', 'Return date must be after departure date.');
    valid = false;
  }
  if (!pace) {
    showError('err-pace', 'Please select a travel pace.');
    valid = false;
  }

  if (!valid) return;

  state.departureDate = dept;
  state.returnDate = ret;
  state.neighborhood = document.querySelector('input[name="neighborhood"]:checked')?.value || 'Not sure yet';
  state.pace = pace.value;
  state.child1AgeMonths = isNaN(c1) ? 16 : Math.max(0, c1);
  state.child2AgeMonths = isNaN(c2) ? 48 : Math.max(0, c2);

  saveState();
  goToStep(2);
}

function showError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}

function clearErrors() {
  document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
}

/* ── Activity Rendering ──────────────────────────────────── */

function renderActivities() {
  const grid = document.getElementById('activity-grid');
  const filter = state.activityFilter;
  const youngestAge = Math.min(state.child1AgeMonths, state.child2AgeMonths);

  const visible = ACTIVITIES.filter(a => filter === 'all' || a.category === filter);

  if (visible.length === 0) {
    grid.innerHTML = '<div class="no-results">No activities match this filter.</div>';
    return;
  }

  grid.innerHTML = visible.map(a => renderActivityCard(a, youngestAge)).join('');
  updateActivityCount();
}

function renderActivityCard(a, youngestAge) {
  const selected = state.selectedActivities.includes(a.id);
  const nearBase = state.neighborhood !== 'Not sure yet' && a.neighborhood === state.neighborhood;
  const ageWarning = a.ageMin > youngestAge;

  return `
    <div class="item-card ${selected ? 'selected' : ''}" onclick="toggleActivity('${a.id}')" data-id="${a.id}">
      <div class="card-check">✓</div>
      <div class="card-header">
        <div class="card-name">${a.name}</div>
      </div>
      <div class="badge-row">
        <span class="badge badge-neighborhood">${a.neighborhood}</span>
        ${nearBase ? '<span class="badge badge-near">📍 Near your base</span>' : ''}
        <span class="badge badge-duration">⏱ ${a.duration}</span>
        ${a.strollerFriendly ? '<span class="badge badge-stroller">🦽 Stroller OK</span>' : ''}
        ${a.ageMin > 0 ? `<span class="badge badge-age">${formatAge(a.ageMin)}</span>` : ''}
      </div>
      ${ageWarning ? '<div class="age-warning">⚠️ Check age suitability for youngest child</div>' : ''}
      <div class="card-description">${a.description}</div>
      <div class="card-tip"><strong>💡</strong> ${a.tip}</div>
    </div>
  `;
}

function toggleActivity(id) {
  const idx = state.selectedActivities.indexOf(id);
  if (idx === -1) {
    state.selectedActivities.push(id);
  } else {
    state.selectedActivities.splice(idx, 1);
  }
  saveState();

  // Re-render just the clicked card visually
  const el = document.querySelector(`#activity-grid [data-id="${id}"]`);
  if (el) {
    el.classList.toggle('selected', state.selectedActivities.includes(id));
  }
  updateActivityCount();
}

function updateActivityCount() {
  const countEl = document.getElementById('activity-count');
  const n = state.selectedActivities.length;
  countEl.textContent = n > 0 ? `${n} selected` : '';
}

/* ── Restaurant Rendering ────────────────────────────────── */

function renderRestaurants() {
  const grid = document.getElementById('restaurant-grid');
  const nFilter = state.restaurantNeighborhoodFilter;
  const tFilter = state.restaurantTypeFilter;

  const visible = RESTAURANTS.filter(r => {
    const nMatch = nFilter === 'all' || r.neighborhood === nFilter;
    const tMatch = tFilter === 'all' || r.type === tFilter;
    return nMatch && tMatch;
  });

  if (visible.length === 0) {
    grid.innerHTML = '<div class="no-results">No restaurants match these filters.</div>';
    return;
  }

  grid.innerHTML = visible.map(r => renderRestaurantCard(r)).join('');
  updateRestaurantCount();
}

function renderRestaurantCard(r) {
  const selected = state.selectedRestaurants.includes(r.id);
  const nearBase = state.neighborhood !== 'Not sure yet' && r.neighborhood === state.neighborhood;

  return `
    <div class="item-card ${selected ? 'selected' : ''}" onclick="toggleRestaurant('${r.id}')" data-id="${r.id}">
      <div class="card-check">✓</div>
      <div class="card-header">
        <div class="card-name">${r.name}</div>
      </div>
      <div class="badge-row">
        <span class="badge badge-neighborhood">${r.neighborhood}</span>
        ${nearBase ? '<span class="badge badge-near">📍 Near your base</span>' : ''}
        <span class="badge badge-price">${r.price}</span>
        <span class="badge badge-type">${r.type}</span>
        ${r.highChair ? '<span class="badge badge-highchair">🪑 High Chair</span>' : ''}
        ${r.kidsMenu ? '<span class="badge badge-kidsmenu">🍽 Kids Menu</span>' : ''}
      </div>
      <div class="card-description">${r.description}</div>
      <div class="card-tip"><strong>👶</strong> ${r.kidTip}</div>
      <div class="card-must-order"><strong>🌟 Must Order:</strong> ${r.mustOrder}</div>
    </div>
  `;
}

function toggleRestaurant(id) {
  const idx = state.selectedRestaurants.indexOf(id);
  if (idx === -1) {
    state.selectedRestaurants.push(id);
  } else {
    state.selectedRestaurants.splice(idx, 1);
  }
  saveState();

  const el = document.querySelector(`#restaurant-grid [data-id="${id}"]`);
  if (el) {
    el.classList.toggle('selected', state.selectedRestaurants.includes(id));
  }
  updateRestaurantCount();
}

function updateRestaurantCount() {
  const countEl = document.getElementById('restaurant-count');
  const n = state.selectedRestaurants.length;
  countEl.textContent = n > 0 ? `${n} selected` : '';
}

/* ── Filter Handlers ─────────────────────────────────────── */

function initFilters() {
  // Activity filters
  document.getElementById('activity-filter-bar').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('#activity-filter-bar .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.activityFilter = btn.dataset.filter;
    saveState();
    renderActivities();
  });

  // Restaurant neighborhood filter
  document.getElementById('restaurant-neighborhood-filter').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('#restaurant-neighborhood-filter .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.restaurantNeighborhoodFilter = btn.dataset.filter;
    saveState();
    renderRestaurants();
  });

  // Restaurant type filter
  document.getElementById('restaurant-type-filter').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('#restaurant-type-filter .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.restaurantTypeFilter = btn.dataset.filter;
    saveState();
    renderRestaurants();
  });
}

function restoreFilterUI() {
  // Restore activity filter button
  document.querySelectorAll('#activity-filter-bar .filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === state.activityFilter);
  });
  // Restore restaurant neighborhood filter
  document.querySelectorAll('#restaurant-neighborhood-filter .filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === state.restaurantNeighborhoodFilter);
  });
  // Restore restaurant type filter
  document.querySelectorAll('#restaurant-type-filter .filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === state.restaurantTypeFilter);
  });
}

/* ── Itinerary Builder ───────────────────────────────────── */

function buildItinerary() {
  const container = document.getElementById('itinerary-content');

  if (!state.departureDate || !state.returnDate) {
    container.innerHTML = '<div class="no-itinerary"><p>No trip dates set. Please go back to Step 1.</p></div>';
    return;
  }

  const totalDays = daysBetween(state.departureDate, state.returnDate);
  if (totalDays < 1) {
    container.innerHTML = '<div class="no-itinerary"><p>Trip must be at least 1 day long.</p></div>';
    return;
  }

  const paceConfig = PACE_CONFIG[state.pace] || PACE_CONFIG.moderate;
  const activitiesPerDay = paceConfig.activitiesPerDay;

  // Get selected items as full objects
  const selectedActs = state.selectedActivities
    .map(id => ACTIVITIES.find(a => a.id === id))
    .filter(Boolean);

  const selectedRests = state.selectedRestaurants
    .map(id => RESTAURANTS.find(r => r.id === id))
    .filter(Boolean);

  // Sort activities by neighborhood to cluster co-located ones
  const sortedActs = [...selectedActs].sort((a, b) => a.neighborhood.localeCompare(b.neighborhood));

  // Build day slots
  const days = [];
  for (let i = 0; i < totalDays; i++) {
    days.push({ date: addDays(state.departureDate, i), morning: null, afternoon: null, evening: null });
  }

  // Distribute activities: morning then afternoon slots, activitiesPerDay per day
  let actIdx = 0;
  for (let d = 0; d < totalDays && actIdx < sortedActs.length; d++) {
    if (activitiesPerDay >= 1 && actIdx < sortedActs.length) {
      days[d].morning = sortedActs[actIdx++];
    }
    if (activitiesPerDay >= 2 && actIdx < sortedActs.length) {
      days[d].afternoon = sortedActs[actIdx++];
    }
    if (activitiesPerDay >= 3 && actIdx < sortedActs.length) {
      // Put 3rd activity in afternoon as secondary (store as array)
      const prev = days[d].afternoon;
      days[d].afternoon = prev ? [prev, sortedActs[actIdx++]] : sortedActs[actIdx++];
    }
  }

  // Overflow activities
  const overflowActs = sortedActs.slice(actIdx);

  // Distribute restaurants into evening slots
  let restIdx = 0;
  for (let d = 0; d < totalDays && restIdx < selectedRests.length; d++) {
    days[d].evening = selectedRests[restIdx++];
  }
  const overflowRests = selectedRests.slice(restIdx);

  // Render day cards
  let html = '';
  days.forEach((day, i) => {
    html += renderDayCard(day, i + 1, totalDays);
  });

  // Overflow section
  const overflow = [...overflowActs, ...overflowRests];
  if (overflow.length > 0) {
    html += `
      <div class="overflow-section">
        <h4>⏱ If time allows… (${overflow.length} more)</h4>
        ${overflow.map(item => `
          <div class="overflow-item">
            <strong>${item.name}</strong>
            <span class="slot-item-meta"> — ${item.neighborhood}${item.duration ? ', ' + item.duration : ''}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  if (selectedActs.length === 0 && selectedRests.length === 0) {
    html = `
      <div class="no-itinerary">
        <p>No activities or restaurants selected yet.</p>
        <p>Go back to Steps 2 and 3 to pick some!</p>
      </div>
    ` + html;
  }

  container.innerHTML = html;
}

function renderDayCard(day, dayNum, totalDays) {
  const slots = [
    { label: 'Morning', item: day.morning },
    { label: 'Afternoon', item: day.afternoon },
    { label: 'Evening', item: day.evening },
  ];

  const slotRows = slots.map(slot => {
    let content = '';
    if (!slot.item) {
      content = '<span class="slot-empty">Free time / rest</span>';
    } else if (Array.isArray(slot.item)) {
      content = slot.item.map(a => `
        <div class="slot-item">
          <span class="slot-item-name">${a.name}</span>
          <span class="slot-item-meta"> — ${a.neighborhood}, ${a.duration}</span>
        </div>
      `).join('');
    } else {
      const a = slot.item;
      const meta = a.duration ? ` — ${a.neighborhood}, ${a.duration}` : ` — ${a.neighborhood}`;
      content = `
        <div class="slot-item">
          <span class="slot-item-name">${a.name}</span>
          <span class="slot-item-meta">${meta}</span>
        </div>
      `;
    }

    return `
      <div class="slot-row">
        <div class="slot-label">${slot.label}</div>
        <div class="slot-content">${content}</div>
      </div>
    `;
  }).join('');

  return `
    <div class="day-card">
      <div class="day-card-header">
        <h3>Day ${dayNum}${totalDays > 1 ? ' of ' + totalDays : ''}</h3>
        <span class="day-date">${formatDate(day.date)}</span>
      </div>
      <div class="nap-reminder">👶 Baby Nap Window: ~12pm–2pm</div>
      ${slotRows}
    </div>
  `;
}

/* ── Packing List Builder ────────────────────────────────── */

function buildPackingList() {
  const container = document.getElementById('packing-content');

  const tripDays = state.departureDate && state.returnDate
    ? Math.max(1, daysBetween(state.departureDate, state.returnDate))
    : 7;

  const hasInfant = Math.min(state.child1AgeMonths, state.child2AgeMonths) < 24;

  const diapers = tripDays * 6 + 4; // buffer
  const wipes = Math.ceil(tripDays * 3);
  const outfitsPerKid = tripDays + 2;

  const PACKING_CATEGORIES = [
    {
      name: 'Documents & ID',
      items: [
        'Passports (all family members)',
        'Birth certificates (for infants/toddlers)',
        'Travel insurance documents',
        'Printed hotel & flight confirmations',
        'Emergency contact list',
        'Health insurance cards',
        'Mexico tourist form (if required)',
      ],
    },
    {
      name: 'Baby Essentials',
      items: hasInfant ? [
        `Diapers (~${diapers})`,
        `Baby wipes (~${wipes} packs)`,
        'Diaper rash cream',
        'Changing pad (portable)',
        'Baby carrier / wrap',
        'Formula or nursing supplies',
        'Baby food pouches or jars',
        'Bottles & nipples',
        'Bottle brush & soap',
        'Baby laundry detergent (travel size)',
        'Baby sunscreen (SPF 50+)',
        'Baby monitor (optional for hotel)',
        'Baby nail clippers',
        'Pacifiers (+ extras)',
      ] : [
        '(No infant items needed)',
      ],
    },
    {
      name: 'Toddler Essentials',
      items: [
        'Stroller (lightweight, foldable)',
        'Stroller rain cover',
        'Toddler snacks (goldfish, pouches, bars)',
        'Sippy cups / water bottles',
        'Small backpack for toddler',
        'Coloring book & crayons',
        'Favorite small toy or lovey',
        'Night light (travel size)',
        'White noise app or machine',
        'Toddler sunscreen (SPF 50+)',
        'Sunhats for both children',
        'Child ID bracelets or wristbands',
      ],
    },
    {
      name: 'Clothing',
      items: [
        `${outfitsPerKid} outfits per child (light layers)`,
        `${outfitsPerKid} outfits for each adult`,
        'Comfortable walking shoes (adults)',
        'Closed-toe shoes for kids',
        'Light jacket or cardigan (evenings can be cool)',
        'Swimsuits',
        'Pajamas',
        'Underwear (pack extra)',
        'Socks (extra pairs)',
        'Foldable rain poncho',
      ],
    },
    {
      name: 'Medications & First Aid',
      items: [
        'Children\'s acetaminophen (Tylenol)',
        'Children\'s ibuprofen (Motrin)',
        'Children\'s antihistamine (Benadryl)',
        'Adult pain reliever',
        'Anti-diarrheal medication (adults)',
        'Oral rehydration salts / Pedialyte',
        'Probiotic supplements',
        'Band-aids (assorted sizes)',
        'Antiseptic wipes',
        'Thermometer',
        'Prescription medications (extra supply)',
        'Insect repellent (DEET-free for kids)',
        'After-bite / anti-itch cream',
      ],
    },
    {
      name: 'Safety',
      items: [
        'Outlet plug covers (for hotel rooms)',
        'Door hinge pinch guards',
        'Portable door alarm (optional)',
        'Nightlight',
        'Emergency whistle (in parent bag)',
        'Written list of nearest hospitals/clinics',
      ],
    },
    {
      name: 'Feeding & Gear',
      items: [
        'Portable high chair or clip-on seat',
        'Silicone bibs (foldable)',
        'Utensil set for toddler',
        'Snack containers (leak-proof)',
        'Collapsible cooler bag',
        'Reusable grocery bags',
        'Portable bottle warmer (optional)',
      ],
    },
    {
      name: 'Miscellaneous',
      items: [
        'Power adapter (Mexico uses US plugs)',
        'Portable charger / power bank',
        'Noise-canceling earbuds or headphones',
        'Download offline maps (Google Maps)',
        'Download offline translator (Google Translate)',
        'Small bills in Mexican pesos (for markets/tips)',
        'Laundry bag',
        'Ziplock bags (multiple sizes)',
        'Wet bags for dirty clothes',
        'Camera or extra phone storage',
        `Sunscreen (${tripDays > 5 ? '2 bottles' : '1 bottle'})`,
        'Lip balm with SPF',
      ],
    },
  ];

  let html = '';
  PACKING_CATEGORIES.forEach(cat => {
    const itemsHtml = cat.items.map(item => {
      const key = slugify(item);
      const checked = state.packedItems[key] === true;
      return `
        <div class="packing-item ${checked ? 'checked' : ''}" onclick="togglePackingItem('${key}', this)">
          <input type="checkbox" id="pack-${key}" ${checked ? 'checked' : ''} onclick="event.stopPropagation(); togglePackingItem('${key}', this.closest('.packing-item'))" />
          <label for="pack-${key}">${item}</label>
        </div>
      `;
    }).join('');

    html += `
      <div class="packing-category">
        <h3>${cat.name}</h3>
        ${itemsHtml}
      </div>
    `;
  });

  container.innerHTML = html;
}

function togglePackingItem(key, rowEl) {
  const current = state.packedItems[key] === true;
  state.packedItems[key] = !current;
  saveState();

  if (rowEl) {
    rowEl.classList.toggle('checked', !current);
    const checkbox = rowEl.querySelector('input[type="checkbox"]');
    if (checkbox) checkbox.checked = !current;
  }
}

function clearAllPacking() {
  state.packedItems = {};
  saveState();
  buildPackingList();
}

/* ── Tab Switching ───────────────────────────────────────── */

function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${tab}`).classList.add('active');
    });
  });
}

/* ── Wire Up All Buttons ─────────────────────────────────── */

function initButtons() {
  document.getElementById('btnReset').addEventListener('click', resetState);

  document.getElementById('btnBackToStep1').addEventListener('click', () => goToStep(1));
  document.getElementById('btnToRestaurants').addEventListener('click', () => goToStep(3));

  document.getElementById('btnBackToStep2').addEventListener('click', () => goToStep(2));
  document.getElementById('btnBuildItinerary').addEventListener('click', () => goToStep(4));

  document.getElementById('btnBackToStep3').addEventListener('click', () => goToStep(3));

  document.getElementById('btnClearPacking').addEventListener('click', clearAllPacking);

  // Progress bar step dots — allow clicking back to previous steps
  document.querySelectorAll('.progress-step').forEach(dot => {
    dot.addEventListener('click', () => {
      const targetStep = parseInt(dot.dataset.step);
      if (targetStep <= state.currentStep) goToStep(targetStep);
    });
  });
}

/* ── Init ─────────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  loadState();
  initForm();
  initFilters();
  initTabs();
  initButtons();
  restoreFilterUI();

  // Navigate to saved step
  goToStep(state.currentStep || 1);
});
