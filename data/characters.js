const CHARACTERS = [
  {
    "id": 1301,
    "name": "Dwarf Warrior",
    "title": "",
    "role": "Guardian",
    "rarity": "R",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Runic Force",
        "description": "In battle, increases Magic Defense by {0}%.\nGains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, Magic Defense increases by an additional 20%."
      },
      {
        "name": "Shock 'n' Awe",
        "description": "Smashes the ground, dealing physical damage equal to {0}% of Attack to enemies in a medium cone-shaped area."
      },
      {
        "name": "Wildcry",
        "description": "Sacrifices 10% of current HP to grant allies within a large circular area a shield equal to {0}% of Max HP. Lasts 6 seconds.\nThis skill only activates once at the start of battle."
      }
    ]
  },
  {
    "id": 1302,
    "name": "Mummy",
    "title": "",
    "role": "Guardian",
    "rarity": "R",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic Attack"
      },
      {
        "name": "Shroud",
        "description": "In battle, increases Attack by {0}%.\nWhenever an ally is defeated, gains 1 stack of [Deathrattle]. For each stack of [Deathrattle], Attack increases by an additional 1%."
      },
      {
        "name": "Stinkstorm",
        "description": "Releases poison gas, dealing magic damage equal to {0}% of Attack to enemies in a medium cone-shaped area."
      },
      {
        "name": "Hop 'n' Chop",
        "description": "Deals physical damage to a single target equal to 120% of Attack, and gains a shield equal to {0}% of Max HP. Lasts 5 seconds."
      },
      {
        "name": "Split",
        "description": "Spawns an additional Mummy at the start of battle, inheriting {0}% of HP, {0}% of Attack, and 100% of all other stats."
      }
    ]
  },
  {
    "id": 1401,
    "name": "Gudong",
    "title": "Slime King",
    "role": "Guardian",
    "rarity": "SR",
    "visible": false,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Elemental Separation",
        "description": "Upon death, summons three Small Slimes that inherit {0}% of Attack, {1}% of HP, and 100% of all other stats. Small Slimes last 20s."
      },
      {
        "name": "Cheep-Cheep",
        "description": "Deals physical damage to the target equal to {0}% of Attack and inflicts [Stun] for 5 seconds."
      },
      {
        "name": "Split",
        "description": "Spawns 1 Small Slime every {0}s. Up to 3 Small Slimes summoned by this skill can exist at the same time."
      },
      {
        "name": "Slime Shield",
        "description": "For each stack of [Deathrattle], summoned Small Slimes inherit an additional {0}% of Attack and HP."
      },
      {
        "name": "Second Breath",
        "description": "Consumes 500 Rage to restore {0}% of Max HP. 15-second cooldown."
      }
    ]
  },
  {
    "id": 1402,
    "name": "Eurytion",
    "title": "Wild Outlaw",
    "role": "Guardian",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Rough Skin",
        "description": "In battle, increases HP by {0}%."
      },
      {
        "name": "Ragecrash",
        "description": "Sacrifices 25% of current HP to deal physical damage equal to 350% of Attack and launches enemies in a medium cone-shaped area into the air. Gains a shield equal to {0}% of Max HP, lasting 8 seconds."
      },
      {
        "name": "Trample",
        "description": "Deals physical damage equal to {0}% of Attack to enemies within a medium circular area.\nGains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, additionally inflicts [Stun] on targets for 2 seconds."
      },
      {
        "name": "Will of the Centaur",
        "description": "While in the [Wild] state, Physical Defense increases by {0}%."
      }
    ]
  },
  {
    "id": 1403,
    "name": "Oberonnie",
    "title": "Forest Lord",
    "role": "Guardian",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Forest Blessing",
        "description": "Increases Dodge by {0}.\nWhen attacked by an enemy afflicted with an [Elemental Debuff], gains an additional {1} Dodge."
      },
      {
        "name": "Might of Mother Nature",
        "description": "Swinging a long spear, deals physical damage equal to 240% of Attack to enemies within a large circular area, inflicting [Chill] and gaining a shield equal to {0}% of Max HP for 8 seconds."
      },
      {
        "name": "Shield Bash",
        "description": "When shielded, Magic Defense increases by {0}% and basic attacks deal AoE damage."
      },
      {
        "name": "Warden",
        "description": "Increases the effect of self-generated shields by {0}%."
      }
    ]
  },
  {
    "id": 1501,
    "name": "Drasill",
    "title": "Ancient Tree Guardian",
    "role": "Guardian",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Ancient Roots",
        "description": "Gains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state, instantly recovering {0}% of lost HP, and then recovering 3% of lost HP per second.\nWhile in the [Wild] state, cannot move, gains immunity to control effect, and all basic attacks becomes ranged."
      },
      {
        "name": "Nature's Embrace",
        "description": "Grants a shield equal to {0}% of Max HP to all allies. Lasts 8 seconds."
      },
      {
        "name": "Vines",
        "description": "Deals magic damage equal to 180% of Attack to enemies within a large circular area. Recovers {0}% of lost HP on use."
      },
      {
        "name": "Root Juice",
        "description": "When on the battlefield, allied Luminaries in the [Wild] state with a shield regenerate HP equal to {0}% of their Max HP per second."
      },
      {
        "name": "Thorn Guardian",
        "description": "While in the [Wild] state, after taking damage, deals magic damage equal to {0}% of Max HP to the attacker."
      }
    ]
  },
  {
    "id": 1502,
    "name": "Gudong",
    "title": "Slime King",
    "role": "Guardian",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Elemental Separation",
        "description": "Upon death, summons three Small Slimes that inherit {0}% of Attack, {1}% of HP, and 100% of all other stats. Small Slimes last 20s."
      },
      {
        "name": "Cheep-Cheep",
        "description": "Chirps, dealing physical damage to a single target equal to {0}% of Attack and inflicting [Stun]. Lasts 5 seconds."
      },
      {
        "name": "Split",
        "description": "Spawns 1 Small Slime every {0}s. Up to a maximum of 3 summoned by this skill at a time."
      },
      {
        "name": "Slime Shield",
        "description": "Upon defeat, leaves behind a puddle of Slime Goo that lasts for 5 seconds. Enemy units standing on Slime Goo have their Movement Speed reduced by 80% and Attack Speed reduced by {0}%."
      },
      {
        "name": "Second Breath",
        "description": "Gurgles, restoring {0}% of Max HP."
      }
    ]
  },
  {
    "id": 1503,
    "name": "Goren",
    "title": "Ancient Golem",
    "role": "Guardian",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Earthen Rising",
        "description": "The higher the Ancient Golem's HP percentage, the larger it grows, and the higher its Physical Defense becomes. However, its Attack Speed will also decrease. Its Physical Defense can increase by up to {0}% and its Attack Speed can fall by 45%.\nWhen possessing both [Morale] and [Fervor], enters the [Grace] status. While in the [Grace] status, ignores HP percentage and always maintains maximum size."
      },
      {
        "name": "Crushing Summit",
        "description": "Leaps into the air and strikes down at the earth, dealing physical damage equal to {0}% of Max HP to enemies within a large circular area. After dealing damage, inflicts [Stun] for 3s.\nThe range of this skill increases with the caster's size."
      },
      {
        "name": "Rocket Skull ",
        "description": "Hurls a stone at a random allied Luminary, granting [Fervor] to allies within a medium circular area around the target.\nThe range of this skill increases with the caster's size."
      },
      {
        "name": "Hardness",
        "description": "Whenever casting a skill, gains a shield equal to {0}% of Max HP and lasting for 8 seconds."
      },
      {
        "name": "Titanic Will",
        "description": "When taking damage, has a {0}% chance to gain [Fervor]."
      }
    ]
  },
  {
    "id": 1504,
    "name": "Herman",
    "title": "King of Beasts",
    "role": "Guardian",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic Attack"
      },
      {
        "name": "Soulflame Ward",
        "description": "Each time an ally releases an Overdrive, gains 1 stack of [Awakening]. After releasing a skill, if at least 3 stacks of [Awakening] are present, consumes 3 stacks to unleash 3 Spirit Flames. During the duration of Spirit Flames, deals {0}% of Attack as physical damage every 2s to enemy units within a medium circular area and restores {1}% of Max HP to self. Spirit Flames last for 8s."
      },
      {
        "name": "Savage Uproar",
        "description": "Select a single target and roar at them, dealing physical damage equal to {0}% of Attack. Additionally, enemies in a fan-shaped area in front of the caster take physical damage equal to {1}% of Attack and are inflicted with [Attack Speed Down]. This skill can trigger the [Punishment] effect. When triggered, {2}s of [Stun] is applied to a single target."
      },
      {
        "name": "Axe Boomerang",
        "description": "Throws two axes forward and then recalls them. Each axe deals physical damage equal to {0}% of the caster's Attack to enemy units it passes through, and only hits the same target once. Applies [Healing Down] to enemy units hit by both axes."
      },
      {
        "name": "Fearless Iron Bulwark",
        "description": "When taking non-Overdrive Damage, increases own Damage Reduction by {0}%."
      },
      {
        "name": "Flame Axe Judgement",
        "description": "Leaps into the air and slams down on a single target, dealing physical damage equal to {0}% of Attack and gaining a shield equal to {1}% of Max HP. The shield lasts for 6s."
      }
    ]
  },
  {
    "id": 1505,
    "name": "Oberonnie",
    "title": "Midsummer Night's Dreamer",
    "role": "Guardian",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Forest Blessing",
        "description": "Increases Dodge by {0}.\nWhen attacked by an enemy afflicted with an [Elemental Debuff], gains an additional {1} Dodge."
      },
      {
        "name": "Might of Mother Nature",
        "description": "Summons two tornadoes that deal physical damage equal to 240% of Attack to enemies within a large circular area and inflict [Chill]. Gains a shield equal to {0}% of Max HP, while also granting a shield equal to 30% of this amount to allies within a large circular area, both lasting 8s."
      },
      {
        "name": "Shield Bash",
        "description": "When shielded, Magic Defense increases by {0}% and basic attacks deal AoE damage."
      },
      {
        "name": "Warden",
        "description": "Increases the effect of self-generated shields by {0}%.\nGains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, shield effects increase by an additional 30%."
      },
      {
        "name": "Sylvan Solace",
        "description": "Grants allies within a large circular area [Magic Defense Up].\nWhile in the [Wild] state, additionally grants a shield equal to {0}% of Max HP. Lasts 8s."
      }
    ]
  },
  {
    "id": 1601,
    "name": "Anubis",
    "title": "Judge of the Underworld",
    "role": "Guardian",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Heart's Balance",
        "description": "Whenever an ally is defeated, gains 1 stack of [Deathrattle].\nConsumes 3/7 stacks of [Deathrattle] to gain immunity to the first/second instance of fatal damage received, recovering {0}% of Max HP (cannot trigger if there are insufficient [Deathrattle] stacks)."
      },
      {
        "name": "Descending Judgment",
        "description": "Whenever gaining [Deathrattle], deals magic damage equal to 7% of Max HP to enemies within a large circular area.\nAfter casting, increases Physical Defense and Magic Defense by {0}% for 10 seconds. During this time, whenever gaining [Deathrattle], has a 50% chance to gain an additional stack of [Deathrattle]."
      },
      {
        "name": "Sand Shield",
        "description": "Gains a shield equal to {0}% of Max HP, and grants an equal shield to the ally with the lowest HP. Lasts 8 seconds."
      },
      {
        "name": "Might of the Dunes",
        "description": "In battle, increases HP by {0}%.\nHP increases by {1}% each time [Descending Judgment] is cast. Stacks up to 5 times."
      },
      {
        "name": "Sands of Solace",
        "description": "Grants all allied ranged Luminaries 3 [Scales]. Each scale increases Damage Reduction by {0}%.\nThis skill only activates once at the start of battle."
      },
      {
        "name": "Sands of Solace - Balance Remove Passive",
        "description": "Arcane Enigma description, temporarily unavailable."
      }
    ]
  },
  {
    "id": 1602,
    "name": "Helveil",
    "title": "Fallen Warborn Goddess",
    "role": "Guardian",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic Attack"
      },
      {
        "name": "Soul Domain",
        "description": "When on the battlefield, increases Crit Resist of all allied Luminaries and Wyrms by {0}. After taking non-critical damage, has a 15% chance to restore 2% of Max HP.\nWhenever an ally is defeated, gains 1 stack of [Deathrattle]. For each stack of [Deathrattle], Crit Resist increases by an additional 20."
      },
      {
        "name": "Spirit Shackles",
        "description": "Summons a shield formation for 5 seconds, dealing physical damage equal to 280% of Attack to enemies within a massive circular area. While this Shield Formation is active, gains immunity to control effects and Damage Reduction is increased by 100%. When taking damage from a unit outside the Shield Formation, this Damage Reduction effect is increased to 200%. When the Shield Formation ends, gains 1 stack of [Deathrattle]. When casting skills, gains a shield equal to {0}% of Max HP for 8 seconds."
      },
      {
        "name": "Soul Suck",
        "description": "Absorbs the souls of enemies within a medium cone-shaped area. For each target affected, gains a shield equal to {0}% of Max HP for 6 seconds."
      },
      {
        "name": "Dark Shield",
        "description": "In battle, increases HP by {0}%.\nIf self-generated shield is not broken within its duration, deals physical damage equal to {1}% of Max HP to enemies in a large circular area and inflicts [Crit Down]."
      },
      {
        "name": "Twilight Duality",
        "description": "Spins around and smashes the ground, dealing physical damage equal to {0}% of Attack to enemies within a large circular area and gaining [Fervor]."
      }
    ]
  },
  {
    "id": 1603,
    "name": "Pompey",
    "title": "Ironclad Commander",
    "role": "Guardian",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Intimidation - Commanding Presence",
        "description": "After dealing damage, applies 1 stack of [Commander's Intimidation], reducing the target’s damage dealt to the caster by 8% for 8s. Stacks up to 5 times.\nWhen any enemy reaches 5 stacks of [Commander's Intimidation], enters [Momentum Burst], gaining bonus Attack equal to {0}% of Max HP for 8s."
      },
      {
        "name": "Dominion Slash - Intimidate",
        "description": "Pulls a single enemy into the line of fire and delivers a brutal slash, dealing physical damage equal to {0}% of Attack. Damage is increased by 20% for each stack of [Commander's Intimidation] on the target. This skill can trigger the [Punishment] effect. When [Punishment] is triggered, applies 2 additional stacks of [Commander's Intimidation] to the target before dealing damage."
      },
      {
        "name": "Ironclad Surge",
        "description": "Deals physical damage equal to {0}% of Attack to enemies within a large circular area. Recovers HP equal to {1}% of Attack + 8% of lost HP for each target hit."
      },
      {
        "name": "Battleborn of Slaughter",
        "description": "In battle, increases HP by {0}%. Gains [Awakening] when an ally unleashes an Overdrive. While possessing [Awakening], consumes it to cast [Ironclad Surge] an additional time."
      },
      {
        "name": "Crimson Onslaught",
        "description": "Whenever an enemy with 5 stacks of [Commander's Intimidation] dies, immediately gains a shield equal to {0}% of Max HP for 6s and resets the cooldown of [Dominion Slash - Intimidate]."
      }
    ]
  },
  {
    "id": 1604,
    "name": "Dvalin",
    "title": "Flameforged Dragon Princess",
    "role": "Guardian",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Domain of Wild Flames",
        "description": "Increases Block by {0}. After triggering Block, regenerates 15% Rage. Gains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, Block is increased by an additional {1}, and every 2 seconds, deals physical damage equal to {2}% of Attack to enemies within a large circular area, with a 20% chance to inflict [Ignite]. For every 100 Block, this chance increases by 1%."
      },
      {
        "name": "Dragonkin Form",
        "description": "Dispels all debuffs from self, regenerates HP equal to {0}% of own Max HP and 100% Rage, and deals physical damage equal to {1}% of Attack to enemies within a large circular area. If already in the [Wild] state when cast, the regeneration amount is increased by 40%."
      },
      {
        "name": "Flameblade Reversal",
        "description": "Throws a blade at the farthest enemy Luminary, dealing physical damage equal to {0}% of Attack and bouncing back to provide a shield equal to {1}% of Max HP for 6 seconds. If the blade hits a target afflicted with an [Elemental Debuff], it instead grants a shield to allies within a large circular area."
      },
      {
        "name": "Red Scale Gauntlet",
        "description": "In battle, increases HP by {0}%. Each time the [Next Overdrive Cost Up] effect is applied, restores HP equal to {1}% of Max HP."
      },
      {
        "name": "Wyrmshade Execution",
        "description": "Slashes a single target three times, dealing total physical damage equal to {0}% of Attack and gaining [Physical Defense Up]. When in the [Wild] state, additionally launches the target."
      }
    ]
  },
  {
    "id": 1605,
    "name": "Caesar",
    "title": "Triumphant Princess",
    "role": "Guardian",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Dictator's Shield",
        "description": "Each time [Luminous Barrier] blocks a projectile, gains one stack of [Shield of Protection]. Each stack of [Shield of Protection] increases Shield Efficiency by {0}% and Physical Defense and Magic Defense by {1}%, stacking up to 30 times and lasting until the end of the battle."
      },
      {
        "name": "Luminous Barrier",
        "description": "Deals physical damage to enemies within a cone-shaped area equal to {0}% of Attack plus {1}% of own [PDEF + MDEF], then creates a barrier ahead that lasts for 5 seconds, capable of intercepting up to 20 projectiles. If the barrier intercepts the maximum number of projectiles, it is considered shattered. When the barrier is shattered, increases the next Overdrive Energy Cost of all enemy Luminaries by 1."
      },
      {
        "name": "Earthshatter Strike",
        "description": "Smashes down her shield, dealing physical damage equal to {0}% of own Attack plus {1}% of own [PDEF + MDEF] to enemies in a large circular area. This skill can trigger the [Punishment] effect. When [Punishment] is triggered, inflicts [Stun] on the target for {2} seconds."
      },
      {
        "name": "Unyielding Echo",
        "description": "When taking lethal damage, gains immunity to this damage and consumes all stacks of [Shield of Protection]. For each stack consumed, restores HP equal to {0}% of Max HP. Can trigger only once every 25 seconds."
      },
      {
        "name": "Servant's Rally",
        "description": "Strikes the shield, granting [Morale] and a shield equal to {0}% of own Max HP to allies in a straight line behind for 8 seconds. When possessing both [Morale] and [Fervor], enters the [Grace] status. While in the [Grace] status, the shield amount provided by this skill is doubled and it additionally grants [Magic Defense Up]."
      }
    ]
  },
  {
    "id": 1606,
    "name": "Salome",
    "title": "Dancer of Seven Veils",
    "role": "Guardian",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Maze of Phantom Dances",
        "description": "In battle, increases Dodge by {0}. Each time damage is successfully dodged, restores HP equal to {1}% of Max HP and applies 1 stack of [Drunken Dance Aroma] to the attacker.\nWhen on the battlefield, each time an ally inflicts [Shock] on an enemy, increases that ally's Bonus Damage and Damage Reduction by {2}%. Lasts 7 seconds. Stacks up to 10 times."
      },
      {
        "name": "Dance of Shifting Sands",
        "description": "Gains [Significant Boost to Dodge]. Charges at a single target, performing dance steps that deal magic damage equal to {0}% of current HP 4 times. For each stack of [Drunken Dance Aroma] on the target, damage is increased by 20%.\nAt the end of the dance, deals magic damage equal to {1}% of Attack to enemies within a large circular area and gains 2 stacks of [Deathrattle]."
      },
      {
        "name": "Stormdance of the Sands",
        "description": "Grants a shield equal to {0}% of Max HP for 12s, unleashing a circle of electric orbs that deal magic damage equal to {1}% of current HP to enemies within a large circular area, applying [Shock] on hit.\nWhile shielded, the regen effect of [Maze of Phantom Dances] is increased by 50%."
      },
      {
        "name": "Ethereal Dance Elegy",
        "description": "Whenever an ally is defeated, gains 1 stack of [Deathrattle].\nIn battle, for each stack of [Deathrattle], Magic Defense increases by {0}% and Dodge increases by {1}."
      },
      {
        "name": "Drunken Phantom Dance",
        "description": "Spins and dances, granting self and allies within a large circular area [Dodge Up] and inflicting a 5-second [Charm] effect on enemies within the area with [Drunken Dance Aroma] stacks greater than or equal to 5."
      }
    ]
  },
  {
    "id": 1607,
    "name": "Xuanwu",
    "title": "Four Saints",
    "role": "Guardian",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Shifting Harmony",
        "description": "Each time Xuanwu grants an allied unit a shield, Xuanwu gains 1 stack of [Mystic Sun], stacking up to 8 times for 10s. Each stack of [Mystic Sun] increases Physical Defense and Magic Defense by {0}% and Block by {1}.\nWhen Xuanwu's active skill deals damage, it also applies [Mystic Moon], stacking up to 12 times for 5s. Each stack of [Mystic Moon] reduces the target's Break by {2}.\nWhenever an enemy with [Mystic Moon] deals non-Overdrive damage to an ally with [Mystic Sun], that ally temporarily gains 3% x ([Mystic Sun] stacks + [Mystic Moon] stacks) Block Damage Reduction Efficiency."
      },
      {
        "name": "Unbroken Flow",
        "description": "Can select 1 melee ally. Leaps to the target location, dealing physical damage equal to {0}% of own Attack to enemy units within a massive circular area around the target, and inflicting [ATK Down]. Enemy units in the large inner circular area are knocked airborne. Then gains a shield equal to {1}% of own Max HP and grants the selected allied unit a shield equal to {2}% of own Max HP for 15s.\nAlternatively, can select 1 ranged ally. Leaps to the nearest enemy unit, dealing physical damage equal to {0}% of own Attack to enemy units within a massive circular area around the target, and inflicting [Taunt] on the nearest enemy unit for 10s. Enemy units in the large inner circular area are knocked airborne. Then gains a shield equal to {1}% of own Max HP and grants the selected allied unit a shield equal to {2}% of own Max HP for 15s."
      },
      {
        "name": "Mortal Veil",
        "description": "Enters Parasol Stance for 5s and gains [Physical Defense Up], dealing physical damage equal to {0}% of own Attack + 150% of own current shield value to enemy units within a medium circular area around self every 0.5s.\nWhen possessing both [Morale] and [Fervor], enters the [Grace] state. While in the [Grace] state, this skill additionally deploys a parasol at the enemy Luminary farthest from self, dealing the same damage to enemy units within a medium circular area around it. Also grants a shield equal to {1}% of own Max HP to allied units within the medium circular areas around self and the parasol for 8s. While casting this skill, becomes immune to control effects and lethal damage. Removes [Grace] when the skill ends."
      },
      {
        "name": "Dance of Duality",
        "description": "All allies gain {0}% Damage Reduction while they have a shield. If they have a shield granted by Xuanwu's skills, they gain an additional {1}% Damage Reduction.\nIn battle, every 8s, grants a random [Blessing Buff] to an allied Luminary with a shield, prioritizing one they do not already have."
      },
      {
        "name": "Mystic Beacon",
        "description": "Throws a parasol at the allied Luminary with the highest Attack, prioritizing ranged units, or at an allied Wyrm. When the parasol reaches the target, grants allies within a medium circular area a shield equal to {0}% of own Max HP. The parasol remains on the battlefield for 5s, granting 20 Skill Haste to allies within a medium circular area around it. Each time an allied unit unleashes an Overdrive, gains 1 stack of [Awakening]. Each [Awakening] stack increases own Shield Efficiency by 5%."
      }
    ]
  },
  {
    "id": 1608,
    "name": "Heidrun",
    "title": "Einherjar Commander",
    "role": "Guardian",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Soul Resonance",
        "description": "When active skills deal damage to enemy units, grants a shield equal to {0}% of Max HP. Lasts 8 seconds and can stack up to 10 times.\nWhenever an allied unit is defeated, gains 1 stack of [Deathrattle]. While on the field, increases Damage Reduction by {1}% and Healing Received by {2}% for self and allied ranged Luminaries. Each stack of [Deathrattle] further increases Damage Reduction by {3}% and Healing Received by {4}% for self and allied ranged Luminaries."
      },
      {
        "name": "Ring of Judgment",
        "description": "Generates a circular ring on the spot, slashing enemies within the ring. Deals magic damage equal to {0}% of Attack to enemies within a large circular area 2 times. The ring lasts for 6 seconds, and if enemies remain within the ring continuously for 5 seconds, all their Buff statuses are dispelled.\nDuring the ring's duration, reduces Damage Reduction of enemies within the ring by 30%. Enemies inside the ring are attacked by [Phantom] once every second, with each attack dealing magic damage equal to {1}% of Heidrun's Attack."
      },
      {
        "name": "Mirror Judicator",
        "description": "Deals magic damage equal to {0}% of Attack to the current target, and applies 2 stacks of [Deathrattle] to all Otherworld Return faction allies.\nWhen using [Mirror Judicator], if current HP percentage is greater than 70%, additionally sacrifices 40% of current HP to gain a Shield equal to 30% of Max HP for 6 seconds, randomly dispels 1 Buff from the current target, then creates a [Phantom] to attack the current target, dealing magic damage equal to {1}% of Heidrun's Attack.\nWhen HP is reduced, Rage accumulates. Upon full Rage, enters [Rabid Status]. While in [Rabid Status], reduces the cooldown of the next [Mirror Judicator] by 2 seconds after its use."
      },
      {
        "name": "Purge Edict",
        "description": "In battle, increases own MDEF by {0}%.\nWhen allied Summons deal damage to enemy units, there is a 15% chance to dispel one buff from the enemy unit.\nIf the Summon is an Elite, the dispel chance increases to 30%, and upon triggering, provides Heidrun with Healing equal to 50% of the damage dealt."
      },
      {
        "name": "Guardian Sweep",
        "description": "Sweeps enemies within a semicircular area in front, dealing {0}% of Attack as Magic Damage.\nWhile in the [Wild] state, releasing [Guardian Sweep] additionally summons a [Phantom] to sweep, dealing {1}% of Heidrun's Attack as Magic Damage.\nWhen [Guardian Sweep] is released, both the user and the [Phantom] generate 100 Rage for all ally Luminaries of the Wild Spirit faction for each enemy unit damaged, and grant a Shield equal to {2}% of Max HP to the user. Lasts 8 seconds and can stack up to 10 times."
      }
    ]
  },
  {
    "id": 1701,
    "name": "Athena",
    "title": "Goddess of Wisdom",
    "role": "Guardian",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Battle Resolve",
        "description": "Each attack deals additional physical damage equal to {0}% of lost HP. For each enemy unit hit, restores HP equal to {1}% of lost HP.\nWhen possessing both [Morale] and [Fervor], enters the [Grace] status. While in the [Grace] status, the effect of [Battle Resolve] is increased by 40%."
      },
      {
        "name": "Martial Verdict",
        "description": "Sacrifices 40% of current HP to gain a shield equal to {1}% of Max HP for 8 seconds. Slams the ground at the target location, inflicting [Taunt] on enemies within a large circular area for 8 seconds, and dealing physical damage equal to {0}% of Attack."
      },
      {
        "name": "Aegis of Echoes",
        "description": "Gains [Fervor] and throws a shield at a single target that ricochets between random enemies, bouncing up to 5 times before returning to self. Each bounce deals physical damage equal to {0}% of Attack. Each individual enemy can only be hit once."
      },
      {
        "name": "Life Link",
        "description": "When an allied Luminary's HP falls below 30%, forms a Life Link with them, increasing the their Damage Reduction by {0}% and redirecting 60% of damage taken by the target to self. Lasts for 8 seconds. This effect can trigger only once on each Luminary."
      },
      {
        "name": "Counter Helix",
        "description": "When taking damage, has a 25% chance to deal physical damage equal to {0}% of Attack to enemies within a large circular area (can trigger once every 2 seconds at most).\nGains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, the trigger chance increases to 35%, and this skill has no cooldown for the duration."
      }
    ]
  },
  {
    "id": 1702,
    "name": "Prometheus",
    "title": "Firethief Goddess",
    "role": "Guardian",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Breaking the Elephant Seal",
        "description": "While active, reduces Crit Damage of all enemies by {0}%. When taking a critical hit, the attacker's Crit Damage is capped at {1}%."
      },
      {
        "name": "Nebula Chains",
        "description": "Steals 20% Attack, 20% Physical Defense and Magic Defense, 300 Crit, 300 Dodge, 300 Block, and 30% Crit Damage from a single target (does not affect bosses) for 8s. Cannot stack and can only steal from 1 target at a time. Then, restores HP equal to {1}% of Max HP and 100% Rage, and deals magic damage equal to {0}% of Attack to enemies within a large circular area."
      },
      {
        "name": "Cross Chain Strike",
        "description": "Swings chains into an X-shaped area, crossing at the enemy with the highest Attack and dealing magic damage equal to {0}% of Attack. Each chain also deals magic damage equal to {1}% of Attack to any enemies it hits. Gains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, the damage dealt to the crossed target changes to magic damage equal to {0}% of Attack + {0}% of the target's Attack (up to a maximum of {2}% of Attack) and benefits from 100% Lifesteal."
      },
      {
        "name": "Charging Assault",
        "description": "After using a skill, the next basic attack is buffed, dealing magic damage equal to {0}% of this unit's Attack to all enemies within a large surrounding circular area and grants a shield equal to {1}% of Max HP for 6s, stacking up to 3 times."
      },
      {
        "name": "Triple Spiral",
        "description": "Throws a spiral chain, dealing magic damage equal to {0}% of the caster's Attack to enemies in a straight line and grants a shield equal to {1}% of Max HP multiplied by the current number of [Awakening] stacks for 10s, then consumes all [Awakening] stacks. When in the [Wild] state, [Awakening] stacks are not consumed.\nEach time an ally uses an Overdrive, gains 1 stack of [Awakening]."
      }
    ]
  },
  {
    "id": 2301,
    "name": "Viel",
    "title": "Guide Fairy",
    "role": "Priest",
    "rarity": "R",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Guide Fairy - basic attack."
      },
      {
        "name": "Elven Favor",
        "description": "Moves to the allied Luminary with the lowest HP and heals all allied Luminaries within a large circular area for {0}% of the caster's Max HP."
      },
      {
        "name": "Healing Wind",
        "description": "Scatters pollen, healing allies within a large cone-shaped area for {0} + {1}% of the caster's Max HP."
      },
      {
        "name": "Soaring Wind",
        "description": "Heals the allied Luminary with the lowest HP for {0}% of the caster's Max HP."
      },
      {
        "name": "Healing Wind",
        "description": "Arcane Enigma description, temporarily unavailable."
      }
    ]
  },
  {
    "id": 2302,
    "name": "Goblin War Drummer",
    "title": "",
    "role": "Priest",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Drum Beat",
        "description": "Goblin War Drummer cannot attack. Changes to Drum Beat."
      },
      {
        "name": "Drum Beat",
        "description": "In battle, increases HP by {0}%.\nBasic attack changes to Drum Beat. Each round, Drum Beat grants the ally with the highest Attack, excluding self, [Attack Speed Up]."
      },
      {
        "name": "Tempo Tantrum",
        "description": "Grants [Excitement] to all allied Luminaries."
      },
      {
        "name": "Drums of Sanctuary",
        "description": "Bangs the drum with gusto, healing the allied Luminary with the lowest HP for {0}% of the caster's Max HP. Targets in the [Wild] state are healed for an additional 50% HP."
      },
      {
        "name": "Unyielding Will",
        "description": "The first time HP falls below {0}%, grants [Rally] to all allied Luminaries of the same faction."
      }
    ]
  },
  {
    "id": 2401,
    "name": "Siren",
    "title": "Wandering Songstress",
    "role": "Priest",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Mana Tide",
        "description": "When healing an ally, has a {0}% chance to grant them [Dodge Up]."
      },
      {
        "name": "Resolute Aria",
        "description": "Moves to a chosen location and plays a soothing melody, healing allies within a large circle for {0} plus {1}% of the caster's Max HP."
      },
      {
        "name": "Healing Hands",
        "description": "Plays a secret chord, dealing magic damage to a single target equal to 150% of Attack, and healing the allied Luminary with the lowest HP for {0}% of the caster's Max HP.\nEach time an ally unleashes an Overdrive, gains 1 stack of [Awakening]. When using this skill, 2 stacks of [Awakening] supercharge this skill, playing an additional chord."
      },
      {
        "name": "Serene Flow",
        "description": "Increases Dodge by {0}.\nEach time a dodge occurs, reduces the cooldown of [Resolute Aria] by 1s."
      },
      {
        "name": "Overflowing Charm",
        "description": "Consumes 490 Mana to inflict [Charm] on the enemy Luminary with the highest Attack, but increases their Attack by 20% for {0}s. 14-second cooldown."
      }
    ]
  },
  {
    "id": 2402,
    "name": "Flora",
    "title": "Spring Flower Spirit",
    "role": "Priest",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "In Bloom",
        "description": "Heals the allied Luminary with the lowest HP for {0}% of the caster's Max HP over 3 seconds. If the target is in the [Wild] state, this effect is increased by 50%. This effect can trigger once every 6 seconds."
      },
      {
        "name": "Showtime",
        "description": "Inspires a single target, healing them for {0} + {1}% of the caster's Max HP and granting them [Physical Defense Up]."
      },
      {
        "name": "Budding Bloom",
        "description": "Throws a flower bud at the ally with the lowest HP, healing all ally Luminaries within a medium circular area around the bud for {0}% of the caster's Max HP."
      },
      {
        "name": "Energy Deluge",
        "description": "When at full HP, healing effects are increased by {0}%."
      }
    ]
  },
  {
    "id": 2501,
    "name": "Atanith",
    "title": "Arcane Lord",
    "role": "Priest",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Cursed Domain",
        "description": "At the start of battle, increases the Overdrive Energy cost of the nearest enemy Luminary by 1 and reduces their Magic Defense by {0}%. This effect is dispelled after the Arcane Lord is defeated."
      },
      {
        "name": "Silent Judgment",
        "description": "Increases the Energy cost of the next Overdrive unleashed by any enemy Luminary by 1 and deals magic damage equal to {0}% of Attack to all enemies.\nThis skill can trigger the [Punishment] effect. When [Punishment] is triggered, additionally inflicts [Silence] for {1} seconds."
      },
      {
        "name": "Curse of Silence",
        "description": "Deals magic damage to a single target equal to {0}% of Attack and inflicting [Silence] for 3 seconds."
      },
      {
        "name": "Mana Surge",
        "description": "Each time an ally unleashes an Overdrive, gains 1 stack of [Awakening]. When possessing [Awakening], consumes 1 stack of [Awakening] after each Attack to restore {0}% of Max HP to self and the allied Luminary with the lowest HP."
      },
      {
        "name": "Blade of Wisdom",
        "description": "When on the battlefield, allies gain an additional {0}% Lifesteal when attacking targets in [Cursed Domain]."
      }
    ]
  },
  {
    "id": 2502,
    "name": "Caligula",
    "title": "Irongut Tyrant",
    "role": "Priest",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Unique Constitution",
        "description": "When casting healing effects, heals for an additional {0}% of the target's lost HP."
      },
      {
        "name": "Arcane Arts",
        "description": "Summons a magic circle, granting allies within a large circular area [Excitement] and healing them for {0} + {1}% of the caster's Max HP. Heals targets in the [Wild] state for an additional 50%. Grants 1 stack of [Deathrattle] when this skill's duration ends."
      },
      {
        "name": "Sacred Blessing",
        "description": "Grants a shield equal to {0}% of Max HP to the allied Luminary with the lowest HP. Lasts 6 seconds.\nWhen each allied Luminary first enters the [Wild] state, this skill is immediately cast on them."
      },
      {
        "name": "Unstable Amplification",
        "description": "Increases Damage Reduction by {0}% when attacked by melee characters."
      },
      {
        "name": "Ancestral Glory",
        "description": "Summons 1 Totem. The totem heals the two allies with the lowest HP percentage for {0}% of the caster's Max HP every 2.5s. The Totem inherits 50% of the caster's HP and is destroyed after healing 3 times."
      }
    ]
  },
  {
    "id": 2503,
    "name": "Chiron",
    "title": "Hero Mentor",
    "role": "Priest",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Battle Bond",
        "description": "At the start of battle, grants the allied Luminary with the highest Attack a light orb. Each time this Luminary launches a skill or basic attack on an enemy, the orb fires a magic arrow, dealing magic damage equal to {0}% of the Luminary's Attack. The orb disappears when the caster is defeated."
      },
      {
        "name": "All or Nothing",
        "description": "After selecting an ally target, deducts 30% of their current HP to grant them [Morale], and heals the target and all allies within a large circular area for {0} + {1}% of the caster's Max HP."
      },
      {
        "name": "Pegasus Guard",
        "description": "Channels for 5 seconds to heal the allied Luminary with the lowest HP for {0}% of the caster's Max HP."
      },
      {
        "name": "Hero Mentor",
        "description": "In battle, increases HP by {0}%.\nWhen on the battlefield, increases the Attack Speed of allied Luminaries in the [Wild] state by 25%."
      },
      {
        "name": "Eternal Devotion",
        "description": "Increases own healing effects by {0}%. Increases healing dealt to [Battle Bond] targets by an additional {0}%."
      }
    ]
  },
  {
    "id": 2601,
    "name": "Scheherazade",
    "title": "Wishing Genie",
    "role": "Priest",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Wish Fulfillment",
        "description": "All skill effects have a {0}% chance to activate twice."
      },
      {
        "name": "Wish Granted",
        "description": "Heals all allies for {0}% of the caster's Max HP, with a 15% chance to grant [Morale] and [Fervor].\nEach time an ally unleashes an Overdrive, gains 1 stack of [Awakening]. When using this skill, consumes 4 stacks of [Awakening] to guarantee [Wish Fulfillment]."
      },
      {
        "name": "Blessing",
        "description": "Heals the allied Luminary with the lowest HP for {0}% of the caster's Max HP."
      },
      {
        "name": "Gift of the Lamp",
        "description": "Increases Damage Reduction by {0}% for each stack of [Awakening]."
      },
      {
        "name": "Blessed Boon",
        "description": "Reduces the Energy cost of the next Overdrive unleashed by this unit and the allied Luminary with the highest current Overdrive Energy cost by 1."
      }
    ]
  },
  {
    "id": 2602,
    "name": "Titania",
    "title": "Fairy Queen",
    "role": "Priest",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Redemption",
        "description": "When casting a skill to heal an ally, has a 25% chance to dispel 1 debuff from the target and additionally heal allies within a medium circular area around the target for {0}% of the caster's Max HP. This effect is guaranteed to trigger when the target is in the [Wild] state."
      },
      {
        "name": "Wish",
        "description": "Unleashes blessed power, healing all allied Luminaries and Wyrms for {0}% of the caster's Max HP."
      },
      {
        "name": "Stellar Surge",
        "description": "Heals the allied Luminary or Wyrm with the lowest HP for {0}% of the caster's Max HP."
      },
      {
        "name": "Radiance of Hope",
        "description": "Each time [Redemption] is triggered, gains [Magic Defense Up] and increases own healing effects by {0}% for 8 seconds. Cannot stack."
      },
      {
        "name": "Meteorfall",
        "description": "Deals magic damage equal to {0}% of Attack to the target and enemies within a medium circular area. When hitting enemies afflicted with an [Elemental Debuff], heals the ally Luminary or Wyrm with the lowest HP for {1}% of the caster's Max HP."
      }
    ]
  },
  {
    "id": 2603,
    "name": "Ophelia",
    "title": "Holyblade Bishop",
    "role": "Priest",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic Attack"
      },
      {
        "name": "Sacred Resonance",
        "description": "Every 10 seconds after the battle starts, grants [Sanctuary] to 1 random allied Luminary.\nWhenever [Sanctuary] is granted to an allied Luminary, additionally heals them for {0}% of the caster's Max HP (can trigger on the same target a maximum of 1 time every 3 seconds)."
      },
      {
        "name": "Radiant Sanctuary",
        "description": "Grants [Sanctuary] to allies within a massive circular area, lasting {0}s. If a target already possesses [Sanctuary], additionally grants them [Attack Boost]."
      },
      {
        "name": "Divine Judgment",
        "description": "Deals magic damage equal to {0}% of Attack to enemies in a straight line and grants [Sanctuary] to the allied Luminary with the highest Attack. This skill can trigger the [Punishment] effect. When [Punishment] is triggered, damage increases by 40%. In addition, each time the [Punishment] effect is triggered, 1 random allied Luminary is granted [Sanctuary]."
      },
      {
        "name": "Beatification",
        "description": "In battle, HP increases by {0}%. Whenever an ally triggers [Punishment], they gain [Sanctuary]."
      },
      {
        "name": "Sacred Guard",
        "description": "Summons a holy shield next to the allied Luminary with the lowest HP percentage. Every 3 seconds, it heals allies within a large circular area for {0}% of the caster's Max HP. Disappears after triggering 3 times. When a holy shield is summoned, it grants the target Luminary [Fervor]."
      }
    ]
  },
  {
    "id": 2604,
    "name": "Vivienne",
    "title": "Lady of the Lake",
    "role": "Priest",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic Attack"
      },
      {
        "name": "Gleam of Refuge",
        "description": "After the battle starts, possesses the allied Luminary with the highest Attack in the same column, granting a shield equal to {0}% of the target's Attack and increasing its Attack by an amount equal to {1}% of the Lady of the Lake's Attack (up to 100% of the target's Attack). During possession, the Lady is untargetable; when the shield is broken, the possession is lifted."
      },
      {
        "name": "Sacred Spring’s Blessing",
        "description": "Select an allied Luminary to possess, triggering the shield and Attack bonus effects of [Gleam of Refuge]. Additionally, restores HP equal to {0}% of the caster's Attack plus 20% of the target's lost HP, and grants [Crit Damage Up]. If already possessing a target, changes the possession target or resets the shield for the current one."
      },
      {
        "name": "Cold Surge Water Bomb",
        "description": "Launches a water bomb at the farthest enemy Luminary, dealing magic Damage equal to {0}% of own Attack to enemies within a medium circular area around the target and applies [Chill]. During possession, additionally heals the possessed target for 40% of the actual Damage dealt by this skill."
      },
      {
        "name": "Wellspring of Life",
        "description": "During possession, every 10 s, restores HP equal to {0}% of Attack to allies within a large circular area. Each time the possessed target triggers an [Elemental Reaction], the healing effect is triggered once more."
      },
      {
        "name": "Luminous Flow Scatter",
        "description": "Releases multiple water projectiles that strike random enemy units, each dealing magic damage equal to {0}% of the caster’s Attack. While possessing, also heals the possessed target for 40% of the actual damage dealt by this skill."
      }
    ]
  },
  {
    "id": 2605,
    "name": "Spimo",
    "title": "Guardian Maiden",
    "role": "Priest",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Fatal Contract",
        "description": "While active, when allied summons deal damage with basic attacks, they additionally deal {0}% of their Attack as [Adaptive Damage]. For every 10% Attack Speed bonus Spimo has, this effect is increased by an additional 30%."
      },
      {
        "name": "Soulshatter Coffin",
        "description": "Deals magic damage equal to {0}% of the target's current HP to enemy units within a large circular area and applies [Attack Down] (damage is capped at {1}% of the caster's Max HP). For every 10% Attack Speed bonus Spimo has, this skill's damage is increased by 20%. Then proceeds to [Copy] the ally summon with the highest Attack on the battlefield."
      },
      {
        "name": "Otherworldly Touch",
        "description": "Summons 1 [Tentacle] to continuously perform basic attacks on enemy units (up to 4 can exist). Each basic attack deals magic damage equal to 50% of [Tentacle] Attack, and each time a [Tentacle] performs a basic attack, Spimo additionally restores HP to the ally unit with the lowest HP, equal to {0}% of Max HP. [Tentacles] inherit 80% of Attack, 20% of HP, and 100% of other stats, as well as Spimo's current Attack Speed bonus. Lasts for 15 seconds.\nWhenever an ally is defeated, gains 1 stack of [Deathrattle]. When possessing [Deathrattle], each [Tentacle] attack reduces [Deathrattle] by 1 stack and grants [Deathrattle] to the healing target."
      },
      {
        "name": "Dark Nourishment",
        "description": "For each allied summon that dies, permanently increases own Max HP by {0}% and Attack Speed by {1}% for the rest of the battle, up to 30 stacks."
      },
      {
        "name": "Frenzied Night Ring",
        "description": "Grants allies within a large circular area around self and all allied summons on the field [Crit Up]. Additionally applies [Excitement] to allied Luminaries in the [Wild] state."
      }
    ]
  },
  {
    "id": 2606,
    "name": "Morgana",
    "title": "Starlight Witch",
    "role": "Priest",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Elemental Alchemy",
        "description": "In battle, increases own HP by {0}%. When an enemy is inflicted with a [Basic Elemental Debuff], Morgana gains 1 stack of Elemental Alchemy of the corresponding color. When possessing 6 stacks of the same color Elemental Alchemy, consumes them and applies the corresponding buff to all allied Luminaries.\nRed Elemental Alchemy: [Crit Up].\nYellow Elemental Alchemy: [Crit Damage Up].\nBlue Elemental Alchemy: [Attack Boost]."
      },
      {
        "name": "Elemental Symphony",
        "description": "Enters a 6-second channeling state. During this period, when an ally applies [Ignite] or [Shock], Morgana immediately applies [Chill] to the target (can only trigger once every 0.5s on the same target).\nWhile channeling, every 1s, gains 4 stacks of a random color [Elemental Alchemy]. When [Elemental Alchemy] is consumed, restores {0}% HP and fires a missile at the ally Luminary or Wyrm with the lowest HP, restoring their HP by {1}% of Max HP."
      },
      {
        "name": "Phantom Star of the Tides",
        "description": "Unleashes a surge of water, dealing magic damage equal to {0}% of own Attack to enemies within a medium circular area at the target location. Upon hit, inflicts [Chill] and removes all [Next Overdrive Energy Cost Down] effects from the target."
      },
      {
        "name": "Elemental Crucible",
        "description": "Starts with {0} Max Energy, and gains full Energy at the start of battle. When using [Elemental Alchemy], restores 1 Energy.\nWhen an enemy Luminary is inflicted with [Flash Freeze], consumes 1 Energy to additionally apply [Heal Block]. If the target is already in the [Heal Block] state, instead applies a random [Stat Debuff].\nWhen an enemy Luminary is inflicted with [Evaporation], consumes 3 Energy to additionally apply [Next Overdrive Energy Cost +1]."
      },
      {
        "name": "Tidal Ring",
        "description": "Sequentially places a water ring on the caster and the ally Luminary or Wyrm with the lowest HP, lasting for 5s. While the water ring is active, increases the target's healing received by {0}%. Restores HP equal to {1}% of the caster's Max HP per second to nearby allies."
      }
    ]
  },
  {
    "id": 2607,
    "name": "Caligula",
    "title": "Gourmet Monarch",
    "role": "Priest",
    "rarity": "SSR+",
    "visible": false,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Unique Constitution",
        "description": "When casting healing effects, heals for an additional {0}% of the target's lost HP."
      },
      {
        "name": "Arcane Arts",
        "description": "Summons a magic circle, granting allies within a large circular area [Excitement] and healing them for {0} + {1}% of the caster's Max HP. Heals targets in the [Wild] state for an additional 50%. Grants 1 stack of [Deathrattle] when this skill's duration ends."
      },
      {
        "name": "Sacred Blessing",
        "description": "Dispels two debuffs from the allied Luminary with the lowest HP and grants a shield equal to {0}% of own Max HP for 6s.\nWhen each allied Luminary first enters the [Wild] state, this skill is immediately cast on them."
      },
      {
        "name": "Unstable Amplification",
        "description": "Increases Damage Reduction by {0}% when attacked by melee characters."
      },
      {
        "name": "Ancestral Glory",
        "description": "Summons 1 Totem. The totem heals the two allies with the lowest HP percentage for {0}% of the caster's Max HP every 2.5s. The Totem inherits 50% of the caster's HP and is destroyed after healing 3 times."
      }
    ]
  },
  {
    "id": 2608,
    "name": "Bice",
    "title": "Queen of Sheba",
    "role": "Priest",
    "rarity": "SSR+",
    "visible": false,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Hex Therapy",
        "description": "Bichys's active skill healing can critically strike. When Bichys heals a target with full health, additionally provides a shield to them equal to {0}% of her maximum health, lasting for 8 seconds."
      },
      {
        "name": "Shallow Burial",
        "description": "Select an allied Luminary or Wyrm to enter a 5-second [Blessing] status and deduct 90% of their current HP. While in [Blessing] status, the target gains Immunity to death and increased Attack Speed and Damage Amplification, with the increase calculated as 0.4 times their current Rage percentage. 0.5 seconds before [Blessing] status ends, restores HP to the target 6 times, with each healing equal to {0}% of their lost HP."
      },
      {
        "name": "Soulbond Healing",
        "description": "Restores HP equal to {0}% of its Max HP and unleashes an Energy Wave that bounces 3 times among allied Luminaries and Wyrms, healing them for {1}% of their Max HP. Prioritizes healing the allied Luminary or Wyrm with the lowest HP."
      },
      {
        "name": "Soulcurse Ripple",
        "description": "In battle, increases HP by {0}%. When Healing from self triggers Crit, deals Magic Damage equal to {1}% of Max HP to enemies in a medium circular area around the Healing recipient."
      },
      {
        "name": "Stun Potion",
        "description": "Throws a special potion that bounces 3 times between enemy Phantoms and Dragons, dealing magical damage equal to {0}% of its own attack upon hitting and applying [Stun] for 1 second.\nEach time an Ultimate is used by an ally, it gains 1 stack of [Awakening]. When using [Stunning Potion], it can consume 1 stack of [Awakening] to bounce the potion bottle one additional time (up to 3 additional bounces in total)."
      }
    ]
  },
  {
    "id": 2701,
    "name": "Love Goddess Venus",
    "title": "",
    "role": "Priest",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Gabriele swings her sword, launching a blade of energy at enemies."
      },
      {
        "name": "Divine Melody",
        "description": "After casting a healing effect, grants the target [Divine Melody]: Increases Damage Reduction by {0}%, plus an additional {0}% when HP is less than or equal to 50%."
      },
      {
        "name": "Heavensong",
        "description": "[Equalizes] the HP of all allies, then restores {0}% of their Max HP.\nWhenever [Stun] or [Silence] are applied to other Luminaries, reduces the Energy Cost of the next Overdrive by 1."
      },
      {
        "name": "Heart Seed",
        "description": "Targets the allied Luminary with the lowest HP percentage, then heals allies within a large circular area around them for {0}% of the caster's Max HP."
      },
      {
        "name": "Bewitchment",
        "description": "When first hit by a melee Luminary, inflicts [Charm] on the attacker for {0}s."
      },
      {
        "name": "Siren Strings",
        "description": "Deals magic damage equal to {0}% of Attack to enemies in a straight line and applies [Attack Speed Down]. Also inflicts [Attack Down] on targets afflicted with an [Elemental Debuff]."
      }
    ]
  },
  {
    "id": 2702,
    "name": "Hela",
    "title": "Goddess of Death",
    "role": "Priest",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Arcane Enigma description, temporarily unavailable."
      },
      {
        "name": "Eye of Everlasting Night",
        "description": "After a basic attack deals damage, applies [Reaper's Gaze] for 6s. When ally Luminaries deal damage to a target with [Reaper's Gaze], restores HP equal to {0}% of the damage dealt plus {1}% of Max HP, and grants the target a random [Blessing Buff]. (The effect of granting a [Blessing Buff] can only trigger once every 4s on the same target.)"
      },
      {
        "name": "Void Prison",
        "description": "[Banishes] the caster and the target for 5s and deals true damage equal to {0}% of the target's current HP when [Banish] ends (up to a maximum of {1}% of the caster's Max HP). If the target cannot be [Banished], applies [Damage Reduction Down] to it and deals true damage equal to {2}% of the target's current HP (up to a maximum of {3}% of the caster's Max HP).\nWhen the number of surviving ally Luminaries is less than or equal to the number of surviving enemy Luminaries, the caster will not be [Banished]."
      },
      {
        "name": "Soul Hook Scythe",
        "description": "Throws a scythe at the farthest enemy Luminary or Wyrm in a straight line (prioritizing Luminaries), dealing magic damage equal to 600% of own Attack and inflicting [Stun] for {0}s. After this, drags the target twice to the front of this unit and deals magic damage equal to 600% of own Attack. Afterward, the caster and the nearest ally Melee Luminary target the enemy. If the target dies, resets this skill's cooldown.\nThis skill is cast once at the start of battle."
      },
      {
        "name": "Realm of the Deceased",
        "description": "[Reaper's Gaze] additionally reduces the target's Crit by {0} and increases damage dealt by {1}%. When Hela is present and allies deal damage to targets with [Reaper's Gaze], their Crit increases by {2} and their damage dealt increases by {3}%. If the ally is in the [Grace] state, Crit is further increased by {4} and damage dealt increases by {5}%."
      },
      {
        "name": "Soul Lamp",
        "description": "Throws a lantern at the ally Luminary with the lowest HP, excluding self. Every second, heals allies within the lantern's range for {0}% of the caster's Max HP and grants 1 stack of [Deathrattle]. (Can be granted to non-Otherworld Return characters.)\nIf the ally Luminary's HP falls below 20% while the lantern is active, the lantern is retrieved, and the Luminary is dragged to the caster's side, granting them a shield equal to 80% of the caster's Max HP for 10s. (This effect can only trigger once every 15s.)\nWhenever an ally is defeated, gains 1 stack of [Deathrattle]."
      }
    ]
  },
  {
    "id": 3301,
    "name": "Sword Dancer",
    "title": "",
    "role": "Assassin",
    "rarity": "R",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Blade Waltz",
        "description": "Increases Dodge by {0}. For each enemy Luminary on the battlefield with an Overdrive Energy cost of 4 or more, Dodge increases by an additional 50."
      },
      {
        "name": "Final Thrust",
        "description": "Deals physical damage to a single target equal to {0}% of Attack. If the target is marked with [Bouncing Blade], deals additional physical damage equal to 25% of the target's lost HP, up to a maximum of 375% of Attack."
      },
      {
        "name": "Bouncing Blade",
        "description": "Throws a dagger that deals physical damage equal to {0}% of Attack to a single target, then bounces to other enemies up to 2 times. Luminaries hit by this skill will be marked for 6 seconds."
      }
    ]
  },
  {
    "id": 3302,
    "name": "Boar Knight",
    "title": "",
    "role": "Assassin",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Focus",
        "description": "The Boar Knight gets serious, increasing Attack Speed by {0}% for the next 3 basic attacks. The third basic attack deals additional physical damage equal to 60% of Attack."
      },
      {
        "name": "Wild Charge",
        "description": "Charges at a single target, dealing physical damage equal to {0}% Attack. Also deals physical damage equal to 130% of Attack to enemies along the way."
      },
      {
        "name": "Space Cadet",
        "description": "The Boar Knight eases up, dealing physical damage equal to {0}% of Attack to enemies within a medium circular area, and reducing the Energy cost of the next Overdrive by 1."
      },
      {
        "name": "Where is My Boar?",
        "description": "When defeated, summons a Boar to continue fighting. The boar inherits {0}% of its master's Attack, {0}% of HP, as well as all other stats."
      }
    ]
  },
  {
    "id": 3401,
    "name": "Shinobi",
    "title": "Shadow Ronin",
    "role": "Assassin",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Royal Guard's basic attack."
      },
      {
        "name": "Shadow Dance",
        "description": "Basic attacks have a 30% chance to become supercharged, dealing {0}% physical damage to enemies within a medium circular area."
      },
      {
        "name": "Ruthless Hunt",
        "description": "Charges at a single target, inflicting [Shock] and dealing physical damage equal to {0}% of Attack. If the target is defeated in the course of the charge, immediately changes target, dealing physical damage equal to {1}% of Attack to the new charge target. This can happen up to 6 times."
      },
      {
        "name": "Apex Predator",
        "description": "Dashes to the back of a single target, inflicting [Physical Defense Down] and dealing physical damage equal to {0}% of Attack to enemies along the way."
      },
      {
        "name": "Shadow Arts",
        "description": "Increases Attack Speed by {0}%.\nIn battle, increases Attack by {0}%."
      },
      {
        "name": "Basic Attack",
        "description": "Royal Guard's basic attack."
      }
    ]
  },
  {
    "id": 3402,
    "name": "Fenrir",
    "title": "Twilight Beast",
    "role": "Assassin",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Hunting Rhythm",
        "description": "When there is at least 1 enemy on the battlefield with less than 50% HP, Lifesteal increases by {0}%.\n[Hunting Time] This skill's cooldown resets if the target is defeated."
      },
      {
        "name": "Hunting Time",
        "description": "Quickly darts in front of a single target, dealing physical damage equal to {0}% of Attack and knocking them down. Crit increases by 1,200 for this skill's duration."
      },
      {
        "name": "Secret Raid",
        "description": "Blinks to the back of a single target, dealing Physical Damage equal to {0}% of Attack."
      },
      {
        "name": "Predatory Pulse",
        "description": "The first instance of damage dealt to each enemy deals additional physical damage equal to {0}% of Attack and inflicts [Shock]."
      }
    ]
  },
  {
    "id": 3501,
    "name": "Fenrir",
    "title": "Night Huntress",
    "role": "Assassin",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Hunting Rhythm",
        "description": "When there is at least 1 enemy on the battlefield with less than 50% HP, Lifesteal increases by {0}%.\n[Hunting Time] This skill's cooldown resets if the target is defeated."
      },
      {
        "name": "Hunting Time",
        "description": "Quickly darts in front of a single target, dealing physical damage equal to {0}% of Attack and knocking them down. If the target is defeated, deals additional physical damage equal to {1}% of Attack to enemies within a large circular area. Crit increases by 1,200 for this skill's duration."
      },
      {
        "name": "Raging Flurry",
        "description": "Gathers strength to gain [Crit Damage Up], then unleashes three rounds of consecutive strikes. Each round of blows deals physical damage to a single target equal to {0}% of Attack."
      },
      {
        "name": "Predatory Pulse",
        "description": "At the start of battle and every 12 seconds thereafter, the next instance of damage inflicted deals additional physical damage equal to {0}% of Attack and inflicts [Shock].\nUpon using [Hunting Time], immediately gains this effect."
      },
      {
        "name": "Secret Raid",
        "description": "Quickly passes through a single target, dealing physical damage equal to {0}% of Attack."
      },
      {
        "name": "Hunting Time",
        "description": "Quickly darts in front of a single target, dealing physical damage equal to {0}% of Attack and knocking them down. If the target is defeated, deals additional physical damage equal to {1}% of Attack to enemies within a large circular area. Crit increases by 1,200 for this skill's duration."
      }
    ]
  },
  {
    "id": 3502,
    "name": "Lancelot",
    "title": "Knight of the Lake",
    "role": "Assassin",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Long March",
        "description": "The farther the total distance moved this battle, the higher Bonus Damage becomes, up to a maximum increase of {0}%."
      },
      {
        "name": "Solar Steed",
        "description": "Gains [Morale], then charges at a single target, dealing physical damage equal to {0}% of Attack to enemies along the way. After this, deals physical damage equal to {1}% of Attack to enemies within a medium circular area around the target."
      },
      {
        "name": "Piercing Gale",
        "description": "Unleashes a flurry of consecutive thrusts at enemies in a medium cone-shaped area, dealing physical damage equal to {0}% of Attack in total."
      },
      {
        "name": "Chivalry",
        "description": "Increases Crit by {0}.\nWhen possessing both [Morale] and [Fervor], enters the [Grace] status. While in the [Grace] status, each critical hit reduces the cooldown of [Solar Steed] by 1 second."
      },
      {
        "name": "Lightwall",
        "description": "Upon entering the [Grace] status, instantly dispels all debuffs from self and reduces the cooldown of [Solar Steed] by {0}s."
      }
    ]
  },
  {
    "id": 3503,
    "name": "Nemesis",
    "title": "Goddess of Vengeance",
    "role": "Assassin",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic Attack"
      },
      {
        "name": "Endless Battle",
        "description": "After unleashing an Overdrive, the next 6 attacks increase Attack Speed by {0}%."
      },
      {
        "name": "Silent Scream",
        "description": "Blinks to the back of a single target and deals physical damage equal to {0}% of Attack. This skill can trigger the [Punishment] effect. When [Punishment] is triggered, Crit Damage increases by 50% for this skill's duration."
      },
      {
        "name": "Crippling Strike",
        "description": "Throws poison darts at the 2 enemy Luminaries with the highest current Overdrive Energy cost, each dealing physical damage equal to {0}% of Attack."
      },
      {
        "name": "Warlust",
        "description": "Crit increases by {0} when attacking enemies with an Overdrive Energy cost of 4 or more."
      },
      {
        "name": "Assault",
        "description": "Each time an ally releases an Overdrive, gains 1 stack of [Awakening]. When possessing at least 2 stacks of [Awakening], immediately consumes 2 stacks of [Awakening] to launch a supercharged [Crippling Strike]: Deals additional physical damage equal to {0}% of the caster's Attack, and changes from single target to large circular AoE damage."
      },
      {
        "name": "Arcane Enigma",
        "description": "Overdrive includes Crit Damage."
      },
      {
        "name": "Arcane Enigma",
        "description": "Arcane Enigma description, temporarily unavailable."
      }
    ]
  },
  {
    "id": 3504,
    "name": "Perseus",
    "title": "Pending",
    "role": "Assassin",
    "rarity": "SSR",
    "visible": false,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic Attack"
      },
      {
        "name": "Twin Vipers",
        "description": "Instantly grants 1 Energy when hitting a target with an Overdrive Energy cost of 4 or higher. When at full Energy, enters the [Twin Vipers] status. In [Twin Vipers] status, basic attack are supercharged to [Pummel]."
      },
      {
        "name": "Overdrive",
        "description": "Arcane Enigma description, temporarily unavailable."
      },
      {
        "name": "Auto 1",
        "description": "Arcane Enigma description, temporarily unavailable."
      },
      {
        "name": "Auto 2",
        "description": "Arcane Enigma description, temporarily unavailable."
      },
      {
        "name": "Passive",
        "description": "Arcane Enigma description, temporarily unavailable."
      }
    ]
  },
  {
    "id": 3601,
    "name": "Pan Junbao",
    "title": "Taichi Master",
    "role": "Assassin",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Serenity",
        "description": "Increases Attack Speed by {0}% and Crit by {1}.\nAt the start of battle, floats before a target and applies a 5-second [Taunt] effect."
      },
      {
        "name": "Showstopper Smash",
        "description": "Quickly darts in front of a single target, applying a 5-second [Taunt] effect and dealing physical damage equal to {0}% of Attack."
      },
      {
        "name": "Featherweight Force",
        "description": "Begins charging power, intercepting ranged basic attacks within a medium circular area for 2 seconds. After 2 seconds, deals physical damage equal to {0}% of Attack to enemies within a medium circular area."
      },
      {
        "name": "Fluidity",
        "description": "Each basic attack consumes 5% of current HP and steals {0}% of the target's Attack for 6 seconds (doesn't affect bosses). This steal effect can stack up to 10 times."
      },
      {
        "name": "Flowing Fist",
        "description": "Gains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state.\nWhile in the [Wild] state, lifesteal increases by {0}%, and basic attacks are replaced with 5 Flowing Fist moves that no longer consume HP. Each move deals physical damage equal to {1}% of Attack."
      }
    ]
  },
  {
    "id": 3602,
    "name": "Siegrid",
    "title": "Eagle Brave",
    "role": "Assassin",
    "rarity": "SSR+",
    "visible": false,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Phantom Eagle Hunt",
        "description": "When an enemy Luminary uses an Overdrive, Siegrid summons 3 phantoms to deal physical damage equal to {0}% of her Attack and applies 1 stack of [Hawk Hunt Seal], which can stack up to 10 times. Each stack reduces the target's Attack by {1}% and Healing Received by {2}%."
      },
      {
        "name": "Triple Shadow Pierce",
        "description": "Selects a single target and blinks to the target's location, dealing physical damage equal to {0}% of Attack, applying 2 stacks of [Hawk Hunt Seal] to the target, and summoning three phantoms to inflict true damage on the target equal to 5% of their Max HP per stack of [Hawk Hunt Seal] (capped at 75% of Attack per stack of the target's [Hawk Hunt Seal]).\nWhen possessing both [Morale] and [Fervor], enters the [Grace] state.\nIf [Triple Shadow Pierce] is cast while in the [Grace] state, applies 3 stacks of [Hawk Hunt Seal] instead, increases phantom damage to 8% of the target's Max HP per stack of [Hawk Hunt Seal] (capped at 120% of Attack per stack of the target's [Hawk Hunt Seal]), and exits the [Grace] state after [Triple Shadow Pierce] ends."
      },
      {
        "name": "Chainblade Breach",
        "description": "Launches a flurry of thrusts at the current target, each dealing physical damage equal to {0}% of own Attack. Each time an allied Luminary unleashes an Overdrive, gains 1 stack of [Awakening]. When using [Chainblade Breach], consumes 3 stacks of [Awakening] to enhance it, instead dealing physical damage equal to {1}% of own Attack to enemies in a rectangular area ahead. During the skill, the Luminary is immune to damage and control effects, and recovers HP equal to {2}% of own Attack for each stack of [Hawk Hunt Seal] on targets hit."
      },
      {
        "name": "Razor Talon",
        "description": "Increases own Attack by {0}% during combat. Upon entering the [Grace] state, reduces the cooldown of [Triple Shadow Pierce] by 3s."
      },
      {
        "name": "Eagle Strike",
        "description": "Becomes Untargetable for 3s, randomly gains one [Blessing Buff] (prioritizing one not already possessed), teleports in front of the enemy with the lowest HP, and performs 4 consecutive stabs, dealing total physical damage equal to {0}% of own Attack."
      }
    ]
  },
  {
    "id": 3603,
    "name": "White Tiger",
    "title": "Four Saints",
    "role": "Assassin",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Kickstorm",
        "description": "Cannot deal critical hits. Every third basic attack deals physical damage equal to {0}% of Attack to the target and enemies in a medium cone-shaped area behind them."
      },
      {
        "name": "Soaring Tempest",
        "description": "Sacrifices 30% of current HP to unleash a flurry of strikes on a single target, dealing physical damage equal to {0}% of Attack in total. The final blow deals physical damage equal to {1}% of Attack to enemies within a large circular area. lifesteal increases by an additional 50% for this skill's duration."
      },
      {
        "name": "Cyclone Kick",
        "description": "Leaps behind the target to deal physical damage to enemies within a large cone-shaped area equal to {0}% of Attack."
      },
      {
        "name": "Infinity Combo",
        "description": "Gains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, Attack increases by {0}%. Basic attacks are supercharged to [Infinity Combo], and each [Infinity Combo] triggers the AoE damage of [Kickstorm]."
      },
      {
        "name": "Soulshaker",
        "description": "All attacks ignore {0}% of the target's Physical Defense. When not afflicted with a debuff, this effect is doubled. (This defense-ignoring effect can stack up to 40%.)"
      }
    ]
  },
  {
    "id": 3604,
    "name": "Jormungandr",
    "title": "World Serpent",
    "role": "Assassin",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Ravaging Maw",
        "description": "Every 9 seconds, deals physical damage to the current target equal to {0}% of Attack + 35% of the target's lost HP (damage from lost HP cannot exceed 350% of Attack).\nWhen possessing both [Morale] and [Fervor], enters the [Grace] status. While in the [Grace] status, this skill's damage increases to {0}% of Attack + 70% of the target's lost HP (damage from lost HP cannot exceed 700% of Attack)."
      },
      {
        "name": "Titancoil Domain",
        "description": "After selecting a target, launches them into the air, and deals physical damage equal to {1}% of Attack. After this, deals physical damage equal to {0}% of Attack to enemies within a large circular area around the target, and additionally deals 2x the damage of [Ravaging Maw] to the selected target."
      },
      {
        "name": "Venombrand",
        "description": "Fiercely whips forward, dealing physical damage equal to {0}% of Attack to enemies in a straight line. This skill can trigger the [Punishment] effect. When [Punishment] is triggered, deals additional damage equal to 0.8x the damage of [Ravaging Maw] and applies [Healing Down]."
      },
      {
        "name": "Chaos Banquet",
        "description": "In battle, increases Attack by {0}%. When unleashing an Overdrive or triggering the [Punishment] effect, gains [Morale]."
      },
      {
        "name": "Bladescale Dance",
        "description": "Pummels a single target, dealing physical damage equal to {0}% of Attack and inflicting [Physical Defense Down]."
      }
    ]
  },
  {
    "id": 3605,
    "name": "Mordred",
    "title": "Death Knight",
    "role": "Assassin",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Frostsoul Pillage",
        "description": "In battle, increases Attack by {0}%. Before dealing damage with a skill, has a 50% chance to dispel 1 buff from the target. If a buff is successfully dispelled, additionally inflicts [Chill] on the target and removes all of the target's shields."
      },
      {
        "name": "Soul Sacrifice Annihilation",
        "description": "Deals magic damage equal to {0}% of Attack to enemies in a straight line and grants 1 stack of [Deathrattle]. Sacrifices up to 2 non-elite summons when cast (prioritizing those with lower Attack). Each sacrifice increases this skill’s damage by 25%. Becomes untargetable while casting. After the skill ends, automatically attacks the nearest enemy unit."
      },
      {
        "name": "Mourning Edge Devour",
        "description": "Slash at a single target with a scythe, dealing magic damage equal to {0}% of Attack. Whenever an ally is defeated, gains 1 stack of [Deathrattle]. For each stack of [Deathrattle], this skill's damage is increased by 3%."
      },
      {
        "name": "Flaw Execution",
        "description": "Increases damage dealt by {0}% when attacking unbuffed enemies."
      },
      {
        "name": "Devour Wheel",
        "description": "Spins the scythe to deal magic damage equal to {0}% of Attack to enemies in a large circular area. Against targets afflicted with an [Elemental Debuff], Lifesteal is increased by 75%."
      }
    ]
  },
  {
    "id": 3606,
    "name": "Zagreus",
    "title": "Nether Princess",
    "role": "Assassin",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Sword of Roses",
        "description": "When inflicting [Chill] or dealing damage to enemies afflicted with [Flash Freeze]/[Evaporation], deals additional magic damage equal to {0}% of own Attack to the target, and inflicts [Freeze] for 4 seconds (can only trigger once every 8 seconds on the same target). Enemies afflicted with [Freeze] have their base Rage Regen Efficiency reduced by 60%."
      },
      {
        "name": "Storm Snowpiercer",
        "description": "Flashes to the target location and unleashes a blizzard, dealing magic damage equal to {0}% of Attack 10 times to enemy units within a large circular area. Each hit has a 5% chance to inflict [Chill]. Each time an ally unleashes an Overdrive, gains 1 stack of [Awakening]. For each stack of [Awakening] present, this chance is increased by an additional 1%."
      },
      {
        "name": "Cryostasis",
        "description": "Summons an ice bomb to deal magic damage equal to {0}% of own Attack to a single target and inflict [Chill]."
      },
      {
        "name": "Razor Edge",
        "description": "In battle, increases Attack by {0}%.\nAttack increases by an additional {1}% when attacking enemies afflicted with [Freeze]."
      },
      {
        "name": "Swiftshadow Execution",
        "description": "Performs multiple slashes on a single target, dealing a total of {0}% of Attack as magic damage. Becomes Untargetable while executing this skill."
      }
    ]
  },
  {
    "id": 3607,
    "name": "Rin",
    "title": "Peerless Swordmaster",
    "role": "Assassin",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Niten Ichi-ryū",
        "description": "Whenever an ally is defeated, gains 1 stack of [Deathrattle].\nWhen skills land a critical hit, grants [Morale] to self and the ally Sanctum Glory faction Luminary with the highest Attack. When [Swordsmanship Clone]'s basic attack lands a critical hit, grants 1 stack of [Deathrattle] to self and the ally Otherworld Return faction Luminary with the highest Attack.\nIn battle, increases Dodge by {0}. For each stack of [Deathrattle], additionally increases Dodge by {1}."
      },
      {
        "name": "Swallow Return",
        "description": "Performs two consecutive instant slashes on enemies within a rectangular area, dealing physical damage equal to {0}% of own Attack with each slash. At the end of the 2 slashes, applies a drag effect twice to a single target.\nWhile casting this skill, becomes untargetable."
      },
      {
        "name": "Phantom Martial Soul",
        "description": "Unleashes different effects based on whether a [Swordsmanship Clone] is present on the battlefield.\nIf no [Swordsmanship Clone] is present, summons a [Swordsmanship Clone] (only 1 can exist on the battlefield) and then retreats. Upon spawning, the [Swordsmanship Clone] inflicts [Taunt] on enemies in a large circular area for 3s, while the caster becomes untargetable for 3s. The [Swordsmanship Clone] inherits {0}% of the caster's current Dodge and 100% of other stats, and possesses the skill [Twin Heaven Shadowfall].\nWhen the clone performs a basic attack, it applies [Twin Heaven Sigil] to the target.\nIf a [Swordsmanship Clone] is present, charges toward it and absorbs it, restoring HP equal to {1}% of Max HP and gaining [Dodge Up]."
      },
      {
        "name": "Gale Blade Shadow",
        "description": "When there are no [Swordsmanship Clones] on the battlefield, each time a [Blessing Buff] is gained, reduces the cooldown of [Phantom Martial Soul] by 5s.\nWhen there are [Swordsmanship Clones] on the battlefield, each time a [Deathrattle] is gained, the [Swordsmanship Clones] also gain 1 stack of [Deathrattle], and both the caster and the Swordsmanship Clones gain 1 stack of [Blade Shade], increasing Attack Speed by {0}% per stack."
      },
      {
        "name": "Twin Heaven Shadowfall",
        "description": "Leaps up and unleashes a slash, dealing physical damage equal to {0}% of Attack to enemies within a large circular area and gaining a shield equal to {1}% of Attack for 6s.\nWhen possessing both [Morale] and [Fervor], enters the [Grace] state. While in the [Grace] state, inflicts [Hit Down] and [Physical Defense Down] on the target."
      },
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Twin Heaven Shadowfall",
        "description": "Arcane Enigma description, temporarily unavailable."
      }
    ]
  },
  {
    "id": 3608,
    "name": "Lilith",
    "title": "Queen of Eternal Night",
    "role": "Assassin",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Echoes of the Dark Night",
        "description": "Lilith has a longer attack range than typical melee Luminaries (but is still considered a melee Luminary). When her skills deal damage, they have a 50% chance to apply [Echo of Pain] for 8s, which cannot stack. For every 10% reduction in the target's healing received, the probability increases by 3%.\nWhen other ally Luminaries' basic attacks or active skills deal damage to an enemy with [Echo of Pain], Lilith additionally deals [Actual Damage Value] x {0}% magic damage to all enemies with [Echo of Pain] (this damage does not trigger critical hits, dodges, or blocks)."
      },
      {
        "name": "Song of Extinction",
        "description": "Deals magic damage equal to {0}% of Attack to enemies within a cone-shaped area 3 times. Additionally, inflicts an extra 4-second [Silence] effect on targets already affected by [Echoes of Pain]."
      },
      {
        "name": "Shadowblade Dance",
        "description": "Fires a magic missile at each enemy within a large circular area, dealing {0}% of Attack as magic damage and increasing the target's Overdrive cooldown by 2s. At the start of the battle, immediately teleports to the center of the enemy team (teleportation ignores enemy Guardian obstruction) and casts this skill once.\nGains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, fires an additional magic missile at each target. The additional magic missile's damage is increased to {1}% of Attack but does not increase the target's Overdrive cooldown."
      },
      {
        "name": "Mana-Devouring Twin Blades",
        "description": "When an allied Luminary steals stats from an enemy, its Lifesteal is increased by {0}% until the end of the battle, up to 20 times.\nWhen an allied Luminary triggers [Punishment], it inflicts [Healing Down] on the target."
      },
      {
        "name": "Nightmare Plunder",
        "description": "When applying [Echo of Agony], additionally steals {0}% of the target's Attack for 8s (does not affect bosses). Can stack up to 5 times."
      }
    ]
  },
  {
    "id": 3610,
    "name": "Pinocchio",
    "title": "Razor Marionette",
    "role": "Assassin",
    "rarity": "SSR+",
    "visible": false,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Precision Protocol",
        "description": "Gains 1 stack of [Deathrattle] whenever an ally is defeated. After using a skill, the next basic attack deals true damage equal to {0}% of the target's Max HP (capped at {1}% of Attack) and grants 1 additional stack of [Deathrattle]."
      },
      {
        "name": "Soulblade Flurry",
        "description": "Inflicts [Imprisonment] on a single target (prioritizing the enemy Luminary with the lowest Overdrive Energy Cost) and increases their next Overdrive Energy Cost by 3. Then deals 10 hits of physical damage to enemies in an extra-large circular area around the target, with each hit equal to {0}% of Attack. For every 5 stacks of [Deathrattle], deals 2 additional hits. Afterward, immediately uses [Aether Hunt] on the target afflicted with [Imprisonment]."
      },
      {
        "name": "Aether Hunt",
        "description": "Becomes untargetable for 1s, leaps behind the enemy Luminary with the highest Overdrive Energy Cost, deals physical damage equal to {0}% of Attack, and increases the target's next Overdrive Energy Cost by 1. Uses this skill immediately at the start of battle."
      },
      {
        "name": "Vorpal Vanguard",
        "description": "Increases the Attack and Damage Reduction of allied summons and Melee Luminaries in the enemy half of the battlefield by {0}% and {1}%, respectively, 4s after battle begins, and grants them Control Immunity for 4s. Every 8s thereafter, grants Control Immunity to allied summons and Melee Luminaries in the enemy half of the battlefield for 4s."
      },
      {
        "name": "Piercing Slash",
        "description": "After a short delay, deals physical damage equal to {0}% of Attack plus 30% of the target's Max HP (capped at 450% of Attack) to enemies in a medium cone-shaped area and dispels 1 buff from each target. This skill can trigger [Punishment]. When [Punishment] is triggered, steals 50% of the target's Shield Efficiency and gains a shield equal to {1}% of Attack for 8s."
      }
    ]
  },
  {
    "id": 3701,
    "name": "Hades",
    "title": "Queen of the Underworld",
    "role": "Assassin",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Arcane Enigma description, temporarily unavailable."
      },
      {
        "name": "Transcendence",
        "description": "Attacks are not affected by Attack Speed. Cannot gain [Awakening]. Bonus Damage is increased by {0}%. For every 4 stacks of [Awakening] gained by other allied Luminaries, Bonus Damage increases by an additional {1}% and [Soul Chase] evolves once. Stacks up to 4 times."
      },
      {
        "name": "Final Verdict",
        "description": "Creates 1 Clone at the current location (up to 3 can exist at the same time). Blinks in front of a single target, dealing physical damage equal to {0}% of Attack and knocking them down. If the target is defeated, this skill's cooldown is reset and 4 Overdrive Points are gained. Clones inherit 40% of Attack, cannot be targeted, and do not move on their own. If enemies are nearby, they perform basic attacks every 4.5s. Each time the caster uses an Overdrive, the Clones will move to the nearest enemy and launch a basic attack."
      },
      {
        "name": "Soul Chase",
        "description": "Enhances basic attacks. Each evolution adds an additional instance of damage to basic attacks, up to a maximum of four instances. Each instance deals physical damage to a single target equal to {0}% of Attack. The fourth instance deals double damage."
      },
      {
        "name": "Ruthless Hunter",
        "description": "When attacking, damage increases based on the target's lost HP percentage. For every 1% of HP lost, Damage Amplification increases by {0}%."
      },
      {
        "name": "Elysium",
        "description": "Whenever an ally is defeated, gains 1 stack of [Deathrattle]. For each stack of [Deathrattle], Attack increases by {0}%. Consumes [Deathrattle] stacks to block fatal damage (0 stacks for the first block, 7 for the second) and dispels all debuffs and control effects. Flies toward Clones in sequence, absorbing them to recover 25% of Max HP for each Clone absorbed, and dealing physical damage equal to {1}% of Attack to enemies encountered along the way (Cannot be triggered if there are not enough [Deathrattle] stacks or Clones)."
      },
      {
        "name": "Summon Basic Attack",
        "description": "Arcane Enigma description, temporarily unavailable."
      }
    ]
  },
  {
    "id": 3702,
    "name": "Hermes",
    "title": "Goddess of Swiftness",
    "role": "Assassin",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Flame Tail Glide",
        "description": "Starts with 100 Max Energy. Each time an ally triggers [Ignite], Hermes gains 8 Energy. If triggered by Hermes, she gains an additional 8 Energy. At full Energy, Hermes rides a flying board and weaves through the air until her Energy is depleted, consuming 12 Energy per second. Every 0.5s, she deals magic damage equal to {0}% of Attack and inflicts a small Knockback on enemies within a small circular area around her."
      },
      {
        "name": "Flame Stone Formation",
        "description": "Creates a trapezoidal area of firestones in front, dealing magic damage equal to {0}% of own Attack to enemy units and applies [Ignite]. The firestone array lasts for 7.5 seconds, reducing Healing Received by 80% and Crit Resist by 500 for enemies within the area."
      },
      {
        "name": "Lava Spikes",
        "description": "Summons a rock spike at the target location, dealing magic damage equal to {0}% of Attack, launching enemies and inflicting [Ignite]. There is a 50% chance to increase the target's next Overdrive Energy cost by 1."
      },
      {
        "name": "Flame Domain Retribution",
        "description": "When enemy units on the Firestone Array are forcibly displaced (Drag, Knockback, Launch), additional magic damage equal to {0}% of Attack is dealt to them (each target can be triggered at most once per second). This damage can trigger the [Punishment] effect. When the [Punishment] effect is triggered, it ignores 40% of the target's MDEF."
      },
      {
        "name": "Overheat",
        "description": "In battle, increases Attack by {0}% and Crit Damage by {1}%. Each time an ally triggers [Ignite] or [Punishment], the trigger gains a stack of [Magma Pulse]. Each stack permanently increases the holder's Attack by {2}% and Crit Damage by {3}%, up to 20 times."
      }
    ]
  },
  {
    "id": 4301,
    "name": "Siegfried",
    "title": "Armored Princess",
    "role": "Warrior",
    "rarity": "R",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Blazing Ambition",
        "description": "In battle, increases HP by {0}%.\nAttack increases by {1}% when attacking enemies afflicted with [Ignite]."
      },
      {
        "name": "Blazing Vortex",
        "description": "Spins in the specified direction, dealing physical damage equal to a maximum of {0}% of Attack to each enemy encountered along the way, and afflicting them with [Ignite]."
      },
      {
        "name": "Rising Wyrm Strike",
        "description": "Unleashes a pillar of fire, dealing physical damage to a single target equal to {0}% of Attack."
      }
    ]
  },
  {
    "id": 4302,
    "name": "Goblin Battering Ram",
    "title": "",
    "role": "Warrior",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Indomitable Warrior",
        "description": "Upon death, summons 2 Goblin Clubbers that inherit {0}% of Attack, {1}% of HP, and 100% of all other stats."
      },
      {
        "name": "Siegebreaker",
        "description": "Deals physical damage to a single target equal to {0}% of Attack and launches them into the air. Deals additional damage based on current HP percentage, with higher HP resulting in higher damage. Dies after attacking."
      },
      {
        "name": "Colossal Whirlstrike",
        "description": "The Goblin in front raises its battering ram and swings it in two circles, dealing physical damage equal to {0}% of Attack to enemies within a large circular area."
      },
      {
        "name": "Excitement",
        "description": "When own HP and the HP of summoned units falls below 50%, Physical Defense and Magic Defense increase by {0}%."
      },
      {
        "name": "Frenzied Rage",
        "description": "Upon defeat, if Rage is at the limit, 2 summoned Goblins gain the [Berserk] effect until the end of the battle."
      },
      {
        "name": "Indomitable Warrior",
        "description": "Upon death, summons 2 Goblin Clubbers that inherit {0}% of Attack, {1}% of HP, and 100% of all other stats."
      }
    ]
  },
  {
    "id": 4401,
    "name": "Grimnir",
    "title": "Death Seeker",
    "role": "Warrior",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Fearless",
        "description": "When continuously attacking the same target, Attack Speed increases by {0}% after each instance of damage dealt. Stacks up to 10 times. Resets when changing targets."
      },
      {
        "name": "Glory Days",
        "description": "Leaps into the air and launches a colossal strike, dealing physical damage equal to {0}% of Attack to enemies within a medium circular area around the target. For the next 8 seconds, basic attacks deal additional physical damage equal to {1}% of Attack."
      },
      {
        "name": "Valor's Cry",
        "description": "With a primal roar, ignites the martial spirit, sacrificing 40% of current HP to gain [Attack Up] and a shield equal to {0}% of lost HP for 6 seconds."
      },
      {
        "name": "No Guts, No Glory",
        "description": "Gains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, Attack Speed increases by {0}% and Damage Reduction increases by 15%."
      },
      {
        "name": "Basic Attack Bonus Damage",
        "description": "After unleashing an Overdrive, basic attack damage increases."
      }
    ]
  },
  {
    "id": 4402,
    "name": "Murphy",
    "title": "Pact Demon",
    "role": "Warrior",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Mischief Maker",
        "description": "When launching basic attacks on targets with an Overdrive Energy cost of 4 or more, deals additional magic damage equal to {0}% of Attack and restores HP equal to {1}% of Attack."
      },
      {
        "name": "Duskfall",
        "description": "Unleashes the Firelord, dealing magic damage equal to {0}% of Attack to enemies within a large circular area, while increasing the Energy cost of their next Overdrive by 1."
      },
      {
        "name": "Furious Thrust",
        "description": "Pierces through a single target, dealing magic damage equal to {0}% of Attack."
      },
      {
        "name": "Demon Spike",
        "description": "In battle, increases Attack by {0}%. For each enemy Luminary on the battlefield with an Overdrive Energy cost of 4 or more, Attack increases by an additional 3%."
      }
    ]
  },
  {
    "id": 4403,
    "name": "Siegfried",
    "title": "Armored Princess",
    "role": "Warrior",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Blazing Ambition",
        "description": "In battle, increases HP by {0}%.\nAttack increases by {1}% when attacking enemies afflicted with [Ignite]."
      },
      {
        "name": "Blazing Vortex",
        "description": "Spins in the specified direction, dealing physical damage equal to a maximum of {0}% of Attack to each enemy encountered along the way, and afflicting them with [Ignite]."
      },
      {
        "name": "Rising Wyrm Strike",
        "description": "Unleashes a pillar of fire, dealing physical damage to a single target equal to {0}% of Attack."
      },
      {
        "name": "Heroic Aura",
        "description": "In battle, increases Physical Defense and Magic Defense by {0}%."
      }
    ]
  },
  {
    "id": 4501,
    "name": "Asteros",
    "title": "Labyrinth Overlord",
    "role": "Warrior",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Savage Cyclone",
        "description": "Gains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, begins spinning relentlessly to strike nearby enemies. Each spin deals physical damage equal to {0}% of Attack to enemies within a medium circular area."
      },
      {
        "name": "Heaven's Mandate",
        "description": "Sacrifices 20% of current HP to materialize a spirit avatar that deals physical damage equal to {0}% of Attack to enemies within a medium circular area and launches them into the air. The avatar also deals physical damage equal to {1}% of Attack to enemies along its path."
      },
      {
        "name": "Savage Charge",
        "description": "Becomes supercharged when charging for the first time, dealing additional physical damage equal to {0}% of Attack and launching the target into the air."
      },
      {
        "name": "Battleborn",
        "description": "While in the [Wild] state, Attack increases by {0}% and gains immunity to control effects."
      },
      {
        "name": "Ancestral Will",
        "description": "Whenever entering the [Wild] state, instantly recovers {0}% of lost HP."
      }
    ]
  },
  {
    "id": 4502,
    "name": "Beowulf",
    "title": "King of the Wild Hunt",
    "role": "Warrior",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Undead Glory",
        "description": "When taking fatal damage for the first time, defies death, instantly recovering {0}% of Max HP. In the following battle, Attack Speed increases by 60%, and loses 10% of Max HP per second.\nWhenever an ally is defeated, gains 1 stack of [Deathrattle]. For each stack of [Deathrattle], the speed at which HP is lost decreases by 3%."
      },
      {
        "name": "Dark Rising",
        "description": "Deals magic damage equal to {0}% of Attack to enemies within a large circular area. For the next 8 seconds, deals magic damage equal to {1}% of Attack to enemies within a large circular area every 2 seconds."
      },
      {
        "name": "Hammer Time",
        "description": "Delivers a hammer blow to a single enemy, dealing magic damage equal to {0}% of Attack. After dealing damage, steals 7% of the target's magic defense (does not affect bosses) for 8 seconds. This steal effect can stack up to 5 times."
      },
      {
        "name": "Unbreakable Form",
        "description": "When dealing damage with skills, grants a shield equal to {0}% of Max HP for each enemy hit. Lasts 6 seconds.\nFor each stack of [Deathrattle], the shield effect increases by 2%."
      },
      {
        "name": "Infinite Strength",
        "description": "In battle, increases Attack by {0}%.\nEach time an ally unleashes an Overdrive, gains 1 stack of [Awakening]. When possessing [Awakening], immediately consumes 1 stack of [Awakening] to launch 1 additional [Hammer Time]."
      }
    ]
  },
  {
    "id": 4503,
    "name": "Heroic Warrior",
    "title": "",
    "role": "Warrior",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Aegis of Radiant Pact",
        "description": "Each time you gain [Blessing Buff], your next Basic Attack is buffed and deals physical damage equal to {0}% of your Attack to all enemies within a large circular area and recovers HP equal to {0}% of your Attack."
      },
      {
        "name": "Radiant Sword Formation",
        "description": "Select a single target and cast a beam of light, dealing physical damage equal to {0}% of Attack to enemies within a large circular area around the target, and deals double damage to the selected target. When both [Morale] and [Fervor] are active, enters the [Grace] status. While in the [Grace] status, additionally inflicts [Stun] for 4s on the selected target."
      },
      {
        "name": "Iron Bulwark Shock",
        "description": "Raises shield and enters a charging stance, granting [Morale].\nAfter 3s, deals physical damage equal to {0}% of own Attack to enemy units in a large circular area.\nWhen charging, each time damage is taken, this skill's damage is increased by 15% (up to a maximum of 150%)."
      },
      {
        "name": "Shield‑Shattering Blade",
        "description": "Increases damage dealt by {0}% when attacking enemies with a shield.\nAfter damaging a shielded enemy, restores HP equal to 40% of Attack."
      },
      {
        "name": "Blade Shadow Blitz",
        "description": "Moves behind a target and deals physical damage equal to {0}% of Attack.\nThis skill can trigger the [Punishment] effect.\nWhen [Punishment] is triggered, Crit increases by 1500 for this skill."
      }
    ]
  },
  {
    "id": 4504,
    "name": "Siegfried",
    "title": "Hero Queen",
    "role": "Warrior",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Blazing Ambition",
        "description": "In battle, increases HP by {0}%.\nAttack increases by {1}% when attacking enemies afflicted with an [Elemental Debuff]."
      },
      {
        "name": "Blazing Vortex",
        "description": "Spins out a sizzling ring of fire, dealing physical damage equal to {0}% of Attack to enemies in its path and dealing physical damage equal to {1}% of Attack to enemies within a medium circular area at the target location. The ring of fire inflicts [Ignite] on enemies it collides with."
      },
      {
        "name": "Flamecleave",
        "description": "Sacrifices 10% of current HP to unleash 3 pillars of fire, dealing physical damage equal to {0}% of Attack to enemies within a rectangular area and inflicting [Physical Defense Down]."
      },
      {
        "name": "Heroic Aura",
        "description": "Gains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, Physical Defense and Magic Defense increase by {0}%."
      },
      {
        "name": "Indomitable Will",
        "description": "While in the [Wild] state, Attack increases by {0}%."
      }
    ]
  },
  {
    "id": 4601,
    "name": "Brynhild",
    "title": "Warborn Goddess",
    "role": "Warrior",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Arcane Enigma description, temporarily unavailable."
      },
      {
        "name": "Tactical Shift",
        "description": "When possessing both [Morale] and [Fervor], enters the [Grace] status. Each time it enters the [Grace] status, grants itself a Shield equal to {0}% of its Attack for 6s. Each time it exits the [Grace] status, grants itself 1 stack of [Radiant Ember]. Each stack of [Radiant Ember] increases its Attack by {1}%."
      },
      {
        "name": "Radiant Ash Ring",
        "description": "For 5s, beams of light rain down, randomly striking enemies in a massive circular area, dealing physical damage equal to {0}% of Attack up to 5 times per second. Each target can only be hit once every 0.5s. If cast while under [Grace], removes the status and gains additional effects based on the number of [Radiant Ember] stacks: \n[1]: Upon casting, grants a Shield equal to 150% of Attack for 6s, and allies in the area gain [Attack Boost];\n[2]: Increases damage by 40%, and grants 4 stacks of [Deathrattle] when the skill ends;\n[3]: Upon casting, all allies except self gain [Attack Boost], while self gains [Significant Attack Boost]."
      },
      {
        "name": "Radiance Battlefield",
        "description": "Deals physical damage equal to {0}% of Attack to enemy units in a large circular area, and grants [Morale]."
      },
      {
        "name": "Warborn Goddess' Helm",
        "description": "During battle, increases Physical and Magic Defense by {0}%.\nGains 1 stack of [Deathrattle] whenever an ally is defeated.\nEach stack further increases defenses by 1%."
      },
      {
        "name": "Whirling Slash",
        "description": "Spins forward, dealing physical damage equal to {0}% of Attack to enemies in a straight line and gaining [Fervor]."
      }
    ]
  },
  {
    "id": 4602,
    "name": "Marylis",
    "title": "Six-Armed Serpent",
    "role": "Warrior",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Arcane Enigma description, temporarily unavailable."
      },
      {
        "name": "Damage Infliction",
        "description": "Deals additional physical damage equal to {0}% of Attack whenever dealing physical damage."
      },
      {
        "name": "Limit Breaker",
        "description": "Sacrifices 40% of current HP to deal physical damage equal to {0}% of Attack to enemies within a medium circular area and restores HP 6 times. Each amount restored is equal to {1}% of lost HP."
      },
      {
        "name": "Blade Dance",
        "description": "Sacrifices 10% of current HP to deal physical damage equal to {0}% of Attack to enemies within a medium circular area."
      },
      {
        "name": "Absolute Focus",
        "description": "In battle, increases Attack by {0}%.\nEach time an ally unleashes an Overdrive, gains 1 stack of [Awakening]. When possessing [Awakening], immediately consumes 1 stack of [Awakening] to launch 1 additional [Blade Dance]."
      },
      {
        "name": "Sacrifice",
        "description": "Gains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, lifesteal increases by {0}% and [Blade Dance] damage increases by 50%."
      }
    ]
  },
  {
    "id": 4603,
    "name": "Arthur",
    "title": "Eternal King",
    "role": "Warrior",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Breath of the King",
        "description": "Whenever obtaining [Fervor], gains a shield equal to {0}% of Attack for 6 seconds and grants [Fervor] to 1 other random ally Luminary."
      },
      {
        "name": "Sword of the Covenant",
        "description": "Unleashes a heaving greatsword strike, dealing physical damage equal to {0}% of Attack to enemies within a rectangular area.\nThis skill can trigger the [Punishment] effect. When [Punishment] is triggered, damage increases by 35%, and if the target's Overdrive Energy cost is greater than 4, damage is increased by a further 35% for each additional point of Energy cost (up to a maximum increase of 140%).\nWhen possessing both [Morale] and [Fervor], enters the [Grace] status. While in the [Grace] status, the attack range of this skill increases, and base damage increases to {1}% of Attack."
      },
      {
        "name": "Bladestorm",
        "description": "Unleashes 8 consecutive attacks, dealing physical damage equal to {0}% of Attack to each enemy unit within a rectangular area. Each attack has a 9% chance to grant [Fervor].\nWhile in the [Grace] status, the attack range of this skill increases, and the number of attack segments increases to 12, dealing physical damage equal to {1}% of Attack to each enemy unit within a rectangular area."
      },
      {
        "name": "Excalibur's Awakening",
        "description": "When gaining [Grace], unleashes Excalibur, dealing physical damage equal to {0}% of Attack to enemies within a massive circular area, and increasing the Energy cost of the next Overdrives unleashed by enemy Luminaries hit by 2."
      },
      {
        "name": "Eternal King",
        "description": "Increases Damage Reduction by {0}%.\nWhen in the [Grace] status, instead increases Bonus Damage by {0}% and Lifesteal by {0}%."
      }
    ]
  },
  {
    "id": 4604,
    "name": "Asteros",
    "title": "Mighty Divine Bull",
    "role": "Warrior",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Savage Cyclone",
        "description": "Gains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, begins spinning relentlessly to strike nearby enemies. Each spin deals physical damage equal to {0}% of Attack to enemies within a medium circular area."
      },
      {
        "name": "Heaven's Mandate",
        "description": "Sacrifices 20% of current HP to materialize a spirit avatar that deals physical damage equal to {0}% of Attack to enemies within a medium circular area and launches them into the air. The avatar also deals physical damage equal to {1}% of Attack to enemies along its path."
      },
      {
        "name": "Savage Charge",
        "description": "On the first charge, deals additional physical damage equal to {0}% of Attack and launches the target. Gains [Physical Defense Up]. "
      },
      {
        "name": "Battleborn",
        "description": "While in the [Wild] state, Attack increases by {0}% and gains immunity to control effects."
      },
      {
        "name": "Ancestral Will",
        "description": "Whenever entering the [Wild] state, instantly recovers {0}% of lost HP."
      }
    ]
  },
  {
    "id": 4605,
    "name": "Siegfried",
    "title": "Dragonslayer",
    "role": "Warrior",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Blazing Heart",
        "description": "In battle, increases HP by {0}%.\nAttack increases by {1}% when attacking enemies afflicted with an [Elemental Debuff]."
      },
      {
        "name": "Infernal Wyrm",
        "description": "Slashes out multiple rings of fire, dealing physical damage equal to {0}% of Attack to enemies along 3 paths and dealing physical damage equal to {1}% of Attack to enemies within a medium circular area at the ring's destination. The ring of fire inflicts [Ignite] on enemies it collides with."
      },
      {
        "name": "Flamecleave",
        "description": "Sacrifices 15% of current HP to unleash 3 pillars of fire, dealing physical damage equal to {0}% of Attack to enemies within a rectangular area and inflicting [Physical Defense Down]."
      },
      {
        "name": "Fearless Hero",
        "description": "Gains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, Attack, Physical Defense, and Magic Defense increase by {0}%."
      },
      {
        "name": "Flamecoil",
        "description": "Flings a ring of fire forward, dealing physical damage equal to a maximum of {0}% of Attack to enemies within a large rectangular area.\nWhile in the [Wild] state, additionally grants a shield equal to {1}% of Attack. Lasts 8 seconds."
      }
    ]
  },
  {
    "id": 4606,
    "name": "Tyrfing",
    "title": "Bloodthirster Sword",
    "role": "Warrior",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Crimson Plunder",
        "description": "In battle, increases Attack by {0}%.\nWhen basic attacks deal damage, steals {1}% of the current target's Healing Received effects. Lasts 10 seconds. Stacks up to 10 times."
      },
      {
        "name": "Rage Reborn",
        "description": "Transforms into [Bloodferno Form], dealing physical damage equal to {0}% of Attack to enemies within a large circular area around self upon transforming, and recovering 20% of Max HP. Gains immunity to control effects while this skill is active.\nWhen in [Bloodferno Form], Attack and Lifesteal increase by 20%, basic attacks deal AoE damage, and Overdrive is replaced with [Crimson Execution]: Costs 3 Overdrive Energy. Unleashes a series of deadly hacks and slashes on enemies in the area ahead, dealing physical damage equal to {1}% of Attack."
      },
      {
        "name": "Soulburning Blade",
        "description": "Sacrifices 20% of current HP to deal physical damage equal to {0}% of Attack to enemies within a large circular area, and grants [Attack Speed Boost].\nThis skill can trigger the [Punishment] effect, increasing damage by 20% when triggered.\nWhile in [Bloodferno Form], base damage is increased to {1}% of Attack and also grants [Attack Boost]."
      },
      {
        "name": "Taste of Blood",
        "description": "Increases Lifesteal by {0}%. When HP falls below 50%, this effect is doubled."
      },
      {
        "name": "Wildshade Phantom",
        "description": "Gains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, each basic attack and [Crimson Execution] hit has a 70% chance to deal additional physical damage equal to {0}% of Attack."
      }
    ]
  },
  {
    "id": 4607,
    "name": "Azure Dragon",
    "title": "Four Saints",
    "role": "Warrior",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Skysoar Dragon",
        "description": "When affected by a Shield, increases Bonus Damage by {0}%. When not affected by a Shield, increases Damage Reduction by {1}%. Whenever an allied unit is defeated, gains 1 stack of [Deathrattle]. Each stack increases this Talent's bonus effect by 8%."
      },
      {
        "name": "Draconic Dominion",
        "description": "Rides a dragon toward the designated location, dealing up to 400% of Attack as Physical Damage to each enemy along the path. If the current target lies on the path, it is knocked back to the designated location. Upon arrival, deals Physical Damage equal to {0}% of Attack plus 100% of current Shield value to enemies within a large circular area and knocks them into the air."
      },
      {
        "name": "Crescent Skybreak",
        "description": "Deals Physical Damage equal to {0}% of the caster's Attack to a single target and grants a Shield equal to {1}% of Max HP for 6s. Each time an ally uses an Overdrive, gains 1 stack of [Awakening]. When casting this skill, consuming 3 stacks of [Awakening] enhances the skill: unleashes an additional blade swing, dealing Physical Damage equal to {2}% of the caster's Attack plus 100% of current Shield value to enemies in a straight line and applies [Physical Defense Down]."
      },
      {
        "name": "Dragonscale Armor",
        "description": "In battle, increases own Max HP by {0}%. When a Shield provided by this unit's skills is broken, grants 2 stacks of [Deathrattle] to the Shield's bearer."
      },
      {
        "name": "Azure Dragon Formation",
        "description": "Grants all allies a Shield equal to {0}% of Max HP for 10s. Whenever any of these Shields is broken, reduces this skill's cooldown by 1s. Triggers once immediately at the start of battle."
      }
    ]
  },
  {
    "id": 4608,
    "name": "Asmodeus",
    "title": "Demon Lord of Desire",
    "role": "Warrior",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Mischief Unleashed",
        "description": "While active, allied elite summons gain [Hellfire] for 6 seconds upon entering the field. Units with [Hellfire] have their Attack increased by {0}%. [Hellfire] deals magic damage equal to {1}% of Demon Lord of Desire's Attack per second to enemies within a medium circular area (damage source is considered as Demon Lord of Desire). For each stack of [Deathrattle], this damage is increased by 10%. Whenever an ally is defeated, gains 1 stack of [Deathrattle]."
      },
      {
        "name": "Demonic Reinforcement",
        "description": "Launches the Imp doll, dealing magic damage equal to {0}% of Attack to enemies within a medium circular area at the target location and applies [Attack Speed Down]. Then summons 3 [Imps] at the target location (up to 3 can exist at a time). [Imps] inherit 75% of Attack, 50% of HP, and 100% of other stats, and last for 15 seconds. At the end of this skill, all allied elite summons gain [Hellfire] for 6 seconds.\n[Imps] perform basic attacks on the nearest enemy unit, each dealing magic damage equal to 60% of [Imp] Attack, and possess the skill [Furious Thrust]: Pierces a single target, dealing magic damage equal to {1}% of [Imp] Attack (considered as basic attack damage), with a base cooldown of 6 seconds."
      },
      {
        "name": "Infernal Dance",
        "description": "Leaps and spins, landing 6 hits on a single target and dealing a total of {0}% of Attack as magic damage. Each hit has a 30% chance to [Stun] for 0.2 seconds and restore 10% of Max HP. If at full HP, this healing is redirected to the allied Luminary or Wyrm with the lowest current HP. Each [Deathrattle] stack increases this chance by 2%."
      },
      {
        "name": "Thirst for Blood",
        "description": "When [Hellfire] or Summon basic attack deals damage to enemy units, the Demon Lord of Desire regenerates HP equal to {0}% of the damage dealt. Gains Rage when HP decreases. At max Rage, enters the [Wild] state. While in the [Wild] state, additionally regenerates HP for all allied Luminaries equal to {1}% of the damage dealt."
      },
      {
        "name": "Demon King's Decree",
        "description": "Sacrifices 40% of current HP to grant self and all allied elite summons a shield equal to {0}% of their respective Max HP, along with [Attack Speed Boost] and [Attack Boost]. This shield lasts for 6 seconds."
      },
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Demon Thrust",
        "description": "Arcane Enigma description, temporarily unavailable."
      }
    ]
  },
  {
    "id": 4609,
    "name": "Andvari",
    "title": "Wings of Judgment",
    "role": "Warrior",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Dragon Wing Barrier",
        "description": "When an enemy character is launched or knocked back, Andvari grants a shield equal to {0}% of Max HP, lasting 6s and stacking up to 20 times.\nEach time other ally Luminaries trigger [Punishment], Andvari grants them a shield equal to {1}% of their current shield amount, lasting 6s (the same ally Luminary can only trigger this once every 3s)."
      },
      {
        "name": "Dragonfall",
        "description": "Leaps into the air above the target and descends vertically, dealing physical damage equal to {0}% of Attack and launching enemies within an extra-large circular area. Then sweeps enemies, dealing physical damage equal to {1}% of Attack to enemies within an extra-large circular area, while granting [Bonus Damage Up] to allies within this area."
      },
      {
        "name": "Ruinous Cleave",
        "description": "Deals physical damage equal to {0}% of own Attack to enemies in a semicircular area in front. This skill can trigger [Punishment]. When [Punishment] is triggered, it knocks the target back a certain distance.\nEach time an ally uses an Overdrive, gains 1 stack of [Awakening]. Each stack of [Awakening] increases this skill's damage by 25%."
      },
      {
        "name": "Living Scale Carapace",
        "description": "Each time a shield is gained, additionally gains 1 stack of [Black Dragon's Claw]. Each stack of [Black Dragon's Claw] increases Attack by {0}% and Overdrive Damage Boost by {0}%."
      },
      {
        "name": "Dragon Fang Thrust",
        "description": "Throws a spear at the enemy Luminary with the lowest current Overdrive Energy Cost, dealing physical damage equal to {0}% of Attack to enemies within a large circular area around the target, and increasing the next Overdrive Energy Cost of the damaged enemy Luminary by 1."
      }
    ]
  },
  {
    "id": 4610,
    "name": "Hitomi",
    "title": "Chaos Warlord",
    "role": "Warrior",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Bloodbound Link",
        "description": "At the start of the battle, Hitomi establishes a [Link] with the ally Luminary in the same column with the highest Attack. Hitomi and the linked ally Luminary gain 15% of each other's Attack, Physical Defense, and Magic Defense. When the linked ally Luminary deals active skill damage to the current target, Hitomi gains 1 stack of [Nether Sight]. Each stack of [Nether Sight] increases Attack, Physical Defense, and Magic Defense by {0}%. When reaching 20 stacks, the bonuses provided by [Nether Sight] are doubled."
      },
      {
        "name": "Demonbane Flurry",
        "description": "Performs 3 dashing slashes, each dealing physical damage equal to {0}% of Attack to enemies in a semicircular area in front of the target, prioritizing enemy Luminaries that have not been slashed. Gains Rage when losing HP. At max Rage, enters the [Wild] state. If in the [Wild] state when casting this skill, performs additional dashing slashes, up to 3 times."
      },
      {
        "name": "Tempest of Chaos",
        "description": "Attacks the current target twice, each time dealing physical damage equal to {0}% of Attack. When possessing both [Morale] and [Fervor], enters the [Grace] state. While in the [Grace] state, the second attack unleashes a tornado that launches enemies in its path, dealing physical damage equal to {1}% of Attack."
      },
      {
        "name": "Omen of Chaos",
        "description": "When dealing basic attack or active skill damage to a new target, inflicts additional damage equal to {0}% of Attack plus {0}% of Physical Defense and Magic Defense, and grants self and each ally Luminary with a [Link] a random [Blessing Buff]."
      },
      {
        "name": "Fourfold Chaos Surge",
        "description": "Sacrifices 10% of current HP to launch the current target and perform 4 slashes, dealing physical damage equal to {0}% of Attack in total and inflicting [Damage Reduction Down]."
      }
    ]
  },
  {
    "id": 4611,
    "name": "Sade",
    "title": "Wandering Executioner",
    "role": "Warrior",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Calculated Agony",
        "description": "After dealing damage with an active skill, inflicts 1 stack of [Paincleaver] on the target. When [Paincleaver] reaches full stacks, removes it and immediately deals true damage equal to {0}% of the target's Max HP (capped at {1}% of Attack)."
      },
      {
        "name": "Strangling Vortex",
        "description": "Gains a shield equal to 50% of Max HP, [Physical Defense Up], and [Magic Defense Up] for 8s, and removes all debuffs. Then spins while lashing her whip around, dealing 6 hits to enemies in a large circular area. Each hit deals magic damage equal to {0}% of Attack and applies a pulling effect. Slowly moves forward while spinning. When the spin ends, knocks back enemies within the area and inflicts [Stun] for 1s."
      },
      {
        "name": "Spinebreaker",
        "description": "Swings her whip, dealing magic damage equal to {0}% of Attack to enemies in a straight line ahead. This skill can trigger [Punishment]. When [Punishment] is triggered, additionally inflicts 2 stacks of [Paincleaver] and 1 random [Stat Debuff] on the target."
      },
      {
        "name": "Hellreaver",
        "description": "After every 5 basic attacks, uses [Hellreaver], dealing magic damage equal to {0}% of Attack to enemies in a medium cone-shaped area ahead and inflicting [Shock]."
      },
      {
        "name": "Cruel Addiction",
        "description": "During battle, increases own Attack Speed by 30% and Damage Reduction by 20%. For every 7 stacks of [Paincleaver] applied, permanently increases own Attack Speed by {0}% and Damage Reduction by {1}%. Stacks up to 3 times."
      }
    ]
  },
  {
    "id": 4701,
    "name": "Goddess of War Ares",
    "title": "",
    "role": "Warrior",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Battlehowl",
        "description": "When using basic attacks, deals additional physical damage equal to {0}% of Max HP to the target and enemies in a cone-shaped area behind them. Additional damage increases according to Energy, up to a maximum of 120% increased damage.\nEach time a basic attack deals damage or when taking damage from a basic attack, accumulates 5% Energy. When Energy is full, [Godfist] and [Focused Fist] are enhanced."
      },
      {
        "name": "Godfist",
        "description": "Releases both arms to enter a burst state, pummeling forward and dealing physical damage equal to {0}% of Attack + {1}% of Max HP to enemies within a medium rectangular area, with a knockback effect. The higher the Energy, the higher the damage of this skill, up to a maximum increase of 80%. This skill can trigger the [Punishment] effect. When [Punishment] is triggered, the additional damage value is doubled and applies a 4-second [Stun] to targets affected by [Punishment]."
      },
      {
        "name": "Deathless Domination",
        "description": "When first taking fatal damage, becomes Invincible for 2 seconds and applies [Time Stasis] to enemies within a large circular area for 5 seconds. Then, consumes Energy, restoring {0}% of Max HP for every 10% Energy consumed, up to 100% HP. Once at full HP, Energy will no longer be consumed."
      },
      {
        "name": "Seismic Soul",
        "description": "Increases bonus damage by 60% when attacking enemies affected by crowd control.\nEach time an ally unleashes an Overdrive, gains 1 stack of [Awakening]. When possessing at least 3 stacks of [Awakening], consumes 3 stacks of [Awakening] to power up basic attack: Slaps a single target, dealing physical damage equal to {0}% of the caster's Attack and inflicting a {1}-second [Stun]."
      },
      {
        "name": "Focused Fist",
        "description": "Unleashes a powerful punch on enemies within a cone-shaped area ahead, dealing physical damage equal to {0}% of Attack. Enemies in the central area take additional physical damage equal to {1}% of Max HP.\nThe higher the Energy possessed, the higher the damage of this skill, up to a maximum increase of 100%. At full Energy, additionally grants a shield equal to 45% of Max HP, lasting for 6 seconds."
      }
    ]
  },
  {
    "id": 4702,
    "name": "Thor",
    "title": "Thunder Goddess",
    "role": "Warrior",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Thunder Chain",
        "description": "When inflicting [Shock] on an enemy unit, has a 50% chance to apply 1 stack of [Thunder Goddess Sigil] to the target. [Thunder Goddess Sigil] can stack up to 5 times and can be detonated by Overdrive. Each stack of [Thunder Goddess Sigil] detonated deals magic damage equal to {0}% of Attack to enemy units within a large circular area around the target."
      },
      {
        "name": "Thunder Prison Judgment",
        "description": "Raises the Thunder Hammer into the air and continuously releases lightning strikes on surrounding enemies. Each strike deals magic damage equal to {0}% of Attack and applies [Shock] up to 3 times per target. Then, descends to the ground, dealing magic damage equal to {1}% of Attack to enemy units within an extra-large circular area and detonating all [Thunder Goddess Sigil] on the field. During this skill, gains Control Immunity."
      },
      {
        "name": "Divine Hammer Strike",
        "description": "Throws and retrieves the Thunder Hammer in a straight line, dealing magic damage equal to {0}% of Attack to enemy units along the path both when thrown and retrieved. Upon retrieval, it additionally drags the first enemy unit it collides with 20% closer and applies a 4-second [Stun]. If the [Stun] is successfully applied, gains [Morale].\nCasts once immediately at the start of the battle."
      },
      {
        "name": "Elemental Grace",
        "description": "When present, each time an allied Luminary triggers an [Elemental Reaction], applies a random [Blessing Buff] to them (prioritizing the one they do not currently have). When possessing both [Morale] and [Fervor], enters the [Grace] status. While in the [Grace] status, gains the skill [Thunderlight Shock]: Strikes enemies in a large circular area in front, dealing 2 instances of magic damage equal to {0}% of Attack and applying [Shock] twice. Base Cooldown is 6 seconds. This skill's damage includes 100% Lifesteal."
      },
      {
        "name": "Heavenly Thunder Dance",
        "description": "Deals {0}% of Attack as magic damage to enemies within a cone-shaped area in the space ahead and applies [Shock]. Additionally, inflicts an extra 0.1-second [Stun] on targets with 2 or more stacks of [Thunder Goddess Sigil]."
      }
    ]
  },
  {
    "id": 4703,
    "name": "Hercules",
    "title": "Almighty Demigod",
    "role": "Warrior",
    "rarity": "SSR+",
    "visible": false,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Twelve Trials",
        "description": "Whenever Hercules' HP is less than or equal to 80% of Max HP, gains 1 stack of [Trial's Blessing] per second, up to 12 stacks. Each stack of [Trial's Blessing] provides {0}% Damage Reduction, {1}% Shield Efficiency, and {2}% Healing Received. Recovers Rage when HP is lost. When Rage is at the limit, enters the [Wild] state. When HP is less than or equal to 50% of Max HP and in the [Wild] state, additionally gains 2 stacks of [Trial's Blessing] per second."
      },
      {
        "name": "Crushing Fracture",
        "description": "Jumps to the designated target location and deals physical damage equal to {0}% of Attack to enemies within a medium circular area around the target, while applying [Stun] for 2 seconds. After landing, creates [Fissure] at the landing position. [Fissure] deals physical damage equal to {1}% of Attack to enemies within a medium circular area every 3 seconds.\nIf the number of [Fissures] created by the user on the battlefield is greater than or equal to 5, all [Fissures] will explode, dealing physical damage equal to {2}% of Attack to enemies within a medium circular area.\nWhen [Fissures] explode and inflict damage, an additional Crit equal to the user's lost HP percentage * 1500 and bonus Crit Damage equal to the user's lost HP percentage * 60% are applied. If 【Crushing Fracture】 is released while the user is under the [Wild] state, all [Fissures] on the battlefield will immediately explode after landing. When [Fissures] explode, they additionally inflict [PDEF Greatly Reduced] and execute Summons (up to 3 within 10 seconds)."
      },
      {
        "name": "Power Spin",
        "description": "Perform a spinning slash on the current target, dealing physical damage equal to {0}% of Attack 4 times to enemies within a large circular area around self. If current HP exceeds 80% of Max HP, it is reduced to 80%. For each enemy Luminary hit, gain a shield equal to {1}% of Max HP for 8 seconds, up to 5 stack(s)."
      },
      {
        "name": "Unyielding Body",
        "description": "In battle, increases HP by {0}%.\nWhen Hercules deals Damage with a Basic Attack or Active Skill, Physical Damage equal to {1}% of his lost HP is additionally inflicted.\nEach time an ally unleashes an Overdrive, gains 1 stack of [Awakening]. For each stack of [Awakening], the additional Damage of [Unyielding Body] is increased by an extra 10%."
      },
      {
        "name": "Earthspike Fissure",
        "description": "Creates [Fissure] beneath the two enemies with the lowest HP. Every 3 seconds, [Fissure] deals physical damage equal to {0}% of Attack to enemies within a medium circular area. If current HP exceeds 70% of Max HP, sacrifices 50% of current HP. For the next 8 seconds, the Damage dealt by [Fissure] grants 100% Lifesteal."
      }
    ]
  },
  {
    "id": 5301,
    "name": "Wood Elf Archer",
    "title": "",
    "role": "Archer",
    "rarity": "R",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Blessing of the Elves",
        "description": "Each time an ally uses Overdrive, gains 1 stack of [Awakening]. At 3 stacks of [Awakening], the stacks are consumed to increase self Attack Speed by {0}% for 8 seconds."
      },
      {
        "name": "Cloudpiercer",
        "description": "Charges forth, shooting an arrow that deals physical damage equal to {0}% of Attack to enemy units within a medium circle around the target."
      },
      {
        "name": "Burst Fire",
        "description": "Lets fly a torrent of shots at a single target, dealing physical damage equal to {0}% of Attack."
      }
    ]
  },
  {
    "id": 5302,
    "name": "Dwarven Cannoneer",
    "title": "",
    "role": "Archer",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Barrel Up",
        "description": "At the start of the battle, gains 4 bullets. Each Basic Attack consumes 1 bullet and deals additional physical Damage equal to {0}% of own Attack to enemy units in a medium circular area around the target. When out of bullets, will reload and cannot perform Basic Attacks during this time."
      },
      {
        "name": "Blazing Barrel",
        "description": "Fires 4 shells, each dealing physical Damage equal to {0}% of own Attack to enemy units in a small circular area. Upon firing, grants self [Fervor]."
      },
      {
        "name": "Heavy Cannon",
        "description": "Deals physical Damage equal to {0}% of own Attack to enemy units in a medium circular area around the target."
      },
      {
        "name": "Scattershot",
        "description": "Attack range is significantly increased, but melee Damage is increased and ranged Damage Reduction is applied."
      }
    ]
  },
  {
    "id": 5401,
    "name": "Nessus",
    "title": "Savage Hunter",
    "role": "Archer",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Will of the Centaur",
        "description": "Gains Rage when HP decreases. When Rage is full, enters the [Wild] state. While [Wild], Attack Speed is increased by {0}%."
      },
      {
        "name": "Boiling Blood",
        "description": "Consumes {0}% of current HP to gain [Attack Boost] and [Life Conversion]."
      },
      {
        "name": "Pyreforged Lance",
        "description": "Each Basic Attack consumes 5% of current Health and deals additional physical Damage equal to {0}% of lost Health."
      },
      {
        "name": "Heart of Ambition",
        "description": "Increases own Lifesteal by {0}%."
      }
    ]
  },
  {
    "id": 5402,
    "name": "Polyphemus",
    "title": "Cyclops",
    "role": "Archer",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Dud",
        "description": "Basic Attack has a 33% chance to deal additional physical Damage equal to {0}% of Attack and summon a Boar (only one boar can exist at a time). The Boar inherits 50% of Attack, 30% of Health, and 100% of all other stats."
      },
      {
        "name": "Meteor Shower",
        "description": "Throws a huge rock, dealing {0}% of Attack as Physical Damage to enemies in a large circular area around the target."
      },
      {
        "name": "Elegance in Motion",
        "description": "Deals physical Damage equal to {0}% of own Attack to enemy units in a medium circular area around the target."
      },
      {
        "name": "Cannibalize",
        "description": "Grants {0} Crit Up. Each stack of [Deathrattle], increases Crit by an additional 15."
      },
      {
        "name": "Pinpoint Strike",
        "description": "When gaining a Buff, consumes {0} Rage and gains [Attack Boost]."
      }
    ]
  },
  {
    "id": 5501,
    "name": "Lorilin",
    "title": "Radiant Elemental",
    "role": "Archer",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Divine Punishment",
        "description": "When an enemy unit is inflicted with [Shock Sweep], a pillar of light is cast on the target, dealing physical Damage equal to {0}% of own Attack. When both [Morale] and [Fervor] are present, enters the [Grace] Status. While in the [Grace] Status, there is an 8% chance to inflict [Shock Sweep] on the target after dealing Damage."
      },
      {
        "name": "Flashkick",
        "description": "Kicks a single target and applies [Shock], then continuously attacks the target, dealing physical damage equal to {0}% of own attack."
      },
      {
        "name": "Photon Bolt",
        "description": "Fires multiple light bullets to deal {0}% of Attack as Physical Damage to a Single Target."
      },
      {
        "name": "Warp Light",
        "description": "Critical Hit is increased by {0} when attacking enemies under [Elemental Debuff] status."
      },
      {
        "name": "Blessing of Brilliance",
        "description": "Grants [Fervor] to self and one random ally Luminary (prioritizing Sanctum Glory faction)."
      }
    ]
  },
  {
    "id": 5502,
    "name": "Van Helsing",
    "title": "Demon Hunter",
    "role": "Archer",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Swift Shot",
        "description": "Each time a skill is cast, increases Attack Speed by {0}%. Stacks 10 times and lasts the entire battle."
      },
      {
        "name": "Waltz of the Wicked",
        "description": "Fires a continuous barrage of projectiles, each wave dealing {0}% of the user's Attack as Physical Damage to enemies within a large circular area. This skill is not affected by Attack Speed buffs, but the number of projectile waves is influenced by Attack Speed bonuses. At 0%/40%/100%/180% Attack Speed bonus, it fires 8/10/12/15 waves of projectiles."
      },
      {
        "name": "Grenade",
        "description": "Toss a Grenade to deal physical Damage equal to {0}% of Attack to enemy units in a small circular area.\nTriggers [Punishment] effect. When [Punishment] activates, inflicts additional [Physical Defense Down]."
      },
      {
        "name": "Demonbane Crossbow",
        "description": "Shoot with flair, dealing physical damage equal to {0}% of Attack to a single target.\nWhen the [Punishment] effect triggers, damage is boosted by 50%."
      },
      {
        "name": "Adrenaline Rush",
        "description": "Boosts Attack Speed by {0}%.\nEach Overdrive use grants 1 stack of [Awakening]. When an [Awakening] stack is available, instantly consume it to trigger an extra cast of [Grenade] or [Demonbane Crossbow]."
      }
    ]
  },
  {
    "id": 5503,
    "name": "Medusa",
    "title": "Gorgon",
    "role": "Archer",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Venom Mark",
        "description": "After a Basic Attack deals damage, applies 1 stack of [Venom Mark]. At 4 stacks, immediately detonates the mark to deal Physical Damage equal to {0}% of the caster's Attack to the target."
      },
      {
        "name": "Stonegaze",
        "description": "Deals physical damage equal to {0}% of Attack to enemy units in a straight line. This skill can trigger the [Punishment] effect. When [Punishment] is triggered, it additionally applies the [Petrify] status for 4 seconds."
      },
      {
        "name": "Broken Arrow",
        "description": "Basic Attacks have a 40% chance to unleash Broken Arrows for 2 additional strikes on random enemies. Broken Arrows deal {0}% of base Basic Attack damage.\nEach time an ally falls, gain 1 stack of [Deathrattle]. Each stack of [Deathrattle] increases this chance by 2%."
      },
      {
        "name": "Snake Dance",
        "description": "For each stack of [Deathrattle], gain Attack Speed Boost {0}%"
      },
      {
        "name": "Mystic Serpent",
        "description": "Releases a Mystic Serpent, which jumps between up to 3 enemy units, dealing {0}% Physical Damage based on its own Attack to each target and delaying their Overdrive Cooldown by 3 seconds."
      }
    ]
  },
  {
    "id": 5601,
    "name": "Ifrit",
    "title": "Flamefiend",
    "role": "Archer",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic Attack"
      },
      {
        "name": "Flamebrand",
        "description": "After inflicting Physical Damage three times on the same target, triggers an extra hit of Physical Damage equal to {0}% of this unit's Attack."
      },
      {
        "name": "Hexagram",
        "description": "Fires 16 fireballs to bombard all enemy units, each dealing {0}% of the caster's Attack as Physical Damage. The same unit takes only 20% damage when hit by the second or subsequent fireballs."
      },
      {
        "name": "Firestorm",
        "description": "Unleashes a fiery vortex dealing physical damage 4 times to enemies in a medium circular area. Each hit deals {0}% of Attack as physical damage and inflicts [Ignite].\nEach Overdrive cast grants 1 stack of [Awakening]. At 3/6 stacks of [Awakening], hits increase to 6/8."
      },
      {
        "name": "Frenzy",
        "description": "In combat, boosts your Attack by {0}%. Each stack of [Awakening] adds 4% Attack."
      },
      {
        "name": "Endless Flames",
        "description": "Launches a fire shell dealing physical damage equal to {0}% of Attack in a small circular area. For each stack of [Awakening], launches an additional fire shell (up to 4), with extra shells dealing 25% damage."
      }
    ]
  },
  {
    "id": 5602,
    "name": "Huginn & Muninn",
    "title": "Twin Ravens",
    "role": "Archer",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Scar Sigil",
        "description": "After hitting an enemy with a Basic Attack or skill 7 times, applies [Scar Sigil] to the target. Increases {0} Critical Hit when attacking a target with [Scar Sigil]."
      },
      {
        "name": "Featherstorm",
        "description": "Shoots feathers forward, which briefly stay and then return. Deals physical Damage equal to {0}% of own Attack to enemy units in a large fan-shaped area upon shooting and returning."
      },
      {
        "name": "Bedlam Beacon",
        "description": "Calls upon Huginn to deal physical damage to a single target equal to {0}% of Attack.\nIf the target is afflicted with [Scar], additionally applies [Physical Defense Down]."
      },
      {
        "name": "Ricochet",
        "description": "Each Basic Attack consumes 5% of current HP and ricochets between enemy units, dealing 50% Damage per bounce for up to 2 bounces.\nRage accumulates as HP decreases. At max rage, enters [Wild] state. During [Wild] state, gains {0}% Lifesteal and Attack Speed, plus 2 additional ricochets."
      },
      {
        "name": "Raven Raid",
        "description": "Summons a flock of crows to Attack enemies in a straight line. The crows deal {0}% of their Attack as Physical Damage to surrounding enemies every 0.2 seconds."
      }
    ]
  },
  {
    "id": 5603,
    "name": "Orion",
    "title": "Froststar Hunter",
    "role": "Archer",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Hunter's Focus",
        "description": "Gains 7% Energy when a basic attack hits. If the target is afflicted with [Elemental Debuff], gains an additional 7% Energy. At full Energy, enters [Full Focus], continuously consuming Energy. When Energy reaches 0, exits [Full Focus].\nWhile in [Full Focus], basic attacks fire a flurry of arrows, dealing physical damage equal to {0}% of Attack and inflicting [Heal Block] once."
      },
      {
        "name": "Magicrystal Arrow",
        "description": "Deals physical damage equal to {0}% of own Attack to a single target. Then gains [Attack Speed Boost], continuously attacks the target for the next 12s, and greatly increases own attack range. This skill can trigger [Punishment]. When [Punishment] is triggered, additionally inflicts [Stun] for 6s."
      },
      {
        "name": "Arrowgeddon",
        "description": "Launches 2 fan-shaped volleys of arrows, which count as basic attacks. Each arrow deals physical damage equal to {0}% of this unit's Attack. If multiple arrows hit the same target within the same volley, damage from those arrows is reduced to 20%.\nWhile in the [Full Focus] state, fires 1 additional volley of arrows."
      },
      {
        "name": "Frost Arrow",
        "description": "After dealing damage, has a 12% chance to inflict [Chill] (can only trigger once every 4s on the same target). Increases Attack by {0}% when attacking enemies afflicted with an [Elemental Debuff]."
      },
      {
        "name": "Frozen Bloodline",
        "description": "Increases own Attack Speed by {0}% and Accuracy by {1}. Effects are halved when enemies get too close."
      }
    ]
  },
  {
    "id": 5604,
    "name": "Medusa",
    "title": "Mother of Serpents",
    "role": "Archer",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Venom Mark",
        "description": "After a Basic Attack deals damage, applies 1 stack of [Venom Mark]. At 4 stacks, immediately detonates the mark to deal Physical Damage equal to {0}% of the caster's Attack to the target."
      },
      {
        "name": "Stonegaze",
        "description": "Deal {0}% Attack as physical Damage to enemies in a straight line and inflict [Attack Speed Down]. This skill can trigger [Punishment]. When [Punishment] triggers, additionally inflict [Petrify] Status for 4 seconds."
      },
      {
        "name": "Broken Arrow",
        "description": "Basic Attacks have a 40% chance to unleash Broken Arrows for 2 additional strikes on random enemies. Broken Arrows deal {0}% of base Basic Attack damage.\nEach time an ally falls, gain 1 stack of [Deathrattle]. Each stack of [Deathrattle] increases this chance by 2%."
      },
      {
        "name": "Snake Dance",
        "description": "Increases own Attack Speed by 10%. Gains an additional {0}% Attack Speed for each stack of [Deathrattle]."
      },
      {
        "name": "Mystic Serpent",
        "description": "Releases a Mystic Serpent, which jumps between up to 3 enemy units, dealing {0}% Physical Damage based on its own Attack to each target and delaying their Overdrive Cooldown by 3 seconds."
      }
    ]
  },
  {
    "id": 5605,
    "name": "Ningrose",
    "title": "Corrupted Bloom",
    "role": "Archer",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Poisonous Rose",
        "description": "Damage from own basic attack and skills ignores enemy shields. While on the field, all allies gain {0}% Bonus Damage when attacking enemies with shields. Own basic attack prioritizes targets in the [Withering Thorn] status, and when attacking targets in the [Withering Thorn] status, basic attack range is doubled."
      },
      {
        "name": "Corrupting Decay",
        "description": "Deals physical damage equal to {0}% of Attack to a single target and applies [Withering Thorn]. Then, deals additional physical damage equal to 240% of Attack to enemy units within a large circular area. Grants 1 stack of [Deathrattle] when the Vine disappears.\nThis skill can trigger the [Punishment] effect. When [Punishment] is triggered, the initial damage includes additional physical damage equal to {1}% of Attack multiplied by the target's current Overdrive Energy Cost."
      },
      {
        "name": "Death Lash",
        "description": "Deals 4 instances of physical damage equal to {0}% of Attack to a single target, briefly imprisoning the target while dealing damage. If the target is in the [Withering Thorn] status, each instance of damage additionally applies a random [Stat Debuff] status. Grants 1 stack of [Deathrattle] when the Vine disappears.\nIf there are targets with the [Withering Thorn] status on the field, this skill prioritizes them."
      },
      {
        "name": "Flower Spear",
        "description": "When dealing damage with basic attacks or active skills to targets in the [Withering Thorn] status, additionally inflicts physical damage equal to {0}% of Attack, and has a {1}% chance to increase the target's Overdrive cooldown by 1 second and extend the duration of [Withering Thorn] by 2 seconds.\nWhenever an ally is defeated, gains 1 stack of [Deathrattle]. For each stack of [Deathrattle], the probability is increased by an additional 1.5%."
      },
      {
        "name": "Corrupted Javelin",
        "description": "Deals physical damage equal to {0}% of own Attack to enemy units in a straight line and increases the target's next Overdrive Energy Cost by 1. For each time [Punishment] is triggered by an ally, reduces this skill's cooldown by 1 second.\nWhen there is a target with the [Withering Thorn] status on the field, this skill is prioritized to be cast toward it."
      }
    ]
  },
  {
    "id": 5606,
    "name": "Mimir",
    "title": "Giant of Wisdom",
    "role": "Archer",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Omniscient Eye",
        "description": "Basic attacks unleash a roulette attack on the target, dealing 4 instances of physical damage equal to 40% of Attack with each basic attack.\nEvery 8 instances of damage from basic attacks grant 1 stack of [Shield of Wisdom], up to 20 stacks. Each stack of [Shield of Wisdom] provides a shield equal to {0}% of Attack and increases Crit Damage by 6% for 8 seconds."
      },
      {
        "name": "Cyclone Slash",
        "description": "Grants 2 stacks of [Shield of Wisdom] to self, dealing physical damage equal to 20 times {0}% of the caster's Attack to a single target. At the end of the skill's duration, deals physical damage equal to {1}% of the caster's Attack to enemies within a large circular area around the target.\nEach instance of damage from this skill additionally deals physical damage equal to {2}% of the caster's current shield value."
      },
      {
        "name": "Timewheel",
        "description": "Fires a roulette at the farthest enemy Luminary, traveling in a straight line and returning, dealing physical damage equal to {0}% of Attack to enemy units it collides with on both the forward and return paths.\nWhen possessing both [Morale] and [Fervor], enters the [Grace] status. While in the [Grace] status, this skill is enhanced to fire a strengthened roulette, with each hit dealing additional physical damage equal to {1}% of the current shield value. The [Grace] status is removed when this skill ends."
      },
      {
        "name": "Arcane Torrent",
        "description": "Boosts Attack Speed by {0}%.\nIn battle, increases Crit by {1}.\nEach time an ally unleashes an Overdrive, gains 1 stack of [Awakening]. When possessing [Awakening], immediately consumes 1 stack of [Awakening] to launch 1 additional [Timewheel]."
      },
      {
        "name": "Whirling Twin Blades",
        "description": "Whenever gaining the [Grace] status, for the next 8 seconds, basic attacks are enhanced, increasing the number of damage instances to 8, and increasing the damage of each attack to {0}% of Attack."
      }
    ]
  },
  {
    "id": 5607,
    "name": "Jing",
    "title": "Crimson Thornblade",
    "role": "Archer",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Phantom Blade Pursuit",
        "description": "At the start of battle, reduces Crit by half and converts the reduced Crit into Crit Damage at a rate of 1% Crit Damage for every 10 points of Crit. When the caster's basic attacks or Phantom Swords from [Endless Edge] land a Crit, deals additional physical damage equal to {0}% of Attack to the Crit target, and this damage gains an additional 1,500 Crit (can trigger at most once per second on the same target)."
      },
      {
        "name": "Endless Edge",
        "description": "Deals physical damage equal to {0}% of the caster's Attack to one target, then creates a Sword Formation around the target for 7s. Enemy units within the formation have -90% Movement Speed, and allied Elite Summons within the formation gain 90% Crit Damage. While the formation exists, each time the caster or an allied Elite Summon within the formation uses a basic attack or active skill, releases a Phantom Sword at a random enemy within the formation, dealing physical damage equal to {1}% of the caster's Attack (prioritizes enemies not yet hit by a Phantom Sword)."
      },
      {
        "name": "Crimson Blade",
        "description": "Releases 5 spinning blades at a single target, dealing total physical damage equal to {0}% of the caster's Attack. Each blade that lands a Crit grants 1 stack of [Deathrattle]."
      },
      {
        "name": "Sword Dance",
        "description": "When HP decreases, gains Rage. When Rage is full, enters the [Wild] state. While in [Wild], basic attacks become a consecutive launch of 5 blades, each dealing physical damage equal to {0}% of the caster's Attack."
      },
      {
        "name": "Ember Echo",
        "description": "During battle, increases Attack by {0}%. Whenever an allied unit is defeated, gains 1 stack of [Deathrattle]. Each stack increases Attack by an additional 1.5%. Each time a stack of [Deathrattle] is gained, also gains 15% Rage."
      }
    ]
  },
  {
    "id": 5608,
    "name": "Himiko",
    "title": "Spellbreaker Miko",
    "role": "Archer",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Divine Oracle's Purge",
        "description": "When dealing damage with basic attacks or active skills to targets afflicted with [Shackled], additionally inflicts physical damage equal to {0}% of Attack and inflicts a stack of [Magic Break Wedge] on the target, lasting for 8s. Can stack up to 5 times, with each stack reducing the target's Block by {1}.\nWhen HP is lost, regenerates Rage. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, the additional damage from [Divine Oracle's Purge] is increased to 2x."
      },
      {
        "name": "Fatebound Lock",
        "description": "Throws a butterfly bow at the current target, dealing physical damage equal to {0}% of Attack. Inflicts [Bind] on the current target and a random enemy Luminary (prioritizing ranged units), and inflicts [Shackled]. When one of the targets afflicted with [Bind] takes damage, the other target takes physical damage equal to {1}% of the damage value. [Bind] lasts for 15 seconds and can simultaneously bind up to two enemy units. When either target of [Bind] dies, deals physical damage equal to {2}% of Attack to the other target and removes [Bind]."
      },
      {
        "name": "Demon-Sealing Arrow",
        "description": "Shoots a Demon-Sealing Arrow, dealing physical damage equal to {0}% of Attack to enemies along its path and instantly kills non-elite summons.\nEach time an ally uses an Overdrive, gains 1 stack of [Awakening]. When releasing [Demon-Sealing Arrow], consumes 3 stacks of [Awakening], increasing the damage to {1}% of Attack, with 100% Lifesteal. Additionally, deals True Damage equal to 80% of their HP to elite summons."
      },
      {
        "name": "Spiritual Speed",
        "description": "For each enemy unit killed, randomly inflicts [Shackled] on 1 enemy and gains 1 stack of [Spiritual Speed]. Up to 20 stack(s) can be accumulated. Each stack of [Spiritual Speed] permanently increases Attack Speed by {0}%."
      },
      {
        "name": "Amaterasu's Divine Arrow",
        "description": "Grants a 70% chance for basic attacks to fire an additional arrow at the current target. If an additional arrow is fired and there are enemies on the battlefield with [Shackled], an arrow is also fired at [Shackled] enemies. Each arrow deals physical damage equal to {0}% of Attack.\nWhen current HP percentage is above 80%, consumes 30% of current HP to gain an effect for the next 10s, allowing basic attacks and active skills to ignore 30% of the target's Physical Defense. (Can only trigger once every 15s. This defense-ignoring effect can stack up to 40%.)"
      }
    ]
  },
  {
    "id": 5609,
    "name": "Arsène Robin",
    "title": "Gentleman Thief",
    "role": "Archer",
    "rarity": "SSR+",
    "visible": false,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Hat Trick",
        "description": "When taking damage exceeding 20% of Max HP, becomes untargetable for 1s, restores HP equal to {0}% of Attack, and permanently increases Attack by {1}%. This Attack increase stacks up to 3 times. This effect can trigger once every 4s.\nWhen a card deals damage, it inflicts the corresponding [Basic Elemental Debuff] based on its color. Red: [Ignite]; Blue: [Chill]; Yellow: [Shock]."
      },
      {
        "name": "Prismatic Mechanism",
        "description": "Applies randomly colored card marks to all enemy Luminaries and Wyrms, dispels 1 buff from each target, and increases the Attack Speed and Attack of all allies by {0}% for 8s. Marks last indefinitely, but only 1 color can exist on a target at a time. When a marked target takes damage from an Elemental Reaction or a summon, the corresponding effect is triggered based on the card's color, then the mark is removed.\nRed: Deals true damage equal to 5% of the target's Max HP (capped at 75% of Attack) and inflicts [Heal Block].\nBlue: Deals true damage equal to 5% of the target's Max HP (capped at 75% of Attack) and inflicts [Freeze] for 3s.\nYellow: Deals true damage equal to 10% of the target's Max HP (capped at 150% of Attack) and inflicts [Paralysis] for 1.5s."
      },
      {
        "name": "Razor-Deck Barrage",
        "description": "Throws 3 randomly colored cards forward. Each card deals physical damage equal to {0}% of Attack to enemies along its path."
      },
      {
        "name": "Cardsharp's Gambit",
        "description": "During battle, increases Attack Speed by {0}%. Basic attacks deal additional damage equal to 150% of Attack. Whenever an ally is defeated, gains 1 stack of [Deathrattle]. Each stack additionally increases Attack Speed by 1.5%."
      },
      {
        "name": "Card Trick",
        "description": "Every 6s, draws 1 random card, causing the next 3 basic attacks to apply the corresponding card effect.\nRed: Red: Additionally deals physical damage equal to {0}% of Attack to enemies in a medium circular area around the target and inflicts 1 random [Stat Debuff].\nBlue: Additionally deals physical damage equal to {0}% of Attack to enemies in a medium circular area around the target and reduces [Prismatic Mechanism]'s cooldown by 1s.\nYellow: Additionally deals physical damage equal to {0}% of Attack to enemies in a medium circular area around the target and increases Crit by 300 and Crit Damage by 27% for 8s. Stacks up to 3 times."
      }
    ]
  },
  {
    "id": 5701,
    "name": "Sun Goddess Apollo",
    "title": "",
    "role": "Archer",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Sigil of Radiance",
        "description": "After dealing damage with basic attacks, applies [Sigil of Radiance]. When dealing damage with skills, for each stack of [Sigil of Radiance] on the target, deals additional physical Damage equal to {0}% of the target's Max HP per instance of damage (up to {1}% of your Attack)."
      },
      {
        "name": "Solar Arrow Stream",
        "description": "Transforms into the sun, firing 30 arrows to barrage enemies in front, each arrow dealing physical damage equal to {0}% of Attack. During this skill, Damage Reduction is increased by 40%.\nWhenever an ally is defeated, gains 1 stack of [Deathrattle]. For every 5 stacks of [Deathrattle], fires an additional 10 arrows."
      },
      {
        "name": "Lightfall Arrow Rain",
        "description": "Calls down a rain of blades, striking enemies in an extra-large circular area around the target 5 times, each hit dealing {0}% of Attack as physical damage.\nAt the end, gains 1 stack of [Deathrattle] and [Attack Speed Boost]."
      },
      {
        "name": "Will of the Sun",
        "description": "When a Basic Attack crits a target marked with [Sigil of Radiance], there's a {0}% chance to gain [Fervor].\nIf the target has max stacks of [Sigil of Radiance], also grants [Fervor] to the 2 nearest ally Luminaries."
      },
      {
        "name": "Scatterlight Arrow",
        "description": "When possessing both [Morale] and [Fervor], enters the [Grace] status. While in the [Grace] status, basic attacks additionally deal splash damage equal to {0}% of Attack (splash damage is also considered basic attack damage but cannot crit)."
      }
    ]
  },
  {
    "id": 5702,
    "name": "Artemis",
    "title": "Moon Goddess",
    "role": "Archer",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Lunar Cycle",
        "description": "For each stack of [Moon Soul] possessed, Attack increases by {0}%. When reaching 5 stacks of [Moon Soul], consumes all stacks to enter the [Full Moon] state. While in the [Full Moon] state, Attack increases by {1}%, Attack Speed increases by 200%, Overdrive Energy Cost is reduced by 2, and each basic attack reduces the cooldown of [Arrow of the Moon Goddess] by 1s.\nEach time an ally unleashes an Overdrive, gains 1 stack of [Awakening]."
      },
      {
        "name": "Darkmoon Embrace",
        "description": "Increases all allied ranged Luminaries' Haste by 25 and Bonus Damage by {0}% for 6s, and puts self and the allied Luminary or Wyrm with the lowest HP into the [Darkmoon] state for 4s.\nWhen cast, gains 3 stacks of [Moon Soul]. If no other eligible allied Luminary or Wyrm is present, the duration of the [Darkmoon] state provided by this skill is reduced to 2s."
      },
      {
        "name": "Arrow of the Moon Goddess",
        "description": "Shoots an arrow at a single target, dealing physical damage equal to {0}% of Attack.\nIf [Awakening] is present, consumes 1 stack of [Awakening] to buff this skill: Fires an additional arrow, each arrow's damage increases by {1}% of Attack, and grants self 1 stack of [Moon Soul] upon release."
      },
      {
        "name": "Phantom Hunt",
        "description": "Whenever entering or exiting the [Darkmoon] state, immediately fires 1 arrow at each enemy Luminary, dealing physical damage equal to {0}% of Attack. Has a 50% chance to inflict [Physical Defense Down] and increase the Energy Cost of the next Overdrive by 1. Targets with an Overdrive Energy Cost lower than 4 are guaranteed to have the Energy Cost of their next Overdrive increased by 1.\nEach time a [Punishment] effect is triggered by an ally, this skill's damage is increased by 8% (up to a maximum increase of 240%)."
      },
      {
        "name": "Strigine Leap",
        "description": "When about to be critically hit, gains Damage Immunity for 0.5s and enters the [Darkmoon] state for 2s. If no other eligible ally Luminary or Wyrm is present, the duration is reduced to 1s. After this, leaps to one side and fires an additional arrow, dealing physical damage equal to {0}% of Attack to the damage source. This skill can trigger the [Punishment] effect. When [Punishment] is triggered, inflicts [Silence] for 5s. (This skill can trigger once every 5s.)"
      }
    ]
  },
  {
    "id": 5703,
    "name": "Hera",
    "title": "The Queen",
    "role": "Archer",
    "rarity": "SSR+",
    "visible": false,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Frostplume Brand",
        "description": "When an enemy Luminary or Wyrm reaches 5 stacks of [Frostfeather], reduces own Overdrive cooldown by 6s. When [Frostfeather] is removed from an enemy Luminary, each stack deals true damage equal to {0}% of the target's Max HP (capped at {1}% of Attack)."
      },
      {
        "name": "Thousand Pinions",
        "description": "Detonates [Frostfeather] on all enemy Luminaries, dealing physical damage equal to {0}% of Attack for each [Frostfeather] stack to enemies in a medium circular area around each target. Then recalls all [Frostfeather] stacks. For every 3 stacks recalled, gains 1 stack of [Sacred Shield]."
      },
      {
        "name": "Bloodfeather Blossoms",
        "description": "Consumes 30% of current HP to launch several peacock plumes into a cone-shaped area ahead, dealing physical damage equal to {0}% of Attack to enemies hit and inflicting [Chill] and 1 stack of [Frostfeather]. If a target is already afflicted with [Chill], additionally inflicts 1 stack of [Frostfeather] and [Freeze] for 2s."
      },
      {
        "name": "Save the Queen",
        "description": "At the start of battle, grants 5 stacks of [Sacred Shield] to allied Luminaries and Wyrms of the same faction. While possessing [Sacred Shield], gains Control Immunity and increases the amount of Physical Defense ignored by {0}%."
      },
      {
        "name": "Featherblade Blitz",
        "description": "Whenever [Frostfeather] is inflicted on an enemy, additionally deals physical damage equal to {0}% of Attack.\nGains Rage when losing HP. At max Rage, enters the [Wild] state. While in the [Wild] state, additional damage is doubled, basic attacks target 2 additional enemies, and each basic attack has a 30% chance to inflict 1 stack of [Frostfeather] after dealing damage."
      }
    ]
  },
  {
    "id": 6301,
    "name": "Dwarven Sage",
    "title": "",
    "role": "Mage",
    "rarity": "R",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Touch of Cold",
        "description": "Basic Attacks against enemies with [Frozen] Status deal bonus magic Damage equal to {0}% of your Attack power."
      },
      {
        "name": "Iceplosion",
        "description": "Unleash an icy storm dealing Magic Damage equal to {0}% of Attack in a medium circular area and inflict [Frozen] on enemy units"
      },
      {
        "name": "Orb of Ice",
        "description": "Deals {0}% of Attack as Magic Damage to a Single Target."
      }
    ]
  },
  {
    "id": 6302,
    "name": "Pharaoh",
    "title": "",
    "role": "Mage",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Shroud",
        "description": "In battle, increases Attack by {0}%.\nWhenever an ally is defeated, gains 1 stack of [Deathrattle]. For each stack of [Deathrattle], Attack increases by an additional 1%."
      },
      {
        "name": "Bloodsuck",
        "description": "Drains the life of a single target over 4 seconds, dealing magic damage equal to {0}% of Attack and restoring health equal to {1}% of Attack."
      },
      {
        "name": "Toxic Touch",
        "description": "Deals {0}% of Attack as Magic Damage to enemies within a medium circular area around the target."
      }
    ]
  },
  {
    "id": 6401,
    "name": "Buck",
    "title": "Mischievous Imp",
    "role": "Mage",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Flameborn Armor",
        "description": "When HP first drops below 30%, gain [Flame Armor] and recover {0}% of Attack as HP over 3 seconds"
      },
      {
        "name": "Magma Pulse",
        "description": "Thrusts his tail into the ground and releases pulsing shockwaves, dealing {0}% of Attack as magic damage to enemies within a large circle and applying [Ignite]."
      },
      {
        "name": "Flamethrower",
        "description": "Call forth a scorching wall of fire in the target area for 5 seconds, dealing magic damage equal to {0}% of Attack to enemies passing through. Enemies caught in the flames take additional magic damage per second equal to {1}% of Attack."
      },
      {
        "name": "Arsonist",
        "description": "Increases Attack by {0}% when attacking enemy units with the [Ignite] status."
      }
    ]
  },
  {
    "id": 6402,
    "name": "Kleina",
    "title": "Wandering Ghost",
    "role": "Mage",
    "rarity": "SR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Soul Reaper",
        "description": "When the enemy uses an Overdrive, if the Overdrive Energy Consumption is 4 or more, immediately afflicts them with [Punishment] and deals magic damage equal to {0}% of Attack."
      },
      {
        "name": "Death's Embrace",
        "description": "Deals magic Damage equal to {0}% of the caster's Attack to all units (both allies and enemies) within a large circular area."
      },
      {
        "name": "Terror Shriek",
        "description": "Deals magic Damage equal to {0}% of own Attack to enemy units in a straight line. Increases the target's next Overdrive Energy Consumption by 1 upon hit. This skill is only cast once at the start of the battle."
      },
      {
        "name": "Spectral Form",
        "description": "Increases own Critical Resistance by {0}. Also increases Critical Resistance by 50 for each enemy Luminary on the field with an Overdrive Energy Consumption of 4 or higher."
      }
    ]
  },
  {
    "id": 6501,
    "name": "Cerberus",
    "title": "Hell Hound",
    "role": "Mage",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Primal Urgency",
        "description": "Increases own Attack by {0}% during battle. After casting skills 5 times, enters a dormant state, weakening the effects of all own skills."
      },
      {
        "name": "Doomflare",
        "description": "Spits out 3 fireballs, each dealing magic damage equal to {0}% of its own attack to enemy units in its path. The final fireball deals additional magic damage equal to {0}% of its own attack to enemy units within a medium circular area around the target. If the target is hit by all 3 fireballs, their Overdrive Energy Consumption is increased by 1. In a dormant state, only 1 fireball is spit out."
      },
      {
        "name": "Cataclysm",
        "description": "Sprays flames forward 3 times, each dealing magic damage equal to {0}% of its own attack to enemy units in a straight line. In dormant state, only 1 flame is sprayed."
      },
      {
        "name": "Blazemark",
        "description": "When dealing damage to enemy units with Overdrive Energy Consumption not less than 4, it deals additional magic damage equal to {0}% of Attack."
      },
      {
        "name": "Candle of Oblivion",
        "description": "Slams the ground, releasing 3 pillars of fire that deal magic damage equal to {0}% of its own Attack to 3 random enemy units. In Dormant state, only 1 pillar of fire is released."
      }
    ]
  },
  {
    "id": 6502,
    "name": "Melina",
    "title": "Flame Witch",
    "role": "Mage",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Arcane Enigma description, temporarily unavailable."
      },
      {
        "name": "Blazing Soul",
        "description": "The first [Phoenix Talon] is buffed: Increase Overdrive damage by {0}%."
      },
      {
        "name": "Phoenix Talon",
        "description": "Deals magic damage equal to {0}% of own Attack to enemy units in a straight line and applies [Ignite]."
      },
      {
        "name": "Sanctum of Light",
        "description": "Deals {0}% of Attack as Magic Damage to enemies in a medium circular area around the target and inflicts [Magic Defense Down]."
      },
      {
        "name": "Flame Mastery",
        "description": "In battle, increases Attack by {0}%."
      },
      {
        "name": "Mystic Blessing",
        "description": "Grants [Morale] to self and one random allied Luminary (prioritizing the Sanctum Glory faction)."
      }
    ]
  },
  {
    "id": 6503,
    "name": "Cleopatra",
    "title": "Queen of Egypt",
    "role": "Mage",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Mummy Army",
        "description": "Each time a non-Overdrive skill is used, summons a Mummy (up to 4 at a time). The Mummy inherits {0}% of Attack, {1}% of HP, and 100% of all other stats, lasting for 20s."
      },
      {
        "name": "Arc Burst",
        "description": "Deals {0}% of Attack as Magic Damage to enemies in a large circular area around the target.\nSummons 2 additional Mummies, ignoring the usual limit. Then, all Mummies on the field charge at the designated target and self-destruct, each dealing Magic Damage equal to 350% of their Attack."
      },
      {
        "name": "Arc Shield",
        "description": "Provides a magic Shield equal to {0}% of own max HP to self and all Mummies for 10s."
      },
      {
        "name": "Reincarnation",
        "description": "When an ally is defeated, gain 1 stack of [Deathrattle].\nEach stack increases the Attack inherited by summoned Mummies by an additional {0}%."
      },
      {
        "name": "Cascade of Shifting Sands",
        "description": "Releases quicksand, dealing magic Damage equal to {0}% of own Attack to enemy units in a straight line."
      },
      {
        "name": "Mummy Explosion",
        "description": "Deals magic damage equal to 250% of Mummy's Attack."
      },
      {
        "name": "Mummy Explosion",
        "description": "Deals magic damage equal to 250% of Mummy's Attack."
      },
      {
        "name": "Mummy Explosion",
        "description": "Deals magic damage equal to 250% of Mummy's Attack."
      }
    ]
  },
  {
    "id": 6504,
    "name": "Telperion",
    "title": "Shadow Elemental",
    "role": "Mage",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Arcane Enigma description, temporarily unavailable."
      },
      {
        "name": "Void Disintegration",
        "description": "Each time skill deals damage to the same target 3 times, applies [Shock] and deals additional magic damage equal to {0}% of Attack."
      },
      {
        "name": "Ray of Ruination",
        "description": "Channels a beam of energy, dealing magic damage equal to {0}% of Attack to enemy units in a straight line.\nThis skill can trigger the [Punishment] effect.\nWhen the [Punishment] effect is triggered, damage is increased by 40%."
      },
      {
        "name": "Umbral Edge",
        "description": "Deals magic damage equal to {0}% of Attack to a row of enemies, with an extra hit on the center target."
      },
      {
        "name": "Warp Shadow",
        "description": "Critical Hit is increased by {0} when attacking enemies under [Elemental Debuff] status."
      },
      {
        "name": "Voidsplitter",
        "description": "Deals magic damage equal to {0}% of Attack to enemies in a straight line, twice."
      }
    ]
  },
  {
    "id": 6505,
    "name": "Nanalie",
    "title": "Four Seasons Deer Spirit",
    "role": "Mage",
    "rarity": "SSR",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Arcane Enigma description, temporarily unavailable."
      },
      {
        "name": "Wild Echo",
        "description": "Gains Rage when losing HP. At max Rage, enters the [Wild] state.\nWhile in the [Wild] state, heals allied Luminaries in a large area every 3 seconds for {0}% of Attack and reduces their Overdrive cooldown by 1s."
      },
      {
        "name": "Heavenly Light Lotus",
        "description": "Deals {0}% of Attack as Magic Damage to enemies in a large circular area around the target.\nWhile in the [Wild] state, damage dealt by this skill is increased by 30%."
      },
      {
        "name": "HP Power Strike",
        "description": "Deals {0}% of Attack as Magic Damage to a Single Target. If HP is above 50%, sacrifices an additional 30% of current HP upon casting to increase this skill's damage by 50%."
      },
      {
        "name": "Verdant Awakening",
        "description": "Increases Overdrive Damage by {0}%.\nGains 1 stack of [Awakening] each time an ally unleashes an Overdrive.\nWhen using an active skill with at least 4 stacks of [Awakening], consumes 4 stacks to gain [Excitement]."
      },
      {
        "name": "Forest Sentinel",
        "description": "Selects the allied Luminary with the highest Rage, excluding itself (prioritizing melee), and grants it [Excitement].\nDeal magic damage in a large circle around the selected Luminary, every 2s, for 6s.\nDamage is equal to {0}% of Nanalie's Attack."
      }
    ]
  },
  {
    "id": 6601,
    "name": "Gabriele",
    "title": "Archangel",
    "role": "Mage",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Gabriele swings her sword, launching a blade of energy at enemies."
      },
      {
        "name": "Judgment of Mercy",
        "description": "Gains {0} Crit Up. Each critical hit restores 4% of max HP.\nWhen both [Morale] and [Fervor] are present, enters [Grace] status.\nWhile in [Grace] status, gains a further {0} Crit Up."
      },
      {
        "name": "Invictus",
        "description": "Assumes the form of a six-winged angel and unleashes a series of slashes, dealing magic damage equal to {0}% of Attack to enemy units in a large circle.\nBecomes untargetable during this skill."
      },
      {
        "name": "Hour of Reckoning",
        "description": "Releases four arcs of sword energy, dealing magic damage equal to {0}% of Attack to enemy units in a line."
      },
      {
        "name": "Benediction",
        "description": "Grants [Morale] to self and 2 random allied Luminaries (prioritizing Sanctum Glory faction) at the start of the battle."
      },
      {
        "name": "Celestial Awakening",
        "description": "Gains a {0}% Overdrive Damage Boost. Each time an ally unit is defeated, gains 1 stack of [Deathrattle].\nWhen casting [Invictus], consumes up to 5 stacks of [Deathrattle].\nFor each stack consumed, [Invictus] gains a 15% Overdrive Damage Boost."
      }
    ]
  },
  {
    "id": 6602,
    "name": "Gullveig",
    "title": "Demilich",
    "role": "Mage",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Dominion of Pain",
        "description": "When dealing damage, for each debuff on the target, damage increases by {0}%(up to {1}%)."
      },
      {
        "name": "Abyssal Grasp",
        "description": "Applies [Healing Down] to enemy units within a large circle and deals magic damage equal to {0}% of Attack."
      },
      {
        "name": "Soul Siphon",
        "description": "Drains HP from a target over 6s, dealing magic damage equal to {0}% of Attack and restoring HP equal to {1}% of Attack to the ally with the lowest health percentage."
      },
      {
        "name": "Eternal Youth",
        "description": "In battle, increases Attack by {0}%.\nWhenever an ally is defeated, gains 1 stack of [Deathrattle]. For each stack of [Deathrattle], Attack increases by an additional 1%."
      },
      {
        "name": "Netherblast",
        "description": "Deals magic Damage equal to {0}% of own Attack to enemies within a medium circular area around the target and applies [Chill]."
      }
    ]
  },
  {
    "id": 6603,
    "name": "Faust",
    "title": "Demon Overlord",
    "role": "Mage",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Arcane Enigma description, temporarily unavailable."
      },
      {
        "name": "Soulbond",
        "description": "When both Krul and self are on the field, both gain +{0}% Attack. Each time an ally is defeated, self gains 1 stack of [Deathrattle]. When Krul is damaged and HP drops below 80%, consumes 1 stack of [Deathrattle] to heal Krul for 110% of self’s Attack."
      },
      {
        "name": "Krul Charge",
        "description": "Summons Krul, dealing {0}% Magic Damage based on Faust's Attack to enemies in a medium circle and inflicting [Stun] for 0.1s. Krul inherits 100% of Faust's stats and automatically attacks enemies, each hit dealing 125% Magic Damage based on its Attack to a single target. If carrying [Bunny Bomb], Krul deals {1}% Magic Damage based on its Attack to enemies in a medium circle instead."
      },
      {
        "name": "Bunny Bomb",
        "description": "Launches a Bunny Bomb at a single target that sticks to them. After 5s, it explodes to deal {0}% of Attack as magic Damage to enemies in a medium circular area. When Krul is present, the Bunny Bomb attaches to Krul instead."
      },
      {
        "name": "Overload",
        "description": "After using a skill, your next Basic Attack gains a Buff: Deal magic Damage equal to {0}% of your Attack to all enemies within a large circular area."
      },
      {
        "name": "Hairpin Dart",
        "description": "Releases a crescent shockwave, blasting enemies in a line for {0}% of the Luminary's Attack as magic damage."
      },
      {
        "name": "Bottled Homunculus",
        "description": "Upon death, Krul does not disappear and gains a [Bunny Bomb]. While carrying the [Bunny Bomb], Krul gains an extra 100% Lifesteal and 100% Damage Reduction."
      }
    ]
  },
  {
    "id": 6604,
    "name": "Talos",
    "title": "Bronze Goddess",
    "role": "Mage",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Directive: Standby",
        "description": "At the start of battle, places 3 inactive Mech Spheres near the enemy Luminary with the highest Attack. During the battle, an additional inactive Mech Sphere is placed each time the caster uses a skill.\nWhen HP decreases, gains Rage. When Rage is full, enters [Wild], activating all inactive Mech Spheres for 5 seconds. While activated, Mech Spheres attack the nearest enemy every 0.5 seconds, each dealing magic damage equal to {0}% of the caster's Attack."
      },
      {
        "name": "Directive: Annihilate",
        "description": "Deals magic damage equal to {0}% of the caster's Attack to enemies within a large circular area. Recovers 20% Rage for each active Mech Sphere.\nFor every 5 Mech Spheres activated, reduces Overdrive Energy Cost by 1, up to 2."
      },
      {
        "name": "Directive: Attack",
        "description": "Launches a Mech Sphere at a random target, dealing magic damage equal to {0}% of the caster's Attack to enemies along the path. Upon reaching the target location, deals magic damage equal to {1}% of the caster's Attack in a medium circular area.\nEach time an allied unit uses an Overdrive, gains 1 stack of [Awakening]. When casting this skill, consuming 4 stacks of [Awakening] enhances the skill and places 2 additional inactive Mech Spheres."
      },
      {
        "name": "Directive: Recharge",
        "description": "Reduces the Overdrive Cooldown of one random allied Luminary, excluding the caster, by {0} seconds."
      },
      {
        "name": "Directive: Shield",
        "description": "Grants a Shield equal to {0}% of the caster's Attack to the allied Luminary with the highest Rage, excluding the caster, and grants [Crit Up]. The Shield lasts 8 seconds and restores 14% Rage per second while active."
      }
    ]
  },
  {
    "id": 6605,
    "name": "Cleopatra",
    "title": "Black Cat Goddess",
    "role": "Mage",
    "rarity": "SSR+",
    "visible": false,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Mummy Army",
        "description": "Each time a non-Overdrive skill is used, summons a Mummy (up to 4 at a time). The Mummy inherits {0}% of Attack, {1}% of HP, and 100% of all other stats, lasting for 20s."
      },
      {
        "name": "Arc Burst",
        "description": "Deals {0}% of Attack as magic damage to enemies in a large circular area around the target. Summons 2 additional Mummies, ignoring the usual limit. Then, all Mummies on the field charge at the designated target and self-destruct, each dealing magic damage equal to 380% of their Attack."
      },
      {
        "name": "Arc Shield",
        "description": "Provides a magic Shield equal to {0}% of own max HP to self and all Mummies for 10s."
      },
      {
        "name": "Reincarnation",
        "description": "While active, whenever an allied summon is generated, it gains [Attack Boost].\nWhenever an ally is defeated, gains 1 stack of [Deathrattle]. Each stack increases the Attack inherited by summoned Mummies by an additional {0}%."
      },
      {
        "name": "Cascade of Shifting Sands",
        "description": "Releases quicksand, dealing magic Damage equal to {0}% of own Attack to enemy units in a straight line."
      },
      {
        "name": "Mummy Explosion",
        "description": "Deals magic damage equal to 250% of Mummy's Attack."
      },
      {
        "name": "Mummy Explosion",
        "description": "Deals magic damage equal to 250% of Mummy's Attack."
      },
      {
        "name": "Mummy Explosion",
        "description": "Deals magic damage equal to 250% of Mummy's Attack."
      }
    ]
  },
  {
    "id": 6606,
    "name": "Crassus",
    "title": "Iron-Fisted Regent",
    "role": "Mage",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Erosion Protocol",
        "description": "Each time [Punishment] is triggered, Crassus has a 50% chance to steal {0}s of Overdrive Cooldown from the affected target. Each stack of [Archon's Authority] increases this chance by 5%. After this, she gains 1 stack of [Archon's Authority]."
      },
      {
        "name": "Gravitational Star Core",
        "description": "Summons a meteor, dealing up to 14 instances of magic damage equal to {0}% of Attack to enemies along a straight path. If the caster's [Archon's Authority] is at full stacks, reduces Overdrive Energy Cost by 3 and summons an enhanced meteor upon casting. The enhanced meteor knocks enemies back, increases each instance of damage to {1}% of Attack, and dispels 1 buff from the target with each hit.\nFor each stack of [Archon's Authority], this skill's damage increases by 30%. Consumes all [Archon's Authority] stacks when this skill ends."
      },
      {
        "name": "Pulse Arc",
        "description": "Conjures lightning, dealing magic damage equal to {0}% of own Attack to enemies within a small fan-shaped area.\nEach time an ally unleashes an Overdrive, gains 1 stack of [Awakening]. When casting this skill, if [Awakening] is greater than 2 stacks, consumes 2 stacks of [Awakening] to enhance the skill, expanding the area, increasing damage to {1}% of own Attack, and dispelling 1 buff from the target."
      },
      {
        "name": "Requisition Pact",
        "description": "In battle, increases Attack by 10% and HP by 10%.\nWhile on the battlefield, each time an enemy is defeated, has a {0}% chance to steal 1 Overdrive Point from the enemy team (can only trigger once every {1}s)."
      },
      {
        "name": "Collapse Point",
        "description": "Summons a magic orb at the enemy Luminary with the highest Haste, dealing magic damage equal to {0}% of the caster's Attack to enemies within a medium circular area and applying [Next Overdrive Energy Cost +1].\nThis skill can trigger the [Punishment] effect. When [Punishment] is triggered, additionally inflicts [Silence] for 6s."
      }
    ]
  },
  {
    "id": 6607,
    "name": "Vermilion Bird",
    "title": "Four Saints",
    "role": "Mage",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Crimson Skyflame",
        "description": "Each time an enemy unit is afflicted with [Detonation] or [Evaporation], a stack of [Scorching Sun] is applied to them.\nWhen attacking a target with the [Scorching Sun] status, for each stack of [Scorching Sun] on the target, Bonus Damage is increased by {0}%."
      },
      {
        "name": "Brahma's Fire Dance",
        "description": "Releases a fiery tornado, dealing magic damage equal to {0}% of Attack 10 times to enemies within a large circular area and applying [Ignite] 3 times.\nAs the tornado ends, it deals additional magic damage equal to {1}% of Attack and minor knockback to enemies within the area.\nThis skill can trigger the [Punishment] effect (up to 1 time per target), and when triggering the [Punishment] effect, it additionally applies 3 stacks of [Scorching Sun]."
      },
      {
        "name": "Flameshadow Rune",
        "description": "Wields a rune, dealing magic damage equal to {0}% of own Attack to enemy units within a small circular area and increases the Energy Cost of their next Overdrive by 1.\nWhen this skill deals damage to targets in the [Scorching Sun] status, it additionally deals magic damage equal to {1}% of own Attack multiplied by the target's [Scorching Sun] stacks."
      },
      {
        "name": "Revitalizing Feather Fan",
        "description": "[Flameshadow Rune] and [Nirvanic Rebirth] have a 50% chance to inflict [Ignite] on the enemy before dealing damage.\nHas an Energy limit of 9. Each time an ally triggers [Elemental Reaction], gains 1 Energy. When at full Energy, upon triggering [Detonation] or [Evaporation], sacrifices 50% of current HP to deal magic damage equal to {0}% of Attack to the target affected by the reaction."
      },
      {
        "name": "Nirvanic Rebirth",
        "description": "When taking fatal damage, if Energy is full, consumes all Energy to become immune to damage for 2 seconds and transforms into Egg Form. Recovers 100% of Max HP over 5 seconds, then exits Egg Form, dealing magic damage equal to {0}% of Attack to all enemy units. (Can trigger only once every 15 seconds.)\nWhile in Egg Form, reduces damage taken from ranged Luminaries by 1000% and gains Control Immunity."
      }
    ]
  },
  {
    "id": 6608,
    "name": "Tamamo-no-Mae",
    "title": "Fox Enchantress",
    "role": "Mage",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Soul Seizure",
        "description": "When Tamamo-no-Mae's active skill deals damage to the current target, there is a 30% chance to apply one stack of [Foxfire Bind] to that target. The steal effect can stack up to 10 stack(s), stealing {0}% MDEF from the target with each stack (does not affect bosses). All [Foxfire Bind] stacks are cleared when Tamamo-no-Mae switches targets."
      },
      {
        "name": "Foxfire Frenzy",
        "description": "Summons Foxfire, firing 20 magic missiles at the current target, each dealing {0}% of Attack as Magic Damage.\nGains Rage when HP decreases. At max Rage, enters the [Wild] state. While in the [Wild] state, active skills ignore 15% of the target's MDEF (Magic Defense Ignore effect can stack up to 40%). If [Foxfire Frenzy] is released while in the [Wild] state, additionally fires 10 more magic missiles, and all magic missiles deal an additional 160% damage."
      },
      {
        "name": "Soulflame Boomerang",
        "description": "Launches a magic orb forward and then pulls it back, dealing {0}% of Attack as Magic Damage to enemies it collides with. Targets hit twice are additionally afflicted with [Healing Down].\nIf HP is above 70%, sacrifices an additional 30% of current HP upon casting, randomly gains [Blessing Buff], increases the magic orb's damage to {1}% of Attack, and inflicts 100% Lifesteal."
      },
      {
        "name": "Divine Fox's Blessing",
        "description": "During battle, increases its MDEF by {0}%. When its active skills deal damage, additionally applies magic damage equal to {1}% of its MDEF.\nWhen possessing both [Morale] and [Fervor], enters the [Grace] status. While in the [Grace] status, [Foxfire Frenzy] additionally applies magic damage equal to {2}% of its MDEF when dealing damage, and exits the [Grace] status after [Foxfire Frenzy] ends."
      },
      {
        "name": "Nine-Tailed Bewitchment",
        "description": "Launches 6 magic projectiles at the current target. Each projectile deals magic damage equal to {0}% of Attack and has a 15% chance of applying [Charm] for 5 seconds. When successfully [Charm]ing an enemy unit, randomly gains 1 [Blessing Buff] (can only trigger once every 8 seconds). If self is under [Grace], an additional 6 magic projectiles are launched."
      }
    ]
  },
  {
    "id": 6609,
    "name": "Yekaterina",
    "title": "Queen of the North",
    "role": "Mage",
    "rarity": "SSR+",
    "visible": false,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Winter's Advance",
        "description": "Whenever an enemy unit is inflicted with [Chill], gains 1 stack of [Ice Soul Sigil], stacking up to 7 times. When there is no [Frost Vortex] present on the field and [Ice Soul Sigil] reaches 7 stacks, Yekaterina will generate a [Frost Vortex] at the center of the enemy team. During the duration of [Frost Vortex], it deals magic damage equal to {0}% of Attack per second to enemy units within the area (the longer the [Frost Vortex] lasts, the higher the damage, reaching maximum after 10 seconds, at which point this damage is doubled), and reduces the movement speed of enemy units within the area by 90% and Attack Speed by 45%."
      },
      {
        "name": "Ice Blast",
        "description": "Summons a giant Orb of Ice to deal Magic Damage equal to {0}% of own Attack to enemy units in a large circular area and applies [Chill] and [Magic Defense Down]. If the target is within the [Frost Vortex] area, it instead applies [Significant Magic Defense Down]."
      },
      {
        "name": "Frozen Armor",
        "description": "Grants a Shield equal to {0}% of the caster's Attack to an allied Luminary (prioritizes the ally with the highest Attack that has not received [Frozen Armor]), lasting 8 seconds. During the Shield's duration, increases the target's Damage Amplification by 10%. When the holder of [Frozen Armor] deals damage to enemy units under [Chill] status, it deals additional damage equal to {1}% of the caster's Attack. Each time an ally uses an Overdrive, gains 1 stack of [Awakening]. When casting this skill, consuming 3 stacks of [Awakening] enhances the skill, allowing an additional target to be selected."
      },
      {
        "name": "Enduring Cold",
        "description": "When there is a [Frost Vortex] on the field, reduces own Overdrive Energy Cost by 1. For each enemy Luminary in the [Frost Vortex], Yekaterina's Attack is increased by {0}% and Shield Efficiency by {1}%."
      },
      {
        "name": "Polar Sigil",
        "description": "Unleash a magical burst on the enemy Luminary with the highest Attack Speed, dealing Magic Damage equal to {0}% of own Attack to enemy units within a medium circular area around the target and applying [Attack Speed Down] and [Chill]."
      }
    ]
  },
  {
    "id": 6610,
    "name": "Arachne",
    "title": "Fatespinner Matriarch",
    "role": "Mage",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Arcane Enigma",
        "description": "Arcane Enigma description, temporarily unavailable."
      },
      {
        "name": "Fatethread",
        "description": "Whenever an ally triggers [Punishment], inflicts 1 stack of [Spiderweb] on the target. When dealing damage with a basic attack or active skill to an enemy afflicted with [Cocoon], additionally deals true damage equal to {0}% of Attack."
      },
      {
        "name": "True Matriarch",
        "description": "[Human Form]: Switches to [Spider Form], leaps to an enemy afflicted with [Cocoon], and deals magic damage equal to {0}% of Attack to enemies in a large circular area around herself. Becomes untargetable for the skill's duration.\n[Spider Form] increases Attack Speed by 100% and the amount of Magic Defense ignored by 10%.\nAfter she inflicts [Cocoon], her Overdrive Energy Cost becomes 0.\n\n[Spider Form]: Switches to [Human Form], leaps back to where she was before transforming into [Spider Form], and deals magic damage equal to {1}% of Attack to enemies in a medium circular area around herself. Becomes untargetable for the skill's duration.\nWhen no enemy is afflicted with [Cocoon], her Overdrive Energy Cost becomes 0."
      },
      {
        "name": "Silkshot",
        "description": "[Human Form]: Fires a missile at the enemy Luminary or Wyrm with the highest Attack, dealing magic damage equal to {0}% of Attack and inflicting 3 stacks of [Spiderweb].\nIf the target has 10 stacks of [Spiderweb], also inflicts [Cocoon] for 8s, consumes all [Spiderweb] stacks, and removes all control effects from herself.\nIf [Cocoon] can't be inflicted, instead deals true damage equal to 15% of Attack per stack of [Spiderweb] on the target. This true damage is doubled if the target has 10 stacks of [Spiderweb].\nThis skill can trigger [Punishment]. When [Punishment] is triggered, inflicts 1 additional stack of [Spiderweb].\n\n[Spider Form]: This skill's cooldown is halved, and it deals magic damage equal to {1}% of Attack to the target.\nThis skill can trigger [Punishment]. When [Punishment] is triggered, additionally deals magic damage equal to 200% of the target's lost HP (capped at 2000% of Attack)."
      },
      {
        "name": "Arachnid Instinct",
        "description": "During battle, increases HP by {0}%.\nWhen taking fatal damage in [Spider Form], becomes immune to control and damage, becomes untargetable for 4s, switches to [Human Form], and leaps back to where she was before transforming into [Spider Form]."
      },
      {
        "name": "Venomous Frenzy",
        "description": "Gains Rage when HP decreases. At max Rage, enters the [Wild] state.\nUpon entering the [Wild] state, restores {0}% HP. While in the [Wild] state, increases Bonus Damage by {1}%. If in [Spider Form], also increases Lifesteal by {2}%."
      }
    ]
  },
  {
    "id": 6701,
    "name": "Poseidon",
    "title": "Sea Goddess",
    "role": "Mage",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Elemental Sovereign",
        "description": "All Poseidon's skills inflict [Chill].\nWhen triggering [Elemental Reaction], instantly deals additional Magic Damage equal to {0}% of Poseidon's Attack."
      },
      {
        "name": "Wail of the Deep",
        "description": "Unleashes a tidal wave on enemies across a massive area, dealing magic damage equal to {0}% of Attack."
      },
      {
        "name": "Ice Age",
        "description": "At the start of battle, summons a blizzard, continuously knocking back enemy units while dealing magic damage equal to {0}% of Attack."
      },
      {
        "name": "Frost Barrier",
        "description": "When your Luminary receives lethal Damage, they are frozen for 3 seconds, becoming Immune to lethal Damage while recovering HP equal to {0}% of their Attack (up to 100% of target's max HP).\nCan only trigger once per battle."
      },
      {
        "name": "Tide of the Abyss",
        "description": "Gains 5 Max Energy.\nWhen an ally triggers an [Elemental Reaction], gains 1 Energy.\nUpon reaching full Energy, casts immediately, creating 5 waves in sequence. Each wave deals {0}% of Attack as magic damage to the enemy unit with the lowest current Overdrive Energy Cost. If the target's Overdrive Energy Cost is less than 4, their next Overdrive Energy Cost is increased by 1."
      }
    ]
  },
  {
    "id": 6702,
    "name": "Loki",
    "title": "Goddess of Trickery",
    "role": "Mage",
    "rarity": "SSR+",
    "visible": true,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Master of Deception",
        "description": "When HP first falls below 50%, becomes Invincible and Untargetable for 5 seconds, recovering {0}% of Max HP and creating Mirror Images at the current location (up to 2 can exist on the battlefield). Mirror Images inherit {1}% of Attack, 60% of HP, and 100% of other stats, lasting for 30 seconds, and will perform basic attacks on the nearest enemy unit. Gains Rage when HP decreases. When Rage is at the limit, enters the [Wild] state. While in the [Wild] state, after casting a skill, Mirror Images will cast the same skill."
      },
      {
        "name": "Repeat Performance",
        "description": "Copies and casts an enhanced version of the last skill used:\nEnhanced [Curse Blast]: Damage coefficient increased to {0}% of own Attack. If the target is marked, this skill gains 1,500 Crit;\nEnhanced [Soul Chain]: Damage coefficient increased to {1}% of own Attack, and the Seal effect is extended to 10 seconds;\nEnhanced [Otherworldly Twin]: Area expanded, damage coefficient increased to {2}% of own Attack, and creates an additional Mirror Image at the starting position;\nEach time an ally is defeated, gains 1 stack of [Deathrattle]. For each stack of [Deathrattle], 2nd skill's Haste is increased."
      },
      {
        "name": "Curse Blast",
        "description": "Sacrifices 20% of current HP to launch a magic projectile at the farthest enemy Luminary, dealing magic damage equal to {0}% of own Attack and marking the target for 8 seconds. This skill grants 60% Lifesteal. When self or Mirror Image deals damage to the marked target, ignores 40% of the target's Magic Defense. (This Magic Defense Ignore effect can stack up to 40%.)"
      },
      {
        "name": "Soul Chain",
        "description": "Unleashes a magic chain on a single target, dealing magic damage equal to {0}% of Attack over 3 seconds. After 3 seconds, [Seals] the target's Special Skill for 6 seconds."
      },
      {
        "name": "Otherworldly Twin",
        "description": "Sacrifices 30% of current HP to charge at the farthest enemy Luminary and create a Mirror Image, dealing magic damage equal to {0}% of Attack to enemies within a medium circular area around the target and inflicting [Magic Defense Down]."
      },
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Curse Blast",
        "description": "Arcane Enigma description, temporarily unavailable."
      },
      {
        "name": "Soul Chain",
        "description": "Arcane Enigma description, temporarily unavailable."
      },
      {
        "name": "Otherworldly Twin",
        "description": "Arcane Enigma description, temporarily unavailable."
      }
    ]
  },
  {
    "id": 6703,
    "name": "Zeus",
    "title": "Ruler of the Gods",
    "role": "Mage",
    "rarity": "SSR+",
    "visible": false,
    "skills": [
      {
        "name": "Basic Attack",
        "description": "Basic attack."
      },
      {
        "name": "Divine Thunderflame",
        "description": "While Zeus is deployed, whenever an enemy is inflicted with [Shock], it is additionally inflicted with 1 stack of [Electric Spark]. Each stack of [Electric Spark] reduces the target's Physical Defense and Magic Defense by {0}%, stacking up to 10 times.\nFor every 10 applications of [Electric Spark], randomly gains 1 [Blessing Buff]."
      },
      {
        "name": "Thunder Feast",
        "description": "Selects a massive circular area to call forth lightning, dealing magic damage equal to {0}% of Attack to each enemy within the area.\nWhen possessing both [Morale] and [Fervor], enters the [Grace] state. While in the [Grace] state, [Thunder Feast] deals damage twice and additionally inflicts [Paralysis] for 2s. Exits the [Grace] state when [Thunder Feast] ends."
      },
      {
        "name": "Lightning Blitz",
        "description": "Launches a powerful lightning bolt at the current target, which ricochets 5 additional times upon hitting the target (prioritizing Luminaries). Each ricochet deals magic damage twice equal to {0}% of Attack. Lightning damage increases by 10% with each ricochet. Deals double damage to targets afflicted with [Paralysis]."
      },
      {
        "name": "Charged Rhythm",
        "description": "In battle, increases Bonus Damage by {0}%. For every 10 applications of [Electric Spark], gains an additional 10% Bonus Damage (up to an additional 400% Bonus Damage).\nWhen dealing damage with basic attacks or active skills, has a 30% chance to inflict [Shock]."
      },
      {
        "name": "Thundercloud Veil",
        "description": "Creates 1 thundercloud to follow a random enemy (prioritizing Luminaries). The thundercloud lasts for 8s, dealing magic damage equal to {0}% of Attack to the followed target every 0.5s. When the thundercloud lands a critical hit, it has a 30% chance to additionally inflict [Paralysis] for 1.5s.\nEach time an allied Luminary in the [Grace] state gains a [Blessing Buff], it reduces this skill's cooldown by 2s."
      }
    ]
  }
];
