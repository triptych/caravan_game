// ============================================
// CARAVAN JOURNEY - COMBAT SYSTEM
// Simplified combat mechanics
// ============================================

// ============================================
// COMBAT INITIATION
// ============================================

function initiateCombat(combatData) {
  const enemies = combatData.enemies || [];
  const canFlee = combatData.canFlee !== false;
  
  const enemyPower = enemies.reduce((total, enemy) => total + (enemy.power || 10), 0);
  const partyPower = getPartyPower();
  
  showDialog(
    'Combat!',
    combatData.description || 'You are under attack!',
    [
      {
        text: 'Fight!',
        outcomes: {
          success: {
            message: '',
            effects: { resolveCombat: { enemies, partyPower, enemyPower } }
          }
        }
      },
      ...(canFlee ? [{
        text: 'Attempt to flee',
        outcomes: {
          success: {
            message: '',
            effects: { attemptFlee: true }
          }
        }
      }] : [])
    ]
  );
}

// ============================================
// COMBAT RESOLUTION
// ============================================

function resolveCombat(combatData) {
  const { partyPower, enemyPower } = combatData;
  
  // Simple combat calculation
  const powerRatio = partyPower / (enemyPower || 1);
  const baseChance = 0.5;
  const winChance = Math.min(0.95, baseChance + (powerRatio - 1) * 0.2);
  
  const victory = Math.random() < winChance;
  
  if (victory) {
    // Victory
    const goldReward = randomInt(50, 150);
    const expReward = randomInt(20, 50);
    
    adjustGold(goldReward);
    GameState.caravan.travelers.forEach(t => t.gainExperience(expReward));
    
    showDialog(
      'Victory!',
      `You have defeated the enemies! Your caravan gains ${goldReward} gold and valuable experience.`,
      [{
        text: 'Continue',
        outcomes: {
          success: {
            message: 'The road ahead is clear.',
            effects: {}
          }
        }
      }]
    );
  } else {
    // Defeat
    const goldLoss = Math.min(GameState.gold, randomInt(100, 300));
    const damageTaken = randomInt(10, 30);
    
    adjustGold(-goldLoss);
    
    // Damage travelers
    GameState.caravan.travelers.forEach(t => {
      t.takeDamage(damageTaken);
    });
    
    adjustMorale(-15);
    
    showDialog(
      'Defeated',
      `Your caravan was defeated. You lost ${goldLoss} gold and your travelers were injured. Morale has decreased.`,
      [{
        text: 'Retreat',
        outcomes: {
          success: {
            message: 'You retreat to safety to tend to your wounds.',
            effects: {}
          }
        }
      }]
    );
  }
}

function attemptFlee() {
  const fleeChance = 0.6;
  const success = Math.random() < fleeChance;
  
  if (success) {
    showDialog(
      'Escaped!',
      'Your caravan successfully fled from danger.',
      [{
        text: 'Continue',
        outcomes: {
          success: {
            message: 'You escaped safely.',
            effects: {}
          }
        }
      }]
    );
  } else {
    const goldLoss = Math.min(GameState.gold, randomInt(50, 150));
    adjustGold(-goldLoss);
    adjustMorale(-10);
    
    showDialog(
      'Failed to Escape',
      `Your escape attempt failed. You lost ${goldLoss} gold and morale decreased.`,
      [{
        text: 'Continue',
        outcomes: {
          success: {
            message: 'You managed to get away, but at a cost.',
            effects: {}
          }
        }
      }]
    );
  }
}
