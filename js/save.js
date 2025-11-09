// ============================================
// CARAVAN JOURNEY - SAVE SYSTEM
// Save and load functionality
// ============================================

const SAVE_SLOTS = 3;

// ============================================
// SAVE GAME
// ============================================

function saveGame(slot = 'autosave') {
  if (!isLocalStorageAvailable()) {
    showNotification('Save system unavailable', 'error');
    return false;
  }
  
  const saveData = {
    version: GameState.version,
    timestamp: Date.now(),
    data: deepClone(GameState)
  };
  
  try {
    localStorage.setItem(`caravan_save_${slot}`, JSON.stringify(saveData));
    GameState.lastSaved = saveData.timestamp;
    
    if (slot !== 'autosave') {
      showNotification('Game saved!', 'success');
    }
    return true;
  } catch (error) {
    console.error('Save failed:', error);
    showNotification('Failed to save game', 'error');
    return false;
  }
}

// ============================================
// LOAD GAME
// ============================================

function loadGame(slot) {
  if (!isLocalStorageAvailable()) {
    showNotification('Save system unavailable', 'error');
    return false;
  }
  
  const saveKey = `caravan_save_${slot}`;
  const saveDataStr = localStorage.getItem(saveKey);
  
  if (!saveDataStr) {
    showNotification('No save data found', 'warning');
    return false;
  }
  
  try {
    const saveData = JSON.parse(saveDataStr);
    applyGameState(saveData.data);
    updateHUD();
    showNotification('Game loaded!', 'success');
    return true;
  } catch (error) {
    console.error('Load failed:', error);
    showNotification('Failed to load game', 'error');
    return false;
  }
}

// ============================================
// LIST SAVES
// ============================================

function listSaves() {
  const saves = [];
  
  for (let i = 1; i <= SAVE_SLOTS; i++) {
    const saveDataStr = localStorage.getItem(`caravan_save_${i}`);
    
    if (saveDataStr) {
      try {
        const saveData = JSON.parse(saveDataStr);
        saves.push({
          slot: i,
          timestamp: saveData.timestamp,
          day: saveData.data.currentDay,
          gold: saveData.data.gold,
          region: saveData.data.currentRegion,
          distance: saveData.data.distanceTraveled
        });
      } catch (e) {
        saves.push({ slot: i, empty: true, corrupted: true });
      }
    } else {
      saves.push({ slot: i, empty: true });
    }
  }
  
  return saves;
}

// ============================================
// DELETE SAVE
// ============================================

function deleteSave(slot) {
  try {
    localStorage.removeItem(`caravan_save_${slot}`);
    showNotification('Save deleted', 'info');
    return true;
  } catch (error) {
    console.error('Delete failed:', error);
    return false;
  }
}

// ============================================
// SHOW SAVE/LOAD MENU
// ============================================

function showSaveMenu() {
  document.getElementById('save-load-title').textContent = 'Save Game';
  showSaveLoadInterface('save');
}

function showLoadMenu() {
  document.getElementById('save-load-title').textContent = 'Load Game';
  showSaveLoadInterface('load');
}

function showSaveLoadInterface(mode) {
  const saveSlotsContainer = document.getElementById('save-slots');
  removeAllChildren(saveSlotsContainer);
  
  const saves = listSaves();
  
  saves.forEach(save => {
    const slotDiv = createElement('div', save.empty ? 'save-slot empty' : 'save-slot');
    
    if (save.empty) {
      slotDiv.innerHTML = `
        <div class="save-slot-header">
          <h3>Slot ${save.slot}</h3>
        </div>
        <p>${save.corrupted ? 'Corrupted Save' : 'Empty Slot'}</p>
      `;
    } else {
      slotDiv.innerHTML = `
        <div class="save-slot-header">
          <h3>Slot ${save.slot}</h3>
          <span>${formatDate(save.timestamp)}</span>
        </div>
        <div class="save-slot-info">
          <div><strong>Day:</strong> ${save.day}</div>
          <div><strong>Gold:</strong> ${save.gold}</div>
          <div><strong>Distance:</strong> ${save.distance}km</div>
        </div>
      `;
    }
    
    // Add action buttons
    const actionsDiv = createElement('div', 'save-slot-actions');
    
    if (mode === 'save') {
      const saveBtn = createElement('button', 'secondary');
      saveBtn.textContent = 'Save Here';
      saveBtn.addEventListener('click', () => {
        saveGame(save.slot);
        hideMenu('save-load-menu');
      });
      actionsDiv.appendChild(saveBtn);
    } else if (mode === 'load' && !save.empty) {
      const loadBtn = createElement('button', 'primary');
      loadBtn.textContent = 'Load';
      loadBtn.addEventListener('click', () => {
        if (loadGame(save.slot)) {
          hideMenu('save-load-menu');
          showScreen('game-view');
          updateHUD();
          const encounter = generateEncounter();
          presentEncounter(encounter);
        }
      });
      actionsDiv.appendChild(loadBtn);
      
      const deleteBtn = createElement('button', 'danger');
      deleteBtn.textContent = 'Delete';
      deleteBtn.addEventListener('click', () => {
        if (confirm('Delete this save?')) {
          deleteSave(save.slot);
          showSaveLoadInterface(mode);
        }
      });
      actionsDiv.appendChild(deleteBtn);
    }
    
    slotDiv.appendChild(actionsDiv);
    saveSlotsContainer.appendChild(slotDiv);
  });
  
  showMenu('save-load-menu');
}
