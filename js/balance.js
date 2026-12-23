
// Boots on the Ground — every tunable number lives here.
// Classic script (no modules) so the demo opens from a file:// page.
(function (root) {
  root.BOTG_BALANCE = {
    meta: {
      title: "Boots on the Ground",
      mapName: "Normandy Shore",
      startingCash: 220,
      startingLives: 30,
      sellRefund: 0.7,
      earlyWaveBonus: 30,
      // One scale for the whole purse. 63 × the Mauler's $480 base is $30,240,
      // the $30,000 endgame anchor. Income uses the same multiple after the
      // old rounding, so a buy that was affordable still is.
      cashScale: 63,
      speeds: [1, 2, 0],
    },

    view: {
      width: 400,
      height: 780,
      headerH: 48,
      footerY: 552,
    },

    map: {
      id: "maple",
      name: "Normandy Shore",
      theme: "grove",
      blurb: "A beach road through the bocage. The first landing.",
      tier: "Recruit",
      // Dirt lane. Coordinates are game pixels. Internal id stays maple.
      path: [
        [-28, 116],
        [292, 116],
        [292, 204],
        [92, 204],
        [92, 292],
        [308, 292],
        [308, 380],
        [72, 380],
        [72, 468],
        [408, 468],
      ],
      // Half-width of the walkable dirt. Towers must sit farther out than this.
      pathClearance: 26,
      towerGap: 40,
      // A friendly first spot, in the grass between the first two bends.
      // Trees, props, and the pond are the footprints painted into assets/art/maps.
      hint: { x: 188, y: 160 },
      sign: { x: 78, y: 524, label: "Normandy" },
      // Painted obstacles from the WW2 plate. Craters are not in this list.
      blocks: [
        { kind: "horizon_beach_strip", x: 0, y: 48, w: 400, h: 44 },
        { kind: "pillbox", x: 45, y: 63, w: 47, h: 35 },
        { kind: "sandbag_wall", x: 0, y: 66, w: 46, h: 32 },
        { kind: "hedgerow_bank_left", x: 0, y: 118, w: 36, h: 114 },
        { kind: "hedgerow_bank_right", x: 364, y: 63, w: 36, h: 119 },
        { kind: "hedgehog", x: 49, y: 129, w: 32, h: 32 },
        { kind: "hedgehog", x: 322, y: 104, w: 27, h: 29 },
        { kind: "hedgehog", x: 334, y: 191, w: 43, h: 43 },
        { kind: "hedgehog", x: 14, y: 247, w: 32, h: 39 },
        { kind: "hedgehog", x: 351, y: 313, w: 40, h: 39 },
        { kind: "hedgehog", x: 348, y: 390, w: 50, h: 39 },
        { kind: "hedgehog", x: 136, y: 497, w: 46, h: 73 },
        { kind: "barbed_wire_posts", x: 0, y: 452, w: 98, h: 118 },
      ],
    },

    towers: {
      trooper: {
        name: "Trooper",
        cost: 65,
        blurb: "Rifleman in olive drab. Medium range, steady shots.",
        // first = farthest along the lane, last, tough, near
        aim: "first",
        base: {
          damage: 1,
          range: 102,
          rate: 1.45,
          armorBite: 0,
          projectileSpeed: 360,
          role: "trooper",
        },
        upgrades: [
          {
            name: "Keen Eye",
            cost: 75,
            blurb: "Hits harder and watches a wider patch of lane.",
            set: { damage: 2, range: 116, rate: 1.55 },
          },
          {
            name: "Veteran's Rifle",
            cost: 130,
            blurb: "A quicker rifle for when the lane gets crowded.",
            set: { damage: 2, range: 124, rate: 2.05 },
          },
        ],
      },
      longshot: {
        name: "Longshot",
        cost: 230,
        blurb: "A slow bolt rifle. One heavy shot, then a long pause. Swarms walk past.",
        aim: "tough",
        base: {
          damage: 22,
          range: 160,
          rate: 0.24,
          armorBite: 1,
          projectileSpeed: 0,
          role: "longshot",
        },
        upgrades: [
          {
            name: "Match Rifle",
            cost: 140,
            blurb: "Heavier rounds. Heavies and jeeps feel these.",
            set: { damage: 28, range: 190, rate: 0.48 },
          },
          {
            name: "Eagle Post",
            cost: 220,
            blurb: "Faster cycle and a longer view down the lane.",
            set: { damage: 42, range: 214, rate: 0.58 },
          },
        ],
      },
      gatling: {
        name: "Gatling Gunner",
        cost: 135,
        blurb: "A short-range hose of light rounds. Park on a corner. It does not replace a real line.",
        aim: "first",
        base: {
          damage: 1,
          range: 72,
          rate: 3.6,
          armorBite: 0,
          projectileSpeed: 460,
          role: "gatling",
        },
        upgrades: [
          {
            name: "Spin-Up",
            cost: 95,
            blurb: "The barrels turn a little faster.",
            set: { damage: 1, range: 78, rate: 4.4 },
          },
          {
            name: "Hardened Belts",
            cost: 160,
            blurb: "The rounds start to notice armor.",
            set: { damage: 1, range: 82, rate: 4.8, armorBite: 0.4 },
          },
        ],
      },
      mortar: {
        name: "Mortar Crew",
        short: "Mortar",
        cost: 175,
        blurb: "Lobs a shell that splashes the lane. Armor hates the arc.",
        aim: "tough",
        base: {
          damage: 9,
          range: 168,
          rate: 0.55,
          armorBite: 0.55,
          projectileSpeed: 0,
          splash: 36,
          role: "mortar",
        },
        upgrades: [
          { name: "Big Shell", cost: 110, blurb: "A wider blast.", set: { damage: 12, splash: 46 } },
          { name: "Quick Load", cost: 150, blurb: "The crew drops shells faster.", set: { damage: 12, splash: 46, rate: 0.8 } },
        ],
      },
      tread: {
        name: "Tread Tank",
        short: "Tank",
        cost: 240,
        blurb: "A slow cannon that punches armor and splashes.",
        aim: "tough",
        base: {
          damage: 22,
          range: 124,
          rate: 0.42,
          armorBite: 1,
          projectileSpeed: 0,
          splash: 22,
          role: "tread",
        },
        upgrades: [
          { name: "Bigger Gun", cost: 160, blurb: "The barrel hits harder.", set: { damage: 32, splash: 26 } },
          { name: "Coax Gun", cost: 180, blurb: "A machine gun joins the cannon.", set: { damage: 32, splash: 26, rate: 0.62 } },
        ],
      },
      engineer: {
        name: "Engineer",
        short: "Engineer",
        cost: 140,
        blurb: "Slows the lane and spots infiltrators nearby. Pays a little each wave.",
        aim: "near",
        base: {
          damage: 0,
          range: 96,
          rate: 0,
          armorBite: 0,
          projectileSpeed: 0,
          slow: 0.64,
          wavePay: 18,
          detect: 1,
          role: "engineer",
        },
        upgrades: [
          { name: "Deeper Bags", cost: 90, blurb: "The lane nearby crawls.", set: { slow: 0.5, range: 110 } },
          { name: "Supply Crate", cost: 120, blurb: "A fatter purse at the end of each wave.", set: { slow: 0.5, range: 110, wavePay: 32 } },
        ],
      },
      sky: {
        name: "Sky Guard",
        short: "Sky Guard",
        cost: 190,
        blurb: "Flak bursts. Deadly to anything overhead, splashy on the ground.",
        aim: "first",
        base: {
          damage: 5,
          range: 132,
          rate: 0.7,
          armorBite: 0.2,
          projectileSpeed: 280,
          splash: 20,
          airBonus: 2.2,
          role: "sky",
        },
        upgrades: [
          { name: "Wide Burst", cost: 120, blurb: "The flak blooms wider.", set: { splash: 36, damage: 7 } },
          { name: "Quad Flak", cost: 170, blurb: "Four barrels, a quicker cycle.", set: { splash: 36, damage: 8, rate: 1.15 } },
        ],
      },
      chopper: {
        name: "Chopper Pad",
        short: "Chopper",
        cost: 260,
        blurb: "A helicopter orbits the pad and stitches the lane with fire.",
        aim: "first",
        base: {
          damage: 2,
          range: 112,
          rate: 2.0,
          armorBite: 0.1,
          projectileSpeed: 340,
          role: "chopper",
        },
        upgrades: [
          { name: "Rocket Pods", cost: 150, blurb: "Every few shots a rocket splashes.", set: { damage: 3, splash: 18 } },
          { name: "Heavy Gunship", cost: 200, blurb: "The chain gun bites armor.", set: { damage: 4, splash: 18, armorBite: 0.5, rate: 2.3 } },
        ],
      },
      tent: {
        name: "Supply Tent",
        short: "Tent",
        cost: 130,
        blurb: "Does not shoot. Friends nearby fire a little faster, and the purse gets a coin each round.",
        aim: "near",
        base: {
          damage: 0,
          range: 88,
          rate: 0,
          armorBite: 0,
          projectileSpeed: 0,
          aid: 1.08,
          wavePay: 8,
          role: "tent",
        },
        upgrades: [
          { name: "Coffee Pot", cost: 80, blurb: "A quicker volley nearby.", set: { aid: 1.12, wavePay: 12 } },
          { name: "Aid Station", cost: 140, blurb: "The tent reaches farther.", set: { aid: 1.16, range: 100, wavePay: 16 } },
        ],
      },
      flame: {
        name: "Flamethrower",
        short: "Flame",
        cost: 155,
        blurb: "A short jet of fire. It keeps burning after they step out. Rifles it is not.",
        aim: "first",
        base: {
          damage: 0,
          range: 68,
          rate: 1.15,
          armorBite: 0,
          projectileSpeed: 0,
          burn: 1.7,
          burnDps: 3.2,
          cone: 0.72,
          role: "flame",
        },
        upgrades: [
          { name: "Hotter Jet", cost: 100, blurb: "The burn bites harder.", set: { burnDps: 4.5, burn: 2 } },
          { name: "Wide Nozzle", cost: 150, blurb: "A longer, wider jet.", set: { burnDps: 4.5, range: 80, cone: 0.95 } },
        ],
      },
      gunner: {
        name: "Mauler",
        short: "Mauler",
        cost: 480,
        blurb: "A walking minigun. Very expensive, and it spends bullets like water.",
        aim: "first",
        base: {
          damage: 1,
          range: 86,
          rate: 11,
          armorBite: 0,
          projectileSpeed: 540,
          role: "gunner",
        },
        upgrades: [
          { name: "Brace", cost: 220, blurb: "The barrels spin faster.", set: { rate: 14, range: 92 } },
          { name: "Twin Belts", cost: 320, blurb: "A second stream joins the first.", set: { rate: 14, extra: 1, range: 96 } },
        ],
      },
      doc: {
        name: "Field Medic",
        short: "Medic",
        cost: 120,
        blurb: "Does not shoot. Gets pinned guns back up, and the pocket fires a little faster.",
        aim: "near",
        tip: ["Field Medic", "He does not shoot. He gets pinned and stunned guns back on their feet, and the pocket fires a little faster."],
        base: {
          damage: 0,
          range: 86,
          rate: 0,
          armorBite: 0,
          projectileSpeed: 0,
          aid: 1.06,
          mend: 0.9,
          role: "doc",
        },
      },
      mines: {
        name: "Sapper Crew",
        short: "Sappers",
        cost: 155,
        blurb: "Lays mines on the lane. Crowds hate them. Armor walks through until the charges are bored.",
        aim: "near",
        tip: ["Sapper Crew", "Mines on the path. Groups eat the splash. Armor shrugs it off until you bore the charges."],
        base: {
          damage: 7,
          range: 92,
          rate: 0,
          armorBite: 0.08,
          projectileSpeed: 0,
          splash: 30,
          mineEvery: 2.5,
          mineCap: 4,
          role: "mines",
        },
      },
      radio: {
        name: "Radio Op",
        short: "Radio",
        cost: 210,
        blurb: "Calls a strike where you tap, and his set sees through smoke and fog.",
        aim: "near",
        tip: ["Radio Op", "Tap the strike, then tap the ground. His set also shows smoke and fog to the guns beside him."],
        base: {
          damage: 0,
          range: 110,
          rate: 0,
          armorBite: 0.15,
          projectileSpeed: 0,
          detect: 1,
          spot: 1,
          strikeDmg: 16,
          splash: 34,
          strikeCd: 22,
          role: "radio",
        },
      },
    },

    enemies: {
      grunt: {
        name: "Grunt",
        hp: 8,
        speed: 46,
        cash: 5,
        armor: 0,
        leak: 1,
        radius: 13,
        scale: 1,
        vehicle: false,
      },
      scout: {
        name: "Scout",
        hp: 5,
        speed: 88,
        cash: 7,
        armor: 0,
        leak: 1,
        radius: 11,
        scale: 0.86,
        vehicle: false,
      },
      dash: {
        name: "Dash Scout",
        hp: 5,
        speed: 100,
        cash: 6,
        armor: 0,
        leak: 1,
        radius: 10,
        scale: 0.8,
        vehicle: false,
        fast: true,
      },
      heavy: {
        name: "Heavy",
        hp: 30,
        speed: 32,
        cash: 14,
        armor: 0.62,
        leak: 2,
        radius: 16,
        scale: 1.16,
        vehicle: false,
      },
      jeep: {
        name: "Jeep",
        hp: 68,
        speed: 58,
        cash: 22,
        armor: 0.28,
        leak: 3,
        radius: 18,
        scale: 1,
        vehicle: true,
      },
      tank: {
        name: "Scowl Tank",
        hp: 460,
        speed: 22,
        cash: 80,
        armor: 0.46,
        leak: 8,
        radius: 26,
        scale: 1,
        vehicle: true,
        boss: true,
      },
      moto: {
        name: "Moto Scout",
        hp: 5,
        speed: 86,
        cash: 6,
        armor: 0,
        leak: 1,
        radius: 11,
        scale: 0.9,
        vehicle: false,
        fast: true,
      },
      brute: {
        name: "Brute",
        hp: 36,
        speed: 30,
        cash: 12,
        armor: 0.5,
        leak: 2,
        radius: 15,
        scale: 1.2,
        vehicle: false,
      },
      riot: {
        name: "Riot Shield",
        hp: 22,
        speed: 34,
        cash: 10,
        armor: 0.15,
        leak: 2,
        radius: 13,
        scale: 1.05,
        vehicle: false,
        shield: true,
        shieldHp: 14,
      },
      bulwark: {
        name: "Bulwark",
        hp: 30,
        speed: 26,
        cash: 14,
        armor: 0.2,
        leak: 2,
        radius: 15,
        scale: 1.12,
        vehicle: false,
        shield: true,
        shieldHp: 36,
      },
      medic: {
        name: "Corps Medic",
        hp: 14,
        speed: 40,
        cash: 9,
        armor: 0,
        leak: 1,
        radius: 12,
        scale: 1,
        vehicle: false,
        medic: true,
      },
      sneak: {
        name: "Sneak",
        hp: 12,
        speed: 52,
        cash: 8,
        armor: 0,
        leak: 1,
        radius: 11,
        scale: 0.95,
        vehicle: false,
        stealth: true,
      },
      camo: {
        name: "Infiltrator",
        hp: 16,
        speed: 50,
        cash: 11,
        armor: 0,
        leak: 2,
        radius: 12,
        scale: 1,
        vehicle: false,
        camo: true,
      },
      para: {
        name: "Paratrooper",
        hp: 14,
        speed: 48,
        cash: 10,
        armor: 0,
        leak: 2,
        radius: 12,
        scale: 1,
        vehicle: false,
        drop: 0.46,
        dropTime: 1.25,
      },
      halftrack: {
        name: "Half-Track",
        hp: 110,
        speed: 36,
        cash: 28,
        armor: 0.72,
        leak: 4,
        radius: 18,
        scale: 1,
        vehicle: true,
      },
      gnat: {
        name: "Gnat Copter",
        hp: 28,
        speed: 62,
        cash: 12,
        armor: 0,
        leak: 2,
        radius: 12,
        scale: 0.9,
        vehicle: false,
        air: true,
      },
      ironjaw: {
        name: "Ironjaw",
        hp: 980,
        speed: 15,
        cash: 200,
        armor: 0.52,
        leak: 10,
        radius: 28,
        scale: 1.35,
        vehicle: true,
        boss: true,
        ironjaw: true,
      },
      plate: {
        name: "Plate Coat",
        hp: 24,
        speed: 30,
        cash: 12,
        armor: 0.1,
        leak: 2,
        radius: 14,
        scale: 1.05,
        vehicle: false,
        smallArms: true,
      },
      outrider: {
        name: "Outrider",
        hp: 4,
        speed: 124,
        cash: 7,
        armor: 0,
        leak: 1,
        radius: 10,
        scale: 0.82,
        vehicle: false,
        fast: true,
      },
      marksman: {
        name: "Grey Marksman",
        hp: 14,
        speed: 40,
        cash: 12,
        armor: 0,
        leak: 2,
        radius: 11,
        scale: 1,
        vehicle: false,
        camo: true,
        suppress: true,
      },
      sniper: {
        name: "Scowl Sniper",
        hp: 16,
        speed: 36,
        cash: 12,
        armor: 0,
        leak: 2,
        radius: 12,
        scale: 1,
        vehicle: false,
        sniper: true,
        intro: ["Scowl Sniper", "He stands in the open and pins the nearest gun for a moment. Drop him before he settles."],
      },
      sapper: {
        name: "Field Sapper",
        hp: 18,
        speed: 38,
        cash: 11,
        armor: 0,
        leak: 1,
        radius: 12,
        scale: 1,
        vehicle: false,
        sapper: true,
        intro: ["Field Sapper", "He welds plate coats and vehicles back together. Kill him, then the armor."],
      },
      smoke: {
        name: "Smoke Bearer",
        hp: 14,
        speed: 42,
        cash: 11,
        armor: 0,
        leak: 1,
        radius: 12,
        scale: 1,
        vehicle: false,
        smoke: true,
        intro: ["Smoke Bearer", "His canister hides the soldiers beside him. A recon upgrade sees through the cloud."],
      },
      stick: {
        name: "Stick Trooper",
        hp: 12,
        speed: 50,
        cash: 9,
        armor: 0,
        leak: 2,
        radius: 11,
        scale: 0.95,
        vehicle: false,
        drop: 0.72,
        dropTime: 1.05,
      },
      vex: {
        name: "Captain Vex",
        hp: 260,
        speed: 24,
        cash: 70,
        armor: 0.08,
        leak: 6,
        radius: 16,
        scale: 1.3,
        vehicle: false,
        boss: true,
        shield: true,
        shieldHp: 80,
        calls: 6,
        callEvery: 3.4,
      },
      ram: {
        name: "The Ram",
        hp: 560,
        speed: 16,
        cash: 100,
        armor: 0.3,
        leak: 8,
        radius: 30,
        scale: 1.2,
        vehicle: true,
        boss: true,
        plates: 140,
      },
      blimp: {
        name: "Grey Blimp",
        hp: 400,
        speed: 26,
        cash: 110,
        armor: 0,
        leak: 8,
        radius: 30,
        scale: 1.3,
        vehicle: false,
        air: true,
        boss: true,
        drops: 4,
        dropEvery: 5,
      },
      warden: {
        name: "The Warden",
        hp: 240,
        speed: 30,
        cash: 70,
        armor: 0.15,
        leak: 6,
        radius: 20,
        scale: 1.15,
        vehicle: true,
        boss: true,
        cab: true,
      },
      siege: {
        name: "Siege Tank",
        hp: 440,
        speed: 16,
        cash: 100,
        armor: 0.28,
        leak: 8,
        radius: 26,
        scale: 1.2,
        vehicle: true,
        boss: true,
        plates: 110,
        siege: true,
      },
      ironclad: {
        name: "The Ironclad",
        hp: 820,
        speed: 13,
        cash: 220,
        armor: 0.42,
        leak: 10,
        radius: 30,
        scale: 1.45,
        vehicle: true,
        boss: true,
        ironclad: true,
      },
      voss: {
        name: "Legate Voss",
        hp: 480,
        speed: 22,
        cash: 160,
        armor: 0.18,
        leak: 8,
        radius: 18,
        scale: 1.2,
        vehicle: true,
        boss: true,
        calls: 7,
        callEvery: 4.4,
        voss: true,
      },
    },

    // Thirty rounds. Early files are slow and spaced. Each new trick
    // gets a round of its own, then one more, before it mixes in.
    // hp and speed on a group are a one-wave pace, not a new enemy.
    waves: [
      {
        name: "First File",
        hint: "Four green recruits, walking slow. One Trooper on the glowing mark is enough.",
        reward: 50,
        groups: [{ type: "grunt", count: 4, interval: 4.2, hp: 4, speed: 20 }],
      },
      {
        name: "Still Walking",
        hint: "Five more, a little quicker. The same rifle still has time.",
        reward: 55,
        groups: [{ type: "grunt", count: 5, interval: 2.6, hp: 5, speed: 24 }],
      },
      {
        name: "Longer File",
        hint: "Five recruits, still with room between them. The same rifle keeps up.",
        reward: 60,
        groups: [{ type: "grunt", count: 5, interval: 2.05, hp: 5, speed: 24 }],
      },
      {
        name: "Picking Up",
        hint: "Six of them, a step quicker. Two rifles make this boring, in a good way.",
        reward: 65,
        groups: [{ type: "grunt", count: 6, interval: 1.95, hp: 6, speed: 26 }],
      },
      {
        name: "Grunt Line",
        hint: "A short file of grunts, still spaced out. One rifle on the mark can finish it. Two lanes want two rifles.",
        reward: 75,
        groups: [{ type: "grunt", count: 5, interval: 2.1, hp: 6, speed: 28 }],
      },
      {
        name: "Scouts",
        hint: "Scouts are new, and quicker. A few of them, nothing else. A second rifle or a Gatling helps.",
        reward: 85,
        groups: [{ type: "scout", count: 5, interval: 1.2, speed: 70 }],
      },
      {
        name: "Scout File",
        hint: "More scouts, at full jog, with a few grunts behind them.",
        reward: 95,
        groups: [
          { type: "scout", count: 7, interval: 0.85 },
          { type: "grunt", count: 4, interval: 1.05 },
        ],
      },
      {
        name: "Armor",
        hint: "Heavies are new. Rifles tickle the coats. A Longshot or a shell punches through.",
        reward: 110,
        groups: [
          { type: "heavy", count: 3, interval: 1.9 },
          { type: "grunt", count: 4, interval: 1.1 },
        ],
      },
      {
        name: "Heavy Company",
        hint: "Heavies again, with scouts running past them. Deal with the armor, then the jog.",
        reward: 120,
        groups: [
          { type: "heavy", count: 4, interval: 1.35 },
          { type: "scout", count: 5, interval: 0.8 },
        ],
      },
      {
        name: "Command Half-Track",
        hint: "The Warden's cab shrugs off rifles. Crack it, and the engine is bare.",
        reward: 200,
        boss: true,
        groups: [
          { type: "grunt", count: 4, interval: 0.9 },
          { type: "warden", count: 1, interval: 0.4 },
          { type: "heavy", count: 2, interval: 1.2 },
        ],
      },
      {
        name: "Shields",
        hint: "Riot shields are new. Rifle fire from the front hits the shield. A shell goes around it.",
        reward: 140,
        groups: [
          { type: "riot", count: 4, interval: 1.25 },
          { type: "grunt", count: 4, interval: 1.0 },
        ],
      },
      {
        name: "Shield Wall",
        hint: "More shields, and the scouts you already know slipping past.",
        reward: 150,
        groups: [
          { type: "riot", count: 6, interval: 0.95 },
          { type: "scout", count: 4, interval: 0.7 },
        ],
      },
      {
        name: "Bikes",
        hint: "Moto Scouts are new and fast. A Gatling on a corner catches the sprint.",
        reward: 160,
        groups: [{ type: "moto", count: 5, interval: 0.95 }],
      },
      {
        name: "Outriders",
        hint: "Outriders are faster still. You met the bikes last round. These are the ones that blur.",
        reward: 170,
        groups: [
          { type: "moto", count: 4, interval: 0.7 },
          { type: "outrider", count: 3, interval: 0.85 },
          { type: "grunt", count: 4, interval: 0.8 },
        ],
      },
      {
        name: "Sneaks",
        hint: "Sneaks are faint until a Longshot is watching. This round is only them.",
        reward: 180,
        groups: [{ type: "sneak", count: 5, interval: 1.15 }],
      },
      {
        name: "More Shadows",
        hint: "Sneaks again, with scouts you can see. The rifle finds the scouts. The Longshot finds the rest.",
        reward: 190,
        groups: [
          { type: "sneak", count: 6, interval: 0.8 },
          { type: "scout", count: 4, interval: 0.65 },
        ],
      },
      {
        name: "Infiltrators",
        hint: "Infiltrators stay hidden. A Longshot is not enough. An Engineer or a recon upgrade sees them.",
        reward: 200,
        groups: [
          { type: "camo", count: 4, interval: 1.15 },
          { type: "grunt", count: 4, interval: 0.9 },
        ],
      },
      {
        name: "Marksmen",
        hint: "Grey Marksmen hide like infiltrators, and they pin a gun until someone spots them.",
        reward: 210,
        groups: [
          { type: "marksman", count: 3, interval: 1.2 },
          { type: "camo", count: 3, interval: 0.9 },
          { type: "grunt", count: 4, interval: 0.75 },
        ],
      },
      {
        name: "Scowl Snipers",
        hint: "Scowl Snipers are new. They stand in the open and pin a nearby gun. The jeeps still need a cannon.",
        reward: 230,
        groups: [
          { type: "sniper", count: 2, interval: 1.6 },
          { type: "jeep", count: 2, interval: 2.2 },
          { type: "grunt", count: 4, interval: 0.75 },
          { type: "heavy", count: 1, interval: 1.4 },
        ],
      },
      {
        name: "Siege Tank",
        hint: "The Siege Tank shells your line while its plates hold. Explosives crack the gun.",
        reward: 340,
        boss: true,
        groups: [
          { type: "heavy", count: 2, interval: 1.0 },
          { type: "jeep", count: 1, interval: 1.4 },
          { type: "siege", count: 1, interval: 0.5 },
        ],
      },
      {
        name: "Plate Coats",
        hint: "Plate coats are new. Rifles plink. An armor-piercing upgrade or a shell gets through.",
        reward: 250,
        groups: [
          { type: "plate", count: 4, interval: 1.15 },
          { type: "grunt", count: 5, interval: 0.7 },
        ],
      },
      {
        name: "Field Sappers",
        hint: "Field Sappers are new. They weld plate coats back together. Kill the sapper, then the coat.",
        reward: 265,
        groups: [
          { type: "plate", count: 4, interval: 1.05 },
          { type: "sapper", count: 2, interval: 1.2 },
          { type: "scout", count: 4, interval: 0.55 },
        ],
      },
      {
        name: "Gnats",
        hint: "Gnat Copters are new, and rifles cannot touch them. A Sky Guard or a Chopper can.",
        reward: 280,
        groups: [
          { type: "gnat", count: 3, interval: 1.3 },
          { type: "grunt", count: 5, interval: 0.75 },
        ],
      },
      {
        name: "More Gnats",
        hint: "Gnats again, over a few heavies. One sky gun, one ground gun.",
        reward: 295,
        groups: [
          { type: "gnat", count: 5, interval: 0.85 },
          { type: "heavy", count: 2, interval: 1.1 },
          { type: "grunt", count: 4, interval: 0.6 },
        ],
      },
      {
        name: "Paratroopers",
        hint: "Paratroopers are new. They drop onto the middle of the lane. A gun on the first bend never sees them.",
        reward: 310,
        groups: [
          { type: "para", count: 4, interval: 1.15 },
          { type: "grunt", count: 4, interval: 0.7 },
        ],
      },
      {
        name: "Smoke",
        hint: "Smoke Bearers are new. The cloud hides whoever stands in it. The chutes from last round still drop late.",
        reward: 325,
        groups: [
          { type: "smoke", count: 2, interval: 1.5 },
          { type: "stick", count: 2, interval: 1.1 },
          { type: "para", count: 2, interval: 1.0 },
          { type: "grunt", count: 4, interval: 0.55 },
        ],
      },
      {
        name: "Corps Medics",
        hint: "Corps Medics are new. They patch whoever stands near them. Drop the medic first.",
        reward: 340,
        groups: [
          { type: "medic", count: 3, interval: 1.0 },
          { type: "heavy", count: 3, interval: 1.0 },
          { type: "grunt", count: 5, interval: 0.55 },
        ],
      },
      {
        name: "Brutes",
        hint: "Brutes are new, thicker armor than a heavy. Keep the armor-piercing guns hot.",
        reward: 360,
        groups: [
          { type: "brute", count: 4, interval: 1.05 },
          { type: "riot", count: 3, interval: 0.8 },
          { type: "grunt", count: 6, interval: 0.45 },
        ],
      },
      {
        name: "The Press",
        hint: "Half-tracks, bulwarks, and a sprint of dash scouts. Everything you have practiced, at once.",
        reward: 400,
        groups: [
          { type: "dash", count: 5, interval: 0.42 },
          { type: "bulwark", count: 2, interval: 1.0 },
          { type: "halftrack", count: 2, interval: 1.4 },
          { type: "gnat", count: 2, interval: 0.75 },
          { type: "camo", count: 2, interval: 0.7 },
          { type: "sniper", count: 1, interval: 1.1 },
        ],
      },
      {
        name: "The Ironclad",
        hint: "The Ironclad is a land fortress. Crack the shell. Then the gates open, and the core is soft.",
        reward: 640,
        boss: true,
        groups: [
          { type: "gnat", count: 2, interval: 0.9 },
          { type: "heavy", count: 2, interval: 1.1 },
          { type: "ironclad", count: 1, interval: 0.4 },
        ],
      },
    ],
  };

  const B = root.BOTG_BALANCE;

  B.towerOrder = ["trooper", "longshot", "gatling", "flame", "mortar", "doc", "tread", "engineer", "mines", "tent", "sky", "chopper", "radio", "gunner"];

  // Chevron count drives the era. Branch tier only tints a detail.
  B.eraFor = function (chevrons) {
    const n = chevrons || 0;
    if (n >= 5) return "next";
    if (n >= 3) return "now";
    if (n >= 1) return "nam";
    return "ww2";
  };
  B.eraLabel = { ww2: "WW2", nam: "JUNGLE ERA", now: "MODERN ERA", next: "FUTURE ERA" };
  B.eraToward = function (chevrons) {
    const order = ["ww2", "nam", "now", "next"];
    const i = order.indexOf(B.eraFor(chevrons));
    return i >= 0 && i < order.length - 1 ? order[i + 1] : null;
  };

  // Branch art follows the deepest path, not the chevron total.
  // Tier 1 stays 1944, 2 is Korea/Vietnam, 3 is modern desert, 4 is future.
  B.branchEraLabel = { ww2: "1944", nam: "KOREA / VIETNAM", now: "MODERN DESERT", next: "FUTURE" };
  B.branchKits = {
    trooper: {
      ids: ["marksman", "fireteam", "grenadier"],
      codes: { marksman: "m", fireteam: "f", grenadier: "g" },
      pips: { marksman: "#e6c15a", fireteam: "#7ec8ff", grenadier: "#e07a4a" },
    },
    longshot: {
      ids: ["deadeye", "spotter", "antimateriel"],
      codes: { deadeye: "d", spotter: "s", antimateriel: "a" },
      pips: { deadeye: "#e6c15a", spotter: "#7ec8ff", antimateriel: "#c5ced6" },
    },
    gatling: {
      ids: ["belt", "suppress", "tracer"],
      codes: { belt: "b", suppress: "p", tracer: "r" },
      pips: { belt: "#e6c15a", suppress: "#d64545", tracer: "#3ec8e6" },
    },
    flame: {
      ids: ["heat", "cone", "tar"],
      codes: { heat: "h", cone: "n", tar: "t" },
      pips: { heat: "#e6c15a", cone: "#d64545", tar: "#3ec8e6" },
    },
    mortar: {
      ids: ["heavy", "battery", "smoke"],
      codes: { heavy: "h", battery: "b", smoke: "s" },
      pips: { heavy: "#e6c15a", battery: "#d64545", smoke: "#3ec8e6" },
    },
    doc: {
      ids: ["ward", "tempo", "reach"],
      codes: { ward: "w", tempo: "t", reach: "r" },
      pips: { ward: "#e6c15a", tempo: "#d64545", reach: "#3ec8e6" },
    },
    tread: {
      ids: ["bore", "patrol", "coax"],
      codes: { bore: "b", patrol: "p", coax: "c" },
      pips: { bore: "#e6c15a", patrol: "#d64545", coax: "#3ec8e6" },
    },
    engineer: {
      ids: ["fort", "quarter", "radar"],
      codes: { fort: "f", quarter: "q", radar: "r" },
      pips: { fort: "#e6c15a", quarter: "#d64545", radar: "#3ec8e6" },
    },
    mines: {
      ids: ["charges", "belt", "bore"],
      codes: { charges: "c", belt: "b", bore: "o" },
      pips: { charges: "#e6c15a", belt: "#d64545", bore: "#3ec8e6" },
    },
    tent: {
      ids: ["aid", "canteen", "dressing"],
      codes: { aid: "a", canteen: "k", dressing: "d" },
      pips: { aid: "#e6c15a", canteen: "#d64545", dressing: "#3ec8e6" },
    },
    sky: {
      ids: ["flak", "missile", "dual"],
      codes: { flak: "f", missile: "m", dual: "u" },
      pips: { flak: "#e6c15a", missile: "#d64545", dual: "#3ec8e6" },
    },
    chopper: {
      ids: ["gunship", "strike", "recon"],
      codes: { gunship: "g", strike: "s", recon: "r" },
      pips: { gunship: "#e6c15a", strike: "#d64545", recon: "#3ec8e6" },
    },
    radio: {
      ids: ["strike", "net", "relay"],
      codes: { strike: "s", net: "n", relay: "r" },
      pips: { strike: "#e6c15a", net: "#d64545", relay: "#3ec8e6" },
    },
    gunner: {
      ids: ["twin", "incendiary", "exo"],
      codes: { twin: "t", incendiary: "i", exo: "e" },
      pips: { twin: "#e6c15a", incendiary: "#d64545", exo: "#3ec8e6" },
    },
  };
  B.branchLook = function (type, ranks, last) {
    const kit = B.branchKits[type];
    if (!kit) return null;
    const eraOf = ["ww2", "ww2", "nam", "now", "next"];
    let best = 0;
    let winners = [];
    kit.ids.forEach(function (id) {
      const r = (ranks && ranks[id]) || 0;
      if (r > best) {
        best = r;
        winners = [id];
      } else if (r === best && r > 0) winners.push(id);
    });
    if (!best) return { file: type + "-base", era: "ww2", branch: "", tier: 0 };
    let pick = winners[0];
    if (winners.length > 1 && last && winners.indexOf(last) >= 0) pick = last;
    const tier = Math.max(0, Math.min(4, (ranks && ranks[pick]) || 0));
    return {
      file: type + "-" + kit.codes[pick] + tier,
      era: eraOf[tier] || "ww2",
      branch: pick,
      tier: tier,
    };
  };
  B.branchPlate = function (type, pathId, tier) {
    const kit = B.branchKits[type];
    const code = kit && kit.codes[pathId];
    const n = Math.max(0, Math.min(4, tier || 0));
    if (!code || n < 1) return type + "-base";
    return type + "-" + code + n;
  };
  B.trooperEraLabel = B.branchEraLabel;
  B.trooperLook = function (ranks, last) { return B.branchLook("trooper", ranks, last); };
  B.trooperPlate = function (pathId, tier) { return B.branchPlate("trooper", pathId, tier); };

  B.statsFor = function statsFor(type, rank) {
    const def = B.towers[type];
    const stats = Object.assign({ name: def.name }, def.base);
    const r = Math.max(0, Math.min(rank, def.upgrades.length));
    for (let i = 0; i < r; i++) Object.assign(stats, def.upgrades[i].set);
    stats.rankName = r === 0 ? def.name : def.upgrades[r - 1].name;
    stats.blurb = r === 0 ? def.blurb : def.upgrades[r - 1].blurb;
    return stats;
  };

  B.buildPath = function buildPath(points) {
    const segs = [];
    let total = 0;
    for (let i = 1; i < points.length; i++) {
      const a = { x: points[i - 1][0], y: points[i - 1][1] };
      const b = { x: points[i][0], y: points[i][1] };
      const len = Math.hypot(b.x - a.x, b.y - a.y) || 0.0001;
      segs.push({ a, b, len, start: total });
      total += len;
    }
    return { segs, total };
  };

  B.maps = {
    maple: B.map,
    cactus: {
      id: "cactus",
      name: "Desert Outpost",
      theme: "desert",
      blurb: "A dusty street between the houses. The lane doubles back.",
      tier: "Regular",
      requires: "maple",
      path: [
        [-28, 148],
        [318, 148],
        [318, 246],
        [64, 246],
        [64, 344],
        [336, 344],
        [336, 442],
        [420, 442],
      ],
      pathClearance: 26,
      towerGap: 40,
      hint: { x: 176, y: 196 },
      sign: { x: 270, y: 500, label: "Outpost" },
      blocks: [
        { kind: "horizon_town_strip", x: 0, y: 48, w: 400, h: 8 },
        { kind: "market_stall", x: 0, y: 57, w: 96, h: 57 },
        { kind: "burned_car", x: 100, y: 65, w: 66, h: 33 },
        { kind: "hesco_row", x: 217, y: 57, w: 97, h: 35 },
        { kind: "house_and_stall", x: 317, y: 52, w: 83, h: 71 },
        { kind: "house_right", x: 348, y: 228, w: 52, h: 74 },
        { kind: "wall_stub", x: 0, y: 357, w: 14, h: 35 },
        { kind: "house_bottom_left", x: 0, y: 400, w: 114, h: 114 },
        { kind: "hesco_and_barrels", x: 65, y: 448, w: 106, h: 84 },
        { kind: "sandbags", x: 26, y: 504, w: 53, h: 45 },
      ],
    },
    frost: {
      id: "frost",
      name: "Ardennes Woods",
      theme: "snow",
      blurb: "Two snowy lanes that meet at the village gate.",
      tier: "Veteran",
      requires: "cactus",
      hardRelief: { hp: 0.7, speed: 0.84, lives: 12, cash: 55 },
      path: [
        [-28, 110],
        [300, 110],
        [300, 190],
        [50, 190],
        [50, 250],
        [340, 250],
        [340, 500],
        [430, 500],
      ],
      paths: [
        [
          [-28, 110],
          [300, 110],
          [300, 190],
          [50, 190],
          [50, 250],
          [340, 250],
          [340, 500],
          [430, 500],
        ],
        [
          [-28, 330],
          [220, 330],
          [220, 410],
          [40, 410],
          [40, 490],
          [300, 490],
          [300, 410],
          [340, 410],
          [340, 500],
          [430, 500],
        ],
      ],
      pathClearance: 24,
      towerGap: 40,
      hint: { x: 176, y: 220 },
      sign: { x: 180, y: 536, label: "Ardennes" },
      blocks: [
        { kind: "horizon_village_strip", x: 0, y: 48, w: 400, h: 26 },
        { kind: "sandbags", x: 200, y: 74, w: 53, h: 18 },
        { kind: "fence", x: 343, y: 83, w: 57, h: 35 },
        { kind: "rock", x: 48, y: 135, w: 31, h: 23 },
        { kind: "rock", x: 348, y: 130, w: 52, h: 32 },
        { kind: "pillbox_tank_trap", x: 343, y: 174, w: 49, h: 49 },
        { kind: "pine", x: 0, y: 157, w: 18, h: 44 },
        { kind: "log_foxhole", x: 0, y: 278, w: 62, h: 45 },
        { kind: "rock", x: 78, y: 278, w: 23, h: 23 },
        { kind: "hedgehog_ball", x: 139, y: 274, w: 36, h: 27 },
        { kind: "frozen_pond", x: 240, y: 283, w: 61, h: 44 },
        { kind: "pine_cluster", x: 378, y: 287, w: 22, h: 122 },
        { kind: "rock", x: 261, y: 348, w: 40, h: 18 },
        { kind: "rock", x: 87, y: 358, w: 27, h: 17 },
        { kind: "fence", x: 130, y: 448, w: 58, h: 31 },
        { kind: "rock_tank_trap", x: 200, y: 430, w: 53, h: 32 },
        { kind: "tank_trap_pile", x: 30, y: 517, w: 71, h: 41 },
        { kind: "hedgehog", x: 126, y: 526, w: 27, h: 23 },
        { kind: "rock", x: 217, y: 526, w: 45, h: 40 },
        { kind: "rock", x: 309, y: 530, w: 49, h: 40 },
        { kind: "pine", x: 0, y: 504, w: 18, h: 62 },
      ],
    },
    atoll: {
      id: "atoll",
      name: "Lagoon Landing",
      theme: "isle",
      blurb: "A palm beach and a lagoon. The water eats the best spots.",
      tier: "Veteran",
      requires: "frost",
      hardRelief: { hp: 0.9, speed: 0.96, lives: 6, cash: 30 },
      path: [
        [-28, 150],
        [300, 150],
        [300, 250],
        [70, 250],
        [70, 360],
        [320, 360],
        [320, 470],
        [420, 470],
      ],
      pathClearance: 26,
      towerGap: 40,
      hint: { x: 160, y: 200 },
      sign: { x: 70, y: 520, label: "Lagoon" },
      blocks: [
        { kind: "sea", x: 0, y: 48, w: 400, h: 70 },
        { kind: "lagoon", x: 130, y: 270, w: 130, h: 70 },
        { kind: "reef", x: 0, y: 400, w: 40, h: 80 },
      ],
    },
    ridge: {
      id: "ridge",
      name: "The Switchback",
      theme: "stone",
      blurb: "A mountain road that folds back on itself. Rocks fill the corners.",
      tier: "Elite",
      requires: "atoll",
      hardRelief: { hp: 1.18, speed: 1.03, lives: 0, cash: 0 },
      path: [
        [-28, 108],
        [330, 108],
        [330, 178],
        [70, 178],
        [70, 248],
        [330, 248],
        [330, 318],
        [70, 318],
        [70, 388],
        [330, 388],
        [330, 468],
        [420, 468],
      ],
      pathClearance: 24,
      towerGap: 40,
      hint: { x: 180, y: 142 },
      sign: { x: 200, y: 520, label: "Pass" },
      blocks: [
        { kind: "cliff", x: 0, y: 48, w: 400, h: 36 },
        { kind: "rock", x: 250, y: 128, w: 50, h: 36 },
        { kind: "rock", x: 90, y: 198, w: 50, h: 36 },
        { kind: "rock", x: 250, y: 268, w: 50, h: 36 },
        { kind: "rock", x: 90, y: 338, w: 50, h: 36 },
        { kind: "rock", x: 250, y: 408, w: 50, h: 40 },
      ],
    },
    quarter: {
      id: "quarter",
      name: "Broken Quarter",
      theme: "snow",
      blurb: "Two ruined streets in the snow. Cover both or one lane walks through.",
      tier: "Elite",
      requires: "ridge",
      hardRelief: { hp: 0.5, speed: 0.8, lives: 8, cash: 0 },
      path: [
        [-28, 120],
        [300, 120],
        [300, 230],
        [80, 230],
        [80, 490],
        [420, 490],
      ],
      paths: [
        [
          [-28, 120],
          [300, 120],
          [300, 230],
          [80, 230],
          [80, 490],
          [420, 490],
        ],
        [
          [-28, 350],
          [200, 350],
          [200, 420],
          [340, 420],
          [340, 490],
          [420, 490],
        ],
      ],
      pathClearance: 24,
      towerGap: 40,
      hint: { x: 160, y: 175 },
      sign: { x: 250, y: 524, label: "Quarter" },
      blocks: [
        { kind: "ruin", x: 0, y: 48, w: 90, h: 50 },
        { kind: "ruin", x: 330, y: 48, w: 70, h: 55 },
        { kind: "ruin", x: 140, y: 250, w: 80, h: 70 },
        { kind: "rubble", x: 0, y: 460, w: 50, h: 70 },
      ],
    },
    basin: {
      id: "basin",
      name: "Canal Ward",
      theme: "city",
      blurb: "A modern ward split by a canal. Two lanes, and the water is closed.",
      tier: "Campaign",
      requires: "quarter",
      hardRelief: { hp: 0.7, speed: 0.85, lives: 16, cash: 30 },
      path: [
        [-28, 120],
        [140, 120],
        [140, 220],
        [60, 220],
        [60, 340],
        [140, 340],
        [140, 440],
        [200, 440],
        [200, 510],
        [420, 510],
      ],
      paths: [
        [
          [-28, 120],
          [140, 120],
          [140, 220],
          [60, 220],
          [60, 340],
          [140, 340],
          [140, 440],
          [200, 440],
          [200, 510],
          [420, 510],
        ],
        [
          [428, 140],
          [280, 140],
          [280, 240],
          [340, 240],
          [340, 340],
          [280, 340],
          [280, 440],
          [200, 440],
          [200, 510],
          [420, 510],
        ],
      ],
      pathClearance: 22,
      towerGap: 40,
      hint: { x: 40, y: 190 },
      sign: { x: 200, y: 530, label: "Ward" },
      blocks: [
        { kind: "canal", x: 165, y: 100, w: 70, h: 310 },
        { kind: "block", x: 0, y: 48, w: 400, h: 40 },
      ],
    },
    pass: {
      id: "pass",
      name: "White Pass",
      theme: "peak",
      blurb: "Two mountain roads that meet at the saddle. Cover both, or one file walks through.",
      tier: "Lieutenant",
      requires: "basin",
      rankGate: "lieutenant",
      hardRelief: { hp: 0.72, speed: 0.86, lives: 10, cash: 40 },
      path: [
        [-24, 96],
        [330, 96],
        [330, 188],
        [64, 188],
        [64, 292],
        [210, 292],
        [210, 470],
        [424, 470],
      ],
      paths: [
        [
          [-24, 96],
          [330, 96],
          [330, 188],
          [64, 188],
          [64, 292],
          [210, 292],
          [210, 470],
          [424, 470],
        ],
        [
          [-24, 250],
          [150, 250],
          [150, 360],
          [300, 360],
          [300, 470],
          [424, 470],
        ],
      ],
      pathClearance: 24,
      towerGap: 40,
      hint: { x: 120, y: 150 },
      sign: { x: 250, y: 520, label: "Pass" },
      blocks: [
        { kind: "pine", x: 0, y: 48, w: 70, h: 40 },
        { kind: "rock", x: 340, y: 210, w: 60, h: 50 },
        { kind: "hut", x: 0, y: 400, w: 70, h: 55 },
      ],
    },
    ford: {
      id: "ford",
      name: "Red Ford",
      theme: "river",
      blurb: "One road, and it has to cross the bridge. The river is closed.",
      tier: "Captain",
      requires: "pass",
      rankGate: "captain",
      hardRelief: { hp: 0.82, speed: 0.9, lives: 6, cash: 20 },
      path: [
        [-24, 120],
        [310, 120],
        [310, 210],
        [70, 210],
        [70, 300],
        [200, 300],
        [200, 390],
        [330, 390],
        [330, 500],
        [424, 500],
      ],
      pathClearance: 22,
      towerGap: 40,
      hint: { x: 150, y: 165 },
      sign: { x: 250, y: 530, label: "Ford" },
      blocks: [
        { kind: "water", x: 0, y: 312, w: 176, h: 70 },
        { kind: "water", x: 224, y: 312, w: 176, h: 70 },
        { kind: "reeds", x: 0, y: 48, w: 90, h: 40 },
      ],
    },
  };

  B.mapOrder = ["maple", "cactus", "frost", "atoll", "ridge", "quarter", "basin", "pass", "ford"];

  B.setMap = function setMap(id) {
    const next = B.maps[id] || B.maps.maple;
    B.map = next;
    B.meta.mapName = next.name;
    const lines = next.paths && next.paths.length ? next.paths : [next.path];
    B.routes = lines.map(function (pts) { return B.buildPath(pts); });
    B.route = B.routes[0];
    return next;
  };

  B.routeFor = function routeFor(lane) {
    if (B.routes && B.routes[lane || 0]) return B.routes[lane || 0];
    return B.route;
  };

  B.difficulties = {
    easy: { id: "easy", name: "Easy", cost: 0.8, cash: 240, lives: 40, cashDrop: 0.88, reward: 0.9, blurb: "Cheaper kits and more lives." },
    medium: { id: "medium", name: "Medium", cost: 1, cash: 220, lives: 27, cashDrop: 0.94, reward: 0.96, blurb: "The regular fight." },
    hard: { id: "hard", name: "Hard", cost: 1.35, cash: 180, lives: 16, cashDrop: 1, reward: 1, blurb: "Pricier kits and fewer lives." },
  };
  B.costMul = 1;
  B.kits = [
    { id: "field", name: "Olive drab", cost: 0, blurb: "The kit every recruit is issued." },
    { id: "parade", name: "Khaki flash", cost: 15, blurb: "A khaki cloth and a brass belt." },
    { id: "night", name: "Night drill", cost: 25, blurb: "Darker cloth for the late rounds." },
    { id: "sand", name: "Desert tan", cost: 30, blurb: "Tan cloth for the dry maps." },
    { id: "dress", name: "Dress blue", cost: 40, blurb: "Blue jackets for the review." },
    { id: "moss", name: "Moss's scarf", cost: 0, campaign: "m5", blurb: "A brass whistle and a greener scarf. From the beach." },
    { id: "kip", name: "Kip's cans", cost: 0, campaign: "m10", blurb: "A headset that only receives good news." },
    { id: "legend", name: "Shore legend", cost: 0, campaign: "m15", blurb: "The jacket they issue when Voss stops talking." },
  ];

  B.medalPay = { easy: 12, medium: 20, hard: 32 };

  B.ranks = [
    { id: "recruit", name: "Recruit", xp: 0, towers: ["trooper", "gatling", "longshot"] },
    { id: "private", name: "Private", xp: 200, towers: ["mortar"], perk: { cash: 10 } },
    { id: "corporal", name: "Corporal", xp: 480, towers: ["engineer", "flame", "doc"], perk: { refund: 0.75 } },
    { id: "sergeant", name: "Sergeant", xp: 900, towers: ["sky", "tread", "mines"], skin: "night" },
    { id: "lieutenant", name: "Lieutenant", xp: 1400, towers: ["tent", "chopper", "radio"], perk: { lives: 1 } },
    { id: "captain", name: "Captain", xp: 2200, towers: ["gunner"], perk: { cash: 20, lives: 1 }, skin: "dress" },
  ];

  // Thresholds from before the early-unlock pass. Old saves keep these towers.
  B.legacyRanks = [
    { xp: 0, towers: ["trooper", "gatling"] },
    { xp: 80, towers: ["mortar"] },
    { xp: 220, towers: ["longshot", "engineer"] },
    { xp: 480, towers: ["flame", "sky"] },
    { xp: 900, towers: ["tread", "tent", "chopper"] },
    { xp: 1500, towers: ["gunner"] },
  ];

  B.challenges = [
    { id: "normal", name: "Normal" },
    { id: "snipers", name: "Snipers" },
    { id: "double", name: "2x HP" },
    { id: "noleak", name: "No leak" },
  ];

  B.achievements = [
    { id: "first-win", name: "First landing", blurb: "Win any battleground.", xp: 20 },
    { id: "hard-win", name: "Hard ground", blurb: "Win a map on Hard.", xp: 30 },
    { id: "clean", name: "Quiet gate", blurb: "Win without a single leak.", xp: 25 },
    { id: "no-gatling", name: "Leave the hose", blurb: "Win without placing a Gatling.", xp: 25 },
    { id: "rifles", name: "Rifle line", blurb: "Win a map using only Troopers.", xp: 40 },
    { id: "three-stars", name: "Full set", blurb: "Win one map on Easy, Medium, and Hard.", xp: 30 },
    { id: "boss-down", name: "Boss breaker", blurb: "Take down any boss.", xp: 15 },
    { id: "warden-down", name: "Cab crack", blurb: "Take down the Warden.", xp: 20 },
    { id: "siege-down", name: "Gun silenced", blurb: "Take down the Siege Tank.", xp: 20 },
    { id: "ironclad-down", name: "Fortress falls", blurb: "Take down the Ironclad.", xp: 30 },
    { id: "endless-50", name: "Round 50", blurb: "Clear round 50 on any map.", xp: 40 },
    { id: "pass-win", name: "Over the saddle", blurb: "Win White Pass.", xp: 25 },
    { id: "ford-win", name: "Hold the bridge", blurb: "Win Red Ford.", xp: 25 },
    { id: "all-maps", name: "Every road", blurb: "Win every battleground once.", xp: 40 },
    { id: "streak", name: "Three mornings", blurb: "Finish three daily orders in a row.", xp: 20 },
  ];

  B.rankFor = function rankFor(xp) {
    let cur = B.ranks[0];
    const n = xp || 0;
    B.ranks.forEach(function (r) { if (n >= r.xp) cur = r; });
    return cur;
  };

  B.towerUnlocked = function towerUnlocked(type, xp) {
    const n = xp || 0;
    for (let i = 0; i < B.ranks.length; i++) {
      const r = B.ranks[i];
      if (n >= r.xp && r.towers.indexOf(type) >= 0) return true;
    }
    return false;
  };

  B.perkFor = function perkFor(xp) {
    let perk = null;
    const n = xp || 0;
    B.ranks.forEach(function (r) { if (n >= r.xp && r.perk) perk = r.perk; });
    return perk;
  };

  B.dollars = function dollars(n) {
    return Math.round(Number(n) || 0) * (B.meta.cashScale || 1);
  };

  B.moneyText = function moneyText(n, compact) {
    n = Math.round(Number(n) || 0);
    const sign = n < 0 ? "-" : "";
    const v = Math.abs(n);
    function trim1(x) {
      return (Math.round(x * 10) / 10).toFixed(1).replace(/\.0$/, "");
    }
    if (v >= 1000000 && (compact || v >= 1000000)) {
      const m = v / 1000000;
      const s = m >= 10 ? String(Math.round(m)) : trim1(m);
      return sign + "$" + s + "m";
    }
    if (compact ? v >= 1000 : v >= 100000) {
      const k = v / 1000;
      const s = k >= 100 ? String(Math.round(k)) : trim1(k);
      return sign + "$" + s + "k";
    }
    return sign + "$" + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  B.pay = function pay(n) {
    return B.dollars(Math.max(5, Math.round(Number(n) * (B.costMul || 1))));
  };

  // Same orders for every phone whose local date matches. No server.
  B.dailyFor = function dailyFor(dateStr) {
    let h = 2166136261;
    const s = String(dateStr || "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    h >>>= 0;
    const maps = B.mapOrder || ["maple"];
    const map = maps[h % maps.length];
    const diffs = ["medium", "medium", "easy", "medium", "hard"];
    const diff = diffs[(h >>> 4) % diffs.length];
    const mods = [
      { id: "nogatling", name: "No Gatling", blurb: "The hose stays in the rack.", ban: ["gatling"] },
      { id: "swift", name: "Swift march", blurb: "The file moves a little quicker.", speed: 1.1 },
      { id: "thin", name: "Thin purse", blurb: "You start with less cash.", cashMul: 0.75 },
      { id: "nosky", name: "Ground crew", blurb: "No Sky Guard and no Chopper.", ban: ["sky", "chopper"] },
      { id: "rifles", name: "Rifles", blurb: "Troopers and Longshots only.", towers: ["trooper", "longshot"] },
    ];
    const mod = mods[(h >>> 8) % mods.length];
    return { date: s, map: map, diff: diff, mod: mod };
  };

  B.setMap("maple");

  B.pointAt = function pointAt(dist, lane) {
    const route = B.routeFor(lane);
    const d = Math.max(0, Math.min(route.total, dist));
    for (let i = 0; i < route.segs.length; i++) {
      const s = route.segs[i];
      if (d <= s.start + s.len || i === route.segs.length - 1) {
        const t = Math.max(0, Math.min(1, (d - s.start) / s.len));
        return {
          x: s.a.x + (s.b.x - s.a.x) * t,
          y: s.a.y + (s.b.y - s.a.y) * t,
          angle: Math.atan2(s.b.y - s.a.y, s.b.x - s.a.x),
        };
      }
    }
    const last = route.segs[route.segs.length - 1];
    return { x: last.b.x, y: last.b.y, angle: 0 };
  };

  function distToSeg(px, py, a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len2 = dx * dx + dy * dy || 1;
    let t = ((px - a.x) * dx + (py - a.y) * dy) / len2;
    t = Math.max(0, Math.min(1, t));
    const x = a.x + dx * t;
    const y = a.y + dy * t;
    return { d: Math.hypot(px - x, py - y), x, y, t };
  }

  B.distToRoute = function distToRoute(x, y) {
    let best = Infinity;
    const routes = B.routes && B.routes.length ? B.routes : [B.route];
    for (let r = 0; r < routes.length; r++) {
      for (const s of routes[r].segs) best = Math.min(best, distToSeg(x, y, s.a, s.b).d);
    }
    return best;
  };

  B.nearestAngle = function nearestAngle(x, y) {
    let best = Infinity;
    let angle = 0;
    const routes = B.routes && B.routes.length ? B.routes : [B.route];
    for (let r = 0; r < routes.length; r++) {
      for (const s of routes[r].segs) {
        const hit = distToSeg(x, y, s.a, s.b);
        if (hit.d < best) {
          best = hit.d;
          angle = Math.atan2(s.b.y - s.a.y, s.b.x - s.a.x);
        }
      }
    }
    return angle;
  };
})(typeof window !== "undefined" ? window : globalThis);
  