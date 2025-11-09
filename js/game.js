// ============================================
// CARAVAN JOURNEY - GAME STATE MANAGEMENT
// Core game state and logic
// ============================================

// Global game state
let GameState = {
  // Meta information
  version: '1.0.0',
  saveSlot: null,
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
      { id: 'wagon_1', type: 'basic', slots: 2, condition: 100 }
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
  encounteredIds: [],
  
  // Settings
  settings: {
    difficulty: 'balanced',
    textSpeed: 'normal',
    autoSave: true
  }
};

// ============================================
// GAME INITIALIZATION
// ============================================

function initNewGame() {
  GameState = {
    version: '1.0.0',
    saveSlot: null,
    lastSaved: null,
    currentDay: 1,
    distanceTraveled: 0,
    currentRegion: 'western-valleys',
    currentLocation: 'Starting Town',
    gold: 1000,
    food: 30,
    materials: {
      wood: 10,
      iron: 5,
      leather: 8
    },
    caravan: {
      wagons: [
        { id: 'wagon_1', type: 'basic', slots: 2, condition: 100 }
      ],
      travelers: [],
      maxTravelers: 2,
      morale: 100
    },
    inventory: {
      weapons: [],
      armor: [],
      magical: [],
      tradeGoods: [],
      consumables: []
    },
    reputation: 0,
    encountersCompleted: 0,
    completedQuests: [],
    unlockedRegions: ['western-valleys'],
    storyFlags: {},
    relationships: {},
    encounteredIds: [],
    settings: {
      difficulty: 'balanced',
      textSpeed: 'normal',
      autoSave: true
    }
  };
  
  GameEvents.emit('gameInitialized', GameState);
  return GameState;
}

// ============================================
// GAME STATE MANAGEMENT
// ============================================

function getGameState() {
  return GameState;
}

function updateGameState(updates) {
  GameState = mergeObjects(GameState, updates);
  GameEvents.emit('gameStateUpdated', GameState);
}

function applyGameState(state) {
  GameState = deepClone(state);
  GameEvents.emit('gameStateLoaded', GameState);
}

// ============================================
// DAY ADVANCEMENT
// ============================================

function advanceDay() {
  GameState.currentDay++;
  
  // Food consumption
  const foodCost = calculateDailyFoodConsumption();
  GameState.food -= foodCost;
  
  // Check food shortage
  if (GameState.food < 0) {
    GameState.food = 0;
    adjustMorale(-10);
    showNotification('Out of food! Morale decreased.', 'warning');
  } else if (GameState.food < 5) {
    showNotification('Food supplies running low!', 'warning');
  }
  
  // Wagon maintenance
  GameState.caravan.wagons.forEach(wagon => {
    wagon.condition = Math.max(0, wagon.condition - 1);
  });
  
  // Random morale fluctuation
  const moraleChange = randomInt(-2, 3);
  adjustMorale(moraleChange);
  
  // Distance progress
  const distance = calculateDailyDistance();
  GameState.distanceTraveled += distance;
  
  // Update region based on distance
  updateCurrentRegion();
  
  // Auto-save if enabled
  if (GameState.settings.autoSave) {
    saveGame('autosave');
  }
  
  GameEvents.emit('dayAdvanced', GameState);
  updateHUD();
}

function calculateDailyDistance() {
  let baseDistance = 20;
  
  // Adjust for wagon condition
  const avgCondition = GameState.caravan.wagons.reduce((sum, w) => sum + w.condition, 0) / GameState.caravan.wagons.length;
  const conditionModifier = avgCondition / 100;
  
  // Adjust for morale
  const moraleModifier = GameState.caravan.morale / 100;
  
  // Check for beast handlers
  const hasBeastHandler = GameState.caravan.travelers.some(t => t.type === 'beast_handler');
  const beastHandlerBonus = hasBeastHandler ? 1.2 : 1;
  
  return Math.round(baseDistance * conditionModifier * moraleModifier * beastHandlerBonus);
}

function updateCurrentRegion() {
  const regions = window.GameData?.regions || [];
  
  for (const region of regions) {
    if (GameState.distanceTraveled >= region.distanceRange[0] && 
        GameState.distanceTraveled < region.distanceRange[1]) {
      if (GameState.currentRegion !== region.id) {
        GameState.currentRegion = region.id;
        if (!GameState.unlockedRegions.includes(region.id)) {
          GameState.unlockedRegions.push(region.id);
        }
        showNotification(`Entering ${region.name}!`, 'info');
        GameEvents.emit('regionChanged', region);
      }
      break;
    }
  }
}

// ============================================
// RESOURCE MANAGEMENT
// ============================================

function adjustGold(amount) {
  GameState.gold += amount;
  if (GameState.gold < 0) GameState.gold = 0;
  GameEvents.emit('goldChanged', GameState.gold);
  updateHUD();
}

function adjustFood(amount) {
  GameState.food += amount;
  if (GameState.food < 0) GameState.food = 0;
  GameEvents.emit('foodChanged', GameState.food);
  updateHUD();
}

function adjustMaterial(type, amount) {
  if (!GameState.materials[type]) GameState.materials[type] = 0;
  GameState.materials[type] += amount;
  if (GameState.materials[type] < 0) GameState.materials[type] = 0;
  GameEvents.emit('materialChanged', { type, amount: GameState.materials[type] });
}

function adjustMorale(amount) {
  GameState.caravan.morale = clamp(GameState.caravan.morale + amount, 0, 100);
  GameEvents.emit('moraleChanged', GameState.caravan.morale);
  updateHUD();
}

function adjustReputation(amount) {
  GameState.reputation += amount;
  GameEvents.emit('reputationChanged', GameState.reputation);
}

// ============================================
// GAME CONDITIONS
// ============================================

function checkGameConditions() {
  // Win condition: Reached the end
  if (GameState.distanceTraveled >= 1000) {
    return { state: 'won', message: 'You have reached your destination!' };
  }
  
  // Lose condition: No gold and no food
  if (GameState.gold <= 0 && GameState.food <= 0) {
    return { state: 'lost', message: 'Your caravan has run out of resources...' };
  }
  
  // Lose condition: All travelers dead and morale at 0
  if (GameState.caravan.travelers.length === 0 && GameState.caravan.morale === 0) {
    return { state: 'lost', message: 'Your caravan has disbanded...' };
  }
  
  return { state: 'playing' };
}

function handleGameEnd(result) {
  if (result.state === 'won') {
    showDialog(
      'Journey Complete!',
      result.message + '\n\nYour journey has come to a successful end. The stories and friendships you\'ve made along the way will be remembered forever.',
      [
        {
          text: 'View Statistics',
          outcomes: {
            success: {
              message: 'Thanks for playing!',
              effects: { showStats: true }
            }
          }
        },
        {
          text: 'Return to Title',
          outcomes: {
            success: {
              message: '',
              effects: { returnToTitle: true }
            }
          }
        }
      ]
    );
  } else if (result.state === 'lost') {
    showDialog(
      'Journey Ended',
      result.message + '\n\nEvery journey has its challenges. Perhaps another caravan will take up the journey in your stead.',
      [
        {
          text: 'Return to Title',
          outcomes: {
            success: {
              message: '',
              effects: { returnToTitle: true }
            }
          }
        }
      ]
    );
  }
}

// ============================================
// STORY FLAGS
// ============================================

function setStoryFlag(flag, value = true) {
  GameState.storyFlags[flag] = value;
}

function getStoryFlag(flag) {
  return GameState.storyFlags[flag] || false;
}

function hasStoryFlag(flag) {
  return flag in GameState.storyFlags && GameState.storyFlags[flag];
}

// ============================================
// ENCOUNTER TRACKING
// ============================================

function markEncounterCompleted(encounterId) {
  if (!GameState.encounteredIds.includes(encounterId)) {
    GameState.encounteredIds.push(encounterId);
  }
  GameState.encountersCompleted++;
}

function hasEncounteredBefore(encounterId) {
  return GameState.encounteredIds.includes(encounterId);
}

// ============================================
// DIFFICULTY MODIFIERS
// ============================================

function getDifficultyModifier() {
  const modifiers = {
    relaxed: {
      foodConsumption: 0.7,
      goldGain: 1.3,
      damageReceived: 0.7,
      moraleDecay: 0.5
    },
    balanced: {
      foodConsumption: 1.0,
      goldGain: 1.0,
      damageReceived: 1.0,
      moraleDecay: 1.0
    },
    challenging: {
      foodConsumption: 1.3,
      goldGain: 0.8,
      damageReceived: 1.3,
      moraleDecay: 1.5
    }
  };
  
  return modifiers[GameState.settings.difficulty] || modifiers.balanced;
}
