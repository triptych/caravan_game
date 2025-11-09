// ============================================
// CARAVAN JOURNEY - UTILITY FUNCTIONS
// Helper functions used throughout the game
// ============================================

// ============================================
// ID GENERATION
// ============================================

function generateId() {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// ============================================
// RANDOM NUMBER UTILITIES
// ============================================

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice(array) {
  if (!array || array.length === 0) return null;
  return array[Math.floor(Math.random() * array.length)];
}

function weightedRandomChoice(items, weightKey = 'weight') {
  if (!items || items.length === 0) return null;
  
  const totalWeight = items.reduce((sum, item) => sum + (item[weightKey] || 1), 0);
  let random = Math.random() * totalWeight;
  
  for (const item of items) {
    random -= (item[weightKey] || 1);
    if (random <= 0) return item;
  }
  
  return items[items.length - 1];
}

function rollDice(sides = 6) {
  return randomInt(1, sides);
}

function rollMultipleDice(count, sides = 6) {
  let total = 0;
  for (let i = 0; i < count; i++) {
    total += rollDice(sides);
  }
  return total;
}

// ============================================
// FORMAT UTILITIES
// ============================================

function formatNumber(num) {
  if (typeof num !== 'number') return '0';
  return num.toLocaleString();
}

function formatGold(amount) {
  return `${formatNumber(amount)} gold`;
}

function formatDistance(km) {
  return `${formatNumber(km)}km`;
}

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleDateString();
}

function formatTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString();
}

function formatDateTime(timestamp) {
  const date = new Date(timestamp);
  return `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
}

// ============================================
// STRING UTILITIES
// ============================================

function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function pluralize(word, count) {
  if (count === 1) return word;
  // Simple pluralization
  if (word.endsWith('y')) return word.slice(0, -1) + 'ies';
  if (word.endsWith('s')) return word + 'es';
  return word + 's';
}

function truncate(str, maxLength) {
  if (!str) return '';
  return str.length > maxLength ? str.substring(0, maxLength) + '...' : str;
}

function sanitizeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ============================================
// ARRAY UTILITIES
// ============================================

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function groupBy(array, key) {
  return array.reduce((result, item) => {
    const group = item[key];
    if (!result[group]) result[group] = [];
    result[group].push(item);
    return result;
  }, {});
}

function unique(array) {
  return [...new Set(array)];
}

function removeItem(array, item) {
  const index = array.indexOf(item);
  if (index > -1) {
    array.splice(index, 1);
  }
  return array;
}

// ============================================
// VALIDATION UTILITIES
// ============================================

function isValidNumber(value) {
  return typeof value === 'number' && !isNaN(value) && isFinite(value);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function isEmptyObject(obj) {
  return Object.keys(obj).length === 0;
}

// ============================================
// STORAGE UTILITIES
// ============================================

function isLocalStorageAvailable() {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
}

function getFromStorage(key) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (e) {
    console.error('Error reading from storage:', e);
    return null;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.error('Error saving to storage:', e);
    return false;
  }
}

function removeFromStorage(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (e) {
    console.error('Error removing from storage:', e);
    return false;
  }
}

// ============================================
// EVENT EMITTER
// ============================================

class EventEmitter {
  constructor() {
    this.events = {};
  }
  
  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }
  
  off(event, callback) {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter(cb => cb !== callback);
  }
  
  emit(event, data) {
    if (!this.events[event]) return;
    this.events[event].forEach(callback => {
      try {
        callback(data);
      } catch (e) {
        console.error('Error in event callback:', e);
      }
    });
  }
  
  once(event, callback) {
    const onceWrapper = (data) => {
      callback(data);
      this.off(event, onceWrapper);
    };
    this.on(event, onceWrapper);
  }
}

// Create global event emitter
const GameEvents = new EventEmitter();

// ============================================
// DEBOUNCE AND THROTTLE
// ============================================

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// ============================================
// DOM UTILITIES
// ============================================

function createElement(tag, className = '', content = '') {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content) element.textContent = content;
  return element;
}

function removeAllChildren(element) {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
}

function toggleClass(element, className) {
  element.classList.toggle(className);
}

function hide(element) {
  element.classList.add('hidden');
}

function show(element) {
  element.classList.remove('hidden');
}

// ============================================
// OBJECT UTILITIES
// ============================================

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function mergeObjects(target, source) {
  return Object.assign({}, target, source);
}

// ============================================
// DELAY/SLEEP
// ============================================

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ============================================
// RARITY COLOR
// ============================================

function getRarityColor(rarity) {
  const colors = {
    common: '#8B8B8B',
    uncommon: '#7A9B76',
    rare: '#7B9BB5',
    epic: '#C97D5D',
    legendary: '#D4A574'
  };
  return colors[rarity] || colors.common;
}

// ============================================
// PERCENTAGE CALCULATION
// ============================================

function calculatePercentage(value, max) {
  if (max === 0) return 0;
  return Math.round((value / max) * 100);
}

function getPercentageClass(percentage) {
  if (percentage >= 75) return 'high';
  if (percentage >= 50) return 'medium';
  if (percentage >= 25) return 'low';
  return 'critical';
}
