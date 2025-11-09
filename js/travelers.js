// ============================================
// CARAVAN JOURNEY - TRAVELER MANAGEMENT
// Traveler class and management
// ============================================

// ============================================
// TRAVELER CLASS
// ============================================

class Traveler {
  constructor(data) {
    this.id = generateId();
    this.name = data.name;
    this.type = data.type;
    this.level = 1;
    this.experience = 0;
    this.health = 100;
    this.maxHealth = 100;
    this.morale = 100;
    this.skills = data.skills || {};
    this.equipment = {
      weapon: null,
      armor: null,
      accessory: null
    };
    this.story = data.story || '';
    this.relationships = {};
  }
  
  gainExperience(amount) {
    this.experience += amount;
    const expNeeded = this.level * 100;
    if (this.experience >= expNeeded) {
      this.levelUp();
    }
  }
  
  levelUp() {
    this.level++;
    this.maxHealth += 10;
    this.health = this.maxHealth;
    showNotification(`${this.name} reached level ${this.level}!`, 'success');
  }
  
  equipItem(slot, item) {
    this.equipment[slot] = item;
  }
  
  unequipItem(slot) {
    const item = this.equipment[slot];
    this.equipment[slot] = null;
    return item;
  }
  
  adjustMorale(amount) {
    this.morale = clamp(this.morale + amount, 0, 100);
  }
  
  takeDamage(amount) {
    this.health = Math.max(0, this.health - amount);
    if (this.health === 0) {
      GameEvents.emit('travelerDied', this);
    }
  }
  
  heal(amount) {
    this.health = Math.min(this.maxHealth, this.health + amount);
  }
  
  getCombatPower() {
    let power = 10 + (this.level * 5);
    
    // Add weapon bonus
    if (this.equipment.weapon) {
      power += this.equipment.weapon.properties?.damage || 0;
    }
    
    // Type bonuses
    if (this.type === 'guard') power *= 1.5;
    if (this.type === 'merchant') power *= 0.7;
    
    // Morale affects performance
    power *= (this.morale / 100);
    
    return Math.round(power);
  }
  
  getDefense() {
    let defense = 5;
    
    // Add armor bonus
    if (this.equipment.armor) {
      defense += this.equipment.armor.properties?.defense || 0;
    }
    
    return defense;
  }
}

// ============================================
// TRAVELER MANAGEMENT
// ============================================

function recruitTraveler(travelerData) {
  // Check if has space
  if (getAvailableSlots() === 0) {
    showNotification('No space in caravan!', 'warning');
    return false;
  }
  
  // Create traveler
  const traveler = new Traveler(travelerData);
  GameState.caravan.travelers.push(traveler);
  
  showNotification(`${traveler.name} joined the caravan!`, 'success');
  GameEvents.emit('travelerRecruited', traveler);
  updateHUD();
  return true;
}

function removeTraveler(travelerId) {
  const index = GameState.caravan.travelers.findIndex(t => t.id === travelerId);
  if (index === -1) return false;
  
  const traveler = GameState.caravan.travelers[index];
  GameState.caravan.travelers.splice(index, 1);
  
  showNotification(`${traveler.name} left the caravan`, 'info');
  GameEvents.emit('travelerRemoved', traveler);
  updateHUD();
  return true;
}

function getTraveler(travelerId) {
  return GameState.caravan.travelers.find(t => t.id === travelerId);
}

function getAllTravelers() {
  return GameState.caravan.travelers;
}

function updateTravelerMorale(adjustment) {
  GameState.caravan.travelers.forEach(traveler => {
    traveler.adjustMorale(adjustment);
  });
}

function healAllTravelers(amount) {
  GameState.caravan.travelers.forEach(traveler => {
    traveler.heal(amount);
  });
}

function getTravelersByType(type) {
  return GameState.caravan.travelers.filter(t => t.type === type);
}

function hasTravelerType(type) {
  return GameState.caravan.travelers.some(t => t.type === type);
}

function getPartyPower() {
  return GameState.caravan.travelers.reduce((total, t) => total + t.getCombatPower(), 0);
}

function getPartyDefense() {
  return GameState.caravan.travelers.reduce((total, t) => total + t.getDefense(), 0);
}
