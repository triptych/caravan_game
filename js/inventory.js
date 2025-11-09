// ============================================
// CARAVAN JOURNEY - INVENTORY MANAGEMENT
// Item and inventory systems
// ============================================

// ============================================
// ITEM CLASS
// ============================================

class Item {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.category = data.category;
    this.description = data.description;
    this.value = data.value;
    this.weight = data.weight || 1;
    this.rarity = data.rarity || 'common';
    this.properties = data.properties || {};
    this.stackable = data.stackable || false;
    this.quantity = data.quantity || 1;
  }
}

// ============================================
// INVENTORY MANAGEMENT
// ============================================

function addItem(itemData, quantity = 1) {
  const category = itemData.category;
  
  if (!GameState.inventory[category]) {
    GameState.inventory[category] = [];
  }
  
  // Check if stackable and already exists
  if (itemData.stackable) {
    const existing = GameState.inventory[category].find(i => i.id === itemData.id);
    if (existing) {
      existing.quantity += quantity;
      showNotification(`${itemData.name} x${quantity} added`, 'success');
      GameEvents.emit('itemAdded', { item: existing, quantity });
      return true;
    }
  }
  
  // Add new item
  const item = new Item({ ...itemData, quantity });
  GameState.inventory[category].push(item);
  
  showNotification(`${itemData.name} added to inventory`, 'success');
  GameEvents.emit('itemAdded', { item, quantity });
  return true;
}

function removeItem(itemId, category, quantity = 1) {
  if (!GameState.inventory[category]) return false;
  
  const itemIndex = GameState.inventory[category].findIndex(i => i.id === itemId);
  if (itemIndex === -1) return false;
  
  const item = GameState.inventory[category][itemIndex];
  
  if (item.stackable && item.quantity > quantity) {
    item.quantity -= quantity;
  } else {
    GameState.inventory[category].splice(itemIndex, 1);
  }
  
  GameEvents.emit('itemRemoved', { itemId, category, quantity });
  return true;
}

function getItem(itemId, category) {
  if (!GameState.inventory[category]) return null;
  return GameState.inventory[category].find(i => i.id === itemId);
}

function getItemsByCategory(category) {
  return GameState.inventory[category] || [];
}

function getAllItems() {
  const items = [];
  for (const category in GameState.inventory) {
    items.push(...GameState.inventory[category]);
  }
  return items;
}

function getTotalWeight() {
  let weight = 0;
  getAllItems().forEach(item => {
    weight += item.weight * (item.quantity || 1);
  });
  return weight;
}

function getTotalValue() {
  let value = 0;
  getAllItems().forEach(item => {
    value += item.value * (item.quantity || 1);
  });
  return value;
}

function hasSpace() {
  const currentWeight = getTotalWeight();
  const maxWeight = calculateTotalStorage();
  return currentWeight < maxWeight;
}

function equipItemToTraveler(travelerId, item) {
  const traveler = getTraveler(travelerId);
  if (!traveler) return false;
  
  const slot = item.category === 'weapons' ? 'weapon' : 
               item.category === 'armor' ? 'armor' : 'accessory';
  
  // Unequip current item if any
  const currentItem = traveler.equipment[slot];
  if (currentItem) {
    addItem(currentItem, 1);
  }
  
  // Equip new item
  traveler.equipItem(slot, item);
  removeItem(item.id, item.category, 1);
  
  showNotification(`${item.name} equipped to ${traveler.name}`, 'success');
  return true;
}

function unequipItemFromTraveler(travelerId, slot) {
  const traveler = getTraveler(travelerId);
  if (!traveler) return false;
  
  const item = traveler.unequipItem(slot);
  if (item) {
    addItem(item, 1);
    showNotification(`${item.name} unequipped`, 'info');
    return true;
  }
  
  return false;
}
