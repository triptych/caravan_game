// ============================================
// CARAVAN JOURNEY - TRADING SYSTEM
// Regional trading and economy
// ============================================

// ============================================
// PRICE CALCULATIONS
// ============================================

function getItemPrice(item, action = 'buy') {
  let basePrice = item.value;
  
  // Apply regional modifiers
  const region = window.GameData?.regions?.find(r => r.id === GameState.currentRegion);
  if (region?.tradeGoods) {
    const itemCategory = item.category;
    
    // Check if item is abundant (cheaper) or scarce (expensive) in this region
    if (region.tradeGoods.abundant?.includes(itemCategory)) {
      basePrice *= 0.7;
    } else if (region.tradeGoods.scarce?.includes(itemCategory)) {
      basePrice *= 1.5;
    }
  }
  
  // Apply merchant bonus if have merchant
  if (action === 'buy' && hasTravelerType('merchant')) {
    basePrice *= 0.9;
  } else if (action === 'sell' && hasTravelerType('merchant')) {
    basePrice *= 1.1;
  }
  
  // Buy vs sell prices
  if (action === 'sell') {
    basePrice *= 0.7; // Get 70% when selling
  }
  
  return Math.ceil(basePrice);
}

// ============================================
// TRADING ACTIONS
// ============================================

function buyItem(item, quantity = 1) {
  const totalCost = getItemPrice(item, 'buy') * quantity;
  
  if (GameState.gold < totalCost) {
    showNotification('Not enough gold!', 'warning');
    return false;
  }
  
  if (!hasSpace()) {
    showNotification('Not enough storage space!', 'warning');
    return false;
  }
  
  adjustGold(-totalCost);
  addItem(item, quantity);
  
  return true;
}

function sellItem(item, quantity = 1) {
  const totalValue = getItemPrice(item, 'sell') * quantity;
  
  if (!removeItem(item.id, item.category, quantity)) {
    showNotification('Item not found!', 'error');
    return false;
  }
  
  adjustGold(totalValue);
  showNotification(`Sold for ${totalValue} gold`, 'success');
  
  return true;
}

// ============================================
// TRADING POST
// ============================================

function openTradingPost() {
  // Generate available items for sale
  const availableItems = generateTradingStock();
  
  showTradingInterface(availableItems);
}

function generateTradingStock() {
  const allItems = window.GameData?.items || [];
  const stockSize = randomInt(5, 10);
  
  // Select random items
  const stock = [];
  for (let i = 0; i < stockSize; i++) {
    const item = randomChoice(allItems);
    if (item) {
      stock.push(deepClone(item));
    }
  }
  
  return stock;
}

function showTradingInterface(availableItems) {
  // This would be implemented in ui.js
  showNotification('Trading post opened', 'info');
}
