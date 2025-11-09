# Caravan Journey - Game Design Document

## Game Concept

**Genre**: Cozy Caravan Management / Trading RPG  
**Core Loop**: Travel → Encounter → Decision → Progress  
**Setting**: A long journey across a diverse continent from one end to another

A relaxing yet engaging journey where players manage a growing caravan, meet interesting travelers, make meaningful choices, and experience a rich story through daily encounters.

---

## Game Overview

Players lead a caravan on an epic journey across an entire continent. Each day brings new encounters, opportunities, and challenges. The caravan grows as travelers join, each bringing unique abilities and stories. Players must balance resources, manage their caravan members, and make strategic decisions about routes, trading, combat, and rest.

---

## Core Gameplay Loop

### Daily Cycle
1. **Day Start** - Brief status update (weather, location, caravan morale)
2. **Travel Event** - Encounter dialog appears with description
3. **Decision Point** - Player makes a choice from available options
4. **Resolution** - Consequences play out, resources adjust
5. **Camp/Continue** - Option to stop or continue traveling
6. **Day End** - Progress saved, resources consumed

### Game Flow Structure
```
START DAY
    ↓
[Description Dialog Box]
    ↓
[Player Choice Menu]
    • Continue traveling
    • Stop to trade
    • Invite traveler
    • Enter combat
    • Rest and camp
    • Build/Upgrade wagon
    • Explore area
    ↓
[Resolution Dialog]
    ↓
[Next Day / Continue]
```

---

## Core Systems

### 1. Caravan System

#### Wagons
- **Basic Wagon** - Starting wagon, 2 traveler slots
- **Living Wagon** - Comfortable housing, +morale bonus
- **Merchant Wagon** - Extra storage, better trade prices
- **Workshop Wagon** - Allows crafting and repairs
- **Armory Wagon** - Weapon/armor storage and maintenance
- **Medical Wagon** - Healing and recovery bonuses
- **Library Wagon** - Knowledge storage, skill learning
- **Guard Wagon** - Defense bonus, watchtower feature

#### Wagon Building
- Requires: Gold, Materials, Time (rest days)
- Built at towns or during extended rest
- Can be upgraded with special features
- Each wagon has maintenance costs

### 2. Traveler System

#### Traveler Types & Abilities
- **Merchant** - Better trade prices, can appraise items
- **Guard** - Combat bonuses, can train others
- **Healer** - Restores health, prevents disease
- **Scout** - Reveals paths, better random encounters
- **Cook** - Improves morale, reduces food consumption
- **Craftsman** - Repairs items, crafts new equipment
- **Entertainer** - Boosts morale, earns coin at stops
- **Scholar** - Identifies magical items, shares lore
- **Beast Handler** - Manages animals, faster travel
- **Diplomat** - Better prices, avoids conflicts

#### Traveler Mechanics
- Each traveler has:
  - **Name & Background Story**
  - **Primary Skill** (profession)
  - **Secondary Skills** (can learn)
  - **Equipment Slots** (weapon, armor, accessory)
  - **Morale Level** (affects performance)
  - **Health Status**
  - **Relationships** (with other travelers)
  - **Personal Quest** (optional story)

#### Recruitment
- Random encounters on the road
- Town/city recruitment posts
- Rescued from danger
- Story-driven additions
- Each traveler requires: Wagon space, Daily food, Initial payment (optional)

### 3. Inventory & Equipment System

#### Item Categories

**Weapons**
- Swords, Bows, Staves, Daggers, Axes
- Tier system: Common → Uncommon → Rare → Epic → Legendary
- Special properties (fire damage, lifesteal, etc.)

**Armor**
- Light, Medium, Heavy sets
- Head, Chest, Legs, Gloves, Boots
- Resistance types (physical, magical, elemental)

**Magical Items**
- Rings and Amulets
- Potions and Scrolls
- Enchanted tools
- Rare artifacts

**Trade Goods**
- Regional specialties (spices, textiles, minerals)
- Perishable vs. non-perishable
- Buy low in one region, sell high in another

**Consumables**
- Food and Water
- Medicine and Bandages
- Repair kits
- Camping supplies

#### Inventory Management
- Wagon storage capacity
- Weight limits
- Item degradation over time
- Special storage (temperature-sensitive, fragile, etc.)

### 4. Economy System

#### Resources
- **Gold** - Primary currency
- **Food** - Daily consumption per traveler
- **Materials** - Wood, Iron, Leather (for building/repairs)
- **Reputation** - Affects prices and opportunities

#### Trading Mechanics
- Dynamic prices based on:
  - Region/location
  - Supply and demand
  - Reputation
  - Merchant skill level
- Trading posts at:
  - Cities (best variety, competitive prices)
  - Towns (moderate selection)
  - Roadside merchants (limited but convenient)
  - Other caravans (unique items)

#### Money Making
- Trading goods between regions
- Completing quests/contracts
- Selling loot from encounters
- Entertainer performances
- Offering services (healing, repairs, etc.)

### 5. Combat System

#### Combat Encounters
- **Bandit Ambushes** - Can negotiate or fight
- **Wild Beasts** - Defend the caravan
- **Story Battles** - Scripted encounters
- **Optional Fights** - Help others, clear paths

#### Combat Mechanics (Simplified)
- **Turn-based** or **Auto-resolve** options
- Party composition matters
  - Frontline (Guards, Warriors)
  - Ranged (Scouts, Archers)
  - Support (Healers, Enchanters)
- Equipment directly affects combat effectiveness
- Traveler skills provide tactical options
- Rewards: Gold, Items, XP, Reputation

#### Combat Resolution Options
- **Fight** - Engage in tactical combat
- **Flee** - Escape but lose some goods
- **Negotiate** - Use Diplomat/Merchant skills
- **Intimidate** - Display strength to avoid fight
- **Ambush** - Scout skill for first strike

### 6. Encounter System

#### Encounter Types

**Social Encounters**
- Travelers seeking passage
- Merchants on the road
- Pilgrims and wanderers
- Messengers with news
- Storytellers with lore

**Environmental Encounters**
- Weather events (storms, fog, heat)
- Natural obstacles (river crossing, mountain pass)
- Scenic locations (rest bonus)
- Ruins and abandoned sites

**Danger Encounters**
- Bandits and raiders
- Wild animals
- Magical creatures
- Cursed areas
- Rival caravans (hostile)

**Opportunity Encounters**
- Hidden treasure
- Rare merchant
- Shortcut discovery
- Festival in town
- Quest opportunities

#### Encounter Dialog System
```
╔══════════════════════════════════════╗
║  Day 15 - Midday on the King's Road  ║
║──────────────────────────────────────║
║                                      ║
║  A lone figure stands by the         ║
║  roadside, waving at your caravan.   ║
║  As you approach, you see it's a     ║
║  young scholar with a heavy pack     ║
║  and dusty robes.                    ║
║                                      ║
║  "Greetings, travelers! I seek       ║
║  passage to the Eastern Archives.    ║
║  I can pay... or offer my services   ║
║  as a scribe and translator."        ║
║                                      ║
║──────────────────────────────────────║
║  Options:                            ║
║  → Invite them to join (costs 1      ║
║     wagon space)                     ║
║  → Offer paid passage (gain 50 gold) ║
║  → Ask about their knowledge         ║
║  → Politely decline and continue     ║
╚══════════════════════════════════════╝
```

### 7. Rest & Camp System

#### Rest Benefits
- Restore traveler health
- Boost morale
- Craft and repair items
- Train skills
- Plan route
- Build/upgrade wagons
- Social interactions between travelers

#### Camp Activities
- **Cooking** - Better meals = better morale
- **Storytelling** - Travelers share backgrounds
- **Training** - Improve combat skills
- **Crafting** - Create items from materials
- **Repairs** - Fix wagons and equipment
- **Planning** - Choose next route

#### Rest Locations
- **Wilderness** - Basic, no bonuses, potential danger
- **Protected Grove** - Safe, minor bonuses
- **Town Inn** - Good rest, services available
- **City** - Best rest, all services, higher cost
- **Friendly Settlement** - Moderate rest, possible quests

### 8. Progression System

#### Journey Progression
- **Distance Traveled** - Primary progress metric
- **Regions Explored** - Unlock new encounters
- **Reputation Levels** - Better opportunities
- **Caravan Rank** - Determines respect and access

#### Traveler Progression
- **Skill Improvement** - Through use and training
- **Equipment Upgrades** - Better gear over time
- **Relationship Levels** - Unlock personal quests
- **Specializations** - Master specific abilities

#### Story Milestones
- Key cities and landmarks
- Major story events
- Faction encounters
- End-game challenges
- Multiple endings based on choices

### 9. World & Setting

#### Continental Regions
1. **Western Valleys** - Starting region, farmlands, peaceful
2. **Merchant Cities** - Trade hubs, political intrigue
3. **Great Forest** - Natural dangers, mystical encounters
4. **Mountain Pass** - Harsh conditions, mining towns
5. **Central Plains** - Open road, caravan culture
6. **Desert Wastes** - Rare resources, survival challenges
7. **Eastern Highlands** - Ancient ruins, magic users
8. **Coastal Shores** - Final destination, maritime trade

#### Factions & Groups
- **Merchant Guild** - Trade opportunities and contracts
- **Caravan Alliance** - Safety in numbers, mutual aid
- **Kingdom Guards** - Law enforcement, may help or hinder
- **Bandit Clans** - Threats but can be negotiated with
- **Mystic Order** - Magical knowledge and items
- **Local Settlements** - Each with unique needs and goods

---

## User Interface & Experience

### Main Interface Elements

#### HUD (Heads-Up Display)
```
╔════════════════════════════════════════════╗
║ Day: 23  |  Distance: 340km  |  Gold: 850  ║
║ Region: The Great Forest                   ║
╠════════════════════════════════════════════╣
║ Travelers: 6/8  |  Food: 18 days  |  ⭐85% ║
╚════════════════════════════════════════════╝
```

#### Menu Screens

**Caravan Menu**
- View all travelers
- Check wagon status
- Manage inventory
- View map/progress
- Settings

**Traveler Details**
- Portrait and description
- Stats and skills
- Equipped items
- Morale and health
- Personal story

**Inventory Screen**
- Categorized items
- Equipment comparison
- Trading interface
- Crafting menu

**Building/Upgrade Screen**
- Available wagon types
- Required resources
- Construction time
- Special features

### Dialog Box Design
- **Clean, readable text** (larger font for accessibility)
- **Character portraits** when relevant
- **Background art** reflecting location/time
- **Clear choice buttons** with consequences hinted
- **Quick-save** after each encounter

---

## Game Balance & Difficulty

### Resource Management
- Food consumption scales with caravan size
- Encourage strategic traveler recruitment
- Make trading profitable but not trivial
- Rest has costs (time, supplies)

### Challenge Scaling
- Early game: Focus on learning systems
- Mid game: Resource management matters
- Late game: Strategic choices critical
- Difficulty options: Relaxed, Balanced, Challenging

### Failure States
- **Not instant death** - multiple warnings
- Can lose travelers (but can recruit more)
- Can lose resources (but can earn more)
- True failure: Total party wipe or bankruptcy
- Allows recovery from setbacks

---

## Cozy Elements

### Atmosphere
- **Warm color palettes** for safe moments
- **Gentle music** during travel and rest
- **Positive narration** tone
- **Heartwarming stories** between travelers
- **Seasonal changes** with beautiful descriptions

### Player-Friendly Features
- **No time pressure** - take your time with decisions
- **Undo option** for certain choices
- **Multiple saves** available
- **Difficulty adjustment** anytime
- **Comprehensive tutorial** with tooltips
- **Story mode option** (reduced challenge)

### Wholesome Content
- **Found family** theme as travelers bond
- **Helping others** is rewarded
- **Redemption arcs** for "bad" characters
- **Cultural exchange** between diverse travelers
- **Peaceful resolutions** usually available
- **Personal growth** stories for each traveler

---

## Technical Considerations

### Save System
- **Auto-save** after each day
- **Manual save** anytime at camp
- **Multiple save slots** (at least 3)
- **Cloud save** support (optional)

### Accessibility
- **Text size options**
- **Colorblind modes**
- **Skip combat option** (auto-resolve)
- **Adjustable UI scaling**
- **Screen reader support** (if feasible)

### Replayability
- **Multiple paths** through the continent
- **Random encounters** system
- **Different traveler combinations**
- **Various ending scenarios**
- **New Game+** with bonuses

---

## Development Phases

### Phase 1: Core Systems (MVP)
- Basic dialog system
- Simple encounter generation
- Traveler recruitment (3-4 types)
- Basic inventory & trading
- Simple combat or auto-resolve
- 2-3 wagon types

### Phase 2: Expansion
- Full traveler roster (10+ types)
- Complete wagon building system
- Equipment and crafting
- Advanced combat mechanics
- Relationship system
- Personal quests

### Phase 3: Polish
- Rich story encounters (50+)
- Beautiful art and music
- Full regional diversity
- Multiple endings
- Balance tuning
- Accessibility features

### Phase 4: Post-Launch
- Additional encounters
- Seasonal events
- New traveler types
- Expanded regions
- Community feedback integration

---

## Success Metrics

### Player Engagement
- Average play session length
- Completion rate
- Replay rate
- Time spent in each system

### Player Satisfaction
- Positive reviews focus
- Community feedback themes
- "Cozy" factor rating
- Story engagement metrics

---

## Inspirations & References

- **Oregon Trail** - Journey management, encounters
- **FTL: Faster Than Light** - Resource management, crew
- **Slay the Spire** - Encounter-based progression
- **Stardew Valley** - Cozy atmosphere, relationships
- **The Banner Saga** - Caravan management, decisions
- **Merchant RPG games** - Trading systems

---

## Design Pillars

1. **Cozy First** - Always prioritize comfort and warmth
2. **Meaningful Choices** - Decisions matter but aren't punishing
3. **Found Family** - Build connections with travelers
4. **Journey Over Destination** - The trip is the experience
5. **Strategic Depth** - Simple to learn, deep to master

---

## Final Notes

This design document is a living document and should evolve based on:
- Playtesting feedback
- Technical constraints
- Creative inspirations
- Community suggestions
- Development realities

The goal is to create a game that players return to for comfort, strategy, and heartwarming stories - a cozy journey they'll never forget.
