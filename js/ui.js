// ============================================
// CARAVAN JOURNEY - UI SYSTEM
// All UI interactions and displays
// ============================================

let currentEncounter = null;

// ============================================
// HUD UPDATE
// ============================================

function updateHUD() {
  // Day
  document.getElementById('day-display').textContent = `Day ${GameState.currentDay}`;
  
  // Distance
  document.getElementById('distance-display').textContent = `Distance: ${formatDistance(GameState.distanceTraveled)}`;
  
  // Gold
  document.getElementById('gold-display').textContent = `Gold: ${formatNumber(GameState.gold)}`;
  
  // Region
  const region = window.GameData?.regions?.find(r => r.id === GameState.currentRegion);
  document.getElementById('region-display').textContent = region?.name || GameState.currentRegion;
  
  // Travelers
  document.getElementById('travelers-display').textContent = 
    `Travelers: ${GameState.caravan.travelers.length}/${GameState.caravan.maxTravelers}`;
  
  // Food
  document.getElementById('food-display').textContent = `Food: ${GameState.food} days`;
  
  // Morale
  document.getElementById('morale-display').textContent = `Morale: ${GameState.caravan.morale}%`;
}

// ============================================
// DIALOG SYSTEM
// ============================================

function showDialog(title, description, choices) {
  const dialogBox = document.getElementById('dialog-box');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogText = document.getElementById('dialog-text');
  const choiceMenu = document.getElementById('choice-menu');
  
  dialogTitle.textContent = title;
  dialogText.textContent = description;
  
  // Clear existing choices
  removeAllChildren(choiceMenu);
  
  // Create choice buttons
  choices.forEach((choice, index) => {
    const button = createElement('button', 'choice-btn');
    button.textContent = choice.text;
    
    if (choice.requirements) {
      const reqSpan = createElement('span', 'requirements');
      reqSpan.textContent = formatRequirements(choice.requirements);
      button.appendChild(reqSpan);
      
      // Check if requirements are met
      if (!checkRequirements(choice.requirements)) {
        button.disabled = true;
      }
    }
    
    button.addEventListener('click', () => {
      makeChoice({ title, description, choices }, index);
    });
    
    choiceMenu.appendChild(button);
  });
  
  // Show the dialog box
  dialogBox.classList.add('active');
  
  // Store current encounter
  currentEncounter = { title, description, choices };
}

function hideDialog() {
  const dialogBox = document.getElementById('dialog-box');
  dialogBox.classList.remove('active');
  currentEncounter = null;
}

function formatRequirements(requirements) {
  const parts = [];
  if (requirements.gold) parts.push(`${requirements.gold} gold`);
  if (requirements.food) parts.push(`${requirements.food} food`);
  if (requirements.slots) parts.push(`${requirements.slots} wagon space`);
  return parts.length > 0 ? `Requires: ${parts.join(', ')}` : '';
}

// ============================================
// NOTIFICATIONS
// ============================================

function showNotification(message, type = 'info') {
  const container = document.getElementById('notification-container');
  const notification = createElement('div', `notification ${type}`);
  notification.textContent = message;
  
  container.appendChild(notification);
  
  // Auto-remove after 3 seconds
  setTimeout(() => {
    notification.classList.add('removing');
    setTimeout(() => {
      container.removeChild(notification);
    }, 300);
  }, 3000);
}

// ============================================
// MENU PANELS
// ============================================

function showMenu(menuId) {
  const menu = document.getElementById(menuId);
  const overlay = document.getElementById('overlay');
  
  if (menu) {
    // Hide any active dialog first (fixes overlapping issue)
    hideDialog();
    
    menu.classList.add('active');
    overlay.classList.add('active');
    
    // Load menu content
    if (menuId === 'caravan-menu') {
      renderCaravanMenu();
    } else if (menuId === 'inventory-menu') {
      renderInventoryMenu();
    } else if (menuId === 'map-menu') {
      renderMapMenu();
    }
  }
}

function hideMenu(menuId) {
  const menu = document.getElementById(menuId);
  const overlay = document.getElementById('overlay');
  
  if (menu) {
    menu.classList.remove('active');
    overlay.classList.remove('active');
  }
}

function hideAllMenus() {
  document.querySelectorAll('.menu-panel').forEach(menu => {
    menu.classList.remove('active');
  });
  hideDialog();
  document.getElementById('overlay').classList.remove('active');
}

// ============================================
// CARAVAN MENU
// ============================================

function renderCaravanMenu() {
  // Render wagons
  const wagonsList = document.getElementById('wagons-list');
  removeAllChildren(wagonsList);
  
  GameState.caravan.wagons.forEach(wagon => {
    const wagonData = window.GameData?.wagons?.find(w => w.id === wagon.type);
    const card = createElement('div', 'wagon-card');
    
    card.innerHTML = `
      <div class="wagon-name">${wagonData?.name || 'Wagon'}</div>
      <div class="wagon-description">${wagonData?.description || ''}</div>
      <div class="wagon-features">
        <span>Slots: ${wagon.slots}</span>
        <span>Condition: ${wagon.condition}%</span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${wagon.condition}%"></div>
      </div>
    `;
    
    wagonsList.appendChild(card);
  });
  
  // Render travelers
  renderTravelersList();
}

function renderTravelersList() {
  const travelersList = document.getElementById('travelers-list');
  removeAllChildren(travelersList);
  
  if (GameState.caravan.travelers.length === 0) {
    travelersList.innerHTML = '<p>No travelers yet. Recruit companions on your journey!</p>';
    return;
  }
  
  GameState.caravan.travelers.forEach(traveler => {
    const card = createElement('div', 'traveler-card');
    
    card.innerHTML = `
      <div class="traveler-header">
        <div class="traveler-info">
          <div class="traveler-name">${traveler.name}</div>
          <div class="traveler-type">${capitalize(traveler.type)}</div>
        </div>
      </div>
      <div class="traveler-stats">
        <div class="stat-item">
          <span class="stat-label">Level</span>
          <span class="stat-value">${traveler.level}</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">Health</span>
          <span class="stat-value">${traveler.health}/${traveler.maxHealth}</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">Morale</span>
          <span class="stat-value">${traveler.morale}%</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">Power</span>
          <span class="stat-value">${traveler.getCombatPower()}</span>
        </div>
      </div>
    `;
    
    travelersList.appendChild(card);
  });
}

// ============================================
// INVENTORY MENU
// ============================================

function renderInventoryMenu() {
  const inventoryGrid = document.getElementById('inventory-grid');
  removeAllChildren(inventoryGrid);
  
  const items = getAllItems();
  
  if (items.length === 0) {
    inventoryGrid.innerHTML = '<p class="text-center">Your inventory is empty.</p>';
    return;
  }
  
  items.forEach(item => {
    const itemCard = createElement('div', 'inventory-item');
    
    itemCard.innerHTML = `
      <div class="inventory-item-icon">📦</div>
      <div class="inventory-item-name">${item.name}</div>
      ${item.stackable ? `<div class="inventory-item-quantity">x${item.quantity}</div>` : ''}
      <div class="inventory-item-value">${item.value}g</div>
    `;
    
    inventoryGrid.appendChild(itemCard);
  });
  
  // Update stats
  document.getElementById('weight-display').textContent = 
    `Weight: ${getTotalWeight()}/${calculateTotalStorage()}`;
  document.getElementById('value-display').textContent = 
    `Total Value: ${formatGold(getTotalValue())}`;
}

// ============================================
// MAP MENU
// ============================================

function renderMapMenu() {
  const mapDisplay = document.getElementById('map-display');
  const regionInfo = document.getElementById('region-info');
  
  removeAllChildren(mapDisplay);
  removeAllChildren(regionInfo);
  
  const regions = window.GameData?.regions || [];
  
  regions.forEach(region => {
    const marker = createElement('div', 'region-marker');
    marker.textContent = region.name;
    
    if (region.id === GameState.currentRegion) {
      marker.classList.add('current');
    }
    
    if (!GameState.unlockedRegions.includes(region.id)) {
      marker.classList.add('locked');
    }
    
    mapDisplay.appendChild(marker);
  });
  
  // Show current region info
  const currentRegion = regions.find(r => r.id === GameState.currentRegion);
  if (currentRegion) {
    regionInfo.innerHTML = `
      <h3>${currentRegion.name}</h3>
      <p>${currentRegion.description}</p>
      <p><strong>Climate:</strong> ${currentRegion.climate}</p>
    `;
  }
}

// ============================================
// SCREEN TRANSITIONS
// ============================================

function showScreen(screenId) {
  // Hide all screens
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
    screen.style.display = 'none';
  });
  
  // Show the requested screen
  const screen = document.getElementById(screenId);
  if (screen) {
    screen.style.display = 'flex';
    screen.classList.add('active');
  }
}

function returnToTitleScreen() {
  hideAllMenus();
  showScreen('title-screen');
}
