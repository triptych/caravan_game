# Caravan Journey

A cozy web-based trading adventure game where you lead a caravan across a diverse continent, meeting travelers, managing resources, and experiencing a rich story through daily encounters.

## Game Overview

**Genre**: Cozy Caravan Management / Trading RPG  
**Technology**: Vanilla HTML5, CSS3, JavaScript (ES6+)  
**Theme**: Relaxing journey with meaningful choices and character development

## How to Play

### Starting the Game

1. Open `index.html` in a modern web browser
2. Click "New Journey" to start a fresh game
3. Read the intro and begin your adventure!

### Game Controls

#### Keyboard Shortcuts
- **C** - Open Caravan menu
- **I** - Open Inventory menu
- **M** - Open Map menu
- **R** - Rest
- **ESC** - Open/Close menu
- **Ctrl+S** - Quick save
- **1-9** - Select choices by number

#### Mouse/Touch
- Click buttons to make choices
- Navigate menus by clicking icons in the quick menu bar
- Use the HUD (top of screen) to monitor your status

### Game Mechanics

#### Resources
- **Gold**: Currency for trading and services
- **Food**: Consumed daily (1 + number of travelers)
- **Materials**: Wood, iron, leather for crafting and repairs
- **Morale**: Affects caravan performance (0-100%)

#### Your Caravan
- **Wagons**: Provide space for travelers and storage
- **Travelers**: Companions with unique skills and abilities
- **Inventory**: Items, equipment, and trade goods

#### Daily Cycle
1. Each day brings a new encounter
2. Make choices that affect your journey
3. Resources are consumed
4. Distance is traveled based on wagon condition and morale

### Tips for Success

1. **Recruit Travelers Early**: They provide valuable bonuses
2. **Manage Food Carefully**: Running out causes morale loss
3. **Trade Strategically**: Buy low, sell high in different regions
4. **Maintain Wagons**: Keep them in good repair for better progress
5. **Balance Morale**: Happy travelers perform better
6. **Save Often**: Use multiple save slots for different strategies

### Travelers and Their Skills

- **Merchant**: Better trade prices and appraisal
- **Guard**: Enhanced combat abilities and protection
- **Healer**: Restores health and prevents disease
- **Scout**: Reveals paths and improves exploration
- **Cook**: Boosts morale and reduces food consumption
- **Scholar**: Identifies items and shares knowledge

### Regions

Your journey takes you through five distinct regions:

1. **Western Valleys** (0-200km): Peaceful farmlands, starter region
2. **Merchant Cities** (200-400km): Trading hubs with opportunities
3. **Central Plains** (400-600km): Open roads and caravan culture
4. **Mountain Pass** (600-750km): Challenging terrain and harsh conditions
5. **Eastern Highlands** (750-1000km): Ancient ruins and your destination

### Win Conditions

- Reach 1000km distance (Eastern shores)
- Maintain resources and morale
- Build a successful caravan

## Features

### Core Systems
✅ Dynamic encounter generation  
✅ Resource management  
✅ Traveler recruitment and progression  
✅ Wagon building and customization  
✅ Inventory and equipment  
✅ Combat system  
✅ Trading with regional economies  
✅ Save/Load with multiple slots  
✅ Auto-save functionality  
✅ Responsive design (mobile-friendly)  
✅ Keyboard shortcuts  
✅ Cozy, warm aesthetic  

### Accessibility
✅ Keyboard navigation  
✅ Clear text and large buttons  
✅ Touch-friendly interface  
✅ Adjustable difficulty settings  
✅ Multiple save slots  

## Technical Details

### File Structure
```
caravan_game/
├── index.html          # Main HTML file
├── css/
│   ├── main.css        # Core styles and design system
│   ├── components.css  # Reusable UI components
│   ├── animations.css  # Animation system
│   └── responsive.css  # Mobile-responsive styles
├── js/
│   ├── main.js         # Application entry point
│   ├── game.js         # Game state management
│   ├── caravan.js      # Wagon and caravan systems
│   ├── travelers.js    # Traveler management
│   ├── inventory.js    # Inventory system
│   ├── encounters.js   # Encounter generation
│   ├── combat.js       # Combat system
│   ├── trading.js      # Trading mechanics
│   ├── ui.js           # UI rendering
│   ├── save.js         # Save/load system
│   └── utils.js        # Utility functions
└── data/
    ├── encounters.json # Encounter data
    ├── travelers.json  # Traveler templates
    ├── items.json      # Item database
    ├── wagons.json     # Wagon types
    └── regions.json    # Region information
```

### Browser Requirements

- Modern browser with ES6+ support
- JavaScript enabled
- LocalStorage for save functionality
- Recommended: Chrome, Firefox, Safari, Edge (latest versions)

## Development

### Design Principles

1. **Cozy First**: Warm colors, gentle animations, positive feedback
2. **Meaningful Choices**: Decisions matter but aren't punishing
3. **Found Family**: Build connections with travelers
4. **Journey Over Destination**: The trip is the experience
5. **Accessible**: Easy to learn, deep to master

### Customization

The game is highly modular and can be extended:

- Add new encounters in `data/encounters.json`
- Create new traveler types in `data/travelers.json`
- Add items in `data/items.json`
- Define new wagon types in `data/wagons.json`
- Expand regions in `data/regions.json`

## Credits

**Game Design & Development**: Created following cozy game principles  
**Technology Stack**: Vanilla HTML, CSS, JavaScript  
**Inspiration**: Oregon Trail, FTL, Stardew Valley, The Banner Saga  

## License

This is a demonstration project. Feel free to learn from and adapt the code.

## Future Enhancements

Potential additions:
- More encounters and story events
- Additional traveler types
- Expanded trading system
- Achievement system
- Multiple endings
- Character relationships
- Weather system
- Random events
- More regions

---

**Enjoy your journey! Safe travels, caravanner!** 🚐✨
