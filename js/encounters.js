// ============================================
// CARAVAN JOURNEY - ENCOUNTER SYSTEM
// Encounter generation and resolution
// ============================================

// ============================================
// ENCOUNTER TYPES
// ============================================

const ENCOUNTER_TYPES = {
  SOCIAL: 'social',
  ENVIRONMENTAL: 'environmental',
  DANGER: 'danger',
  OPPORTUNITY: 'opportunity',
  STORY: 'story'
};

// ============================================
// ENCOUNTER GENERATION
// ============================================

function generateEncounter() {
  const encounters = window.GameData?.encounters || [];
  if (encounters.length === 0) {
    return createDefaultEncounter();
  }
  
  // Filter available encounters
  const available = filterAvailableEncounters(encounters);
  
  if (available.length === 0) {
    return createDefaultEncounter();
  }
  
  // Select random encounter with weighted probability
  const encounter = weightedRandomChoice(available, 'weight');
  return encounter;
}

function filterAvailableEncounters(encounters) {
  return encounters.filter(encounter => {
    // Check region
    if (encounter.region && encounter.region !== GameState.currentRegion) {
      return false;
    }
    
    // Check if once-only and already encountered
    if (encounter.onceOnly && hasEncounteredBefore(encounter.id)) {
      return false;
    }
    
    // Check requirements
    if (encounter.requirements) {
      if (!checkRequirements(encounter.requirements)) {
        return false;
      }
    }
    
    return true;
  });
}

function checkRequirements(requirements) {
  if (requirements.gold && GameState.gold < requirements.gold) return false;
  if (requirements.food && GameState.food < requirements.food) return false;
  if (requirements.slots && getAvailableSlots() < requirements.slots) return false;
  if (requirements.reputation && GameState.reputation < requirements.reputation) return false;
  if (requirements.travelerType && !hasTravelerType(requirements.travelerType)) return false;
  if (requirements.storyFlag && !hasStoryFlag(requirements.storyFlag)) return false;
  
  return true;
}

function createDefaultEncounter() {
  return {
    id: 'default_travel',
    type: 'environmental',
    title: 'On the Road',
    description: 'The day passes uneventfully as your caravan makes steady progress along the road. The weather is fair and spirits are good.',
    choices: [
      {
        text: 'Continue traveling',
        outcomes: {
          success: {
            message: 'Another peaceful day of travel.',
            effects: {}
          }
        }
      }
    ]
  };
}

// ============================================
// ENCOUNTER PRESENTATION
// ============================================

function presentEncounter(encounter) {
  if (!encounter) {
    encounter = generateEncounter();
  }
  
  // Mark as encountered if has ID
  if (encounter.id) {
    markEncounterCompleted(encounter.id);
  }
  
  showDialog(encounter.title, encounter.description, encounter.choices);
}

// ============================================
// CHOICE RESOLUTION
// ============================================

function makeChoice(encounter, choiceIndex) {
  const choice = encounter.choices[choiceIndex];
  if (!choice) return;
  
  // Check choice requirements
  if (choice.requirements && !checkRequirements(choice.requirements)) {
    showDialog(
      'Cannot Choose',
      'You don\'t meet the requirements for this choice.',
      [{ text: 'Back', outcomes: { success: { message: '', effects: { retry: true } } } }]
    );
    return;
  }
  
  // Resolve outcome
  const outcome = choice.outcomes.success || choice.outcomes;
  resolveEncounter(outcome);
}

function resolveEncounter(outcome) {
  // Show result message
  if (outcome.message) {
    showResultMessage(outcome.message);
  }
  
  // Apply effects
  if (outcome.effects) {
    applyEffects(outcome.effects);
  }
  
  // Check game conditions
  const condition = checkGameConditions();
  if (condition.state !== 'playing') {
    handleGameEnd(condition);
    return;
  }
  
  // Advance day and generate next encounter
  setTimeout(() => {
    advanceDay();
    const nextEncounter = generateEncounter();
    presentEncounter(nextEncounter);
  }, 1500);
}

function showResultMessage(message) {
  const dialogText = document.getElementById('dialog-text');
  if (dialogText) {
    dialogText.innerHTML = `<p class="slide-up">${message}</p>`;
  }
}

// ============================================
// EFFECT APPLICATION
// ============================================

function applyEffects(effects) {
  // Gold
  if (effects.gold) {
    adjustGold(effects.gold);
  }
  
  // Food
  if (effects.food) {
    adjustFood(effects.food);
  }
  
  // Materials
  if (effects.wood) adjustMaterial('wood', effects.wood);
  if (effects.iron) adjustMaterial('iron', effects.iron);
  if (effects.leather) adjustMaterial('leather', effects.leather);
  
  // Morale
  if (effects.morale) {
    adjustMorale(effects.morale);
  }
  
  // Reputation
  if (effects.reputation) {
    adjustReputation(effects.reputation);
  }
  
  // Add traveler
  if (effects.addTraveler) {
    const travelerData = {
      name: effects.addTraveler.name || randomChoice(['Alex', 'Morgan', 'Sam', 'Jordan']),
      type: effects.addTraveler.type || 'merchant',
      story: effects.addTraveler.story || ''
    };
    recruitTraveler(travelerData);
  }
  
  // Add item
  if (effects.addItem) {
    const itemData = window.GameData?.items?.find(i => i.id === effects.addItem.id);
    if (itemData) {
      addItem(itemData, effects.addItem.quantity || 1);
    }
  }
  
  // Story flag
  if (effects.storyFlag) {
    setStoryFlag(effects.storyFlag, true);
  }
  
  // Combat
  if (effects.combat) {
    initiateCombat(effects.combat);
  }
  
  // Return to title
  if (effects.returnToTitle) {
    returnToTitleScreen();
  }
}
