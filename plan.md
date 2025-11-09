# Caravan Journey - Development Plan
## Web-Based Game Implementation (HTML/CSS/JS)

---

## Project Overview

**Game Type**: Cozy Caravan Management / Trading RPG  
**Technology Stack**: Vanilla HTML5, CSS3, JavaScript (ES6+)  
**Target**: Responsive web application with cozy, inviting aesthetics  
**Development Approach**: Iterative, starting with MVP and expanding

---

## Phase 1: Project Setup & Foundation

### Step 1.1: Project Structure Setup
**Time Estimate**: 1-2 hours

Create the following directory structure:
```
caravan_game/
├── index.html
├── css/
│   ├── main.css
│   ├── components.css
│   ├── dialog.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── game.js
│   ├── caravan.js
│   ├── travelers.js
│   ├── inventory.js
│   ├── encounters.js
│   ├── combat.js
│   ├── trading.js
│   ├── ui.js
│   ├── save.js
│   └── utils.js
├── data/
│   ├── travelers.json
│   ├── encounters.json
│   ├── items.json
│   ├── wagons.json
│   └── regions.json
├── assets/
│   ├── images/
│   │   ├── backgrounds/
│   │   ├── characters/
│   │   ├── items/
│   │   └── ui/
│   └── audio/ (optional for later)
│       ├── music/
│       └── sfx/
└── README.md
```

**Deliverables**:
- Complete folder structure
- Empty files created with proper naming conventions
- README with basic project information

---

### Step 1.2: HTML Foundation
**Time Estimate**: 2-3 hours

Create `index.html` with semantic structure:

**Key Elements to Include**:
- HTML5 doctype and meta tags
- Viewport meta for responsiveness
- Character encoding (UTF-8)
- CSS link tags
- Main game container structure
- Loading screen
- Script tags (defer attribute)

**HTML Structure**:
```html
<!-- Main Game Container -->
<div id="game-container">
  <!-- Loading Screen -->
  <div id="loading-screen"></div>
  
  <!-- Title Screen -->
  <div id="title-screen"></div>
  
  <!-- Main Game View -->
  <div id="game-view">
    <!-- HUD (Heads-Up Display) -->
    <header id="game-hud"></header>
    
    <!-- Main Content Area -->
    <main id="main-content">
      <!-- Dialog/Encounter Box -->
      <section id="dialog-box"></section>
      
      <!-- Choice Buttons -->
      <section id="choice-menu"></section>
    </main>
    
    <!-- Side Panel (optional for larger screens) -->
    <aside id="info-panel"></aside>
  </div>
  
  <!-- Menu Screens (hidden by default) -->
  <div id="menu-screens">
    <div id="caravan-menu"></div>
    <div id="inventory-menu"></div>
    <div id="traveler-menu"></div>
    <div id="map-menu"></div>
    <div id="settings-menu"></div>
  </div>
  
  <!-- Overlay for modal dialogs -->
  <div id="overlay"></div>
</div>
```

**Accessibility Considerations**:
- Semantic HTML5 tags
- ARIA labels where needed
- Keyboard navigation support
- Alt text placeholders

**Deliverables**:
- Complete index.html with structure
- Comments explaining each section
- Accessibility attributes in place

---

### Step 1.3: CSS Foundation & Design System
**Time Estimate**: 4-6 hours

#### 1.3.1: Define Design System in `main.css`

**Color Palette (Cozy Theme)**:
```css
:root {
  /* Primary Colors - Warm, Earthy Tones */
  --color-primary: #D4A574;        /* Warm tan/sand */
  --color-primary-dark: #B8865F;   /* Darker tan */
  --color-primary-light: #E8C9A6;  /* Light tan */
  
  /* Secondary Colors - Nature Inspired */
  --color-secondary: #8B9D77;      /* Sage green */
  --color-secondary-dark: #6B7A5A; /* Dark sage */
  --color-secondary-light: #A8B894; /* Light sage */
  
  /* Accent Colors */
  --color-accent: #C97D5D;         /* Terracotta/rust */
  --color-accent-warm: #E8A87C;    /* Warm peach */
  
  /* Neutral Colors */
  --color-background: #F5F1E8;     /* Warm off-white */
  --color-surface: #FFFFFF;        /* Pure white for cards */
  --color-text-primary: #3E3E3E;   /* Dark gray (readable) */
  --color-text-secondary: #6B6B6B; /* Medium gray */
  --color-text-light: #8B8B8B;     /* Light gray */
  
  /* UI Element Colors */
  --color-border: #D4C5B0;         /* Soft border */
  --color-shadow: rgba(62, 62, 62, 0.1);
  --color-overlay: rgba(0, 0, 0, 0.5);
  
  /* Status Colors (muted for cozy feel) */
  --color-success: #7A9B76;        /* Muted green */
  --color-warning: #D4A253;        /* Muted yellow */
  --color-danger: #C27563;         /* Muted red */
  --color-info: #7B9BB5;           /* Muted blue */
  
  /* Typography */
  --font-family-primary: 'Georgia', 'Times New Roman', serif;
  --font-family-secondary: 'Trebuchet MS', 'Lucida Sans', sans-serif;
  --font-family-display: 'Brush Script MT', cursive;
  
  --font-size-xs: 0.75rem;   /* 12px */
  --font-size-sm: 0.875rem;  /* 14px */
  --font-size-base: 1rem;    /* 16px */
  --font-size-lg: 1.125rem;  /* 18px */
  --font-size-xl: 1.25rem;   /* 20px */
  --font-size-2xl: 1.5rem;   /* 24px */
  --font-size-3xl: 2rem;     /* 32px */
  
  /* Spacing */
  --spacing-xs: 0.25rem;   /* 4px */
  --spacing-sm: 0.5rem;    /* 8px */
  --spacing-md: 1rem;      /* 16px */
  --spacing-lg: 1.5rem;    /* 24px */
  --spacing-xl: 2rem;      /* 32px */
  --spacing-2xl: 3rem;     /* 48px */
  
  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;
  
  /* Shadows */
  --shadow-sm: 0 2px 4px var(--color-shadow);
  --shadow-md: 0 4px 8px var(--color-shadow);
  --shadow-lg: 0 8px 16px var(--color-shadow);
  
  /* Transitions */
  --transition-fast: 150ms ease-in-out;
  --transition-base: 250ms ease-in-out;
  --transition-slow: 350ms ease-in-out;
  
  /* Z-index layers */
  --z-base: 1;
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-fixed: 300;
  --z-overlay: 400;
  --z-modal: 500;
  --z-tooltip: 600;
}
```

#### 1.3.2: Base Styles

**Reset & Base**:
```css
/* Reset and normalize */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-size: 16px; /* Base font size */
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-base);
  line-height: 1.6;
  color: var(--color-text-primary);
  background: linear-gradient(135deg, #F5F1E8 0%, #E8DCC8 100%);
  background-attachment: fixed;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Typography */
h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-family-display);
  font-weight: normal;
  line-height: 1.2;
  margin-bottom: var(--spacing-md);
  color: var(--color-text-primary);
}

/* Buttons - Cozy Style */
button {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-base);
  padding: var(--spacing-sm) var(--spacing-lg);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text-primary);
  cursor: pointer;
  transition: all var(--transition-base);
  box-shadow: var(--shadow-sm);
}

button:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
  border-color: var(--color-primary);
  background: var(--color-primary-light);
}

button:active {
  transform: translateY(0);
  box-shadow: var(--shadow-sm);
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}
```

#### 1.3.3: Component Styles (`components.css`)

Define reusable component styles:
- Card containers
- Dialog boxes
- Progress bars
- Icon styles
- Badge/pill styles
- Tab components
- List items
- Status indicators

#### 1.3.4: Animation System (`animations.css`)

Create cozy, gentle animations:
- Fade in/out
- Slide in/out
- Gentle bounce
- Smooth transitions
- Loading spinners
- Hover effects

**Example Animations**:
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes gentleBounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

/* Apply to elements */
.fade-in {
  animation: fadeIn var(--transition-slow) ease-out;
}

.slide-up {
  animation: slideUp var(--transition-slow) ease-out;
}
```

#### 1.3.5: Responsive Design (`responsive.css`)

**Breakpoints**:
```css
/* Mobile First Approach */
/* Base styles: Mobile (0-639px) */

/* Tablet (640px+) */
@media (min-width: 640px) { }

/* Desktop (1024px+) */
@media (min-width: 1024px) { }

/* Large Desktop (1280px+) */
@media (min-width: 1280px) { }
```

**Responsive Considerations**:
- Fluid typography
- Flexible grid layouts
- Touch-friendly button sizes (min 44x44px)
- Responsive image scaling
- Conditional side panels
- Mobile menu handling

**Deliverables**:
- Complete CSS design system
- All component styles defined
- Smooth animations implemented
- Responsive breakpoints configured
- Cozy, inviting visual aesthetic achieved

---

## Phase 2: Core Game Systems (MVP)

### Step 2.1: Game State Management (`game.js`)
**Time Estimate**: 3-4 hours

Create the central game state manager:

**Game State Object**:
```javascript
const GameState = {
  // Meta information
  version: '1.0.0',
  saveSlot: 1,
  lastSaved: null,
  
  // Journey progress
  currentDay: 1,
  distanceTraveled: 0,
  currentRegion: 'western-valleys',
  currentLocation: 'Starting Town',
  
  // Resources
  gold: 1000,
  food: 30,
  materials: {
    wood: 10,
    iron: 5,
    leather: 8
  },
  
  // Caravan
  caravan: {
    wagons: [
      { type: 'basic', slots: 2, condition: 100 }
    ],
    travelers: [],
    maxTravelers: 2,
    morale: 100
  },
  
  // Inventory
  inventory: {
    weapons: [],
    armor: [],
    magical: [],
    tradeGoods: [],
    consumables: []
  },
  
  // Progression
  reputation: 0,
  encountersCompleted: 0,
  completedQuests: [],
  unlockedRegions: ['western-valleys'],
  
  // Flags and choices
  storyFlags: {},
  relationships: {},
  
  // Settings
  settings: {
    difficulty: 'balanced',
    textSpeed: 'normal',
    autoSave: true,
    musicVolume: 0.7,
    sfxVolume: 0.8
  }
};
```

**Key Functions**:
```javascript
// Initialize new game
function initNewGame() { }

// Update game state
function updateGameState(updates) { }

// Advance to next day
function advanceDay() { }

// Check win/lose conditions
function checkGameConditions() { }

// Get current state
function getGameState() { }
```

**Deliverables**:
- Complete game state structure
- State management functions
- Day advancement logic
- Condition checking system

---

### Step 2.2: Caravan Management System (`caravan.js`)
**Time Estimate**: 4-5 hours

Implement caravan and traveler management:

**Wagon System**:
```javascript
// Wagon types definition
const WAGON_TYPES = {
  basic: {
    name: 'Basic Wagon',
    slots: 2,
    cost: 0,
    description: 'Simple but reliable'
  },
  living: {
    name: 'Living Wagon',
    slots: 3,
    cost: 500,
    moraleBonus: 10,
    description: 'Comfortable housing'
  },
  merchant: {
    name: 'Merchant Wagon',
    slots: 2,
    cost: 600,
    storageBonus: 50,
    tradeBonus: 0.1,
    description: 'Extra storage and better prices'
  }
  // ... more wagon types
};

// Functions
function addWagon(type) { }
function removeWagon(index) { }
function repairWagon(index, amount) { }
function getAvailableSlots() { }
function calculateTotalStorage() { }
function calculateMoraleBonus() { }
```

**Traveler System**:
```javascript
// Traveler class
class Traveler {
  constructor(data) {
    this.id = generateId();
    this.name = data.name;
    this.type = data.type; // merchant, guard, healer, etc.
    this.level = 1;
    this.experience = 0;
    this.health = 100;
    this.morale = 100;
    this.skills = data.skills;
    this.equipment = {
      weapon: null,
      armor: null,
      accessory: null
    };
    this.story = data.story;
    this.relationships = {};
  }
  
  gainExperience(amount) { }
  levelUp() { }
  equipItem(slot, item) { }
  adjustMorale(amount) { }
  takeDamage(amount) { }
  heal(amount) { }
}

// Traveler management functions
function recruitTraveler(travelerData) { }
function removeTraveler(travelerId) { }
function getTraveler(travelerId) { }
function getAllTravelers() { }
function updateTravelerMorale(adjustment) { }
function calculateDailyFoodConsumption() { }
```

**Deliverables**:
- Complete wagon management system
- Traveler class and management
- Slot calculation and limits
- Morale system
- Daily maintenance calculations

---

### Step 2.3: Inventory System (`inventory.js`)
**Time Estimate**: 3-4 hours

Create comprehensive inventory management:

**Item System**:
```javascript
// Item categories and properties
class Item {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.category = data.category; // weapon, armor, magical, trade, consumable
    this.description = data.description;
    this.value = data.value;
    this.weight = data.weight || 1;
    this.rarity = data.rarity; // common, uncommon, rare, epic, legendary
    this.properties = data.properties || {};
    this.stackable = data.stackable || false;
    this.quantity = data.quantity || 1;
  }
}

// Inventory management functions
function addItem(item, quantity = 1) { }
function removeItem(itemId, quantity = 1) { }
function getItem(itemId) { }
function getItemsByCategory(category) { }
function getTotalWeight() { }
function getStorageCapacity() { }
function hasSpace(item) { }
function sortInventory(sortBy) { }
function searchInventory(query) { }

// Equipment functions
function equipItemToTraveler(travelerId, item) { }
function unequipItem(travelerId, slot) { }
function compareItems(item1, item2) { }
```

**Deliverables**:
- Complete item class system
- Inventory CRUD operations
- Weight and capacity management
- Equipment handling
- Sorting and filtering

---

### Step 2.4: Encounter System (`encounters.js`)
**Time Estimate**: 5-6 hours

Build the core encounter generation and resolution:

**Encounter Structure**:
```javascript
// Encounter types
const ENCOUNTER_TYPES = {
  SOCIAL: 'social',
  ENVIRONMENTAL: 'environmental',
  DANGER: 'danger',
  OPPORTUNITY: 'opportunity',
  STORY: 'story'
};

// Encounter class
class Encounter {
  constructor(data) {
    this.id = data.id;
    this.type = data.type;
    this.title = data.title;
    this.description = data.description;
    this.region = data.region;
    this.day = data.day || null;
    this.choices = data.choices; // Array of choice objects
    this.requirements = data.requirements || {};
    this.onceOnly = data.onceOnly || false;
    this.weight = data.weight || 1; // Probability weight
  }
}

// Choice structure
const choiceExample = {
  text: 'Invite them to join',
  requirements: { slots: 1 },
  outcomes: {
    success: {
      message: 'The scholar joins your caravan',
      effects: {
        addTraveler: { type: 'scholar', name: 'Elena' },
        reputation: 5
      }
    },
    failure: {
      message: 'No room in the caravan',
      effects: {}
    }
  }
};

// Encounter generation
function generateEncounter(region, day) { }
function filterAvailableEncounters(region) { }
function selectRandomEncounter(encounters) { }
function checkEncounterRequirements(encounter) { }

// Encounter resolution
function presentEncounter(encounter) { }
function makeChoice(encounter, choiceIndex) { }
function resolveEncounter(encounter, choice) { }
function applyEffects(effects) { }
```

**Encounter Data Management**:
- Load encounters from JSON
- Filter by region and requirements
- Weight-based random selection
- Track completed encounters
- Handle once-only encounters

**Deliverables**:
- Encounter class and structure
- Generation algorithm
- Choice selection system
- Effect resolution
- Encounter library (initial set)

---

### Step 2.5: Combat System (`combat.js`)
**Time Estimate**: 4-5 hours

Implement simplified combat mechanics:

**Combat Structure**:
```javascript
// Combat encounter
class CombatEncounter {
  constructor(data) {
    this.enemies = data.enemies;
    this.environment = data.environment;
    this.canFlee = data.canFlee !== false;
    this.canNegotiate = data.canNegotiate || false;
    this.rewards = data.rewards;
  }
}

// Enemy definition
class Enemy {
  constructor(data) {
    this.name = data.name;
    this.health = data.health;
    this.maxHealth = data.health;
    this.attack = data.attack;
    this.defense = data.defense;
    this.loot = data.loot;
  }
}

// Combat functions
function initiateCombat(encounter) { }
function calculatePartyStrength() { }
function calculateEnemyStrength() { }

// Combat options
function autoResolveCombat(encounter) { }
function tacticalCombat(encounter) { }
function attemptFlee(encounter) { }
function attemptNegotiation(encounter) { }
function applyTravelersToFight() { }

// Rewards
function distributeCombatRewards(rewards) { }
function handleCombatLoot(loot) { }
function giveExperience(amount) { }
```

**Combat UI Flow**:
1. Present combat scenario
2. Show combat options (Fight/Flee/Negotiate)
3. If fight: Auto-resolve or tactical
4. Display results
5. Distribute rewards
6. Update traveler status

**Deliverables**:
- Combat calculation system
- Auto-resolve option
- Flee/negotiate mechanics
- Reward distribution
- Combat UI hooks

---

### Step 2.6: Trading System (`trading.js`)
**Time Estimate**: 3-4 hours

Create regional trading mechanics:

**Trade System**:
```javascript
// Regional prices
const REGIONAL_PRICES = {
  'western-valleys': {
    multipliers: {
      food: 0.8,      // Cheap here
      textiles: 1.2,   // Expensive here
      metals: 1.5
    }
  },
  'merchant-cities': {
    multipliers: {
      food: 1.0,
      textiles: 0.7,
      metals: 1.0
    }
  }
  // ... more regions
};

// Trading functions
function openTradingPost(location) { }
function getItemPrice(item, location, action) { }
function buyItem(item, quantity) { }
function sellItem(item, quantity) { }
function applyMerchantBonus(price) { }
function calculateTradeProfit(item, boughtAt, soldAt) { }

// Special trades
function getSpecialTrades(location) { }
function completeSpecialTrade(tradeId) { }
```

**Trade UI Elements**:
- Shop inventory display
- Player inventory display
- Price comparison
- Quantity selector
- Transaction summary

**Deliverables**:
- Price calculation system
- Regional multipliers
- Buy/sell functions
- Merchant skill bonuses
- Trade UI structure

---

### Step 2.7: UI System (`ui.js`)
**Time Estimate**: 6-8 hours

Build all UI components and interactions:

**HUD (Heads-Up Display)**:
```javascript
function updateHUD() {
  const hud = document.getElementById('game-hud');
  const state = getGameState();
  
  hud.innerHTML = `
    <div class="hud-left">
      <span class="hud-item">Day ${state.currentDay}</span>
      <span class="hud-item">Distance: ${state.distanceTraveled}km</span>
      <span class="hud-item">Gold: ${state.gold}</span>
    </div>
    <div class="hud-center">
      <span class="hud-region">${state.currentRegion}</span>
    </div>
    <div class="hud-right">
      <span class="hud-item">Travelers: ${state.caravan.travelers.length}/${state.caravan.maxTravelers}</span>
      <span class="hud-item">Food: ${state.food} days</span>
      <span class="hud-item">Morale: ${state.caravan.morale}%</span>
    </div>
  `;
}
```

**Dialog Box System**:
```javascript
function showDialog(title, description, choices) {
  const dialogBox = document.getElementById('dialog-box');
  const choiceMenu = document.getElementById('choice-menu');
  
  // Display dialog with animation
  dialogBox.innerHTML = `
    <div class="dialog-header">
      <h2>${title}</h2>
    </div>
    <div class="dialog-content">
      <p>${description}</p>
    </div>
  `;
  
  // Create choice buttons
  choiceMenu.innerHTML = choices.map((choice, index) => `
    <button class="choice-btn" data-index="${index}">
      ${choice.text}
      ${choice.requirements ? `<span class="requirements">${formatRequirements(choice.requirements)}</span>` : ''}
    </button>
  `).join('');
  
  // Add event listeners
  attachChoiceListeners(choices);
}

function hideDialog() { }
function showResultDialog(message) { }
```

**Menu Screens**:
```javascript
// Caravan menu
function showCaravanMenu() { }
function renderWagonsList() { }
function renderTravelersList() { }

// Inventory menu
function showInventoryMenu() { }
function renderInventoryGrid() { }
function showItemDetails(item) { }

// Traveler details
function showTravelerDetails(traveler) { }
function renderTravelerStats(traveler) { }
function renderEquipment(traveler) { }

// Map/Progress screen
function showMapScreen() { }
function renderJourneyProgress() { }
function showRegionInfo() { }

// Settings menu
function showSettingsMenu() { }
function applySettings() { }
```

**UI Utilities**:
```javascript
function showNotification(message, type) { }
function showLoadingScreen() { }
function hideLoadingScreen() { }
function showConfirmDialog(message, onConfirm) { }
function showTooltip(element, content) { }
function updateProgressBar(element, value, max) { }
```

**Deliverables**:
- Complete HUD system
- Dialog box with animations
- All menu screens
- Notification system
- Loading screens
- Interactive tooltips
- Smooth transitions

---

### Step 2.8: Save System (`save.js`)
**Time Estimate**: 3-4 hours

Implement save/load functionality:

**Save System**:
```javascript
// Save slots
const SAVE_SLOTS = 3;

// Save game
function saveGame(slot = null) {
  const state = getGameState();
  const saveData = {
    version: state.version,
    timestamp: Date.now(),
    data: state
  };
  
  const slotKey = slot !== null ? `save_slot_${slot}` : 'autosave';
  
  try {
    localStorage.setItem(slotKey, JSON.stringify(saveData));
    showNotification('Game saved!', 'success');
    return true;
  } catch (error) {
    console.error('Save failed:', error);
    showNotification('Failed to save game', 'error');
    return false;
  }
}

// Load game
function loadGame(slot) {
  const slotKey = `save_slot_${slot}`;
  const saveData = localStorage.getItem(slotKey);
  
  if (!saveData) {
    showNotification('No save data found', 'warning');
    return false;
  }
  
  try {
    const parsed = JSON.parse(saveData);
    applyGameState(parsed.data);
    showNotification('Game loaded!', 'success');
    return true;
  } catch (error) {
    console.error('Load failed:', error);
    showNotification('Failed to load game', 'error');
    return false;
  }
}

// List saves
function listSaves() {
  const saves = [];
  for (let i = 1; i <= SAVE_SLOTS; i++) {
    const saveData = localStorage.getItem(`save_slot_${i}`);
    if (saveData) {
      const parsed = JSON.parse(saveData);
      saves.push({
        slot: i,
        timestamp: parsed.timestamp,
        day: parsed.data.currentDay,
        gold: parsed.data.gold,
        region: parsed.data.currentRegion
      });
    } else {
      saves.push({ slot: i, empty: true });
    }
  }
  return saves;
}

// Delete save
function deleteSave(slot) { }

// Auto-save
function enableAutoSave() {
  if (GameState.settings.autoSave) {
    // Auto-save after each day
    window.addEventListener('dayAdvanced', () => {
      saveGame('auto');
    });
  }
}

// Export/Import (optional)
function exportSave() { }
function importSave(saveString) { }
```

**Deliverables**:
- LocalStorage-based save system
- Multiple save slots
- Auto-save functionality
- Save slot management UI
- Error handling

---

### Step 2.9: Utility Functions (`utils.js`)
**Time Estimate**: 2-3 hours

Create helper utilities:

```javascript
// ID generation
function generateId() {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Random number utilities
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function weightedRandomChoice(items, weightKey = 'weight') {
  const totalWeight = items.reduce((sum, item) => sum + (item[weightKey] || 1), 0);
  let random = Math.random() * totalWeight;
  
  for (const item of items) {
    random -= (item[weightKey] || 1);
    if (random <= 0) return item;
  }
  return items[items.length - 1];
}

// Format utilities
function formatNumber(num) {
  return num.toLocaleString();
}

function formatGold(amount) {
  return `${formatNumber(amount)} gold`;
}

function formatDistance(km) {
  return `${formatNumber(km)}km`;
}

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleDateString();
}

function formatTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString();
}

// String utilities
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function pluralize(word, count) {
  return count === 1 ? word : `${word}s`;
}

function truncate(str, maxLength) {
  return str.length > maxLength ? str.substring(0, maxLength) + '...' : str;
}

// Array utilities
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function groupBy(array, key) {
  return array.reduce((result, item) => {
    const group = item[key];
    if (!result[group]) result[group] = [];
    result[group].push(item);
    return result;
  }, {});
}

// Validation utilities
function isValidNumber(value) {
  return typeof value === 'number' && !isNaN(value) && isFinite(value);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function sanitizeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Storage utilities
function isLocalStorageAvailable() {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
}

// Event emitter
class EventEmitter {
  constructor() {
    this.events = {};
  }
  
  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }
  
  off(event, callback) {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter(cb => cb !== callback);
  }
  
  emit(event, data) {
    if (!this.events[event]) return;
    this.events[event].forEach(callback => callback(data));
  }
}

// Debounce and throttle
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}
```

**Deliverables**:
- Comprehensive utility library
- Random selection functions
- Formatting helpers
- Validation functions
- Event system
- Performance utilities

---

### Step 2.10: Main Application Entry (`main.js`)
**Time Estimate**: 2-3 hours

Tie everything together:

```javascript
// Import all modules (if using ES6 modules)
// Initialize game on page load

document.addEventListener('DOMContentLoaded', async () => {
  try {
    // Show loading screen
    showLoadingScreen();
    
    // Load game data
    await loadGameData();
    
    // Check for existing saves
    const saves = listSaves();
    
    // Initialize UI
    initializeUI();
    
    // Show title screen
    showTitleScreen();
    
    // Hide loading screen
    hideLoadingScreen();
    
  } catch (error) {
    console.error('Failed to initialize game:', error);
    showError('Failed to load game. Please refresh the page.');
  }
});

// Game data loading
async function loadGameData() {
  const dataFiles = [
    'data/travelers.json',
    'data/encounters.json',
    'data/items.json',
    'data/wagons.json',
    'data/regions.json'
  ];
  
  const promises = dataFiles.map(file => 
    fetch(file).then(res => res.json())
  );
  
  const [travelers, encounters, items, wagons, regions] = await Promise.all(promises);
  
  // Store in global data object
  window.GameData = {
    travelers,
    encounters,
    items,
    wagons,
    regions
  };
}

// UI initialization
function initializeUI() {
  // Set up event listeners
  setupNavigationListeners();
  setupMenuListeners();
  setupKeyboardShortcuts();
  
  // Initialize tooltips
  initializeTooltips();
  
  // Check accessibility preferences
  applyAccessibilitySettings();
}

// Title screen
function showTitleScreen() {
  const titleScreen = document.getElementById('title-screen');
  titleScreen.innerHTML = `
    <div class="title-content">
      <h1 class="game-title">Caravan Journey</h1>
      <p class="game-subtitle">A Cozy Trading Adventure</p>
      
      <div class="title-menu">
        <button id="new-game-btn" class="title-btn primary">New Journey</button>
        <button id="load-game-btn" class="title-btn">Continue Journey</button>
        <button id="settings-btn" class="title-btn">Settings</button>
        <button id="credits-btn" class="title-btn">Credits</button>
      </div>
    </div>
  `;
  
  // Show with animation
  titleScreen.classList.add('active', 'fade-in');
  
  // Attach event listeners
  document.getElementById('new-game-btn').addEventListener('click', startNewGame);
  document.getElementById('load-game-btn').addEventListener('click', showLoadMenu);
  document.getElementById('settings-btn').addEventListener('click', showSettingsMenu);
  document.getElementById('credits-btn').addEventListener('click', showCredits);
}

// Start new game
function startNewGame() {
  initNewGame();
  showGameIntro();
}

// Game intro/tutorial
function showGameIntro() {
  // Transition to game view
  const titleScreen = document.getElementById('title-screen');
  const gameView = document.getElementById('game-view');
  
  titleScreen.classList.remove('active');
  gameView.classList.add('active');
  
  // Show intro narrative
  const intro = {
    title: 'The Journey Begins',
    description: `
      You stand at the western edge of the continent, 
      your newly acquired wagon behind you. The road ahead 
      is long, but filled with opportunity and adventure.
      
      Your goal: reach the eastern shores, building your 
      caravan and fortune along the way.
    `,
    choices: [
      {
        text: 'Begin the journey',
        outcomes: {
          success: {
            message: 'Your adventure begins...',
            effects: { startGame: true }
          }
        }
      }
    ]
  };
  
  presentEncounter(intro);
}

// Keyboard shortcuts
function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    // ESC - Open/close menu
    if (e.key === 'Escape') {
      toggleMainMenu();
    }
    
    // C - Caravan menu
    if (e.key === 'c' && !e.ctrlKey) {
      showCaravanMenu();
    }
    
    // I - Inventory menu
    if (e.key === 'i' && !e.ctrlKey) {
      showInventoryMenu();
    }
    
    // M - Map menu
    if (e.key === 'm' && !e.ctrlKey) {
      showMapScreen();
    }
    
    // S - Save game (Ctrl+S)
    if (e.key === 's' && e.ctrlKey) {
      e.preventDefault();
      quickSave();
    }
    
    // Number keys for quick choice selection (1-9)
    if (e.key >= '1' && e.key <= '9') {
      const index = parseInt(e.key) - 1;
      selectChoiceByIndex(index);
    }
  });
}
```

**Deliverables**:
- Application entry point
- Data loading system
- Title screen functionality
- Keyboard shortcuts
- Game initialization flow

---

## Phase 3: Content Creation

### Step 3.1: Initial Encounter Content (`data/encounters.json`)
**Time Estimate**: 6-8 hours

Create 20-30 initial encounters:

**Example Encounter**:
```json
{
  "encounters": [
    {
      "id": "scholar_road_01",
      "type": "social",
      "title": "Lone Scholar",
      "description": "A young scholar stands by the roadside, waving at your caravan. Their robes are dusty and their pack looks heavy. 'Greetings, travelers! I seek passage to the Eastern Archives. I can pay... or offer my services as a scribe and translator.'",
      "region": "western-valleys",
      "weight": 2,
      "choices": [
        {
          "text": "Invite them to join (requires 1 wagon space)",
          "requirements": { "slots": 1 },
          "outcomes": {
            "success": {
              "message": "The scholar smiles gratefully and climbs aboard. 'You won't regret this! I'm Elena, and I promise to earn my keep.'",
              "effects": {
                "addTraveler": {
                  "type": "scholar",
                  "name": "Elena",
                  "story": "A bright young researcher seeking ancient knowledge"
                },
                "reputation": 5
              }
            },
            "failure": {
              "message": "You don't have room in your caravan right now.",
              "effects": {}
            }
          }
        },
        {
          "text": "Offer paid passage (gain 50 gold)",
          "requirements": {},
          "outcomes": {
            "success": {
              "message": "Elena hands you a small pouch of coins. 'Fair enough. I'll walk alongside until we reach the next town.'",
              "effects": {
                "gold": 50,
                "reputation": 2
              }
            }
          }
        },
        {
          "text": "Ask about their knowledge",
          "requirements": {},
          "outcomes": {
            "success": {
              "message": "Elena shares fascinating tales of ancient ruins and lost civilizations. You learn something valuable about the road ahead.",
              "effects": {
                "reputation": 1,
                "storyFlag": "met_elena"
              }
            }
          }
        },
        {
          "text": "Politely decline and continue",
          "requirements": {},
          "outcomes": {
            "success": {
              "message": "Elena nods understandingly. 'Safe travels, friends.' They continue their journey alone.",
              "effects": {}
            }
          }
        }
      ],
      "onceOnly": true
    }
  ]
}
```

**Encounter Categories to Create**:
- Social encounters (10+)
- Environmental challenges (5+)
- Trading opportunities (5+)
- Random discoveries (5+)
- Minor dangers (5+)

**Deliverables**:
- JSON file with 20-30 encounters
- Balanced mix of encounter types
- Multiple choice variations
- Clear consequences

---

### Step 3.2: Traveler Templates (`data/travelers.json`)
**Time Estimate**: 3-4 hours

Create traveler type definitions:

```json
{
  "travelerTypes": {
    "merchant": {
      "names": ["Marcus", "Lydia", "Faruk", "Mei"],
      "descriptions": [
        "A shrewd trader with an eye for value",
        "An experienced merchant from the capital",
        "A friendly shopkeeper seeking new markets"
      ],
      "skills": {
        "primary": "trading",
        "secondary": ["appraisal", "negotiation"]
      },
      "bonuses": {
        "tradePriceModifier": 0.1,
        "appraisalAccuracy": 0.9
      },
      "startingEquipment": {
        "weapon": "merchant_dagger",
        "armor": "leather_vest",
        "accessory": "coin_purse"
      },
      "personalityTraits": ["shrewd", "friendly", "opportunistic"],
      "storyHooks": [
        "Seeking rare goods from the east",
        "Escaping debt in their hometown",
        "Building a trading empire"
      ]
    },
    "guard": {
      "names": ["Roland", "Katrin", "Darius", "Yuki"],
      "descriptions": [
        "A veteran soldier seeking honest work",
        "A disciplined warrior with a code of honor",
        "A former city guard looking for adventure"
      ],
      "skills": {
        "primary": "combat",
        "secondary": ["intimidation", "tactics"]
      },
      "bonuses": {
        "combatPower": 1.5,
        "defenseBonus": 0.2
      },
      "startingEquipment": {
        "weapon": "iron_sword",
        "armor": "chain_mail",
        "accessory": "guard_badge"
      },
      "personalityTraits": ["loyal", "brave", "protective"],
      "storyHooks": [
        "Seeking redemption for a past failure",
        "Protecting someone in the caravan",
        "Running from their past"
      ]
    }
    // ... more traveler types
  }
}
```

**Traveler Types to Create**:
- Merchant (trading specialist)
- Guard (combat specialist)
- Healer (support specialist)
- Scout (exploration specialist)
- Cook (morale specialist)
- Craftsman (crafting specialist)
- Entertainer (morale specialist)
- Scholar (knowledge specialist)
- Beast Handler (travel specialist)
- Diplomat (negotiation specialist)

**Deliverables**:
- Complete traveler templates
- Unique names and descriptions
- Balanced skill sets
- Story hooks for each type

---

### Step 3.3: Item Database (`data/items.json`)
**Time Estimate**: 4-5 hours

Create comprehensive item list:

```json
{
  "weapons": [
    {
      "id": "iron_sword",
      "name": "Iron Sword",
      "category": "weapon",
      "rarity": "common",
      "value": 50,
      "weight": 3,
      "description": "A reliable weapon for any warrior",
      "properties": {
        "damage": 10,
        "durability": 100,
        "attackSpeed": "medium"
      },
      "requirements": {
        "level": 1
      }
    }
  ],
  "armor": [
    {
      "id": "leather_vest",
      "name": "Leather Vest",
      "category": "armor",
      "slot": "chest",
      "rarity": "common",
      "value": 30,
      "weight": 2,
      "description": "Simple but effective protection",
      "properties": {
        "defense": 5,
        "durability": 100
      }
    }
  ],
  "tradeGoods": [
    {
      "id": "spices",
      "name": "Exotic Spices",
      "category": "trade",
      "rarity": "uncommon",
      "value": 100,
      "weight": 1,
      "stackable": true,
      "description": "Fragrant spices from the southern lands",
      "properties": {
        "perishable": false,
        "regionalValue": {
          "western-valleys": 0.8,
          "eastern-highlands": 1.5
        }
      }
    }
  ],
  "consumables": [
    {
      "id": "health_potion",
      "name": "Health Potion",
      "category": "consumable",
      "rarity": "common",
      "value": 25,
      "weight": 0.5,
      "stackable": true,
      "description": "Restores health when consumed",
      "properties": {
        "healAmount": 50,
        "instant": true
      }
    }
  ]
}
```

**Item Categories to Create**:
- Weapons (10+ items)
- Armor (15+ items)
- Magical items (5+ items)
- Trade goods (20+ items)
- Consumables (10+ items)

**Deliverables**:
- Comprehensive item database
- Balanced values and stats
- Regional trading variations
- Rarity tiers

---

### Step 3.4: Wagon Definitions (`data/wagons.json`)
**Time Estimate**: 2 hours

```json
{
  "wagonTypes": [
    {
      "id": "basic",
      "name": "Basic Wagon",
      "description": "Simple but reliable transportation",
      "slots": 2,
      "storage": 100,
      "cost": 0,
      "maintenanceCost": 1,
      "bonuses": {}
    },
    {
      "id": "living",
      "name": "Living Wagon",
      "description": "Comfortable housing on wheels",
      "slots": 3,
      "storage": 80,
      "cost": 500,
      "maintenanceCost": 3,
      "bonuses": {
        "morale": 10,
        "restQuality": 1.2
      }
    },
    {
      "id": "merchant",
      "name": "Merchant Wagon",
      "description": "Built for commerce and trade",
      "slots": 2,
      "storage": 150,
      "cost": 600,
      "maintenanceCost": 4,
      "bonuses": {
        "tradeBonus": 0.1,
        "storage": 50
      }
    }
  ]
}
```

**Deliverables**:
- All 8 wagon types defined
- Balanced costs and benefits
- Clear differentiation

---

### Step 3.5: Regional Data (`data/regions.json`)
**Time Estimate**: 3-4 hours

```json
{
  "regions": [
    {
      "id": "western-valleys",
      "name": "Western Valleys",
      "description": "Rolling farmlands and peaceful villages",
      "distanceRange": [0, 200],
      "difficulty": "easy",
      "climate": "temperate",
      "settlements": ["Starting Town", "Millbrook", "Riverside"],
      "features": [
        "Fertile farmland",
        "Friendly locals",
        "Safe roads"
      ],
      "encounterWeights": {
        "social": 0.4,
        "environmental": 0.3,
        "danger": 0.1,
        "opportunity": 0.2
      },
      "tradeGoods": {
        "abundant": ["food", "textiles"],
        "scarce": ["metals", "luxuries"]
      },
      "backgroundImage": "western-valleys.jpg",
      "musicTheme": "peaceful"
    }
  ]
}
```

**Regions to Define**:
1. Western Valleys (easy, starter)
2. Merchant Cities (moderate, trading)
3. Great Forest (moderate, nature)
4. Mountain Pass (challenging, harsh)
5. Central Plains (easy, open)
6. Desert Wastes (challenging, survival)
7. Eastern Highlands (moderate, mystical)
8. Coastal Shores (easy, destination)

**Deliverables**:
- All 8 regions defined
- Unique characteristics
- Encounter distributions
- Trading economies

---

## Phase 4: Polish & Enhancement

### Step 4.1: Visual Polish
**Time Estimate**: 4-6 hours

**Tasks**:
- Refine all CSS animations
- Add particle effects (optional)
- Polish button hover states
- Create transition effects between screens
- Add loading animations
- Implement smooth scrolling
- Create custom cursors (optional)
- Add visual feedback for all interactions

**Deliverables**:
- Polished visual experience
- Smooth transitions throughout
- Consistent animation timing
- Professional appearance

---

### Step 4.2: Accessibility Improvements
**Time Estimate**: 3-4 hours

**Tasks**:
- Add ARIA labels to all interactive elements
- Implement keyboard navigation for all menus
- Add focus indicators
- Create high contrast mode
- Implement text size adjustment
- Add screen reader announcements
- Test with accessibility tools
- Create accessibility settings menu

**Deliverables**:
- WCAG 2.1 AA compliance
- Full keyboard navigation
- Screen reader support
- Customizable accessibility options

---

### Step 4.3: Tutorial System
**Time Estimate**: 3-4 hours

**Tasks**:
- Create interactive tutorial
- Add tooltips for first-time actions
- Implement hint system
- Create help menu with game guide
- Add contextual tips
- Make tutorial skippable
- Save tutorial progress

**Deliverables**:
- Complete tutorial flow
- Comprehensive help system
- Unobtrusive hints
- Player-friendly onboarding

---

### Step 4.4: Sound Integration (Optional)
**Time Estimate**: 4-6 hours

**Tasks**:
- Add background music player
- Implement sound effect system
- Create volume controls
- Add mute functionality
- Source or create cozy music tracks
- Add UI interaction sounds
- Implement audio fading

**Deliverables**:
- Background music system
- Sound effects
- Volume controls
- Audio settings

---

### Step 4.5: Performance Optimization
**Time Estimate**: 2-3 hours

**Tasks**:
- Optimize JavaScript execution
- Minimize DOM manipulations
- Implement lazy loading for images
- Add resource caching
- Optimize CSS animations
- Test on various devices
- Profile and fix bottlenecks

**Deliverables**:
- Smooth 60fps performance
- Fast load times
- Efficient resource usage
- Mobile-friendly performance

---

### Step 4.6: Testing & Bug Fixing
**Time Estimate**: 6-8 hours

**Test Areas**:
- Save/load functionality
- All encounters and choices
- Combat resolution
- Trading system
- Inventory management
- Traveler recruitment
- Wagon building
- Resource calculations
- Edge cases
- Mobile responsiveness
- Browser compatibility

**Deliverables**:
- Bug-free core gameplay
- Stable save system
- Consistent behavior
- Cross-browser compatibility

---

### Step 4.7: Content Expansion
**Time Estimate**: 8-12 hours

**Tasks**:
- Add 30+ more encounters
- Create special story events
- Add seasonal encounters
- Create character backstories
- Write ending scenarios
- Add achievement system
- Create random events
- Add weather system

**Deliverables**:
- 50+ total encounters
- Rich story content
- Multiple endings
- Replayability features

---

## Phase 5: Deployment & Documentation

### Step 5.1: Create README.md
**Time Estimate**: 1-2 hours

**Content to Include**:
- Game description
- How to play
- Installation instructions
- Controls guide
- Credits
- License information
- Known issues
- Future plans

**Deliverables**:
- Complete README.md
- Clear documentation
- Installation guide

---

### Step 5.2: Deployment Preparation
**Time Estimate**: 2-3 hours

**Tasks**:
- Minify JavaScript (optional)
- Minify CSS (optional)
- Optimize images
- Create favicon
- Set up proper meta tags
- Configure for GitHub Pages or similar
- Test deployed version
- Set up analytics (optional)

**Deliverables**:
- Production-ready build
- Optimized assets
- Deployment configuration

---

### Step 5.3: User Guide
**Time Estimate**: 2-3 hours

**Create In-Game Guide**:
- Getting started section
- Game mechanics explanation
- Tips and strategies
- FAQ section
- Walkthrough hints

**Deliverables**:
- Comprehensive user guide
- Accessible help system
- Strategy tips

---

## Development Timeline Summary

### MVP (Phases 1-2)
**Total Estimate**: 40-55 hours
- Week 1-2: Foundation and core systems
- Playable prototype with basic features

### Content & Polish (Phases 3-4)
**Total Estimate**: 45-60 hours
- Week 3-5: Content creation and polish
- Feature-complete game

### Deployment (Phase 5)
**Total Estimate**: 5-8 hours
- Week 6: Final testing and deployment
- Production release

**Total Project Estimate**: 90-123 hours

---

## Priority Features for MVP

### Must Have (Phase 1-2)
- [x] Basic game structure
- [x] Game state management
- [x] Encounter system
- [x] Caravan management
- [x] Simple trading
- [x] Save/load
- [x] Basic UI
- [x] 10-15 encounters

### Should Have (Phase 3)
- [ ] Combat system
- [ ] Full trading system
- [ ] Inventory management
- [ ] 30+ encounters
- [ ] All traveler types
- [ ] Visual polish

### Nice to Have (Phase 4)
- [ ] Sound effects
- [ ] Background music
- [ ] Advanced animations
- [ ] Achievement system
- [ ] Multiple endings
- [ ] Weather system

### Future Enhancements
- [ ] Multiplayer features
- [ ] Cloud saves
- [ ] Mobile app version
- [ ] Additional regions
- [ ] Mod support
- [ ] Community features

---

## Technical Best Practices

### Code Organization
- Use ES6+ features (const, let, arrow functions)
- Comment complex logic
- Use meaningful variable names
- Keep functions small and focused
- Follow DRY principle
- Implement error handling

### Performance
- Use event delegation where appropriate
- Minimize DOM queries
- Cache frequently used elements
- Use requestAnimationFrame for animations
- Implement debouncing for frequent events

### Maintainability
- Separate concerns (data, logic, UI)
- Use consistent naming conventions
- Document public APIs
- Version control with Git
- Regular commits with clear messages

### Testing Strategy
- Test on multiple browsers
- Test on mobile devices
- Test save/load extensively
- Test all user paths
- Test edge cases

---

## Success Criteria

### Functionality
- ✓ Game loads without errors
- ✓ All core systems work correctly
- ✓ Saves persist properly
- ✓ Responsive on all devices
- ✓ Accessible to all users

### User Experience
- ✓ Intuitive controls
- ✓ Clear feedback on actions
- ✓ Cozy, inviting atmosphere
- ✓ Engaging gameplay loop
- ✓ Satisfying progression

### Polish
- ✓ Smooth animations
- ✓ Consistent styling
- ✓ No visual glitches
- ✓ Professional appearance
- ✓ Attention to detail

---

## Conclusion

This plan provides a comprehensive roadmap for creating Caravan Journey as a web-based game using vanilla HTML, CSS, and JavaScript. The iterative approach allows for building a solid MVP first, then expanding with content and polish. The modular structure makes the code maintainable and extensible for future enhancements.

Key strengths of this approach:
- **No framework dependencies** - Pure HTML/CSS/JS
- **Modular architecture** - Easy to maintain and extend
- **Progressive enhancement** - Works on all modern browsers
- **Mobile-friendly** - Responsive design from the start
- **Cozy aesthetic** - Warm, inviting visual design
- **Accessible** - WCAG compliant and keyboard navigable
- **Extensible** - Easy to add new content and features

The estimated timeline of 90-123 hours can be adjusted based on scope and available time. Focus on completing the MVP first (Phases 1-2) before moving to content and polish phases.
