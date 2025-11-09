// ============================================
// CARAVAN JOURNEY - MAIN ENTRY POINT
// Application initialization and setup
// ============================================

// ============================================
// APPLICATION INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', async () => {
  console.log('Game initializing...');
  
  try {
    // Show loading screen
    const loadingScreen = document.getElementById('loading-screen');
    const titleScreen = document.getElementById('title-screen');
    
    if (loadingScreen) {
      loadingScreen.classList.add('active');
    }
    
    // Load game data
    await loadGameData();
    console.log('Game data loaded');
    
    // Initialize UI
    initializeUI();
    console.log('UI initialized');
    
    // Show title screen after brief delay
    setTimeout(() => {
      if (loadingScreen) {
        loadingScreen.classList.remove('active');
      }
      if (titleScreen) {
        titleScreen.classList.add('active');
      }
      console.log('Title screen shown');
    }, 500);
    
  } catch (error) {
    console.error('Failed to initialize game:', error);
    alert('Failed to load game: ' + error.message + '. Please check the console for details.');
  }
});

// ============================================
// GAME DATA LOADING
// ============================================

async function loadGameData() {
  // Initialize GameData object
  window.GameData = {
    encounters: [],
    travelers: [],
    items: [],
    wagons: [],
    regions: []
  };
  
  // Try to load data files
  try {
    const responses = await Promise.all([
      fetch('data/encounters.json').catch(() => null),
      fetch('data/travelers.json').catch(() => null),
      fetch('data/items.json').catch(() => null),
      fetch('data/wagons.json').catch(() => null),
      fetch('data/regions.json').catch(() => null)
    ]);
    
    if (responses[0]) window.GameData.encounters = await responses[0].json();
    if (responses[1]) window.GameData.travelers = await responses[1].json();
    if (responses[2]) window.GameData.items = await responses[2].json();
    if (responses[3]) window.GameData.wagons = await responses[3].json();
    if (responses[4]) window.GameData.regions = await responses[4].json();
    
  } catch (error) {
    console.warn('Some game data files could not be loaded:', error);
    // Game can still run with default data
  }
}

// ============================================
// UI INITIALIZATION
// ============================================

function initializeUI() {
  // Set up title screen buttons
  document.getElementById('new-game-btn')?.addEventListener('click', startNewGame);
  document.getElementById('load-game-btn')?.addEventListener('click', showLoadMenu);
  document.getElementById('settings-btn')?.addEventListener('click', () => showMenu('settings-menu'));
  document.getElementById('credits-btn')?.addEventListener('click', showCredits);
  
  // Set up quick menu buttons
  document.getElementById('caravan-btn')?.addEventListener('click', () => showMenu('caravan-menu'));
  document.getElementById('inventory-btn')?.addEventListener('click', () => showMenu('inventory-menu'));
  document.getElementById('map-btn')?.addEventListener('click', () => showMenu('map-menu'));
  document.getElementById('rest-btn')?.addEventListener('click', handleRest);
  document.getElementById('menu-btn')?.addEventListener('click', showGameMenu);
  
  // Set up close buttons for menus
  document.querySelectorAll('.close-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const menuId = e.target.dataset.close;
      if (menuId) hideMenu(menuId);
    });
  });
  
  // Set up overlay click to close menus
  document.getElementById('overlay')?.addEventListener('click', hideAllMenus);
  
  // Set up tab navigation
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tabName = e.target.dataset.tab;
      switchTab(tabName);
    });
  });
  
  // Set up keyboard shortcuts
  setupKeyboardShortcuts();
  
  // Set up settings
  document.getElementById('save-settings-btn')?.addEventListener('click', saveSettings);
}

// ============================================
// GAME START
// ============================================

function startNewGame() {
  // Initialize new game state
  initNewGame();
  
  // Show game view
  showScreen('game-view');
  
  // Update HUD
  updateHUD();
  
  // Show intro
  showGameIntro();
}

function showGameIntro() {
  const intro = {
    id: 'intro',
    title: 'The Journey Begins',
    description: `You stand at the western edge of the continent, your newly acquired wagon behind you. The road ahead is long and filled with both danger and opportunity.

Your goal: reach the eastern shores, building your caravan and fortune along the way. The journey will be challenging, but the rewards will be great.

Are you ready to begin?`,
    choices: [
      {
        text: 'Begin the journey',
        outcomes: {
          success: {
            message: 'Your adventure begins...',
            effects: {}
          }
        }
      }
    ]
  };
  
  presentEncounter(intro);
}

// ============================================
// GAME MENU
// ============================================

function showGameMenu() {
  const menuChoices = [
    { text: 'Save Game', action: showSaveMenu },
    { text: 'Settings', action: () => showMenu('settings-menu') },
    { text: 'Return to Title', action: confirmReturnToTitle }
  ];
  
  // Create menu dialog
  const choicesHtml = menuChoices.map((choice, index) => 
    `<button class="choice-btn" data-action="${index}">${choice.text}</button>`
  ).join('');
  
  const menuDialog = {
    title: 'Game Menu',
    description: 'What would you like to do?',
    choices: menuChoices.map(c => ({
      text: c.text,
      outcomes: { success: { message: '', effects: {} } }
    }))
  };
  
  // Custom handling for menu
  showDialog(menuDialog.title, menuDialog.description, menuDialog.choices);
  
  // Override choice buttons with custom actions
  const choiceButtons = document.querySelectorAll('.choice-btn');
  choiceButtons.forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      hideAllMenus();
      menuChoices[index].action();
    });
  });
}

function confirmReturnToTitle() {
  if (confirm('Return to title screen? Unsaved progress will be lost.')) {
    returnToTitleScreen();
  }
}

// ============================================
// REST SYSTEM
// ============================================

function handleRest() {
  showDialog(
    'Rest',
    'Your caravan sets up camp for the night. Resting will restore health and morale, but will consume food and advance time.',
    [
      {
        text: 'Rest (costs 5 food)',
        requirements: { food: 5 },
        outcomes: {
          success: {
            message: 'Your caravan rests well. Health and morale restored!',
            effects: {
              food: -5,
              morale: 20
            }
          }
        }
      },
      {
        text: 'Cancel',
        outcomes: {
          success: {
            message: 'You decide to keep moving.',
            effects: {}
          }
        }
      }
    ]
  );
}

// ============================================
// TAB NAVIGATION
// ============================================

function switchTab(tabName) {
  // Remove active class from all tabs
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
  
  // Add active class to selected tab
  document.querySelector(`[data-tab="${tabName}"]`)?.classList.add('active');
  document.getElementById(`${tabName}-tab`)?.classList.add('active');
}

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    // Don't trigger shortcuts if typing in input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
      return;
    }
    
    // ESC - Close menus or open menu
    if (e.key === 'Escape') {
      const activeMenus = document.querySelectorAll('.menu-panel.active');
      if (activeMenus.length > 0) {
        hideAllMenus();
      } else {
        showGameMenu();
      }
    }
    
    // C - Caravan menu
    if (e.key === 'c' || e.key === 'C') {
      showMenu('caravan-menu');
    }
    
    // I - Inventory menu
    if (e.key === 'i' || e.key === 'I') {
      showMenu('inventory-menu');
    }
    
    // M - Map menu
    if (e.key === 'm' || e.key === 'M') {
      showMenu('map-menu');
    }
    
    // R - Rest
    if (e.key === 'r' || e.key === 'R') {
      handleRest();
    }
    
    // S - Save (Ctrl+S or Cmd+S)
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      showSaveMenu();
    }
    
    // Number keys for choice selection (1-9)
    if (e.key >= '1' && e.key <= '9') {
      const index = parseInt(e.key) - 1;
      const choiceButtons = document.querySelectorAll('.choice-btn');
      if (choiceButtons[index] && !choiceButtons[index].disabled) {
        choiceButtons[index].click();
      }
    }
  });
}

// ============================================
// SETTINGS
// ============================================

function saveSettings() {
  const difficulty = document.getElementById('difficulty-select')?.value;
  const textSpeed = document.getElementById('text-speed-select')?.value;
  const autoSave = document.getElementById('autosave-toggle')?.checked;
  
  if (GameState.settings) {
    GameState.settings.difficulty = difficulty || 'balanced';
    GameState.settings.textSpeed = textSpeed || 'normal';
    GameState.settings.autoSave = autoSave !== false;
  }
  
  showNotification('Settings saved', 'success');
  hideMenu('settings-menu');
}

// ============================================
// CREDITS
// ============================================

function showCredits() {
  showDialog(
    'Credits',
    `Caravan Journey
    
A cozy trading adventure game.

Created with HTML, CSS, and JavaScript.

Thank you for playing!`,
    [{
      text: 'Back',
      outcomes: {
        success: {
          message: '',
          effects: {}
        }
      }
    }]
  );
}

// ============================================
// HANDLE SPECIAL EFFECTS
// ============================================

// Extend applyEffects to handle special cases
const originalApplyEffects = applyEffects;
applyEffects = function(effects) {
  // Handle combat resolution
  if (effects.resolveCombat) {
    resolveCombat(effects.resolveCombat);
    return;
  }
  
  // Handle flee attempt
  if (effects.attemptFlee) {
    attemptFlee();
    return;
  }
  
  // Handle healing travelers
  if (effects.healTravelers) {
    healAllTravelers(effects.healTravelers);
  }
  
  // Call original function
  originalApplyEffects(effects);
};

// ============================================
// ERROR HANDLING
// ============================================

window.addEventListener('error', (e) => {
  console.error('Game error:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
  console.error('Unhandled promise rejection:', e.reason);
});

console.log('Caravan Journey initialized!');
