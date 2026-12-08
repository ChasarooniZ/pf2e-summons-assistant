import { createThrallAttackInfo } from "./specificClasses/necromancer.js";

export const MODULE_ID = "pf2e-summons-assistant";

export const DEF_TOKEN_CONFIGS = {
  name: "",
  imagePath: "",
  doWildCard: false,
  scale: 1,
  ringEnabled: false,
  subjectTexture: "",
  subjectScaleCorrection: 1,
  actorImg: "",
};

// Source is stored in the SYSTEM IT COMES FROM TO PREVENT ISSUES
export const SOURCES = {
  SUMMON: {
    SUMMON_DRAGON: "Compendium.pf2e.spells-srd.Item.kghwmH3tQjMIhdH1",
    SUMMON_UNDEAD: "Compendium.pf2e.spells-srd.Item.9WGeBwIIbbUuWKq0",
    SUMMON_CELESTIAL: "Compendium.pf2e.spells-srd.Item.lTDixrrNKaCvLKwX",
    SUMMON_FEY: "Compendium.pf2e.spells-srd.Item.hs7h8f4Z1ZNdUt3s",
    SUMMON_ANIMAL: "Compendium.pf2e.spells-srd.Item.4YnON9JHYqtLzccu",
    SUMMON_CONSTRUCT: "Compendium.pf2e.spells-srd.Item.lKcsmeOrgHtK4xQa",
    SUMMON_LESSER_SERVITOR: "Compendium.pf2e.spells-srd.Item.B0FZLkoHsiRgw7gv",
    SUMMON_PLANT_OR_FUNGUS: "Compendium.pf2e.spells-srd.Item.jSRAyd57kd4WZ4yE",
    SUMMON_ELEMENTAL: "Compendium.pf2e.spells-srd.Item.lpT6LotUaQPfinjj",
    SUMMON_ENTITY: "Compendium.pf2e.spells-srd.Item.i1TvBID5QLyXrUCa",
    SUMMON_FIEND: "Compendium.pf2e.spells-srd.Item.29ytKctjg7qSW2ff",
    SUMMON_GIANT: "Compendium.pf2e.spells-srd.Item.e9UJoVYUd5kJWUpi",
    SUMMON_MONITOR: "Compendium.pf2e.spells-srd.Item.ZbEHglw5tkJ3grQZ",
    SUMMON_ROBOT: "Compendium.sf2e.spells.Item.KlJEDmAOk1ztdNFf",
  },
  INCARNATE: {
    TEMPEST_OF_SHADES: "Compendium.pf2e.spells-srd.Item.JLdbyGKhjwAAoRLs",
    SUMMON_HEALING_SERVITOR: "Compendium.pf2e.spells-srd.Item.3r897dYO8oYvuyn5",
    SUMMON_ELEMENTAL_HERALD: "Compendium.pf2e.spells-srd.Item.kVNo3ga0lwLKPrem",
    CALL_FLUXWRAITH: "Compendium.pf2e.spells-srd.Item.i6GUJCWdNu2278oA",
    INCARNATE_SKELETAL_GIANT:
      "Compendium.pf2e.spells-srd.Item.3LPFReFtMPiO0pAk",
  },

  WONDROUS_FIGURINE: {
    JADE_SERPENT: "Compendium.pf2e.equipment-srd.Item.RjJw7iHantxqeJu1",
    BISMUTH_LEOPARDS: "Compendium.pf2e.equipment-srd.Item.04V1qwob0JGPEx3k",
  },

  MISC: {
    AVENGING_WILDWOOD: "Compendium.pf2e.spells-srd.Item.T7N0LrYOLk3SwrFW",
    BILOCATION: "Compendium.pf2e.spells-srd.Item.HHCgEEkeeShVQf8d",
    CALL_URSINE_ALLY: "Compendium.pf2e.feats-srd.Item.kYYB7ziQZjlgQWWu",
    CHANNEL_DRACONIC_ESSENCE:
      "Compendium.pf2e.actionspf2e.Item.Ce9vzE3XWn0u5NcL",
    CONTAINMENT: "Compendium.pf2e.spells-srd.Item.qJQADktwD0x8kLAy",
    DRAGON_TURRET: "Compendium.pf2e.spells-srd.Item.eAOClJ1KRSPik8SX",
    DUPLICATE_FOE: "Compendium.pf2e.spells-srd.Item.73rToy0v5Ra9NvL6",
    EMBER_DOPPELGANGER: "Compendium.pf2e.spells-srd.Item.Vsy8RWuTrdIVDVSm",
    FLOATING_FLAME: "Compendium.pf2e.spells-srd.Item.2ZdHjnpEQJuqOYSG",
    HEALING_WELL: "Compendium.pf2e.spells-srd.Item.CzjQtkRuRlzRvwzg",
    HORDE_OF_UNDERLINGS: "Compendium.pf2e.spells-srd.Item.y5amezSt82FYu9HG",
    ILLUSORY_CREATURE: "Compendium.pf2e.spells-srd.Item.f8SBoXiXQjlCKqly",
    INSTANT_MINEFIELD: "Compendium.pf2e.spells-srd.Item.vuehhQN8gPSpqcEK",
    LIGHT: "Compendium.pf2e.spells-srd.Item.WBmvzNDfpwka3qT4",
    MARVELOUS_MOUNT: "Compendium.pf2e.spells-srd.Item.WPKJOhEihhcIm2uQ",
    MISLEAD:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.u7n6WN7OjHHXTvVa",
    PHANTASMAL_MINION: "Compendium.pf2e.spells-srd.Item.xqmHD8JIjak15lRk",
    PROTECTOR_TREE: "Compendium.pf2e.spells-srd.Item.K9gI08enGtmih5X1",
    PROJECT_IMAGE: "Compendium.pf2e.spells-srd.Item.0873MWM0qKDDv81O",
    RAISE_THE_HORDE: "Compendium.pf2e.actionspf2e.Item.ND1G3s4lXNUAXc1q",
    REFLEXIVE_DEVOTION: "Compendium.pf2e.feats-srd.Item.eAcMHQgfsOePtYgp",
    SHADOW_SELF: "Compendium.pf2e.feats-srd.Item.7YvOqcdp9Z0RALMp",
    SWARM_FORTH: "Compendium.pf2e.actionspf2e.Item.E48YTUyreo1kc9GM",
    TELEKINETIC_HAND: "Compendium.pf2e.spells-srd.Item.pwzdSlJgYqN7bs2w",
    WOODEN_DOUBLE: "Compendium.pf2e.spells-srd.Item.aUMmmtPmBdCdVDed",
  },

  MUNDANE: {
    CANDLE: "Compendium.pf2e.equipment-srd.Item.Ti4gWILk69LPxKuU",
    LANTERN_BULLSEYE: "Compendium.pf2e.equipment-srd.Item.QrNvP9SgnK9DrerA",
    LANTERN_HOODED: "Compendium.pf2e.equipment-srd.Item.dIRZ0LL7G31fJNYz",
    TORCH: "Compendium.pf2e.equipment-srd.Item.8Jdw4yAzWYylGePS",
  },

  CREATURE_ABILITY: {
    SHADOW_DOUBLES: "Actor.KE3Xq3ee3Yzmkygl.Item.Q0VRtsqm6etoZxCa",
  },

  WALL: {
    PRISMATIC_SPHERE: "Compendium.pf2e.spells-srd.Item.PngDCmU0MXZkbu0v",
    PRISMATIC_WALL: "Compendium.pf2e.spells-srd.Item.iL6TujgTCtRRa0Y0",
    WALL_OF_FIRE: "Compendium.pf2e.spells-srd.Item.IarZrgCeaiUqOuRu",
    WALL_OF_FLESH: "Compendium.pf2e.spells-srd.Item.ZLLY6ThJXCCrO0rL",
    WALL_OF_FORCE: "Compendium.pf2e.spells-srd.Item.7Iela4GgVeO3LfAo",
    WALL_OF_ICE: "Compendium.pf2e.spells-srd.Item.R5FHRv7VqyRnxg2t",
    WALL_OF_SHADOW: "Compendium.pf2e.spells-srd.Item.DeF63UTmr7rchF60",
    WALL_OF_STONE: "Compendium.pf2e.spells-srd.Item.kOa055FIrO9Smnya",
    WALL_OF_THORNS: "Compendium.pf2e.spells-srd.Item.KsWhliKfUs3IpW3c",
  },

  COMMANDER: {
    PLANT_BANNER: "Compendium.pf2e.feats-srd.Item.xEeCaJsQeDtRAVk1",
  },

  KINETICIST: {
    ARCHITECT_OF_FLAME: "Compendium.pf2e.feats-srd.Item.cg6iASOmkTadIYCd",
    FEARSOME_FAMILIAR: "Compendium.pf2e.feats-srd.Item.PkQo8tb0Yby1pFU0",
    IGNITE_THE_SUN: "Compendium.pf2e.feats-srd.Item.uKeUPPqV1cNnIy0h",
    JAGGED_BERMS: "Compendium.pf2e.feats-srd.Item.9L6c9sxweM4IdOse",
    TIMBER_SENTINEL: "Compendium.pf2e.feats-srd.Item.aHlcMMNQ85VLK7QT",
  },

  NECROMANCER: {
    AMALGAMATE: "Compendium.pf2e.feats-srd.Item.R3nv6GqV8K6SjGoV",
    BLOODY_TENDRILS: "Compendium.pf2e.spells-srd.Item.qy5NVKy2A3LwNleW",
    CREATE_THRALL: "Compendium.pf2e.spells-srd.Item.1JaRoJvlf8EPvnnD",
    PERFECTED_THRALL: "Compendium.pf2e.spells-srd.Item.34d5j4TJFMwz4b8f",
    SKELETAL_LANCERS: "Compendium.pf2e.spells-srd.Item.7wxPCEuw7XHhnfgf",
    LIVING_GRAVEYARD: "Compendium.pf2e.spells-srd.Item.iCzdCea2tm1oVpRf",
    RECURRING_NIGHTMARE: "Compendium.pf2e.spells-srd.Item.ecXhGEAX3PYd6FqK",
    CONGLOMERATE_OF_LIMBS: "Compendium.pf2e.spells-srd.Item.2isMyTRtpZy0Xinj",

    INEVITABLE_RETURN: "Compendium.pf2e.actionspf2e.Item.9KkkDjNz5HMtutwA",

    // Does not need slug, special case
    BIND_HEROIC_SPIRIT_STRIKE:
      "Compendium.pf2e.spell-effects.Item.z5eKhhGw4vIFg9a9",
  },

  PSYCHIC: {
    DANCING_BLADE: "Compendium.pf2e.spells-srd.Item.ViqzVEprQVzCXZ9f",
  },

  SUMMONER: {
    MANIFEST_EIDOLON: "Compendium.pf2e.actionspf2e.Item.n5vwBnLSlIXL9ptp",
  },

  THAUMATURGE: {
    MIRRORS_REFLECTION: "Compendium.pf2e.actionspf2e.Item.Mh4Vdg6gu8g8RAjh",
  },

  // SF2e
  MECHANIC: {
    DEPLOY_MINE: "Compendium.sf2e.actions.Item.ljJlGPTH8ZNH6DZj",
    DOUBLE_DEPLOYMENT: "Compendium.sf2e.feats.Item.FwHl8SuyRHkMXLOg",
  },
};

export const SOURCE_UUIDS = getAllSourceUUIDs();

export const SLUG_TO_SOURCE = {};

export const CREATURES = {
  AVENGING_WILDWOOD:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.QaUQbc4DMniLj1TG",
  BLACK_BEAR: "Compendium.pf2e.pathfinder-bestiary-2.Actor.xxP5FJotshmUQNtY",
  CAVE_BEAR: "Compendium.pf2e.pathfinder-monster-core.Actor.AZIG0COCaDBronJa",
  COMMANDER: {
    PLANTED_BANNER:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.D8gtAM19NQKqbBfW",
  },
  CONTAINMENT:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.KIKM2fAnKo1S3pey",
  DRACONIC_ESSENCE:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.4PAXYKGTh9bJWnAU",
  DRAGON_TURRET:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.UGy4139EDrjbVDbv",
  DUPLICATE_FOE:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.03gFpid5kBiI3vXS",
  ELEMENTAL_HERALD: {
    AIR: "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.upqvdqYb387AV0mW",
    EARTH:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.9UfzRa3RWxk0CiJU",
    FIRE: "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.RYXePI8AGXkOIOm0",
    METAL:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.etj1RoPaZdXWsiDL",
    WATER:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.5pPl44PJyTu14aZM",
    WOOD: "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.y1WKpar1MIgAN45Y",
  },
  EMBER_DOPPELGANGER:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.aa7bm2V5MnO4585K",
  FLOATING_FLAME:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.HOq9yGxQLhhZcEAP",
  FLUXWRAITH:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.3wO8dqpYCdGhIUla",
  GIANT_VIPER: "Compendium.pf2e.pathfinder-monster-core.Actor.AJ5LuNMVPLCydryP",
  GRIZZLY_BEAR:
    "Compendium.pf2e.pathfinder-monster-core.Actor.6K4RWus85o8iqy0t",
  HEALING_SERVITOR:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.gqrW5aGfnjqNse2T",
  HEALING_WELL:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.4JEJfYNtUzSuYxPW",
  IGNITE_THE_SUN:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.oBZKl72tsjTAHaZ9",
  INSTANT_MINEFIELD_MINE:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.uQjg9X2YxIUCuqyF",
  ILLUSORY_CREATURE:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.VXLBDKFs8HmZvi1u",
  INCARNATE_SKELETAL_GIANT:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.YtBMcgasOA6ladNo",
  KINETICIST: {
    JAGGED_BERMS:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.Q93AQlbUTJcPlxYI",
  },
  LEOPARD: "Compendium.pf2e.pathfinder-monster-core.Actor.kB7FNn3vosp6cqQg",
  LIGHT: {
    BLUE: "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.REPqt5wULBcqIM97",
    DARK_BLUE:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.5nY61gR66kynnp5q",
    GREEN:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.oESGKDON1Fi3dETS",
    WHITE:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.pRL4h1K1hHBkEbIE",
    YELLOW:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.wth1JZ22hGEusEC5",
  },
  MARVELOUS_MOUNT:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.dZw7g9790wfCL9d5",
  MECHANIC: {
    MINE: "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.sAVuxP25VE126TdZ",
  },
  MISLEAD:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.u7n6WN7OjHHXTvVa",
  MUNDANE: {
    CANDLE:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.fTM3vgcCM5bAJmrS",
    LANTERN_BULLSEYE:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.NYZhWZaM91h2pyrr",
    LANTERN_HOODED:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.Fne56CFRula1SkY0",
    TORCH:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.arDOv12cxLYNh2tW",
  },
  NECROLOGISTS_HORDE:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.NnaI8Zd5ZFfz8zs2",
  NECROMANCER: {
    AMALGAMATION:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.ju0OKvd9p06XXqS4",
    THRALL:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.ISmLeI8zNc6YWysQ",
    PERFECTED_THRALL:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.SX5QACMD5SvH9oeZ",
    SKELETAL_LANCER:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.d1333zUKqydfJM9b",
    LIVING_GRAVEYARD:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.CN6TMEeEd0Wmvkct",
    RECURRING_NIGHTMARE:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.uu7VA9eIwi1tUZVs",
    CONGLOMERATE_OF_LIMBS:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.Xuy2zf3qpsmm8wbb",
    BLOODY_TENDRIL:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.Lze0S4zRd0SLAzW0",
  },
  OZTHOOM_SHADOW_DOUBLE:
    "Compendium.pf2e.pathfinder-monster-core-2.Actor.wNa8UPQqSepdxscG",
  PHANTASMAL_MINION:
    "Compendium.pf2e.pathfinder-bestiary.Actor.j7NNPfZwD19BwSEZ",
  POLAR_BEAR: "Compendium.pf2e.pathfinder-bestiary-2.Actor.UqFObUjgFAlWrriA",
  PRISMATIC_SPHERE:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.hHwCVmWjtt0h0R8m",
  PRISMATIC_WALL:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.pJAxxrQMgA9ColPy",
  PROJECT_IMAGE:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.IhP95dgj5Y3ics4a",
  PROTECTOR_TREE:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.jVsAEp6bR4mXtwHQ",
  PSYCHIC: {
    DANCING_BLADE:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.l4LKNqL0Vp9dUAvF",
  },
  SHADOW_SELF:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.nodnIFYW56Lk3mcY",
  SWARMKEEPER_SWARM:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.OLl3yZYdsc3CLrld",
  TELEKINETIC_HAND:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.llXyX6eS8UHGqpnn",
  TEMPEST_OF_SHADES:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.EwmHOiQTdCEmBKfA",
  UNDERLING:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.qD5tzD7qKpfLYuHf",
  WALL_OF_ICE:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.gGDK0P3m075eIq6A",
  WALL_OF_FIRE:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.r60N6I3qmqC8K965",
  WALL_OF_FLESH:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.SDxVVhW9HBDb9HVS",
  WALL_OF_FORCE:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.TyWLi9O3b4LFA9SZ",
  WALL_OF_SHADOW:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.omSEou6InnxMi78O",
  WALL_OF_STONE:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.HakOgoig5LWhcq1B",
  WALL_OF_THORNS:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.Fj667D4Ayvi11Vjl",
  WOODEN_DOUBLE:
    "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-actors.Actor.WNBOiDVexWG6DwCO",
};

export const LINKED_SUMMONS = [
  CREATURES.NECROMANCER.AMALGAMATION,
  CREATURES.NECROMANCER.BLOODY_TENDRIL,
  CREATURES.NECROMANCER.LIVING_GRAVEYARD,
  CREATURES.NECROMANCER.PERFECTED_THRALL,
  CREATURES.NECROMANCER.RECURRING_NIGHTMARE,
  CREATURES.NECROMANCER.SKELETAL_LANCER,
  CREATURES.NECROMANCER.THRALL,
  CREATURES.DRAGON_TURRET,
  CREATURES.FLOATING_FLAME,
  CREATURES.AVENGING_WILDWOOD,
  CREATURES.IGNITE_THE_SUN,
  CREATURES.WALL_OF_FLESH,
];

export const FEATS = {
  MECHANIC: {
    CRITICAL_EXPLOSION: "Compendium.sf2e.feats.Item.dabyrIoWR77x8f3A",
  },
};

export const WALLS_TO_SYNC_DELETE = new Set([
  CREATURES.WALL_OF_STONE,
  CREATURES.WALL_OF_ICE,
  CREATURES.WALL_OF_FORCE,
  CREATURES.WALL_OF_FLESH,
  CREATURES.WALL_OF_SHADOW,
  CREATURES.PRISMATIC_SPHERE,
  CREATURES.PRISMATIC_WALL,
]);

export const REGIONS_TO_SYNC_DELETE = new Set([CREATURES.WALL_OF_THORNS]);
export const TOKENS_TO_SYNC_DELETE = new Set([
  CREATURES.WALL_OF_THORNS,
  CREATURES.WALL_OF_FLESH,
]);

export const LIGHTS_TO_SYNC_DELETE = new Set([CREATURES.PRISMATIC_WALL]);

export const SUMMON_LEVELS_BY_RANK = {
  1: -1,
  2: 1,
  3: 2,
  4: 3,
  5: 5,
  6: 7,
  7: 9,
  8: 11,
  9: 13,
  10: 15,
};

export const ALT_ART = {
  JB2A_FREE: {
    LIGHT: {
      TOKEN:
        "modules/JB2A_DnD5e/Library/Generic/Marker/MarkerLightOrbLoop_01_Regular_Blue_400x400.webm",
      ACTOR:
        "modules/JB2A_DnD5e/Library/Generic/Marker/MarkerLightOrbLoop_01_Regular_Blue_Thumb.webp",
    },
    FLOATING_FLAME: {
      TOKEN:
        "modules/JB2A_DnD5e/Library/2nd_Level/Flaming_Sphere/FlamingSphere_02_Orange_400x400.webm",
      ACTOR:
        "modules/JB2A_DnD5e/Library/2nd_Level/Flaming_Sphere/FlamingSphere_02_Orange_Thumb.webp",
    },
    TELEKINETIC_HAND: {
      TOKEN:
        "modules/JB2A_DnD5e/Library/5th_Level/Arcane_Hand/ArcaneHand_Human_01_Idle_Blue_400x400.webm",
      ACTOR:
        "modules/JB2A_DnD5e/Library/5th_Level/Arcane_Hand/ArcaneHand_Human_01_Idle_Blue_Thumb.webp",
    },
  },
};

export const EFFECTS = {
  NECROMANCER: {
    THRALL_EXPIRATION: (duration, config = {}) => ({
      name: game.i18n.localize(
        "pf2e-summons-assistant.items.effects.thrall-expiration.name",
      ),
      type: "effect",
      system: {
        description: {
          value: `<p>${game.i18n.localize("pf2e-summons-assistant.items.effects.thrall-expiration.description")}</p>`,
          gm: "",
        },
        publication: {
          title: "PF2e Summons Assistant",
          authors: "",
          license: "OGL",
          remaster: true,
        },
        level: {
          value: 1,
        },
        duration: {
          value: duration?.value ?? 1,
          unit: duration?.unit ?? "minutes",
          expiry: "turn-start",
        },
        rules: createThrallAttackInfo(config),
        tokenIcon: {
          show: true,
        },
        slug: "effect-thrall-expiration-date",
      },
      img: "icons/magic/death/grave-tombstone-glow-teal.webp",
    }),
    BECOME_AS_SPIRIT: "Compendium.pf2e.feat-effects.Item.BCWpJb8yCCA8aGT8",
    THRALL_CHARGE:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-items.Item.zFyeEWPXwfeQgYku",
  },
  THAUMATURGE: {
    MIRRORS_REFLECTION:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-items.Item.1I6uoL93lNAUZQ1t",
  },
  KINETICIST: {
    IGNITE_THE_SUN: () => ({
      name: "Sun Radius",
      type: "effect",
      system: {
        description: {
          value:
            "<p>The sun lasts until the end of your next turn, but you can Sustain it up to 1 minute. The first time you Sustain the impulse each round, you can choose to increase the size of the sun's burst by 5 feet, then make it Fly up to 30 feet. The sun can move through creatures, damaging them as described above.</p>",
        },
        rules: [
          {
            key: "Aura",
            appearance: {
              border: {},
              highlight: {
                color: "#000000",
              },
              texture: {
                src: Sequencer.Database.getEntry(
                  "jb2a.fireball.loop_no_debris.orange",
                )?.file,
                scale: 1.2,
              },
            },
            radius: "(@item.badge.value - 1) * 5",
            predicate: [
              {
                not: "self:effect:sun-radius:1",
              },
            ],
          },
          {
            key: "TokenImage",
            predicate: [
              {
                not: "self:effect:sun-radius:1",
              },
            ],
            ring: null,
            value: "modules/pf2e-summons-assistant/assets/indicator.svg",
            scale: 1,
            alpha: 0.1,
          },
        ],
        slug: "sun-radius",
        level: {
          value: 1,
        },
        duration: {
          value: -1,
          unit: "unlimited",
        },
        badge: {
          type: "counter",
          value: 1,
          labels: [
            "5 ft",
            "10 ft",
            "15 ft",
            "20 ft",
            "25 ft",
            "30 ft",
            "35 ft",
            "40 ft",
            "45 ft",
            "50 ft",
          ],
          min: null,
          max: null,
          loop: false,
        },
      },
      img: "icons/magic/fire/explosion-fireball-large-orange.webp",
    }),
  },
  COMMANDER: {
    IN_PLANT_BANNER_RANGE:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-items.Item.vnFV2b3aYdvGeVkM",
    PLANT_BANNER:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-items.Item.uxS1nDflB45y3PPl",
  },
  SUMMON_OWNER: (imagePath) => ({
    name: game.i18n.localize(
      "pf2e-summons-assistant.items.effects.summon's-owner.name",
    ),
    type: "effect",
    system: {
      description: {
        value: "",
        gm: "",
      },
      publication: {
        title: "PF2e Summons Assistant",
        authors: "",
        license: "OGL",
        remaster: true,
      },
      level: {
        value: 1,
      },
      duration: {
        value: -1,
        unit: "unlimited",
        expiry: null,
        sustained: false,
      },
      tokenIcon: {
        show: true,
      },
      slug: "effect-summons-owner",
    },
    img: imagePath?.endsWith("webm")
      ? "icons/magic/control/control-influence-puppet.webp"
      : imagePath,
  }),
  DUPLICATE_FOE: (isFail) => ({
    name: game.i18n.localize(
      "pf2e-summons-assistant.items.effects.duplicate-foe.name",
    ),
    type: "effect",
    system: {
      description: {
        value:
          "<p>Granted by @UUID[Compendium.pf2e.spells-srd.Item.73rToy0v5Ra9NvL6]</p><p>@Embed[Compendium.pf2e.spells-srd.Item.73rToy0v5Ra9NvL6]</p>",
        gm: "",
      },
      publication: {
        title: "PF2e Summons Assistant",
        authors: "",
        license: "OGL",
        remaster: true,
      },
      level: {
        value: 1,
      },
      duration: {
        value: isFail ? 1 : 2,
        unit: isFail ? "minutes" : "rounds",
        expiry: null,
        sustained: true,
      },
      tokenIcon: {
        show: true,
      },
      rules: [
        {
          key: "TokenImage",
          value: "{actor|prototypeToken.texture.src}",
          tint: "#fea9a9",
        },
        ...(isFail
          ? []
          : [
              {
                key: "Note",
                title: game.i18n.localize(
                  "pf2e-summons-assistant.items.effects.duplicate-foe.successful-save.title",
                ),
                selector: "strike-damage",
                text: game.i18n.localize(
                  "pf2e-summons-assistant.items.effects.duplicate-foe.successful-save.text",
                ),
              },
            ]),
      ],
      slug: "effect-duplicate-foe",
    },
    img: "systems/pf2e/icons/spells/duplicate-foe.webp",
  }),
  RULE_EFFECT: (ruleconfig) => ({
    name: game.i18n.localize(
      "pf2e-summons-assistant.items.effects.rule-elements.name",
    ),
    type: "effect",
    system: {
      description: {
        value: `<p>${game.i18n.localize("pf2e-summons-assistant.items.effects.rule-elements.description")}</p>`,
        gm: "",
      },
      publication: {
        title: "PF2e Summons Assistant",
        authors: "",
        license: "OGL",
        remaster: true,
      },
      level: {
        value: 1,
      },
      duration: {
        value: -1,
        unit: "unlimited",
        expiry: null,
      },
      rules: ruleconfig,
      tokenIcon: {
        show: false,
      },
      slug: "effect-rule-elements",
    },
    img: "icons/commodities/tech/cog-steel-grey.webp",
  }),
  CONDITIONS: {
    INVISIBLE: "Compendium.pf2e.conditionitems.Item.zJxUflt9np0q4yML",
  },
  BILOCATION: {
    name: "Effect: Bilocation",
    type: "effect",
    img: "icons/skills/social/trading-justice-scale-gold.webp",
    system: {
      duration: {
        value: 10,
        unit: "minutes",
        expiry: "turn-start",
      },
      slug: "effect-bilocation",
    },
  },
  WONDROUS_FIGURINE: {
    BISMUTH_LEOPARDS: () => ({
      name: game.i18n.localize(
        "pf2e-summons-assistant.items.effects.wondrous-figurine.bismuth-leopard.flash-aura",
      ),
      img: "icons/magic/control/buff-luck-fortune-rainbow.webp",
      type: "effect",
      system: {
        publication: {
          title: "PF2e Summons Assistant",
          license: "OGL",
          remaster: true,
        },
        rules: [
          {
            key: "Aura",
            effects: [
              {
                uuid: "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-items.Item.eoUfWHoPEMmNj8od",
                // Flash Indicator
              },
            ],
          },
        ],
      },
    }),
    DURATION: ({ unit, amount }) => ({
      name: game.i18n.localize(
        "pf2e-summons-assistant.items.effects.wondrous-figurine.duration",
      ),
      type: "effect",
      img: "icons/magic/time/clock-stopwatch-white-blue.webp",
      system: {
        publication: {
          title: "PF2e Summons Assistant",
          license: "OGL",
          remaster: true,
        },
        duration: {
          value: amount,
          unit,
          sustained: false,
        },
        tokenIcon: {
          show: false,
        },
      },
    }),
  },
};

export const ACTIONS = {
  MECHANIC: {
    CRITICAL_EXPLOSION: () => ({
      name: game.i18n.localize(
        "pf2e-summons-assistant.items.actions.mechanic.critical-explosion.name",
      ),
      type: "action",
      system: {
        actionType: {
          value: "passive",
        },
        description: {
          value: `<p>${game.i18n.localize("pf2e-summons-assistant.items.actions.mechanic.critical-explosion.description")}</p>`,
          gm: "",
        },
        publication: {
          title: "PF2e Summons Assistant",
          authors: "",
          license: "OGL",
          remaster: true,
        },
        rules: [{ key: "RollOption", option: "critical-explosion" }],
        actions: {
          value: 1,
        },
        category: null,
      },
      img: "systems/pf2e/icons/actions/Passive.webp",
    }),
  },
  DANCING_BLADE: {
    GUARD:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-items.Item.JdCfKdOAdumgw6aU",
    PUSH: "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-items.Item.cyjLIVsxZbJNr4PF",
  },
  THAUMATURGE: {
    SHATTER_REFLECTION:
      "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-items.Item.mv56YnVvWLylqJWM",
  },
  WALL_OF_FLESH: {
    ARMS: "Compendium.pf2e-summons-assistant.pf2e-summons-assistant-items.Item.rTFBIPQuD6BsELeD",
  },
};

export const ROLL_OPTION = {
  COMMANDER: {
    IN_PLANT_BANNER_RANGE: "self:effect:in-plant-banner-range",
    HAS_PLANT_BANNER_FEAT: "feat:plant-banner",
  },
};

export const CONDITIONS_AFFECTING_SPELL_DC = new Set([
  "frightened",
  "sickened",
  "stupefied",
]);

export const RULE_ELEMENTS = {
  SPELL_DC_FLAG: {
    key: "ActiveEffectLike",
    mode: "add",
    path: "flags.pf2e-summons-assistant.dc",
    value: "@item.origin.system.attributes.spellDC.value",
  },
  CLASS_DC_FLAG: {
    key: "ActiveEffectLike",
    mode: "add",
    path: "flags.pf2e-summons-assistant.dc",
    value: "@item.origin.system.attributes.classDC.value",
  },
  BASIC_STRIKE: ({ damageType, dice, die, attackModifier, label }) => ({
    damage: { base: { damageType, dice, die } },
    attackModifier,
    key: "Strike",
    slug: game.pf2e.system.sluggify(label),
    label,
  }),
  SPELL_RANK_FLAG: (rank) => ({
    key: "ActiveEffectLike",
    mode: "add",
    path: "flags.pf2e-summons-assistant.rank",
    value: rank,
  }),
  FIRE_IMPULSE_SINGLE_GATE_FLAG: {
    key: "RollOption",
    domain: "all",
    option: "fire-impulse-upgrade",
  },
  AMALGAMATE_DAMAGE_BONUS: {
    key: "FlatModifier",
    value: "@item.origin.level",
    selector: ["strike-damage"],
    label: "Amalgamate",
  },
  WALL_OF_FLESH_ROLL_OPTION: (type) => ({
    key: "RollOption",
    domain: "all",
    option: `wall-type-${type}`,
  }),
  CANT_FLANK: {
    key: "ActiveEffectLike",
    mode: "override",
    path: "system.attributes.flanking.canFlank",
    value: false,
  },
  CANT_BE_FLANKED: {
    key: "ActiveEffectLike",
    mode: "override",
    path: "system.attributes.flanking.flankable",
    value: false,
  },
};

export const AFFECTED_BY_HOUSE_RULES = new Set(Object.values(SOURCES.SUMMON));

function getAllSourceUUIDs() {
  const uuids = new Set();
  for (const category of Object.values(SOURCES)) {
    for (const uuid of Object.values(category)) {
      uuids.add(uuid);
    }
  }
  return uuids;
}

// TODO remove me when v13 support is dropped
export const SENSE_MODES = {
  NONE: CONST?.EDGE_SENSE_TYPES?.NONE ?? CONST?.WALL_SENSE_TYPES?.NONE,
  LIMITED: CONST?.EDGE_SENSE_TYPES?.LIMITED ?? CONST?.WALL_SENSE_TYPES?.LIMITED,
  NORMAL: CONST?.EDGE_SENSE_TYPES?.NORMAL ?? CONST?.WALL_SENSE_TYPES?.NORMAL,
  PROXIMITY:
    CONST?.EDGE_SENSE_TYPES?.PROXIMITY ?? CONST?.WALL_SENSE_TYPES?.PROXIMITY,
  DISTANCE:
    CONST?.EDGE_SENSE_TYPES?.DISTANCE ?? CONST?.WALL_SENSE_TYPES?.DISTANCE,
};

export const WEAPON_DAMAGE_TYPE_MODIFIERS = {
  RUNES: {
    ashen: "fire",
    greaterAshen: "fire",
    astral: "spirit",
    greaterAstral: "spirit",
    brilliant: "fire",
    greaterBrilliant: "fire",
    corrosive: "acid",
    greaterCorrosive: "acid",
    decaying: "void",
    greaterDecaying: "void",
    flaming: "fire",
    greaterFlaming: "fire",
    frost: "cold",
    greaterFrost: "cold",
    holy: "spirit",
    impactful: "force",
    greaterImpactful: "force",
    nightmare: "mental",
    shock: "electricity",
    greaterShock: "electricity",
    thundering: "sonic",
    greaterThundering: "sonic",
    unholy: "spirit",
    vitalizing: "vitality",
    greaterVitalizing: "vitality",
  },
  TRAITS: {
    "versatile-b": "bludgeoning",
    "versatile-p": "piercing",
    "versatile-s": "slashing",
    "versatile-acid": "acid",
    "versatile-cold": "cold",
    "versatile-electricity": "electricity",
    "versatile-fire": "fire",
    "versatile-force": "force",
    "versatile-mental": "mental",
    "versatile-poison": "poison",
    "versatile-sonic": "sonic",
    "versatile-spirit": "spirit",
    "versatile-vitality": "vitality",
    "versatile-void": "void",
  },
};

export const ICONS = {
  DAMAGE_TYPES: {
    bludgeoning: "icons/weapons/hammers/hammer-double-bronze.webp",
    piercing: "icons/weapons/polearms/glaive-simple.webp",
    slashing: "icons/weapons/swords/scimitar-worn-blue.webp",
    spirit: "icons/magic/death/undead-ghost-strike-white.webp",
    void: "icons/magic/death/projectile-skull-fire-purple.webp",
  },
};

export const COLORS = {
  PRISMATIC: {
    violet: "#EE82EE",
    indigo: "#4B0082",
    blue: "#0000FF",
    green: "#008000",
    yellow: "#FFFF00",
    orange: "#FFA500",
    red: "#FF0000",
  },
};

export const SIZES = ["tiny", "sm", "med", "lg", "huge", "grg"];

export const DESTROY_THRALL_SLUGS = new Set([
  "amalgamate",
  "beckoning-dirge",
  "body-shield",
  "bone-burst",
  "osteo-armaments", // ask
  "reach-of-the-dead",
  "wings-of-bone-and-sinew",
  "bind-heroic-spirit",
  "blood-infusion",
  "blossoming-gore",
  "bone-spear",
  "bony-barrage",
  "calcification",
  "dead-weight",
  "flesh-tsunami",
  "life-tap",
  "necrotic-bomb",
  "temporary-possession",
  "thrall-charge", // ask
  "zombie-horde",
]);
