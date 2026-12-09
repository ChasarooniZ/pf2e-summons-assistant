![module_banner](https://github.com/ChasarooniZ/pf2e-usage-updater/assets/79132112/3b2a4f8c-7ba1-4647-b073-d8ecac9d93a6)

![](https://img.shields.io/endpoint?url=https%3A%2F%2Ffoundryshields.com%2Fversion%3Fstyle%3Dflat%26url%3Dhttps%3A%2F%2Fraw.githubusercontent.com%2FChasarooniZ%2Fpf2e-summons-assistant%2Fmain%2Fmodule.json)

![All Downloads](https://img.shields.io/github/downloads/ChasarooniZ/pf2e-summons-assistant/total?color=5e0000&label=All%20Downloads)
![Latest Release Download Count](https://img.shields.io/github/downloads/ChasarooniZ/pf2e-summons-assistant/latest/module.zip)
![Forge Installs](https://img.shields.io/badge/dynamic/json?label=Forge%20Installs&query=package.installs&suffix=%25&url=https%3A%2F%2Fforge-vtt.com%2Fapi%2Fbazaar%2Fpackage%2Fpf2e-summons-assistant&colorB=4aa94a)

[![gitlocalized ](https://gitlocalize.com/repo/10293/whole_project/badge.svg)](https://gitlocalize.com/repo/10293?utm_source=badge) [![](https://img.shields.io/badge/ko--fi-donate-%23FF5E5B?style=flat-square&logo=ko-fi&logoColor=white)](https://ko-fi.com/Chasarooni)

[![](https://img.shields.io/badge/Add-Request_A_New_Summon-008000?style=flat-square&logo=github&logoColor=white)](https://github.com/ChasarooniZ/pf2e-summons-assistant/issues/new?template=1-item.yml)

<!--- Forge Bazaar Install % Badge -->
<!--- replace <your-module-name> with the `name` in your manifest -->
<!--- [![](https://img.shields.io/badge/ko--fi-donate-%23FF5E5B?style=flat-square&logo=ko-fi&logoColor=white)](https://ko-fi.com/<Kofi Username>)-->

# PF2e Summons Assistant

A module that allows summoning in pf2e to be a lot easier!

_a Thanks to Vauxs for updating [Foundry Summons](https://foundryvtt.com/packages/foundry-summons) and Sasano for the original macro to handle this partially_

<https://github.com/user-attachments/assets/fe9a9176-fda4-4fae-8b43-073618ad63d7>

## Table of Contents

- [PF2e Summons Assistant](#pf2e-summons-assistant)
  - [Table of Contents](#table-of-contents)
  - [How it works](#how-it-works)
  - [Changelog](#changelog)
  - [Handled Spells and Features](#handled-spells-and-features)
    - [Spells](#spells)
    - [Feats / Features](#feats--features)
    - [Items](#items)
    - [SF2e](#sf2e)
  - [Monster Actions](#monster-actions)
  - [Supported House Rules](#supported-house-rules)
  - [Other Settings/Support](#other-settingssupport)
  - [Contributors](#contributors)
  - [Assets](#assets)

## How it works

This module _generally_ detects a message from a particular item/action/feat/spell that is in it's list, theneither presents the user with a choice of which summon to summon in the case of a `Summon X` spell first, or if it is only a single option or they selected the Summon they want, asks you to place the summon where you want it on the board. This is for the "average" case some cases (IE Wall of Stone) handle themselves a bit differently.

## Changelog

You can access the changelog [here](/CHANGELOG.md).

## Handled Spells and Features

### Spells

- **Summon**
  - `Summon Dragon`
  - `Summon Undead`
  - `Summon Celestial`
  - `Summon Fey`
  - `Summon Animal`
  - `Summon Construct`
  - `Summon Lesser Servitor`
  - `Summon Plant or Fungus`
  - `Summon Elemental`
  - `Summon Entity`
  - `Summon Giant`
  - `Summon Monitor`
  - `Phantasmal Minion`
- **Incarnate**
  - `Incarnate Skeletal Giant`
  - `Tempest of Shades`
  - `Summon Healing Servitor`
  - `Summon Elemental Herald` - Art requires `Pathfinder Tokens: Bestiary`
  - `Call Fluxwraith`
- **Necromancer**
  - `Amalgamate`
  - `Bind Heroic Spirit` - On Successful Attack (Currently does nothing as the system doesn't have this effect)
  - `Bloody Tendril`
  - `Conglomerate of Limbs`
  - `Create Thrall`
    - _Puppeteer_ - Basic support (does not handle 1 / round atm)
    - _Spirit_ - Adds two new strike damage types
    - _Bone_ - Adds 5 speed to all thralls
    - _The Hallowed Dead_
    - _The Unholy Dead_
    - _Become as Spirit_ - Applies the effect on thrall destroying spells
    - _Blood_ - Heals on thrall destroying spells
    - _Reach of the Dead_ - Handle summon range change
  - `Inevitable Return`
  - `Living Graveyard`
  - `Perfected Thrall`
  - `Recurring Nightmare`
  - `Skeletal Lancers`
- **Wall**
  - `Prismatic Sphere`
  - `Prismatic Wall`
  - `Wall of Ice`
  - `Wall of Fire` - Requires `JB2a` of some kind (does NOT actually auto roll damage)
  - `Wall of Flesh` - does NOT actually auto roll damage or do vision for eyes
  - `Wall of Force`
  - `Wall of Stone` - Implementation Detail, each segment has the stats of 10 ft. of wall
  - `Wall of Shadow`
  - `Wall of Thorns` - Does not implement cover
- **Misc**
  - `Avenging Wildwood`
  - `Containment` - Art Requires `JB2a`
  - `Dancing Blade` - Art Requires `JB2a`
  - `Dragon Turret`
  - `Duplicate Foe` - Note: Does not work on Kineticist, does not copy over magical weapons only the strike form of them
  - `Ember Doppelgänger`
  - `Floating Flame` - Art Requires `JB2a`
  - `Healing Well`
  - `Horde of Underlings`
  - `Illusory Creature`
  - `Instant Minefield`
  - `Light` - Only works when not targetting anyone (Art Requires `JB2a`)
  - `Mislead`
  - `Project Image`
  - `Protector Tree` - Does not do any automation as of yet
  - `Shadow Self`
  - `Telekinetic Hand` - Art Requires `JB2a`
  - `Wooden Double` - Places Wooden Double, and then asks you to step, also handles the damage overflow if you toggle the setting

### Feats / Features

- **Commander**
  - `Plant Banner` - Basic Case (no handling of feat interactions beyond base case atm)
- **Kineticist**
  - `Fearsome Familiar`
  - `Timber Sentinel` - Does not do any automation as of yet
  - `Jagged Berm` - Requires `JB2a` free for the spikes
  - `Ignite the Sun` - Requires `JB2a` for fx
- **Thaumaturge**
  - `Mirror's Implement` - Also incldues automation on deletion of extra tokens, updating combatant, etc.
- **Misc**
  - `Call Ursine Ally`
  - `Channel Draconic Essence`
  - `Necrologist Dedication` - Can sync health automatically to the summoner if you have the `PF2e Toolbelt` feature enabled
  - `Reflexive Devotion`
  - `Swarmkeeper Dedication` - Can sync health automatically to the summoner if you have the `PF2e Toolbelt` feature enabled

### Items

- **Mundane**
  - `Torch`
  - `Lantern (Bull's Eye)`
  - `Lantern (Hooded)`
  - `Candle`
- **Wondrous Figurine**
  - `Bismuth Leopard`
  - `Jade Serpent`

### SF2e

- **Spells**
  - `Summon Robot`
- **Mechanic**
  - `Mine`
  - `Double Deploy`

## Monster Actions

- `Ankou`
  - `Shadow Doubles`
- `Ozthoom`
  - `Shadow Doubles`

## Supported House Rules

- **Summon Spells are Rank + 1**. - Treat summon spells as rank + 1 for creatures it summons
- **Summon Spells Scale to Max Level** - This uses PF2e Workbench's Scale to level code to scale creatures summoned via traditional summoning spells (IE Summon Animals etc.) to the stats of a creature of the highest level that spell rank can summon.

## Other Settings/Support

- `Thrall Expiration Date` - Setting to have thralls auto expire (delete themselves when their effect is removed)
- `Refresh Summons` - Setting which when enabled will cause conditions that manipulate the actor's Spell DC (IE frightened, sickened, stupefied) to refresh their summons and thus updating any DCs/Attacks on them
- `Disableable Summons` - At the top of the stting is a button that opens a dialog that lets you configure which summons automation you want enabled

  <img width="400" alt="image" src="https://github.com/user-attachments/assets/a3dacc09-ef60-4305-99e9-68dee50c89cb" />

- `Customizable Summons and their art` - On item that summons (Spell/Action/Equipment/ etc.) there is a new sheet header button that will allow you to customize the summon as you wish

  <img width="400" alt="image" src="https://github.com/user-attachments/assets/098566d5-74ff-4b24-bfd7-bd1ccc7279fe" />

## Contributors

You can see everyone else who contributed to the module [here](CONTRIBUTORS.md)

## Assets

- `Tempest of Shades` - (credit @Chasarooni, under the [CC BY-NC](https://creativecommons.org/licenses/by-nc/4.0/) license)
- `Healing Servitor` - (credit @Chasarooni, under the [CC BY-NC](https://creativecommons.org/licenses/by-nc/4.0/) license)
- `Mechanic Mines` - (credit @Sasane, under the [CC BY-NC](https://creativecommons.org/licenses/by-nc/4.0/) license)
- `Plant Banner` - (credit @Chasarooni, under the [CC BY-NC](https://creativecommons.org/licenses/by-nc/4.0/) license)
- `Dragon Turret` - (credit @Chasarooni, under the [CC BY-NC](https://creativecommons.org/licenses/by-nc/4.0/) license)
- `Protector Tree` - (credit @Chasarooni, under the [CC BY-NC](https://creativecommons.org/licenses/by-nc/4.0/) license)
- `Bloody Tendril` - (credit @Chasarooni, under the [CC BY-NC](https://creativecommons.org/licenses/by-nc/4.0/) license)
- The following were Made with assets from 2-Minute Tabletop
  - `Lantern`
  - `Candle`
  - `Torch`
