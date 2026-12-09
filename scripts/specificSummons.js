import {
  ACTIONS,
  ALT_ART,
  CREATURES,
  EFFECTS,
  MODULE_ID,
  RULE_ELEMENTS,
  SIZES,
  SOURCES,
} from "./const.js";
import { isSummonSourceDisabled } from "./disableItems.js";
import {
  errorNotification,
  getAvengingWildwoodStrikeRuleElements,
  getGridUnitsFromFeet,
  getHeightenedValue,
  getTokenDocumentTexture,
  hasAnyJB2A,
  hasNoTargets,
  onlyHasJB2AFree,
} from "./helpers.js";
import {
  dancingWeaponDialog,
  getJB2aPath,
} from "./specificCases/dancingWeapon.js";
import { getFoeInfo } from "./specificCases/duplicateFoe.js";
import { incarnateDetails } from "./specificCases/incarnate.js";
import {
  getBaseThrallArtConfig,
  getStrikeMod,
  getStrikeRE,
} from "./specificClasses/necromancer.js";
import { getEidolon } from "./specificClasses/summoner.js";

export async function getSpecificSummonDetails(
  uuid,
  data = {
    rank: 0,
    summonerLevel: 0,
    dc: 0,
    summonerRollOptions: [],
    itemRollOptions: [],
    targetTokenUUID: null,
    tokenWidth: 1,
    tokenHeight: 1,
    ignoreDialogue: false,
  },
) {
  if (isSummonSourceDisabled(uuid)) {
    return null;
  }

  const SUMMON_HANDLERS = getSummonHandlers();
  const handler = SUMMON_HANDLERS[uuid];
  if (handler) {
    return await handler(data);
  }

  return null;
}

function getSummonHandlers() {
  return {
    // Commander
    [SOURCES.COMMANDER.PLANT_BANNER]: handlers.commander.handlePlantBanner,

    // Incarnate
    [SOURCES.INCARNATE.CALL_FLUXWRAITH]:
      handlers.incarnate.handleCallFluxwraith,
    [SOURCES.INCARNATE.SUMMON_ELEMENTAL_HERALD]:
      handlers.incarnate.handleSummonElementalHerald,
    [SOURCES.INCARNATE.SUMMON_HEALING_SERVITOR]:
      handlers.incarnate.handleSummonHealingServitor,
    [SOURCES.INCARNATE.TEMPEST_OF_SHADES]:
      handlers.incarnate.handleTempestOfShades,
    [SOURCES.INCARNATE.INCARNATE_SKELETAL_GIANT]:
      handlers.incarnate.handleIncarnateSkeletalGiant,

    // Kineticist
    [SOURCES.KINETICIST.ARCHITECT_OF_FLAME]:
      handlers.kineticist.handleArchitectOfFlame,
    [SOURCES.KINETICIST.FEARSOME_FAMILIAR]:
      handlers.kineticist.handleFearsomeFamiliar,
    [SOURCES.KINETICIST.IGNITE_THE_SUN]: handlers.kineticist.handleIgniteTheSun,
    [SOURCES.KINETICIST.JAGGED_BERMS]: handlers.kineticist.handleJaggedBerms,
    [SOURCES.KINETICIST.TIMBER_SENTINEL]:
      handlers.kineticist.handleTimberSentinel,

    // Mechanic
    [SOURCES.MECHANIC.DEPLOY_MINE]: handlers.mechanic.handleDeployMine,
    [SOURCES.MECHANIC.DOUBLE_DEPLOYMENT]:
      handlers.mechanic.handleDoubleDeployment,

    // Misc
    [SOURCES.MISC.AVENGING_WILDWOOD]: handlers.misc.handleAvengingWildwood,
    [SOURCES.MISC.BILOCATION]: handlers.misc.handleBilocation,
    [SOURCES.MISC.CHANNEL_DRACONIC_ESSENCE]:
      handlers.misc.handleChannelDraconicEssence,
    [SOURCES.MISC.CALL_URSINE_ALLY]: handlers.misc.handleCallUrsineAlly,
    [SOURCES.MISC.CONTAINMENT]: handlers.misc.handleContainment,
    [SOURCES.MISC.DRAGON_TURRET]: handlers.misc.handleDragonTurret,
    [SOURCES.MISC.DUPLICATE_FOE]: handlers.misc.handleDuplicateFoe,
    [SOURCES.MISC.EMBER_DOPPELGANGER]: handlers.misc.handleEmberDoppelganger,
    [SOURCES.MISC.FLOATING_FLAME]: handlers.misc.handleFloatingFlame,
    [SOURCES.MISC.HEALING_WELL]: handlers.misc.handleHealingWell,
    [SOURCES.MISC.HORDE_OF_UNDERLINGS]: handlers.misc.handleHordeOfUnderlings,
    [SOURCES.MISC.LIGHT]: handlers.misc.handleLight,
    [SOURCES.MISC.MARVELOUS_MOUNT]: handlers.misc.handleMarvelousMount,
    [SOURCES.MISC.MISLEAD]: handlers.misc.handleMislead,
    [SOURCES.MISC.ILLUSORY_CREATURE]: handlers.misc.handleIllusoryCreature,
    [SOURCES.MISC.INSTANT_MINEFIELD]: handlers.misc.handleInstantMinefield,
    [SOURCES.MISC.PROTECTOR_TREE]: handlers.misc.handleProtectorTree,
    [SOURCES.MISC.PROJECT_IMAGE]: handlers.misc.handleProjectImage,
    [SOURCES.MISC.RAISE_THE_HORDE]: handlers.misc.handleNecrologistsHorde,
    [SOURCES.MISC.REFLEXIVE_DEVOTION]:
      handlers.misc.handleChannelDraconicEssence,
    [SOURCES.MISC.SHADOW_SELF]: handlers.misc.handleShadowSelf,
    [SOURCES.MISC.SWARM_FORTH]: handlers.misc.handleSwarmkeepersSwarm,
    [SOURCES.MISC.TELEKINETIC_HAND]: handlers.misc.handleTelekineticHand,
    [SOURCES.MISC.WOODEN_DOUBLE]: handlers.misc.handleWoodenDouble,

    // Creature Abilities
    [SOURCES.CREATURE_ABILITY.SHADOW_DOUBLES]:
      handlers.creatureAbility.handleShadowDouble,

    // Mundane
    [SOURCES.MUNDANE.CANDLE]: handlers.mundane.candle,
    [SOURCES.MUNDANE.LANTERN_BULLSEYE]: handlers.mundane.lanternBullseye,
    [SOURCES.MUNDANE.LANTERN_HOODED]: handlers.mundane.lanternHooded,
    [SOURCES.MUNDANE.TORCH]: handlers.mundane.torch,

    // Walls
    [SOURCES.WALL.PRISMATIC_SPHERE]: handlers.wall.handlePrismaticSphere,
    [SOURCES.WALL.PRISMATIC_WALL]: handlers.wall.handlePrismaticWall,
    [SOURCES.WALL.WALL_OF_ICE]: handlers.wall.handleWallOfIce,
    [SOURCES.WALL.WALL_OF_FIRE]: handlers.wall.handleWallOfFire,
    [SOURCES.WALL.WALL_OF_FLESH]: handlers.wall.handleWallOfFlesh,
    [SOURCES.WALL.WALL_OF_FORCE]: handlers.wall.handleWallOfForce,
    [SOURCES.WALL.WALL_OF_STONE]: handlers.wall.handleWallOfStone,
    [SOURCES.WALL.WALL_OF_SHADOW]: handlers.wall.handleWallOfShadow,
    [SOURCES.WALL.WALL_OF_THORNS]: handlers.wall.handleWallOfThorns,

    // Necromancer
    [SOURCES.NECROMANCER.AMALGAMATE]: handlers.necromancer.handleAmalgamate,
    [SOURCES.NECROMANCER.BIND_HEROIC_SPIRIT_STRIKE]:
      handlers.necromancer.handleBindHeroicSpiritStrike,
    [SOURCES.NECROMANCER.BLOODY_TENDRILS]:
      handlers.necromancer.handleBloodyTendrils,
    [SOURCES.NECROMANCER.CONGLOMERATE_OF_LIMBS]:
      handlers.necromancer.handleConglomerateOfLimbs,
    [SOURCES.NECROMANCER.CREATE_THRALL]:
      handlers.necromancer.handleCreateThrall,
    [SOURCES.NECROMANCER.INEVITABLE_RETURN]:
      handlers.necromancer.handleInevitableReturn,
    [SOURCES.NECROMANCER.LIVING_GRAVEYARD]:
      handlers.necromancer.handleLivingGraveyard,
    [SOURCES.NECROMANCER.PERFECTED_THRALL]:
      handlers.necromancer.handlePerfectedThrall,
    [SOURCES.NECROMANCER.RECURRING_NIGHTMARE]:
      handlers.necromancer.handleRecurringNightmare,
    [SOURCES.NECROMANCER.SKELETAL_LANCERS]:
      handlers.necromancer.handleSkeletalLancers,

    // Psychic
    [SOURCES.PSYCHIC.DANCING_BLADE]: handlers.psychic.handleDancingBlade,

    // Summon
    [SOURCES.MISC.PHANTASMAL_MINION]: handlers.summon.handlePhantasmalMinion,

    // Summoner
    [SOURCES.SUMMONER.MANIFEST_EIDOLON]:
      handlers.summoner.handleManifestEidolon,

    [SOURCES.THAUMATURGE.MIRRORS_REFLECTION]:
      handlers.thaumaturge.handleMirrorsReflection,

    // Wondrous Figurine
    [SOURCES.WONDROUS_FIGURINE.BISMUTH_LEOPARDS]:
      handlers.wondrousFigurine.handleBismuthLeopards,
    [SOURCES.WONDROUS_FIGURINE.JADE_SERPENT]:
      handlers.wondrousFigurine.handleJadeSerpent,
  };
}

const handlers = {
  commander: {
    handlePlantBanner: (data) => {
      return [
        {
          specific_uuids: [CREATURES.COMMANDER.PLANTED_BANNER],
          noDefaultTraits: true,
          modifications: {
            "system.details.level.value": data.summonerLevel,
            "system.abilities.int.mod": data.int,
          },
          crosshairParameters: {
            snap: {
              position: CONST.GRID_SNAPPING_MODES.CORNER,
            },
          },
        },
      ];
    },
  },

  incarnate: {
    handleCallFluxwraith: (data) => {
      return [
        {
          ...incarnateDetails({
            uuids: [CREATURES.FLUXWRAITH],
            rank: data.rank,
            dc: data.dc,
          }),
          noDefaultTraits: true,
        },
      ];
    },

    handleSummonElementalHerald: (data) => {
      return [
        {
          ...incarnateDetails({
            uuids: Object.values(CREATURES.ELEMENTAL_HERALD),
            rank: data.rank,
            dc: data.dc,
          }),
          noDefaultTraits: true,
        },
      ];
    },

    handleSummonHealingServitor: (data) => {
      return [
        {
          ...incarnateDetails({
            uuids: [CREATURES.HEALING_SERVITOR],
            rank: data.rank,
            dc: data.dc,
          }),
          noDefaultTraits: true,
        },
      ];
    },

    handleTempestOfShades: (data) => {
      return [
        {
          ...incarnateDetails({
            uuids: [CREATURES.TEMPEST_OF_SHADES],
            rank: data.rank,
            dc: data.dc,
          }),
          noDefaultTraits: true,
        },
      ];
    },
    handleIncarnateSkeletalGiant: (data) => {
      return [
        {
          ...incarnateDetails({
            uuids: [CREATURES.INCARNATE_SKELETAL_GIANT],
            rank: data.rank,
            dc: data.dc,
          }),
          noDefaultTraits: true,
        },
      ];
    },
  },

  kineticist: {
    handleArchitectOfFlame: async (data) => {
      const rankEquivalent = Math.floor(data.summonerLevel / 3);
      return await handlers.wall.handleWallOfFire({
        ...data,
        rank: rankEquivalent,
      });
    },
    handleFearsomeFamiliar: (data) => {
      return [
        {
          summonLevel: data.summonerLevel - 4,
          traits: ["elemental"],
        },
      ];
    },
    handleIgniteTheSun: (data) => {
      if (!hasAnyJB2A()) {
        return null;
      }
      return [
        {
          specific_uuids: [CREATURES.IGNITE_THE_SUN],
          noDefaultTraits: true,
          modifications: {
            "system.details.level.value": data.summonLevel,
            "prototypeToken.texture.src": Sequencer.Database.getEntry(
              "jb2a.fireball.loop_no_debris.orange",
            )?.file,
          },
          itemsToAdd: [
            EFFECTS.RULE_EFFECT(
              [
                RULE_ELEMENTS.CLASS_DC_FLAG,
                data.summonerRollOptions?.includes("junction:fire:impulse")
                  ? [RULE_ELEMENTS.FIRE_IMPULSE_SINGLE_GATE_FLAG]
                  : [],
              ].flat(),
            ),
            EFFECTS.KINETICIST.IGNITE_THE_SUN(),
          ],
          crosshairParameters: {
            snap: {
              position: CONST.GRID_SNAPPING_MODES.VERTEX,
            },
          },
        },
      ];
    },
    handleTimberSentinel: (data) => {
      return [
        {
          specific_uuids: [CREATURES.PROTECTOR_TREE],
          noDefaultTraits: true,
          modifications: {
            "system.attributes.hp.max":
              10 + (Math.round(data.summonerLevel / 2) - 1) * 10,
            "system.attributes.hp.value":
              10 + (Math.round(data.summonerLevel / 2) - 1) * 10,
            level: data.summonerLevel,
          },
          crosshairParameters: {
            location: {
              obj: data.position,
              limitMaxRange: getGridUnitsFromFeet(30),
              showRange: true,
            },
          },
        },
      ];
    },
    handleJaggedBerms: (data) => {
      return [
        {
          specific_uuids: [CREATURES.KINETICIST.JAGGED_BERMS],
          noDefaultTraits: true,
          amount: 6,
          modifications: {
            "system.attributes.hp.max":
              20 + Math.floor((data.summonerLevel - 6) / 2) * 10,
            "system.attributes.hp.value":
              20 + Math.floor((data.summonerLevel - 6) / 2) * 10,
            level: data.summonerLevel,
          },
          crosshairParameters: ({ cnt }) => ({
            location: {
              obj: data.position,
              limitMaxRange: getGridUnitsFromFeet(120),
              showRange: true,
            },
            label: {
              text: `${game.i18n.localize(
                "pf2e-summons-assistant.display-text.jagged-berms.berm",
              )} (${cnt + 1} / 6)`,
              dy: -canvas.grid.size * 0.75,
            },
          }),
        },
      ];
    },
  },

  mechanic: {
    handleDeployMine: (data) => {
      return [
        {
          specific_uuids: [CREATURES.MECHANIC.MINE],
          noDefaultTraits: true,
          rank: data.rank,
          modifications: {
            "system.details.level.value": data.summonerLevel,
            "system.resources.dc.value": data.classDC,
            "system.abilities.int.mod": data.int,
          },
          itemsToAdd: data.hasCriticalExplosion
            ? [ACTIONS.MECHANIC.CRITICAL_EXPLOSION()]
            : [],
        },
      ];
    },

    handleDoubleDeployment: (data) => {
      return [
        {
          specific_uuids: [CREATURES.MECHANIC.MINE],
          noDefaultTraits: true,
          rank: data.rank,
          amount: 2,
          modifications: {
            "system.details.level.value": data.summonerLevel,
            "system.resources.dc.value": data.classDC,
            "system.abilities.int.mod": data.int,
          },
          itemsToAdd: data.hasCriticalExplosion
            ? [ACTIONS.MECHANIC.CRITICAL_EXPLOSION()]
            : [],
        },
      ];
    },
  },

  misc: {
    handleAvengingWildwood: (data) => {
      return [
        {
          specific_uuids: [CREATURES.AVENGING_WILDWOOD],
          noDefaultTraits: true,
          modifications: {
            "system.attributes.hp.max": 20 + (data.rank - 2) * 10,
            "system.attributes.hp.value": 20 + (data.rank - 2) * 10,
            "system.attributes.ac.value": data.dc,
            "system.saves.fortitude.value": data.dc - 10,
            "system.saves.reflex.value": data.dc - 10,
            "system.saves.will.value": data.dc - 10,
          },
          itemsToAdd: [
            EFFECTS.RULE_EFFECT(
              getAvengingWildwoodStrikeRuleElements({ rank: data.rank }),
            ),
          ],
        },
      ];
    },
    handleBilocation: async (data) => {
      const actor = game.actors.get(data.summonerActorId);
      const effect = EFFECTS.BILOCATION;
      return [
        {
          specific_uuids: [actor.uuid],
          noDefaultTraits: true,
          isCharacter: true,
          itemsToAdd: [effect],
          crosshairParameters: {
            location: {
              obj: data.position,
              limitMaxRange: getGridUnitsFromFeet(5),
              displayRangePoly: true,
              rangePolyLineColor: 0x0,
              rangePolyFillColor: 0x0,
            },
          },
        },
      ];
    },
    handleCallUrsineAlly: (data) => {
      if (data.summonerLevel < 10) {
        return [{ specific_uuids: [CREATURES.BLACK_BEAR], rank: 3 }];
      } else if (data.summonerLevel < 12) {
        return [{ specific_uuids: [CREATURES.GRIZZLY_BEAR], rank: 4 }];
      } else if (data.summonerLevel < 14) {
        return [{ specific_uuids: [CREATURES.POLAR_BEAR], rank: 5 }];
      } else {
        return [{ specific_uuids: [CREATURES.CAVE_BEAR], rank: 6 }];
      }
    },
    handleContainment: async (data) => {
      const token = await fromUuid(data.targetTokenUUID);

      if (token) {
        const result = data.ignoreDialogue
          ? { choice: "one" }
          : await foundry.applications.api.DialogV2.input({
              classes: [MODULE_ID],
              window: {
                title: "pf2e-summons-assistant.dialog.containment.title",
                icon: "fa-solid fa-hat-wizard",
              },
              content: `
              <label><input type="radio" name="choice" value="cs" checked> ${game.i18n.format("pf2e-summons-assistant.dialog.containment.options.cs")}</label>
              <label><input type="radio" name="choice" value="s" checked> ${game.i18n.format("pf2e-summons-assistant.dialog.containment.options.s")}</label>
              <label><input type="radio" name="choice" value="f" checked> ${game.i18n.format("pf2e-summons-assistant.dialog.containment.options.f")}</label>
            `,
              ok: {
                label: "Select",
              },
            });

        const outcome = result?.choice;
        if (outcome === "cs") {
          return null;
        }
        const imgPath = Sequencer.Database.getEntry(
          "jb2a.wall_of_force.sphere.grey",
        )?.file;

        if (!imgPath) {
          return null;
        }

        return [
          {
            specific_uuids: [CREATURES.CONTAINMENT],
            noDefaultTraits: true,
            rank: data.rank,
            modifications: {
              "system.traits.size.value":
                token?.actor?.system?.traits?.size?.value,
              "system.details.level.value": data.rank,
              "prototypeToken.texture.src": imgPath,
              "system.attributes.hp.max":
                outcome === "f"
                  ? 40 + (data.rank - 4) * 15
                  : 10 + (data.rank - 4) * 5,
              "system.attributes.hp.value":
                outcome === "f"
                  ? 40 + (data.rank - 4) * 15
                  : 10 + (data.rank - 4) * 5,
            },
            tokenModifications: {
              sort: 9999,
            },
            crosshairParameters: {
              distance:
                (token?.actor?.prototypeToken?.width * canvas.grid.distance) /
                2,
              snap: {
                position:
                  token?.actor?.prototypeToken?.width % 2 === 1
                    ? CONST.GRID_SNAPPING_MODES.CENTER
                    : CONST.GRID_SNAPPING_MODES.VERTEX,
              },
              label: {
                text: game.i18n.localize(
                  "pf2e-summons-assistant.display-text.containment",
                ),
              },
              location: {
                obj: token,
                limitMaxRange: 1,
                showRange: true,
              },
            },
          },
        ];
      }
      return null;
    },
    handleChannelDraconicEssence: (data) => {
      const token = canvas.tokens.placeables.find(
        (t) => t?.actor?.id === data.summonerActorId,
      );
      return [
        {
          specific_uuids: [CREATURES.DRACONIC_ESSENCE],
          noDefaultTraits: true,
          crosshairParameters: {
            location: {
              obj: token,
              limitMaxRange: getGridUnitsFromFeet(30),
            },
          },
        },
      ];
    },
    handleDuplicateFoe: async (data) => {
      const token = await fromUuid(data.targetTokenUUID);
      const maxLevel = (data.rank - 7) * 2 + 15;

      if (token) {
        if (token?.actor?.level > maxLevel) {
          errorNotification(
            "pf2e-summons-assistant.notification.duplicate-foe.too-high",
          );
          return null;
        }

        const info = await getFoeInfo(token, data.rank);
        const isFail = data.ignoreDialogue
          ? true
          : await foundry.applications.api.DialogV2.confirm({
              classes: [MODULE_ID],
              content: game.i18n.localize(
                "pf2e-summons-assistant.dialog.duplicate-foe",
              ),
              rejectClose: false,
            });
        const effect = EFFECTS.DUPLICATE_FOE(isFail);
        effect.system.rules.push(...info.strikeRules);
        return [
          {
            specific_uuids: [CREATURES.DUPLICATE_FOE],
            rank: data.rank,
            modifications: {
              ...info.changes,
              "system.details.level.value": data.rank,
            },
            itemsToAdd: [effect, ...(info?.items ?? [])],
            crosshairParameters: {
              texture: getTokenDocumentTexture(token),
              textureScale: token?.texture?.scaleX ?? 1,
            },
          },
        ];
      }
      return null;
    },

    handleDragonTurret: async (data) => {
      return [
        {
          specific_uuids: [CREATURES.DRAGON_TURRET],
          noDefaultTraits: true,
          itemsToAdd: [EFFECTS.RULE_EFFECT([RULE_ELEMENTS.SPELL_DC_FLAG])],
          ...(data.itemRollOptions.length > 0
            ? {
                modifications: {
                  "system.traits.value": [
                    data.itemRollOptions
                      .find((option) =>
                        option.startsWith("spellcasting:tradition:"),
                      )
                      ?.replace("spellcasting:tradition:", ""),
                  ],
                },
              }
            : {}),
        },
      ];
    },
    handleEmberDoppelganger: async (data) => {
      const token = canvas.tokens.placeables.find(
        (t) => t?.actor?.id === data.summonerActorId,
      )?.document;
      if (token) {
        return [
          {
            specific_uuids: [CREATURES.EMBER_DOPPELGANGER],
            rank: data.rank,
            noDefaultTraits: true,
            modifications: {
              "system.details.level.value": data.rank,
              "system.attributes.hp.max": data.rank * 10,
              "system.attributes.hp.value": data.rank * 10,
              img: token.actor.img,
              prototypeToken: {
                ring: token.ring,
                texture: {
                  ...token.texture,
                  tint: "#240801",
                },
              },
            },
            crosshairParameters: {
              texture: getTokenDocumentTexture(token),
              textureScale: token?.texture?.scaleX ?? 1,
            },
            itemsToAdd: [EFFECTS.RULE_EFFECT([RULE_ELEMENTS.SPELL_DC_FLAG])],
          },
        ];
      }
    },

    handleFloatingFlame: async (data) => {
      return [
        {
          specific_uuids: [CREATURES.FLOATING_FLAME],
          noDefaultTraits: true,
          rank: data.rank,
          modifications: {
            "system.details.level.value": data.rank,
            ...(onlyHasJB2AFree()
              ? {
                  "prototypeToken.texture.src":
                    ALT_ART.JB2A_FREE.FLOATING_FLAME.TOKEN,
                  img: ALT_ART.JB2A_FREE.FLOATING_FLAME.ACTOR,
                }
              : {}),
          },
          itemsToAdd: [EFFECTS.RULE_EFFECT([RULE_ELEMENTS.SPELL_DC_FLAG])],
        },
      ];
    },

    handleHealingWell: async (data) => {
      return [
        {
          specific_uuids: [CREATURES.HEALING_WELL],
          noDefaultTraits: true,
          rank: data.rank,
          modifications: {
            "system.details.level.value": data.rank,
          },
        },
      ];
    },

    handleHordeOfUnderlings: async (data) => {
      const damageType = (
        data?.ignoreDialogue
          ? { choice: "bludgeoning" }
          : await foundry.applications.api.DialogV2.input({
              classes: [MODULE_ID],
              window: {
                title:
                  "pf2e-summons-assistant.dialog.horde-of-underlings.title",
                icon: "fa-solid fa-hat-wizard",
              },
              content: `
              <label><input type="radio" name="choice" value="bludgeoning" checked> ${game.i18n.format("PF2E.TraitBludgeoning")}</label>
              <label><input type="radio" name="choice" value="piercing"> ${game.i18n.format("PF2E.TraitPiercing")}</label>
              <label><input type="radio" name="choice" value="slashing"> ${game.i18n.format("PF2E.TraitSlashing")}</label>
            `,
              ok: {
                label: "CONTROLS.CommonSelect",
                icon: "fa-solid fa-sword",
              },
            })
      )?.choice;

      const size = (
        data?.ignoreDialogue
          ? { choice: "med" }
          : await foundry.applications.api.DialogV2.input({
              classes: [MODULE_ID],
              window: {
                title:
                  "pf2e-summons-assistant.dialog.horde-of-underlings.title",
                icon: "fa-solid fa-hat-wizard",
              },
              content: `
              <label><input type="radio" name="choice" value="sm"> ${game.i18n.format("PF2E.ActorSizeSmall")}</label>
              <label><input type="radio" name="choice" value="med" checked> ${game.i18n.format("PF2E.ActorSizeMedium")}</label>
            `,
              ok: {
                label: "CONTROLS.CommonSelect",
                icon: "fa-solid fa-arrow-up-small-big",
              },
            })
      )?.choice;
      return [
        {
          specific_uuids: [CREATURES.UNDERLING],
          noDefaultTraits: true,
          amount: data.rank * 2,
          rank: data.rank,
          modifications: {
            "system.details.level.value": data.rank,
            "system.traits.size.value": size,
          },
          itemsToAdd: [
            EFFECTS.RULE_EFFECT([
              RULE_ELEMENTS.BASIC_STRIKE({
                damageType,
                dice: 1,
                die: "d4",
                attackModifier: 0,
                label: "Underling Attack",
              }),
            ]),
          ],
        },
      ];
    },

    handleInstantMinefield: async (data) => {
      return [
        {
          specific_uuids: [CREATURES.INSTANT_MINEFIELD_MINE],
          noDefaultTraits: true,
          amount: 6,
          rank: data.rank,
          modifications: {
            "system.details.level.value": data.rank,
            "system.skills.stealth.value": data.dc,
            "system.attributes.classDC.value": data.dc,
            hidden: game.user.isGM,
          },
        },
      ];
    },
    handleLight: async (data) => {
      let doSummon = true;
      if (!data.ignoreDialogue && hasNoTargets()) {
        doSummon = await foundry.applications.api.DialogV2.confirm({
          classes: [MODULE_ID],
          window: {
            title: game.i18n.localize(
              "pf2e-summons-assistant.dialog.light.title",
            ),
          },
          content: game.i18n.localize(
            "pf2e-summons-assistant.dialog.light.text",
          ),
          rejectClose: true,
          modal: true,
        });
      }
      if ((hasNoTargets() || data.ignoreDialogue) && doSummon) {
        return [
          {
            specific_uuids: Object.values(CREATURES.LIGHT),
            noDefaultTraits: true,
            rank: data.rank,
            modifications: {
              "system.details.level.value": data.rank,
              ...(onlyHasJB2AFree()
                ? {
                    "prototypeToken.texture.src": ALT_ART.JB2A_FREE.LIGHT.TOKEN,
                    img: ALT_ART.JB2A_FREE.LIGHT.ACTOR,
                  }
                : {}),
            },
          },
        ];
      }
      return null;
    },
    handleMarvelousMount: async (data) => {
      const source = hasNoTargets()
        ? data?.summonerActor
        : game.user.targets?.first()?.actor;
      return [
        {
          specific_uuids: [CREATURES.MARVELOUS_MOUNT],
          rank: data.rank,
          modifications: {
            "system.details.level.value": data.rank,
            "system.attributes.ac.value":
              source?.system?.attributes?.ac?.value ?? 0,
            "system.saves.fortitude.value":
              source?.system?.saves?.fortitude?.value ?? 0,
            "system.saves.reflex.value":
              source?.system?.saves?.reflex?.value ?? 0,
            "system.saves.will.value": source?.system?.saves?.will?.value ?? 0,
            "system.perception.value": source?.system?.perception?.value ?? 0,
          },
          crosshairParameters: {
            snap: {
              position: CONST.GRID_SNAPPING_MODES.VERTEX,
            },
          },
        },
      ];
    },
    handleIllusoryCreature: async (data) => {
      const maxSizeNumber = Math.min(data.rank + 1, SIZES.length);
      ui.notifications.info(
        game.i18n.localize(
          "pf2e-summons-assistant.notification.illusory-creature",
        ),
      );
      const actorUUID = data?.ignoreDialogue
        ? CREATURES.ILLUSORY_CREATURE
        : await foundrySummons.SummonMenu.start({
            noSummon: true,
            filter: (candidateActor) =>
              !candidateActor?.img?.endsWith("default-icons/npc.svg"),
            dropdowns: [
              {
                id: "sortOrder",
                name: game.i18n.localize("DOCUMENT.FIELDS.sort.label"),
                options: [
                  {
                    label: game.i18n.localize("PF2E.CharacterLevelLabel"),
                    value: 1,
                  },
                  {
                    label: `${game.i18n.localize("PF2E.CharacterLevelLabel")} ${game.i18n.localize("pf2e-summons-assistant.dialog.summon.sort.descending")}`,
                    value: 0,
                  },
                ],
                sort: (actorA, actorB, sortIndex) => {
                  const aLevel = actorA.system.details.level.value;
                  const bLevel = actorB.system.details.level.value;
                  if (aLevel === bLevel) {
                    return actorA.name.localeCompare(actorB.name);
                  } else {
                    return sortIndex === 0 ? bLevel - aLevel : aLevel - bLevel;
                  }
                },
              },
              {
                id: "traitsFilter",
                name: game.i18n.localize("PF2E.Traits"),
                options: [
                  { label: "", value: "" },
                  ...[
                    "dragon",
                    "undead",
                    "celestial",
                    "fey",
                    "animal",
                    "construct",
                    "celestial",
                    "plant",
                    "fungus",
                    "elemental",
                    "aberration",
                    "fiend",
                  ]
                    .toSorted((a, b) => a.localeCompare(b))
                    .map((traitName) => ({
                      label: game.i18n.localize(
                        `PF2E.Trait${traitName[0].toUpperCase()}${traitName.slice(1)}`,
                      ),
                      value: traitName,
                    })),
                ],
                func: (filterActor, selectedTrait) => {
                  return (
                    !selectedTrait ||
                    filterActor.system.traits.value.some(
                      (actorTrait) =>
                        selectedTrait.toLowerCase() ===
                        actorTrait.toLowerCase(),
                    )
                  );
                },
              },
            ],
            toggles: [
              {
                id: "proper-size",
                name: "Proper Size",
                default: true,
                func: (toggleActor, isToggleActive) => {
                  return (
                    isToggleActive ||
                    SIZES?.[toggleActor?.system?.traits?.size?.value] <=
                      maxSizeNumber
                  );
                },
                indexedFields: [
                  "system.traits?.size.value",
                  "system.details.level.value",
                  "system.traits.value",
                  "img",
                ],
              },
            ],
          });
      const actor = await fromUuid(actorUUID);
      return [
        {
          specific_uuids: [CREATURES.ILLUSORY_CREATURE],
          modifications: {
            "system.details.level.value": data.rank,
            "system.traits.size.value": actor?.system?.traits?.size?.value,
            img: actor?.img,
            prototypeToken: actor?.prototypeToken,
          },
          tokenModifications: {
            "flags.pf2e.autoscale": false,
          },
          crosshairParameters: {
            texture: getTokenDocumentTexture(actor?.prototypeToken),
            textureScale: actor?.prototypeToken?.texture?.scaleX ?? 1,
            distance: (actor?.prototypeToken.height * canvas.grid.distance) / 2,
          },
          itemsToAdd: [EFFECTS.RULE_EFFECT([RULE_ELEMENTS.SPELL_DC_FLAG])],
        },
      ];
    },
    handleNecrologistsHorde: async (data) => {
      const summonerActor = game.actors.get(data.summonerActorId);
      return [
        {
          specific_uuids: [CREATURES.NECROLOGISTS_HORDE],
          noDefaultTraits: true,
          rank: data.summonerLevel,
          modifications: {
            "system.details.level.value": data.summonerLevel,
            "system.attributes.ac.value":
              summonerActor?.system?.attributes?.ac?.value,
            "system.saves.fortitude.value":
              summonerActor?.system?.saves?.fortitude?.value,
            "system.saves.reflex.value":
              summonerActor?.system?.saves?.reflex?.value,
            "system.saves.will.value":
              summonerActor?.system?.saves?.will?.value,
            "system.perception.value": summonerActor?.system?.perception?.value,
          },
          crosshairParameters: {
            distance: canvas.grid.distance * 1.5,
          },
        },
      ];
    },
    handleShadowSelf: (data) => {
      const token = canvas.tokens.placeables.find(
        (t) => t?.actor?.id === data.summonerActorId,
      )?.document;
      return [
        {
          specific_uuids: [CREATURES.SHADOW_SELF],
          noDefaultTraits: true,
          modifications: {
            img: token.actor.img,
            prototypeToken: {
              ring: token.ring,
              texture: { ...token.texture, tint: Color.fromString("#636363") },
            },
          },
          crosshairParameters: {
            location: {
              obj: data.position,
              limitMaxRange: getGridUnitsFromFeet(10),
              showRange: true,
            },
            icon: {
              texture: texture.src,
            },
          },
        },
      ];
    },

    handleSwarmkeepersSwarm: async (data) => {
      const summonerActor = game.actors.get(data.summonerActorId);
      return [
        {
          specific_uuids: [CREATURES.SWARMKEEPER_SWARM],
          noDefaultTraits: true,
          rank: data.summonerLevel,
          modifications: {
            "system.details.level.value": data.summonerLevel,
            "system.attributes.ac.value":
              summonerActor?.system?.attributes?.ac?.value,
            "system.saves.fortitude.value":
              summonerActor?.system?.saves?.fortitude?.value,
            "system.saves.reflex.value":
              summonerActor?.system?.saves?.reflex?.value,
            "system.saves.will.value":
              summonerActor?.system?.saves?.will?.value,
            "system.perception.value": summonerActor?.system?.perception?.value,
          },
          crosshairParameters: {
            distance: canvas.grid.distance,
            snap: {
              position: CONST.GRID_SNAPPING_MODES.VERTEX,
            },
          },
        },
      ];
    },

    handleTelekineticHand: async (data) => {
      const isInvisible = data.ignoreDialogue
        ? false
        : await foundry.applications.api.DialogV2.confirm({
            classes: [MODULE_ID],
            content: game.i18n.localize(
              "pf2e-summons-assistant.dialog.telekinetic-hand",
            ),
            rejectClose: false,
          });
      const itemsToAdd = [];
      if (isInvisible) {
        const invisible = await fromUuid(EFFECTS.CONDITIONS.INVISIBLE);
        itemsToAdd.push(invisible);
      }
      return [
        {
          specific_uuids: [CREATURES.TELEKINETIC_HAND],
          noDefaultTraits: true,
          rank: data.rank,
          modifications: {
            ...(onlyHasJB2AFree()
              ? {
                  "prototypeToken.texture.src":
                    ALT_ART.JB2A_FREE.TELEKINETIC_HAND.TOKEN,
                  img: ALT_ART.JB2A_FREE.TELEKINETIC_HAND.ACTOR,
                }
              : {}),
          },
          itemsToAdd,
        },
      ];
    },

    handleWoodenDouble: async (data) => {
      return [
        {
          specific_uuids: [CREATURES.WOODEN_DOUBLE],
          noDefaultTraits: true,
          modifications: {
            "system.details.level.value": data.rank,
            "system.attributes.hp.max": 20 + (data.rank - 3) * 10,
            "system.attributes.hp.value": 20 + (data.rank - 3) * 10,
            "prototypeToken.width": data.tokenWidth,
            "prototypeToken.height": data.tokenHeight,
          },
          crosshairParameters: {
            snap: {
              position:
                data.tokenWidth % 2 === 1
                  ? CONST.GRID_SNAPPING_MODES.CENTER
                  : CONST.GRID_SNAPPING_MODES.VERTEX,
            },
            label: {
              text: game.i18n.localize(
                "pf2e-summons-assistant.display-text.wooden-double.place-double",
              ),
            },
            ...(data.position
              ? {
                  location: {
                    obj: data.position,
                    limitMaxRange: 1,
                    showRange: true,
                  },
                }
              : {}),
          },
        },
      ];
    },

    handleProtectorTree: (data) => {
      return [
        {
          specific_uuids: [CREATURES.PROTECTOR_TREE],
          noDefaultTraits: true,
          modifications: {
            "system.attributes.hp.max": 10 + (data.rank - 1) * 10,
            "system.attributes.hp.value": 10 + (data.rank - 1) * 10,
            level: data.rank,
          },
          crosshairParameters: {
            location: {
              obj: data.position,
              limitMaxRange: getGridUnitsFromFeet(30),
              showRange: true,
            },
          },
        },
      ];
    },

    handleProjectImage: (data) => {
      const token = canvas.tokens.placeables.find(
        (t) => t?.actor?.id === data.summonerActorId,
      )?.document;
      return [
        {
          specific_uuids: [CREATURES.PROJECT_IMAGE],
          noDefaultTraits: true,
          modifications: {
            img: token.actor.img,
            prototypeToken: token.toObject(),
            "system.attributes.ac.value":
              token.actor?.system.attributes.ac.value,
            "system.saves.fortitude.value":
              token.actor?.system.saves.fortitude.value,
            "system.saves.reflex.value": token.actor?.system.saves.reflex.value,
            "system.saves.will.value": token.actor?.system.saves.will.value,
          },
        },
      ];
    },
    handleMislead: async (data) => {
      const token = canvas.tokens.placeables.find(
        (t) => t?.actor?.id === data.summonerActorId,
      )?.document;
      const invisible = await fromUuid(EFFECTS.CONDITIONS.INVISIBLE);
      await token.actor.createEmbeddedDocuments("Item", [invisible]);
      return [
        {
          specific_uuids: [CREATURES.MISLEAD],
          noDefaultTraits: true,
          modifications: {
            img: token.actor.img,
            prototypeToken: token.toObject(),
          },
        },
      ];
    },
  },
  creatureAbility: {
    handleShadowDouble: async (_data) => {
      return [
        {
          specific_uuids: [CREATURES.OZTHOOM_SHADOW_DOUBLE],
          noDefaultTraits: true,
          amount: 3,
        },
      ];
    },
  },
  mundane: {
    candle: async (_data) => {
      return [
        {
          specific_uuids: [CREATURES.MUNDANE.CANDLE],
          noDefaultTraits: true,
        },
      ];
    },
    lanternBullseye: async (_data) => {
      return [
        {
          specific_uuids: [CREATURES.MUNDANE.LANTERN_BULLSEYE],
          noDefaultTraits: true,
        },
      ];
    },
    lanternHooded: async (_data) => {
      return [
        {
          specific_uuids: [CREATURES.MUNDANE.LANTERN_HOODED],
          noDefaultTraits: true,
        },
      ];
    },
    torch: async (_data) => {
      return [
        {
          specific_uuids: [CREATURES.MUNDANE.TORCH],
          noDefaultTraits: true,
        },
      ];
    },
  },
  wall: {
    handlePrismaticSphere: (data) => {
      const token = canvas.tokens.placeables.find(
        (t) => t?.actor?.id === data.summonerActorId,
      );

      return [
        {
          specific_uuids: [CREATURES.PRISMATIC_SPHERE],
          noDefaultTraits: true,
          modifications: {
            level: data.rank,
            "system.resources.dc.value": data.dc,
          },
          crosshairParameters: {
            distance: getGridUnitsFromFeet(10),
            location: {
              obj: token,
              limitMaxRange:
                (canvas.grid.distance * token.document.width + 1) / 2,
            },
            snap: {
              position: CONST.GRID_SNAPPING_MODES.VERTEX,
            },
          },
        },
      ];
    },
    handlePrismaticWall: (data) => {
      return [
        {
          specific_uuids: [CREATURES.PRISMATIC_WALL],
          noDefaultTraits: true,
          modifications: {
            level: data.rank,
            "system.resources.dc.value": data.dc,
          },
          crosshairParameters: {
            snap: {
              position:
                CONST.GRID_SNAPPING_MODES.VERTEX |
                CONST.GRID_SNAPPING_MODES.CENTER,
            },
            label: {
              text: game.i18n.localize(
                "pf2e-summons-assistant.display-text.wall.start-point",
              ),
            },
          },
        },
      ];
    },
    handleWallOfIce: async (data) => {
      const type = data.ignoreDialogue
        ? "line"
        : await foundry.applications.api.DialogV2.wait({
            classes: [MODULE_ID],
            window: { title: "Wall of Ice", icon: "fa-solid fa-hat-wizard" },
            content: await TextEditor.enrichHTML(
              `<p>${game.i18n.localize("pf2e-summons-assistant.dialog.choose-type-of")} @UUID[${SOURCES.WALL.WALL_OF_ICE}]</p>`,
            ),
            // This example does not use i18n strings for the button labels,
            // but they are automatically localized.
            buttons: [
              {
                label: "pf2e-summons-assistant.dialog.wall.circle",
                action: "circle",
                icon: "fa-regular fa-circle",
              },
              {
                label: "pf2e-summons-assistant.dialog.wall.line",
                action: "line",
                icon: "fa-solid fa-direction-up-down",
              },
            ],
          });

      return [
        {
          specific_uuids: [CREATURES.WALL_OF_ICE],
          noDefaultTraits: true,
          rank: data.rank,
          modifications: {
            "system.details.level.value": data.rank,
            "system.details.blurb": type,
            "system.attributes.hp.max":
              40 + Math.floor((data.rank - 5) / 2) * 10,
            "system.attributes.hp.value":
              40 + Math.floor((data.rank - 5) / 2) * 10,
          },
          ...(type === "circle"
            ? {
                crosshairParameters: {
                  distance: 10.5,
                  snap: {
                    position:
                      CONST.GRID_SNAPPING_MODES.VERTEX |
                      CONST.GRID_SNAPPING_MODES.CENTER,
                  },
                },
              }
            : {
                crosshairParameters: {
                  label: {
                    text: game.i18n.localize(
                      "pf2e-summons-assistant.display-text.wall.start-point",
                    ),
                  },
                },
              }),
        },
      ];
    },
    handleWallOfFire: async (data) => {
      if (!hasAnyJB2A()) {
        return null;
      }

      const type = data.ignoreDialogue
        ? "line"
        : await foundry.applications.api.DialogV2.wait({
            classes: [MODULE_ID],
            window: { title: "Wall of Fire", icon: "fa-solid fa-hat-wizard" },
            content: await TextEditor.enrichHTML(
              `<p>${game.i18n.localize("pf2e-summons-assistant.dialog.choose-type-of")} @UUID[${SOURCES.WALL.WALL_OF_FIRE}]</p>`,
            ),
            buttons: [
              {
                label: "pf2e-summons-assistant.dialog.wall.circle",
                action: "circle",
                icon: "fa-regular fa-circle",
              },
              {
                label: "pf2e-summons-assistant.dialog.wall.line",
                action: "line",
                icon: "fa-solid fa-direction-up-down",
              },
            ],
          });

      return [
        {
          specific_uuids: [CREATURES.WALL_OF_FIRE],
          noDefaultTraits: true,
          rank: data.rank,
          modifications: {
            "system.details.level.value": data.rank,
            "system.details.blurb": type,
          },
          ...(type === "circle"
            ? {
                crosshairParameters: {
                  distance: 10.5,
                  snap: {
                    position:
                      CONST.GRID_SNAPPING_MODES.VERTEX |
                      CONST.GRID_SNAPPING_MODES.CENTER,
                  },
                },
              }
            : {
                crosshairParameters: {
                  label: {
                    text: game.i18n.localize(
                      "pf2e-summons-assistant.display-text.wall.start-point",
                    ),
                  },
                },
              }),
        },
      ];
    },
    handleWallOfFlesh: async (data) => {
      const type = data.ignoreDialogue
        ? "mouth"
        : await foundry.applications.api.DialogV2.wait({
            classes: [MODULE_ID],
            window: { title: "Wall of Flesh", icon: "fa-solid fa-hat-wizard" },
            content: await TextEditor.enrichHTML(
              `<p>${game.i18n.localize("pf2e-summons-assistant.dialog.choose-type-of")} @UUID[${SOURCES.WALL.WALL_OF_FLESH}]</p>`,
            ),
            buttons: [
              {
                label: "pf2e-summons-assistant.dialog.wall-of-flesh.mouths",
                action: "mouths",
                icon: "fa-solid fa-teeth",
              },
              {
                label: "pf2e-summons-assistant.dialog.wall-of-flesh.eyes",
                action: "eyes",
                icon: "fa-solid fa-eye",
              },
              {
                label: "pf2e-summons-assistant.dialog.wall-of-flesh.arms",
                action: "arms",
                icon: "fa-solid fa-bicep",
              },
            ],
          });

      return [
        {
          specific_uuids: [CREATURES.WALL_OF_FLESH],
          noDefaultTraits: true,
          rank: data.rank,
          modifications: {
            "system.details.level.value": data.rank,
            "system.details.blurb": type,
            "system.attributes.hp.max":
              75 + Math.floor((data.rank - 5) / 2) * 10,
            "system.attributes.hp.value":
              75 + Math.floor((data.rank - 5) / 2) * 10,
          },
          itemsToAdd: [
            EFFECTS.RULE_EFFECT(
              [
                type === "mouths"
                  ? [
                      getStrikeRE({
                        name: "Mouths Bite",
                        slug: "mouths-bite",
                        damageType: "piercing",
                        die: "d6",
                        traits: ["magical"],
                        dice: 2 + Math.floor((data.rank - 5) / 2),
                      }),
                      getStrikeMod(["mouths-bite"], true),
                    ]
                  : [],
                RULE_ELEMENTS.WALL_OF_FLESH_ROLL_OPTION(type),
                RULE_ELEMENTS.SPELL_DC_FLAG,
              ].flat(),
            ),
            type === "arms" ? [await fromUuid(ACTIONS.WALL_OF_FLESH.ARMS)] : [],
          ].flat(),
          crosshairParameters: {
            label: {
              text: game.i18n.localize(
                "pf2e-summons-assistant.display-text.wall.start-point",
              ),
            },
          },
        },
      ];
    },
    handleWallOfForce: async (data) => {
      return [
        {
          specific_uuids: [CREATURES.WALL_OF_FORCE],
          noDefaultTraits: true,
          rank: data.rank,
          modifications: {
            "system.details.level.value": data.rank,
            "system.attributes.hp.max": Math.floor(data.rank / 2) * 20,
            "system.attributes.hp.value": Math.floor(data.rank / 2) * 20,
          },
          crosshairParameters: {
            label: {
              text: game.i18n.localize(
                "pf2e-summons-assistant.display-text.wall.start-point",
              ),
            },
          },
        },
      ];
    },
    handleWallOfStone: async (data) => {
      const max = 120;
      return [
        {
          specific_uuids: [CREATURES.WALL_OF_STONE],
          noDefaultTraits: true,
          rank: data.rank,
          amount: max / 5,
          modifications: {
            "system.details.level.value": data.rank,
          },
          crosshairParameters: ({ cnt, prevSummonedToken }) => ({
            snap: {
              position: CONST.GRID_SNAPPING_MODES.EDGE_MIDPOINT,
              direction: 90,
            },
            label: {
              text: `${max - cnt * 5} / ${max} ft,`,
            },
            ...(prevSummonedToken
              ? {
                  location: {
                    obj: prevSummonedToken,
                    limitMaxRange: 5,
                  },
                }
              : {}),
          }),
        },
      ];
    },
    handleWallOfShadow: async (data) => {
      return [
        {
          specific_uuids: [CREATURES.WALL_OF_SHADOW],
          noDefaultTraits: true,
          rank: data.rank,
          modifications: {
            "system.details.level.value": data.rank,
          },
          crosshairParameters: {
            label: {
              text: game.i18n.localize(
                "pf2e-summons-assistant.display-text.wall.start-point",
              ),
            },
          },
        },
      ];
    },
    handleWallOfThorns: async (data) => {
      return [
        {
          specific_uuids: [CREATURES.WALL_OF_THORNS],
          noDefaultTraits: true,
          rank: data.rank,
          modifications: {
            "system.details.level.value": data.rank,
            "system.attributes.hp.max": 20 + (data.rank - 3) * 5,
            "system.attributes.hp.value": 20 + (data.rank - 3) * 5,
          },
          crosshairParameters: {
            label: {
              text: game.i18n.localize(
                "pf2e-summons-assistant.display-text.wall.start-point",
              ),
            },
          },
        },
      ];
    },
  },
  necromancer: {
    handleAmalgamate: (data) => {
      return [
        {
          specific_uuids: [CREATURES.NECROMANCER.AMALGAMATION],
          noDefaultTraits: true,
          rank: data.rank,
          itemsToAdd: [
            EFFECTS.RULE_EFFECT([
              RULE_ELEMENTS.SPELL_DC_FLAG,
              RULE_ELEMENTS.AMALGAMATE_DAMAGE_BONUS,
            ]),
            EFFECTS.NECROMANCER.THRALL_EXPIRATION(
              {},
              {
                uuid: SOURCES.NECROMANCER.AMALGAMATE,
                necromancerLevel: data.summonerLevel,
                rollOptions: data.summonerRollOptions,
              },
            ),
          ],
        },
      ];
    },
    handleBindHeroicSpiritStrike: (data) => {
      return [
        {
          specific_uuids: [CREATURES.NECROMANCER.THRALL],
          noDefaultTraits: true,
          modifications: {
            ...getBaseThrallArtConfig(data.summonerRollOptions),
          },
          rank: 1,
          itemsToAdd: [
            EFFECTS.NECROMANCER.THRALL_EXPIRATION(data.duration, {
              uuid: SOURCES.NECROMANCER.CREATE_THRALL,
              necromancerLevel: data.summonerLevel,
              rollOptions: data.summonerRollOptions,
            }),
          ],
        },
      ];
    },
    handleBloodyTendrils: (data) => {
      return [
        {
          specific_uuids: [CREATURES.NECROMANCER.BLOODY_TENDRIL],
          noDefaultTraits: true,
          amount: getHeightenedValue({
            baseVal: 3,
            startLvl: 3,
            currLvl: data.rank,
            heightenEvery: 3,
            heightenBonus: 1,
          }),
          rank: data.rank,
          itemsToAdd: [
            EFFECTS.NECROMANCER.THRALL_EXPIRATION(data.duration, {
              uuid: SOURCES.NECROMANCER.BLOODY_TENDRILS,
              necromancerLevel: data.summonerLevel,
              rollOptions: data.summonerRollOptions,
            }),
            EFFECTS.RULE_EFFECT([
              RULE_ELEMENTS.SPELL_DC_FLAG,
              RULE_ELEMENTS.SPELL_RANK_FLAG(data.rank),
            ]),
          ],
        },
      ];
    },

    handleConglomerateOfLimbs: (data) => {
      return [
        {
          specific_uuids: [CREATURES.NECROMANCER.CONGLOMERATE_OF_LIMBS],
          noDefaultTraits: true,
          rank: data.rank,
          modifications: {
            "system.attributes.hp.max": data.rank * 10,
            "system.attributes.hp.value": data.rank * 10,
          },
          itemsToAdd: [
            EFFECTS.RULE_EFFECT([RULE_ELEMENTS.SPELL_DC_FLAG]),
            EFFECTS.NECROMANCER.THRALL_EXPIRATION(data.duration, {
              uuid: SOURCES.NECROMANCER.CONGLOMERATE_OF_LIMBS,
              necromancerLevel: data.summonerLevel,
              rollOptions: data.summonerRollOptions,
            }),
          ],
        },
      ];
    },

    handleCreateThrall: async (data) => {
      const puppeteerBonus = data.summonerRollOptions?.includes(
        "feature:puppeteer",
      )
        ? 1
        : 0;
      const amts = {
        one: 1 + puppeteerBonus,
        two: 2 + puppeteerBonus,
      };

      const result = data.ignoreDialogue
        ? { choice: "one" }
        : await foundry.applications.api.DialogV2.input({
            classes: [MODULE_ID],
            window: {
              title: "pf2e-summons-assistant.dialog.create-thrall.title",
              icon: "fa-solid fa-hat-wizard",
            },
            content: `
              <label><input type="radio" name="choice" value="two" checked> ${game.i18n.format("pf2e-summons-assistant.dialog.create-thrall.options.two", { cnt: amts.two, iconSummon: '<i class="fa-duotone fa-solid fa-wand-magic-sparkles"></i>' })}</label>
              <label><input type="radio" name="choice" value="one"> ${game.i18n.format("pf2e-summons-assistant.dialog.create-thrall.options.one", { cnt: amts.one, s: amts.one > 1 ? "s" : "", iconSummon: '<i class="fa-duotone fa-solid fa-wand-magic-sparkles"></i>', iconCommand: '<i class="fa-solid fa-megaphone"></i>' })}</label>
            `,
            ok: {
              label: "pf2e-summons-assistant.dialog.create-thrall.title",
              icon: "fa-sharp fa-solid fa-tombstone",
            },
          });

      return [
        {
          specific_uuids: [CREATURES.NECROMANCER.THRALL],
          noDefaultTraits: true,
          modifications: {
            ...getBaseThrallArtConfig(data.summonerRollOptions),
          },
          rank: data.rank,
          amount: amts[result.choice],
          itemsToAdd: [
            EFFECTS.NECROMANCER.THRALL_EXPIRATION(data.duration, {
              uuid: SOURCES.NECROMANCER.CREATE_THRALL,
              necromancerLevel: data.summonerLevel,
              rollOptions: data.summonerRollOptions,
            }),
          ],
        },
      ];
    },

    handleInevitableReturn: (data) => {
      return [
        {
          specific_uuids: [CREATURES.NECROMANCER.THRALL],
          noDefaultTraits: true,
          modifications: {
            ...getBaseThrallArtConfig(data.summonerRollOptions),
          },
          rank: data.rank,
          amount: 1,
          itemsToAdd: [
            EFFECTS.NECROMANCER.THRALL_EXPIRATION(data.duration, {
              uuid: SOURCES.NECROMANCER.CREATE_THRALL,
              necromancerLevel: data.summonerLevel,
              rollOptions: data.summonerRollOptions,
            }),
          ],
        },
      ];
    },

    handleLivingGraveyard: (data) => {
      return [
        {
          specific_uuids: [CREATURES.NECROMANCER.LIVING_GRAVEYARD],
          noDefaultTraits: true,
          rank: data.rank,
          itemsToAdd: [
            EFFECTS.RULE_EFFECT([RULE_ELEMENTS.SPELL_DC_FLAG]),
            EFFECTS.NECROMANCER.THRALL_EXPIRATION(data.duration, {
              uuid: SOURCES.NECROMANCER.LIVING_GRAVEYARD,
              necromancerLevel: data.summonerLevel,
              rollOptions: data.summonerRollOptions,
            }),
          ],
        },
        {
          specific_uuids: [CREATURES.NECROMANCER.THRALL],
          noDefaultTraits: true,
          rank: data.rank,
          modifications: {
            ...getBaseThrallArtConfig(data.summonerRollOptions),
          },
          amount: 5,
          itemsToAdd: [
            EFFECTS.NECROMANCER.THRALL_EXPIRATION(data.duration, {
              uuid: SOURCES.NECROMANCER.CREATE_THRALL,
              necromancerLevel: data.summonerLevel,
              castRank: data.rank,
              rollOptions: data.summonerRollOptions,
            }),
          ],
        },
      ];
    },

    handlePerfectedThrall: (data) => {
      return [
        {
          specific_uuids: [CREATURES.NECROMANCER.PERFECTED_THRALL],
          noDefaultTraits: true,
          rank: data.rank,
          itemsToAdd: [
            EFFECTS.NECROMANCER.THRALL_EXPIRATION(data.duration, {
              uuid: SOURCES.NECROMANCER.PERFECTED_THRALL,
              necromancerLevel: data.summonerLevel,
              castRank: data.rank,
              rollOptions: data.summonerRollOptions,
            }),
          ],
        },
      ];
    },

    handleRecurringNightmare: (data) => {
      return [
        {
          specific_uuids: [CREATURES.NECROMANCER.RECURRING_NIGHTMARE],
          noDefaultTraits: true,
          rank: data.rank,
          itemsToAdd: [
            EFFECTS.RULE_EFFECT([
              RULE_ELEMENTS.SPELL_DC_FLAG,
              RULE_ELEMENTS.SPELL_RANK_FLAG(data.rank),
            ]),
            EFFECTS.NECROMANCER.THRALL_EXPIRATION(data.duration, {
              uuid: SOURCES.NECROMANCER.RECURRING_NIGHTMARE,
              necromancerLevel: data.summonerLevel,
              rollOptions: data.summonerRollOptions,
            }),
          ],
        },
      ];
    },

    handleSkeletalLancers: (data) => {
      return [
        {
          specific_uuids: [CREATURES.NECROMANCER.SKELETAL_LANCER],
          noDefaultTraits: true,
          rank: data.rank,
          amount: 5,
          itemsToAdd: [
            EFFECTS.RULE_EFFECT([
              RULE_ELEMENTS.SPELL_DC_FLAG,
              RULE_ELEMENTS.SPELL_RANK_FLAG(data.rank),
            ]),
            EFFECTS.NECROMANCER.THRALL_EXPIRATION(data.duration, {
              uuid: SOURCES.NECROMANCER.SKELETAL_LANCERS,
              necromancerLevel: data.summonerLevel,
              castRank: data.rank,
              rollOptions: data.summonerRollOptions,
            }),
          ],
        },
      ];
    },
  },
  psychic: {
    handleDancingBlade: async (data) => {
      const summonerActor = game.actors.get(data.summonerActorId);
      const isAmped = data?.summonerRollOptions?.includes("amp-spell");
      let weapon = {
        id: "",
        name: "",
        tokenArt: getJB2aPath(
          "jb2a.spiritual_weapon.shortsword.01.spectral.02.green",
        ),
      };
      let dialogResult = {};
      let effect = {};
      if (!data.ignoreDialogue) {
        dialogResult = await dancingWeaponDialog(summonerActor, isAmped);
      }

      if (dialogResult.effect) {
        effect = dialogResult.effect;
      }
      if (dialogResult.weapon) {
        weapon = dialogResult.weapon;
      }

      return [
        {
          specific_uuids: [CREATURES.PSYCHIC.DANCING_BLADE],
          noDefaultTraits: true,
          rank: data.rank,
          modifications: {
            "system.details.level.value": data.rank,
            "prototypeToken.texture.src": weapon.tokenArt,
          },
          itemsToAdd: [effect],
          crosshairParameters: {
            distance: canvas.grid.distance / 4,
          },
        },
      ];
    },
  },

  summon: {
    handlePhantasmalMinion: (data) => {
      return [
        { specific_uuids: [CREATURES.PHANTASMAL_MINION], rank: data.rank },
      ];
    },
  },

  summoner: {
    handleManifestEidolon: async (data) => {
      const uuid = await getEidolon(data.summonerActorId);
      if (uuid) {
        foundrySummons.pick({
          uuid,
        });
      }
      return null;
    },
  },
  thaumaturge: {
    handleMirrorsReflection: async (data) => {
      const actor = game.actors.get(data.summonerActorId);
      const effect = await fromUuid(EFFECTS.THAUMATURGE.MIRRORS_REFLECTION);
      return [
        {
          specific_uuids: [actor.uuid],
          noDefaultTraits: true,
          isCharacter: true,
          itemsToAdd: [effect],
          crosshairParameters: {
            location: {
              obj: data.position,
              limitMaxRange: getGridUnitsFromFeet(15),
              displayRangePoly: true,
              rangePolyLineColor: 0x0,
              rangePolyFillColor: 0x0,
            },
          },
        },
      ];
    },
  },

  wondrousFigurine: {
    handleBismuthLeopards: (data) => {
      return [
        {
          specific_uuids: [CREATURES.LEOPARD],
          amount: 2,
          modifications: {
            name: game.i18n.localize(
              "pf2e-summons-assistant.creature-name.wondrous-figurine.bismuth-leopard",
            ),
            "prototypeToken.name": game.i18n.localize(
              "pf2e-summons-assistant.creature-name.wondrous-figurine.bismuth-leopard",
            ),
            img: "modules/pf2e-summons-assistant/assets/actors/bismuth-leopard.webp",
            "prototypeToken.texture.src":
              "modules/pf2e-summons-assistant/assets/tokens/token/bismuth-leopard.webp",
            "prototypeToken.ring.subject.texture":
              "modules/pf2e-summons-assistant/assets/tokens/subject/bismuth-leopard.webp",
          },
          itemsToAdd: [
            EFFECTS.WONDROUS_FIGURINE.DURATION({ unit: "minutes", amount: 10 }),
            EFFECTS.WONDROUS_FIGURINE.BISMUTH_LEOPARDS(),
          ],
          crosshairParameters: {
            texture:
              "modules/pf2e-summons-assistant/assets/actors/bismuth-leopard.webp",
          },
        },
      ];
    },
    handleJadeSerpent: (data) => {
      return [
        {
          specific_uuids: [CREATURES.GIANT_VIPER],
          modifications: {
            name: game.i18n.localize(
              "pf2e-summons-assistant.creature-name.wondrous-figurine.jade-serpent",
            ),
            "prototypeToken.name": game.i18n.localize(
              "pf2e-summons-assistant.creature-name.wondrous-figurine.jade-serpent",
            ),
          },
          itemsToAdd: [
            EFFECTS.WONDROUS_FIGURINE.DURATION({ unit: "minute", amount: 10 }),
          ],
        },
      ];
    },
  },
};
