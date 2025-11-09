// ============================================
// CARAVAN JOURNEY - CARAVAN MANAGEMENT
// Wagon and caravan systems
// ============================================

// ============================================
// WAGON MANAGEMENT
// ============================================

function addWagon(wagonType) {
  const wagonData = window.GameData?.wagons?.find(w => w.id === wagonType);
  if (!wagonData) {
    showNotification('Wagon type not found', 'error');
    return false;
  }
  
  // Check if can afford
  if (GameState.gold < wagonData.cost) {
    showNotification('Not enough gold!', 'warning');
    return false;
  }
  
  // Check materials
  if (wagonData.materials) {
    for (const [material, amount] of Object.entries(wagonData.materials)) {
      if ((GameState.materials[material] || 0) < amount) {
        showNotification(`Not enough ${material}!`, 'warning');
        return false;
      }
    }
  }
  
  // Deduct costs
  adjustGold(-wagonData.cost);
  if (wagonData.materials) {
    for (const [material, amount] of Object.entries(wagonData.materials)) {
      adjustMaterial(material, -amount);
    }
  }
  
  // Add wagon
  const newWagon = {
    id: generateId(),
    type: wagonType,
    slots: wagonData.slots,
    condition: 100,
    storage: wagonData.storage || 0
  };
  
  GameState.caravan.wagons.push(newWagon);
  GameState.caravan.maxTravelers += wagonData.slots;
  
  showNotification(`${wagonData.name} added to caravan!`, 'success');
  GameEvents.emit('wagonAdded', newWagon);
  updateHUD();
  return true;
}

function removeWagon(wagonId) {
  const wagonIndex = GameState.caravan.wagons.findIndex(w => w.id === wagonId);
  if (wagonIndex === -1) return false;
  
  // Can't remove last wagon
  if (GameState.caravan.wagons.length === 1) {
    showNotification('Cannot remove your last wagon!', 'warning');
    return false;
  }
  
  const wagon = GameState.caravan.wagons[wagonIndex];
  const wagonData = window.GameData?.wagons?.find(w => w.id === wagon.type);
  
  // Check if removing would make travelers homeless
  const newMaxTravelers = GameState.caravan.maxTravelers - (wagonData?.slots || 0);
  if (GameState.caravan.travelers.length > newMaxTravelers) {
    showNotification('Remove travelers first!', 'warning');
    return false;
  }
  
  GameState.caravan.wagons.splice(wagonIndex, 1);
  GameState.caravan.maxTravelers = newMaxTravelers;
  
  showNotification('Wagon removed', 'info');
  GameEvents.emit('wagonRemoved', wagonId);
  updateHUD();
  return true;
}

function repairWagon(wagonId, amount) {
  const wagon = GameState.caravan.wagons.find(w => w.id === wagonId);
  if (!wagon) return false;
  
  const repairCost = Math.ceil(amount / 10);
  if (GameState.gold < repairCost) {
    showNotification('Not enough gold for repairs!', 'warning');
    return false;
  }
  
  adjustGold(-repairCost);
  wagon.condition = Math.min(100, wagon.condition + amount);
  
  showNotification(`Wagon repaired to ${wagon.condition}%`, 'success');
  return true;
}

function getAvailableSlots() {
  return GameState.caravan.maxTravelers - GameState.caravan.travelers.length;
}

function calculateTotalStorage() {
  let total = 100; // Base storage
  GameState.caravan.wagons.forEach(wagon => {
    const wagonData = window.GameData?.wagons?.find(w => w.id === wagon.type);
    total += wagonData?.storage || 0;
  });
  return total;
}

function calculateMoraleBonus() {
  let bonus = 0;
  GameState.caravan.wagons.forEach(wagon => {
    const wagonData = window.GameData?.wagons?.find(w => w.id === wagon.type);
    if (wagonData?.bonuses?.morale) {
      bonus += wagonData.bonuses.morale;
    }
  });
  return bonus;
}

function calculateDailyFoodConsumption() {
  const baseCost = 1 + GameState.caravan.travelers.length;
  const modifier = getDifficultyModifier().foodConsumption;
  
  // Check for cook
  const hasCook = GameState.caravan.travelers.some(t => t.type === 'cook');
  const cookBonus = hasCook ? 0.8 : 1;
  
  return Math.ceil(baseCost * modifier * cookBonus);
}
