## Unreleased

## 2.22.1

- **Updated**
  - Modified `Thrall Charge` setting to use the rank of the item (💻 @Sant1FG)

## 2.22.0

- **New**
  - Added Support for:
    - `Containment` - Art Requires `JB2a`
- **Updated**
  - Fixed bug causing all summons to fail introduced in `2.21.4`

## 2.21.4

- **Updated**
  - (💻 @Suldrun45) Fix some flags to improve cross system compatability with Sf2e
  - (🐛 @Suldrun45) Fix for `Living Graveyard` special support
  - Modified `Thrall Charge` setting to use the rank of the item (🐛 @Sant1FG)

## 2.21.3

- Fix Illusory Creature not working due to variable misname

## 2.21.2

- Fixed bug causing Thrall summon to fail if Summoning token is webm (🐛 @authorlogsdontg-oss)

## 2.21.1

- Fixed bug causing `Thralls` to not auto delete when time is passed and they are summoned by a player (🐛 @authormichaelkedar )

## 2.21.0

- **New**
  - Added Support for:
    - `Ember Doppelgänger`
- **Updated**
  - `Thralls` - Added Icons for each damage type to improve `PF2e HUD` usability
  - Fixed issue with `Thrall Charge` setting and localization (🐛 @Sant1FG)
  - Fixed bug with Shared health setup (🐛 @Absion)

## 2.20.6

- **Updated**
  - Added missing `Mindless` and `Thrall` traits from Thralls (🐛 @NidomeUK)
  - Disabled Flanking on many of the summons including `Wall of Thorns` (🐛 @MothMariner)

## 2.20.5

- Actually packed previous release

## 2.20.4

- Update Mechanic's Mine to Tech Core (💻 @Sasane)
- Fix Mirror Thaumaturge going out of initiative (💻 @Sasane)
- Updated French translation (🌐 @rectulo)

## 2.20.3

- Added link to restrained in Conglomerate of Limbs

## 2.20.2

- Fixed accidental exclusion of `Avenging Wildwood` from packs

## 2.20.1

- **Updated**
  - Queries the owner of the `Mirror Thaumaturge` as opposed to the GM if the owner is active for any related automation (💡 @sasane)

## 2.20.0

- **New**
  - Added support for:
    - `Architect of Flame` (💡 @thecoolersub)
- **Updated**
  - Fixed size on Dragon Turret (🐛 @bengiyo)
  - Fixed sizing issue on `Duplicate Foe` (🐛 @TheTenk)

## 2.19.2

- Actually included the setting to automatically apply `Thrall Charge` effect to your first target (🐛 @Tthief)

## 2.19.1

- Updated Chinese translation (🌐 @AlphaStarguide)

## 2.19.0

- **New**
  - Added support for:
    - `Wall of Force`
    - `Reach of the Dead` - Have the Roll Option active (will require you to fix the Roll Option rule element yourself or wait till the system does) and then cast a summoning spell handled in this module while targetting your thrall that will be the source (💡 @TheTenk)
    - `The Unholy Dead`

## 2.18.0

- **New**
  - Handled `Channel Draconic Essence` & `Reflexive Devotion` (💡 @t-santana)
  - Added a new setting to automatically apply `Thrall Charge` effect to your first target (💡 @TheTenk)
- **Updated**
  - Fixed how Eidolons are handled to be handled properly (🐛 @JacksonBockus)

## 2.17.1

- Fixed an issue with the choices for `Horde of Underlings` not working as expected

## 2.17.0

- **New**
  - `Horde of Underlings`
- **Updated**
  - Fixed uuid link for `Bind Heroic Spirit`
  - Fixed issue with customizing names of summons working incorrectly (🐛 @TheTenk)
  - Added localization for the `<Summoner>'s <Summon Name>` to better fit other languages

## 2.16.4

- Fixed issue with `Ignite the Sun` dc in summon (🐛 @thecoolersub)

## 2.16.3

- **Updated**
  - Fixed issue with `Ignite the Sun` damage in summon (🐛 @thecoolersub)
  - Fixed issue with `Bind Heroic Thrall` summoning on success not critical success (🐛 @august-k)
  - Changed setting comparison and added a reset settings button to the header (🐛 @Airanuva)
  - Removed system version requirement

## 2.16.2

- Fixed the `PF2e Toolbelt` flags being used to function properly

## 2.16.1

- Fixed incorrect linking of `Health` as opposed to `TimeEvents`
- Updated french translation (🌐 @rectulo)

## 2.16.0

- **New**
  - Added an API to access the `summon` function
  - Added the following new macros:
    - `Configure Enabled Summons Dialog` - Quick macro to access the menu in the settings
  - `Delete all your Thralls on Scene` - If the user has permission to, will delete either all thralls of their selected token or of their character (after a yes/no prompt)
  - `Summon API - Example A` - Provided a basic example to summon a single elemental based on your level
- **Update**
  - Updated all summons to use `PF2e Toolbelt`'s share timestamp feature atm (💡 @Vauxs)
  - Refactored some code to remove bugs and increase readability

## 2.15.5

- Fixed issue introduced by code changes for `Blood` automation in `2.15.3`

## 2.15.4

- Updated french translation (🌐 @rectulo)

## 2.15.3

- Updated `Blood` automation to auto populate the necromancer as the target for `Target Helper` (💻 @idontplaythisgame)
- Removed erroneous `Jb2a` requirement for `Wall of Flesh` (🐛 @Tan)
- Added one to `Ignite the Sun`
- Added a notification the first time a JB2a requiring summon is used each session letting the user know they're missing it

## 2.15.2

- Fixed the error caused in `2.15.1` (🐛 @MrVauxs)

## 2.15.1

- Removed vestigial toolbelt code causing issue

## 2.15.0

- **New**
  - Added support for `Wall of Flesh`
- **Update**
  - Updated minimum `Foundry Summons` version to `2.6.0`
  - Fixed bug with Automation for Grim Fascination `Blood` (💻 @idontplaythisgame)
  - Added support for single gate fire kineticist damage upgrade for `Ignite the Sun` (💡 @thecoolersub)
  - Fixed `Ignite the Sun` damage boost to exclude itself
  - Simplified code for `Wall of Shadow`
  - Added more localization options for `Walls`

## 2.14.0

- **New**
  - Added Support for:
    - `Marvelous Mount`
    - `Ignite the Sun`
  - Automation for Grim Fascination `Blood` (💡💻 @idontplaythisgame)
- **Update**
  - Fixed bug causing `Become as Spirit` automation to fail on spell cast

## 2.13.1

- **Update**
  - Fixed missing UUID for `Amalgamate`

## 2.13.0

- **New**
  - Support for:
    - `Incarnate Skeletal Giant` (💡 @Sol (Veronica))
    - `Amalgamate`
    - `Project Image`
    - `Mislead`
  - Automation for `Become as Spirit` (💡 @Tenk)
  - Added module setting to disable summon ping (💡 @dharkus5000)
- **Update**
  - Reworked slug backup so it doesn't need to be manually added

## 2.12.1

- **Update**
  - Fixed bug with Fearsome Familiar where misnamed variable lead to no summon options

## 2.12.0

- **New**
  - Fearsome Familiar (❔ @thecoolersub)
- **Update**
  - Fixed customization not working for sf2e (🐛 @mechamaya)

## 2.11.3

- Fixed issue with skeletal lancers thrall (🖥️@Suldrun45)

## 2.11.2

- Fixed issue with perfected thrall (🖥️@Suldrun45)

## 2.11.1

- **Update**
  - Updated art for most thralls to use `PF2e Bestiaries` (@ricothebold)

## 2.11.0

- **New**
  - Added a custom `Thrall Boost` spell
    - This includes an effect which will boost thrall damage
    - Added optional dependency for `PF2e Brewrata` to allow easy swapping of the spell
- **Update**
  - Modified all thralls with additional boosts to instead apply those when `Spell Effect: Thrall Boost` is on them
  - Updated flag selection rule elements to work in SF2e
  - Fixed damage on perfected thrall (@Suldrun45)
  - Made the downstream requirements from Foundry Summons explicit in this module to prevent the old foundry no install dependencies meme

## 2.10.6

- Fixed issue with customization not working

## 2.10.5

- **Updated**
  - Fixed error introduced in `2.10.2` causing customization to not work (🐛 @A Helpful Drow)
  - Added option to customize actor image for summons
  - Added automated adding of bone speed bonus to summons
  - Fixed thrall art override being swapped for `spirit` and `bone`

## 2.10.4

- Updated Chinese translation (🌐 @AlphaStarguide)

## 2.10.3

- Fixed issue caused for `Create Thrall` in the last update

## 2.10.2

- **Updated**
  - Added feature specific base thrall art override
  - Added support for wildcard on customizing token
  - Trying a new release method

## 2.10.1

- Added the `mindless` trait to thralls

## 2.10.0

- **New**
  - Added support for `Bloodied Tendrils` _includes some neat little art I drew up_ (❔ @harisbinali)
- **Updated**
  - Fixed all existing necromancer spell handling (and the actors) to use the new thralls and spells as opposed to how they worked in the playtest
  - Made changes to how `The Hallowed Dead` was supported
  - Remove compatability patch for v12

## 2.9.1

- **Updated**
  - Update the creation count for `Create Thrall` to use the method from `Impossible Magic` as opposed to its playtest variant
  - Added very basic support for `Puppeteer` (currently it just adds a blanket +1 Thrall to `Create Thrall`)
  - Added Support for `The Hallowed Dead`
  - Updated check for `Spiritmonger` to `Spirit`

## 2.9.0

- **New**
  - Added temporary copies of the thralls from the `Impossible Magic Playtest` to make them usable in the `Impossible Magic` system release
    - Mapped the default art to close enough art from various `Pathfinder Tokens` art packs, but this is a holdover until thralls are introduced in the system
- **Updated**
  - **BREAKING** If you have a necromancer built with `Impossible Magic Playtest` you will need to rebuild them in the new system release to work with this release
  - Updated **pf2e** requirement version `8.4.0`
  - Remapped all necromancer `Impossible Magic Playtest` UUIDs to the new `Impossible Magic` system UUIDs
  - Added automated release option

## 2.8.7

- Fixed bug causing thralls to not have their attack value updated to match the spell attack roll (🐛 @Sol (Veronica))

## 2.8.6

- Updated Polish translation (🌐 @Lioheart)

## 2.8.5

- Pass level data of the summoner token to their summons (🐛 @silentbrad)

## 2.8.4

- Updated french translation (🌐 @rectulo)

## 2.8.3

- Fixed Incorrect AC (using Spell DC instead of Spell Attack) for `Illusory Creature` (🐛 @Happy)

## 2.8.2

- `Illusory Creature` now also updates the summon's Actor Image as well

## 2.8.1

- Fixed improper uuid for `Illusory Creature` (🐛 @Maple)

## 2.8.0

- **New**
  - `Illusory Creature` support (💡 @Maple)
  - `Wall of Thorns` support _does not implement cover_ (💡 @David Silver)
  - `Wondrous Figurine - Bismuth Leopard` support
- **Updated**
  - Added a name update for `Jade Serpent`
  - Added localization for summon menu options
  - Locked preview rotation for summons with a max range
  - Updated chinese translation (🌐 @AlphaStarGuide)

## 2.7.1

- **Updated**
  - Fixed issue causing `Mirror's Implement` dismissal dialogue to appear outside of tokens iwth the effect when knocked unconscious (🐛 @sasane)

## 2.7.0

- **New**
  - `Bilocation` support _for PCs_ (💡 @sasane)
- **Updated**
  - `Mirror Implement`'s range is now accurately shown
  - Fixed spelling issue with a setting

## 2.6.0

- **New**
  - `Mirror Implement` Thaumaturge support
- **Updated**
  - Added a default pick for `Dancing Blade`
  - Added a way in specific summons to exclude default summoned traits from some summon

## 2.5.4

- Fixed bug introduced in `2.2.0` that was causing summons such as `Wall of Stone` to break due to issue with function `crosshairParameters` (🐛 @mgoldstein322)

## 2.5.3

- **Update**
  - Updated polish translation (🌐 @lioheart)

## 2.5.2

- **Update**
  - Fixed error with new `Light` spell dialogue (🐛 @Ottyn)

## 2.5.1

- **Update**
  - Fixed unnecessary basic tag on some of the parts of `Prismatic Wall` saves (🐛 @rectulo)
  - Fix Mechanic's Mine Automation (💻 @Sasane)
  - Updated french translation (🌐 @rectulo)
  - Updated chinese translation (🌐 @AlphaStarGuide)

## 2.5.0

- **New**
  - `Prismatic Wall` support
- **Updated**
  - `Light` spell will now ask you before summoning when you have no target (💡 @TheTenk)
  - Removed the source from the releases to improve file size

## 2.4.1

- **Updated**
  - Added a section on `Prismatic Sphere` to show what it blocks currently

## 2.4.0

- **New**
  - `Prismatic Sphere` support (💡 @FunFun)
- **Updated**
  - Handles level data now to summon on the same level as the summoner
  - Added better handling for grabbing the DC from the spell cast
  - Fixed some missing action categorization on a few action

## 2.3.3

- Updated polish translation (🌐 @lioheart)
- Updated chinese translation (🌐 @AlphaStarGuide)

## 2.3.2

- Updated range detection so it fallsback to `feet` regardless of your chosen language

## 2.3.1

- Fixed damage scaling on `thrall` being higher than accurate (🐛 @Sol (Veronica))

## 2.3.0

- **New**
  - `Dancing Blade` support (💡 @t-santana)
    - **Note** requires jb2a for the art to show
    - Also supports `Amped` and `Non Amped` casting

## 2.2.2

- Updated french translation (🌐 @rectulo)

## 2.2.1

- Fixed issue with missing pack items

## 2.2.0

- **New**
  - Added support for `Wall of Shadow`
  - Added range checking for spells (Also supports `Reach Spell` modifying said range)
    - Note this relies on newly added localization and only supports `feet` currently (or it's equivalent) but it will fall back to the english translation if the translation for it isn't inputted yet for your language
- **Updated**
  - Updated workflow for the placement of straight walls to make the controls more intuitive
  - Added some coloration to the `Wall` spell controlling token to clarify what it controls
  - Fixed bug with `Image Only` toggle in forge (🐛 @pv42)
  - Reworked some backend code to improve maintainability
  - Migrated compendiums properly

## 2.1.2

- Updated all translations to fix a bug causing the minion reminder tooltip to spill into the message

## 2.1.1

- Added missing packs

## 2.1.0

- Added support for `Wall of Ice`

## 2.0.5

- Fixed bug causing `Planted Banner` not to spawn (🐛 @MystiKitt)

## 2.0.4

- Use elite/weak level adjustment for determining allowed summons (💻🐛 @pv42)

## 2.0.3

- Fixed the `Instant Minefield` count (💻🐛 @pv42)
- Updated french translation (🌐 @rectulo)
- Updated polish translation (🌐 @lioheart)
- Updated chinese translation (🌐 @AlphaStarGuide)

## 2.0.2

- Fixed issue with specific summons not working in `SF2e` system (🐛 @Sasane)

## 2.0.1

- Fixed issue causing the module to fail in the `SF2e` system (🐛 @Sasane)

## 2.0.0

- Updated to support Fvtt `v14` (new minimum is `v13`)
- Added support for `PF2e Anachronism` for the `SF2E` system

## 1.27.1

- Fixed bug causing module to fail (🐛 @Ottyn)

## 1.27.0

- **New**
  - Added Support for:
    - `Ankou`/`Ozthoom`'s `Shadow Doubles` ability
    - `Instant Minefield` (💡 @pv42)
    - `Necrologist's Horde` - Can sync health automatically to the summoner if you have the `PF2e Toolbelt` feature enabled (💡 @digitalshadowhawk)

## 1.26.1

- **New**
  - Automatically links up `Swarmkeeper's Swarm`'s Health to the summoner if you have the `Pf2e Toolbelt` feature enabled
- **Updated**
  - Fix `Swarmkeeper's Swarm` Crosshair snapping and size

## 1.26.0

- **New**
  - Added support for the following:
    - `Healing Well` (💡 @Jamz)
    - `Swarmkeeper's Swarm` - Basic Implementation, does not have a way to sync health to the Swarmkeeper (💡 @Kosovoy)
    - `Torch`
    - `Lantern (Bull's Eye)`
    - `Lantern (Hooded)`
    - `Candle`
- **Updated**
  - Fixed bug causing the `Plant Banner` to not actually apply the +1 against fear

## 1.25.9

- Fixed plant banner range

## 1.25.8

- Fixed the RE for `Plant Banner`

## 1.25.7

- Fixed issue where Commander received the temp HP from `Plant Banner` more intelligently (🐛 @thecoolersub)

## 1.25.6

- Fixed issue where Commander received the temp HP from `Plant Banner` (🐛 @thecoolersub)

## 1.25.5

- Updated polish translation (🌐 @lioheart)

## 1.25.4

- Fixed bug introduced in `1.25.1` that caused dialogue based summons fail

## 1.25.3

- **Updated**
  - Fixed issues with database not properly updating due to `gitignore`
  - Updated french translation (🌐 @rectulo)

## 1.25.2

- **Updated**
  - Made it so house rules only affect `Summon <X>` Spells as opposed to all spells (no more 16 AC walls) (🐛 @Nythz)

## 1.25.1

- **Updated**
  - Fixed issue where summons dialogue opened when opening item sheets

## 1.25.0

- **New**
  - Added support for `Wall of Stone`
- **Updated**
  - Fixed issue where `damage-rolls` were being counted for summon sources
  - Updated chinese translation (🌐 @AlphaStarGuide)

## 1.24.0

- **New**
  - Added support for `Shadow Self`
- **Update**
  - Fixed `Wall of Fire` for non-gm players
  - Updated infrastructure to better support future Wall spells
  - Added more clarity on the `Jagged Berm` spikes text for showing the count

## 1.23.2

- Fix `Jagged Berm` HP Scaling

## 1.23.1

- Fixed issues with the packs

## 1.23.0

- **New**
  - Added support for `Jagged Berm` (💡 @Kosovoy)
    - Requires `Jb2a` (free or premium) for the spikes

## 1.22.2

- Fixed Manifest issue (🐛 @Sasane, @Durak)

## 1.22.1

- Fix manifest to work for sf2e (@Sasane)

## 1.22.0

- **New**
  - Added support for `SF2e`
    - Thanks to help on that from (@Mistress Rui)
    - Updated french translation (🌐 @rectulo)

## 1.21.0

- **New**
  - Added support for `Dragon Turret` (🎨 by @Chasarooni) (✋ @tunderpower)
- **Updated**
  - Handled situation where a token has no actor breaking `Wall of Fire` (🐛 @zionhian)
  - Added `Floating Flame` and `Avenging Wildwood` to summon's who's DCs are linked to their summoner
  - Updated chinese translation (🌐 @AlphaStarGuide)

## 1.20.3

- Push data from `0.20.2`

## 1.20.2

- Actually display the new release

## 1.20.1

- Added localization options for some of the new popups

## 1.20.0

- **New**
  - Added customization of the summons
    - For items that have summons attached to them (or spells), you can now click the little customization icon at the top to make modifications to the summons attached to this item
      - Currently supported are: `Token Art`, `Scale`, `Name`, `Dyn. Ring Enabled`, `Dyn. Ring Subject`, `Dyn. Ring Correction`

## 1.19.1

- **Updated**
  - Fixed `line` icon for Wall text
  - Fix bug with `EnrichHTML` for v12 (@Razytos)

## 1.19.0

- **Added**
  - Added all included art to the `Pathfinder Tokens: Character Gallery`
  - Support for `Wall of Fire` (Requires `JB2a` of some kind)
- **Updated**
  - Changed filepath for `languages` to `lang` to support VS code extension for localization
  - Updated chinese translation (🌐 @AlphaStarGuide)
  - Updated french translation (🌐 @rectulo)

## 1.18.0

- **New**
  - Added Support for the following
    - `Avenging Wildwood`
- **Updated**
  - Added a save/damage roll to `Floating Flame`
    - (as with any save/damage roll related to spells will not always grabt he full nuance of any other modifications aside from conditions modifying the save DC ie Frightened)
  - Added an effect to `Summon Healing Servitor's` Arrival ability `Servitor's Protection`
  - `Plant Banner` now also will handle any relevant summons/ non combat minions as well

## 1.17.1

- **Updated**
  - Updated required `Foundry Summons` version to `2.5.0`

## 1.17.0

- **New**
  - Added basic support for `Protector Tree` & `Timber Sentinel`
    - Any automation aside from summoning one will be handled on a seperate release
- **Updated**
  - Refactored some of the Specific Summons code to be more readable
  - Updated polish translation (🌐 @lioheart)
  - Updated chinese translation (🌐 @AlphaStarguide)

## 1.16.2

- Fixed bug where clicking cancel on the `Disableable Summon Triggers` menu

## 1.16.1

- **New**
  - Added chinese translation (🌐 @AlphaStarguide)
- **Update**
  - Fixed issue where disabled summons setting was visible

## 1.16.0

- **New**
  - `Disable Specific Summons Automation`
    - Adds a new button in settings to disable specific summons automation

## 1.15.2

- Handled error that popped up for things cast that have no summons

## 1.15.1

- **Updated**
  - Updated polish translation (🌐 @lioheart)
  - Updated french translation (🌐 @rectulo)

## 1.15.0

- **New**
  - `Attack of the Thralls`
    - Necromancer's Thralls that have attacks now actually come with them!
    - This also handles the `Spirit Monger` granting them attacks in additional damage types
  - `True Thrall Expiration Date`
    - Added a new setting that when enabled will cause Necromancer's Thralls to be deleted when their expiration date effect is removed (either naturally or manually)
  - `Refresh Summons`
    - In correlation with the other features added a new setting which when enabled will cause conditions that manipulate the actor's Spell DC (IE frightened, sickened, stupefied) to refresh their summons and thus updating any DCs/Attacks on them (**Note.** this does **not** catch all cases so eye any DCs/Attacks on Summons that are based off the Summoner with caution to confirm it is being handled properly)
- **Updated**
  - Updated polish translation (@lioheart)

## 1.14.5

- Update `Conglomerate of Limbs` UUID to use the one from the Playtest module (💻🐛 @pv42)

## 1.14.4

- Fixed bug causing every message to show as `Wooden Double`

## 1.14.3

- Actual fix this issue

## 1.14.2

- **Updated**
  - Fix for summons not working
  - Updated french translation (@rectulo)

## 1.14.1

- Attempted fix

## 1.14.0

- **New**
  - Support for the following:
    - `Wooden Double`
      - 1. Click is a one to summon the double in your place
      - 1. Choose where your token steps to
      - Also adds a setting to support damage overflowing as its own damage message if the damage overflows the `Wooden Double`'s health
- **Updated**
  - Added an additional fallback for when the `sourceID` and `slug` fail, it will attempt to stringify the name to see if it matches a slug
  - Updated french translation (@rectulo)

## 1.13.0

- **New**
  - Support for the following:
    - `Wondrous Figurine: Jade Serpent` - Also supports the Item Activation version
- **Updated**
  - Added a more accurate implementation of the **Commander's** `Plant Banner` using sockets (💡 @ducke)
    - Specifically accurately adding the Temp HP on creation, and then at the start of a creature's turn
  - Updated extract/pack scripts to use @Owave's scripts
  - Updated french translation (@rectulo)
  - Now requires `socketlib` as a dependency

## 1.12.2

- **Updated**
  - Misc code fixes
  - Added a fallback to slug for if the source Item UUID can't be found
  - Updated french translation (@rectulo)

## 1.12.1

- **Updated**
  - Fixed bug causing `Duplicate Foe` to fail on certain strikes (🐛 @Maple)
  - Added a check for the level of the target for `Duplicate Foe`

## 1.12.0

- **New**
  - Support for the following:
    - `Telekinetic Hand`
- **Updated**
  - `Duplicate Foe`'s Level is now the spell rank
  - `Light` & `Floating Flame` now handle the actor image for users of free JB2a

## 1.11.2

- **Updated**
  - Fixed handling of NPC Strikes with `Duplicate Foe`, but actually this time

## 1.11.1

- **Updated**
  - Fixed handling of NPC Strikes with `Duplicate Foe`

## 1.11.0

- **New**
  - Support for `Duplicate Foe` spell

## 1.10.2

- Actually Fixed the `Commander - Plant Banner`

## 1.10.1

- Cleaned up the packages again

## 1.10.0

- **New**
  - Support for the following:
    - `SF2e - Summon Robot` (🖥️ @Sasane)
- **Updates**
  - Fix for `Commander - Plant Banner`
  - Fixed `Necromancer - Summon Thrall` activating on `attack rolls` and `Damage Applied` messages
  - Added CLI to clear up the packs thanks to (@Vauxs)
  - Updated french translation (@rectulo, @Sasane)

## 1.9.0

- **New**
  - **Support For** `Commander - Plant Banner`
    - This is only the start of automation (IE handles the base case but not other effects modifying the banner itself)
    - Those may / hopefully will be handled at a later time
    - Also bless @Vauxs for thinking of crosshairParams to begin with
- **Updates**
  - Fix for missing logic to handle `Bind Heroic Spirit` (@Loki123)
  - Fix for `Light` spell not properly handling higher level casts

## 1.8.3

- **Updates**
  - Fixed bug causing all summons to fail (🐛 @Le Chat Lunatique)

## 1.8.2

- **Updates**
  - Updated `Conglomerate of Limbs` to use the actor from `Pf2e Playtest`
  - Fixed issue where rolls were being counted as a message the summons (@Loki123)

## 1.8.1

- **Updates**
  - Fixed issue with some properties not being optionally chained causing `Manifest Eidolon` to fail

## 1.8.0

- **New**
  - Support for the following:
    - `Conglomerate of Limbs`
    - `Manifest Eidolon` (🖥️ @Sasane)

## 1.7.0

- **New**
  - `Living Graveyard - Movement Summon`
    - On Movement ask the user if they want to summon 3 thralls from the living graveyard (🖥️ @Sasane)
  - `Show Only Token With Art`
    - Adds a setting to default the picker to show only tokens with art
- **Updates**
  - Added localization to some action
  - Updated required version of **Foundry Summons** to `2.3.3`

## 1.6.2

- Handle exception for the Effect Ownership settings, when the token is a wildcard token

## 1.6.1

- Fixed update message not firing for previous version

## 1.6.0

- **New**
  - Support for for SF2e's Mechanic's `Mines` (🎨@Sasane, 🖥️@Sasane)
  - `Update Messages`
    - Little update messages for each new update will appear the first time you open a server after an update
- **Updates**
  - Updated French translation (@rectulo)
  - Updated Polish Translation (@Lioheart)

## 1.5.2

- **Updates**
  - Added handling for art of people who don't own `jb2a_patreon`

## 1.5.1

- **Updates**
  - Fixed bug causing the light spell to not function properly
- **Languages**
  - Added French translation (@rectulo)
  - Updated Polish Translation (@Lioheart)

## 1.5.0

- **New**
  - `House Rule`
    - **Summon Spells Scale to Max Level**
      - This uses PF2e Workbench's Scale to level code to scale creatures summoned via traditional summoning spells (IE Summon Animals etc.) to the stats of a creature of the highest level that spell rank can summon.

## 1.4.0

- **New**
  - Added support for
    - `Call Fluxwraith`
  - Added new option for the House Rule `Summon Spells are Rank + 1`
    - Treats summon spells as one rank higher for the purpose of what creatures they can summon

## 1.3.0

- **New**
  - Add Expiration Date for `Necromancer` thralls
  - Added setting to allow adding an Icon showing the summoner of the creature
  - Added support for these:
    - `Floating Flame` - Art Requires JB2a
    - `Summon Elemental Herald` - Art requires `Pathfinder Tokens: Bestiary`
    - `Inevitable Return` (Necromancer)
- **Fixed**
  - Fixed traits on `Necromancer` Thralls to not include minion or summoned

## 1.2.1

- Fixed bug where specific summon spells might not go off as planned due to level restriction (@Dods)

## 1.2.0

- **New**
  - Added handling for some `Necromancer` spells from the Playtest
    - `Create Thrall`
    - `Perfected Thrall`
    - `Skeletal Lancers`
    - `Living Graveyard` - Currently does **not** handle the sustain action it has
    - `Recurring Nightmares`
    - `Bind Heroic Spirit - On Successful Attack`
  - **_Note._** Currently does not track the time remaining for the summons

## 1.1.3

- Added compatability patch for `fromUuid` for v12 (🐛 @RayG)

## 1.1.2

- Added Polish Translation (@Lioheart)

## 1.1.1

- `Updated`
  - Added `Arrival` and `Depart` actions to the `Incarnate` Summons
    - **_Note_** using these actions directly would be missing any `RollOptions` from the original token/spellcasting and as such extra attention should be paid to specific interactions
    - IE: If you would gain +2 circumstance bonus on saving throws against `Goblins` that would need to be manually toggled
  - Added a `dc` attribute to key the saves on in `Incarnate` actions (captured at the point they are `Arrive`)

## 1.1.0

- `New`
  - Added Summon support for the following spell/feats:
    - `Call Ursine Ally`
    - `Light` (requires JB2a)
    - `Healing Servitor` - Includes homemade art for it
    - `Tempest of Shades` - Includes Homemade art for it
  - Added Feature to allow summons to be named based on the creature that summoned it
  - Added appropriate traits to summons when summoned
- `Updated`
  - Requires **Foundry Summons** `2.3.1`
  - For Summons with 1 option, it now skips straight to the summon interface (@Sasane)

## 1.0.4

- `New`
  - Support for `Phantasmal Minion` spell
- `Fixed`
  - Fixed V12 support (@Sasane)

## 1.0.3

- `Updated`
  - Set the Summon's alliance to that of the summoner (@Sasane)
  - Added a recommendation for the `PF2e Sustain Reminder` module to track summons duration
  - Preparing for future handling of other use cases `Incarnate` spells etc.

## 1.0.2

- Actually released the changes from `1.0.1`

## 1.0.1

- `Changes`
  - a sort order dropdown (@Sasano)
  - a filter by trait when multiple traits were possible (@Sasano)
  - a "Only with image" checkbox (@Sasano)
  - Removed extraneous `Pf2e Toolbelt` code (@Sasano)

## 1.0.0

- `New`
  - Includes support for all official spells with the `Summon` trait
  - When a Spell with the summon tag is `Cast` it will pop up with the Foundry Summons Interface with the appropriate list of summons
  - _Mega Credit to **@Vauxs** for update Foundry Summons which and **@Sasano** for the original macro that interfaced with it <3_
