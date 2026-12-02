// Story campaign. Fifteen short missions, three acts, local save only.
(function (root) {
  const CAST = {
    moss: "Sgt. Moss",
    kip: "Kip",
    voss: "Legate Voss",
  };

  const ACTS = [
    { id: 1, name: "The Beach", blurb: "They came ashore where we did." },
    { id: 2, name: "Inland", blurb: "Fog, a ward, and a gun that shells back." },
    { id: 3, name: "The Ford", blurb: "A truck, a fortress, and the man on the radio." },
  ];

  const MISSIONS = [
    {
      id: "m1", act: 1, name: "Boots Down", map: "maple", rounds: 12,
      twist: "Hold the beach. The files walk in on their own.",
      clock: 12, cash: 210, lives: 24, livesGoal: 16, star: "longshot",
      goal: "Plant a Longshot.",
      brief: [
        { who: "moss", line: "The Legion parked on our beach. Twelve files. Do not get clever." },
        { who: "kip", line: "I counted twelve. Moss counted twelve. That is the whole plan." },
      ],
      debrief: [
        { who: "moss", line: "The beach is ours. Try not to look surprised." },
        { who: "kip", line: "I already told the radio we meant to do that." },
      ],
      fail: [
        { who: "moss", line: "They walked through. We do it again, and we plant sooner." },
      ],
      xp: 36,
    },
    {
      id: "m2", act: 1, name: "Empty Pockets", map: "maple", rounds: 12,
      twist: "No pay from kills or rounds. Spend the purse you have.",
      noIncome: true, cash: 520, lives: 22, livesGoal: 2, star: "longshot",
      goal: "Put a Longshot in the purse.",
      brief: [
        { who: "kip", line: "Payroll is stuck on a boat. You get one purse. Make it count." },
        { who: "moss", line: "No coins for corpses. I hate this century." },
      ],
      debrief: [
        { who: "kip", line: "See? We can be thrifty. Do not tell the quartermaster." },
      ],
      fail: [
        { who: "moss", line: "The purse ran out before the Legion did. Fewer toys next time." },
      ],
      xp: 40,
    },
    {
      id: "m3", act: 1, name: "Dust Detail", map: "cactus", rounds: 14,
      twist: "Rifles, the Longshot, the mortar, and a medic who does not shoot.",
      towers: ["trooper", "longshot", "mortar", "doc"], cash: 280, lives: 22, livesGoal: 8, star: "trio",
      goal: "Use all three kits.",
      brief: [
        { who: "moss", line: "Desert Outpost. Rifles, a long eye, a tube, and a medic who keeps his hands off the trigger." },
        { who: "kip", line: "I named the tube Margaret. Moss says that is not regulation." },
      ],
      debrief: [
        { who: "moss", line: "Margaret did fine. Do not write that in the log, Kip." },
      ],
      fail: [
        { who: "kip", line: "The dust won. Margaret is sulking." },
      ],
      xp: 40,
    },
    {
      id: "m4", act: 1, name: "Two Trails", map: "frost", rounds: 12,
      twist: "Six guns. Two snowy roads. Cover both.",
      cap: 6, bite: 1.2, cash: 280, lives: 22, livesGoal: 10, star: "full",
      goal: "Plant all six guns.",
      brief: [
        { who: "moss", line: "Ardennes. Two trails, six guns. A gun on one lane is a gift to the other." },
        { who: "kip", line: "I can see both if I stand on the radio. Moss says no." },
      ],
      debrief: [
        { who: "moss", line: "Both trails held. My knees did not. We continue." },
      ],
      fail: [
        { who: "moss", line: "One lane walked through. Plant for the quiet road too." },
      ],
      xp: 44,
    },
    {
      id: "m5", act: 1, name: "The Warden", map: "frost", rounds: 14,
      twist: "The act ends when the Warden's cab cracks.",
      boss: "warden", bossScale: 1, bite: 1.1, cash: 300, lives: 22, livesGoal: 8, star: "boss",
      goal: "Drop the Warden before the gate.",
      rewardKit: "moss",
      brief: [
        { who: "voss", line: "I sent the Warden. Rifles will tickle the cab. Do try." },
        { who: "moss", line: "He talks too much. Crack the cab. Then shoot the engine." },
      ],
      debrief: [
        { who: "kip", line: "The half-track is a planter now. Voss has gone quiet. I miss the quiet more." },
        { who: "moss", line: "Act one is done. Do not celebrate where the Legion can hear." },
      ],
      fail: [
        { who: "voss", line: "The cab held. I will send the invoice for your embarrassment." },
      ],
      xp: 56,
    },
    {
      id: "m6", act: 2, name: "Lagoon Fog", map: "atoll", rounds: 14,
      twist: "Night fog. Range shrinks unless a gun can see hidden troops.",
      fog: true, cash: 290, lives: 22, livesGoal: 6, star: "glass",
      goal: "A gun that sees hidden troops keeps its range. Use one.",
      brief: [
        { who: "kip", line: "Lagoon Landing, and the fog ate the ranges. A long eye still sees." },
        { who: "moss", line: "If you cannot see them, they can still find the gate. Plant the Longshot." },
      ],
      debrief: [
        { who: "moss", line: "Fog lifted. The Legion did not. Acceptable." },
      ],
      fail: [
        { who: "kip", line: "We shot at the fog. The fog won on points." },
      ],
      xp: 44,
    },
    {
      id: "m7", act: 2, name: "Switchback Sprint", map: "ridge", rounds: 12,
      twist: "The file jogs. They cross the bends faster.",
      rush: 1.18, cash: 260, lives: 22, livesGoal: 8, star: "gatling",
      goal: "A gatling on the bends.",
      brief: [
        { who: "moss", line: "The Switchback. They are late, so they are running. Meet them early on the bends." },
        { who: "kip", line: "I told them to walk. They sent a rude beep." },
      ],
      debrief: [
        { who: "kip", line: "They are walking now. Mostly because they are face down." },
      ],
      fail: [
        { who: "moss", line: "Too much road, not enough gun. Plant closer to the first bend." },
      ],
      xp: 44,
    },
    {
      id: "m8", act: 2, name: "The Ward", map: "quarter", rounds: 14,
      twist: "A field hospital. You have very few lives.",
      cash: 280, lives: 12, livesGoal: 4, star: "stingy", leakMax: 2,
      goal: "Two leaks at most. The ward is thin.",
      brief: [
        { who: "moss", line: "Broken Quarter. The hospital is the gate. Twelve lives. Do not spend them." },
        { who: "kip", line: "The nurses asked me to say please. Please." },
      ],
      debrief: [
        { who: "moss", line: "The ward is still a ward. I will take that." },
      ],
      fail: [
        { who: "kip", line: "The hospital is cross with us. I am hiding in the radio." },
      ],
      xp: 48,
    },
    {
      id: "m9", act: 2, name: "Broken Gun", map: "quarter", rounds: 12,
      twist: "A mortar is already planted, and it is broken. Pay to fix it.",
      repair: "mortar", cash: 240, lives: 22, livesGoal: 8, star: "repair",
      goal: "Pay the smith and fix the mortar.",
      brief: [
        { who: "kip", line: "Someone left Margaret in the snow. She does not shoot until you pay the smith." },
        { who: "moss", line: "Fix the tube. Then use it. I am tired of rifles doing everyone's job." },
      ],
      debrief: [
        { who: "moss", line: "Margaret works. Kip, stop calling the mortar Margaret." },
        { who: "kip", line: "She likes it." },
      ],
      fail: [
        { who: "moss", line: "A broken gun is a statue. Statues do not hold gates." },
      ],
      xp: 48,
    },
    {
      id: "m10", act: 2, name: "Siege Season", map: "ridge", rounds: 15,
      twist: "The Siege Tank shells you until its plates crack.",
      boss: "siege", bossScale: 0.95, bite: 1.08, cash: 320, lives: 22, livesGoal: 8, star: "boss",
      goal: "Drop the tank before the gate.",
      rewardKit: "kip",
      brief: [
        { who: "voss", line: "The tank has a gun and a grudge. Explosives, if you own any." },
        { who: "moss", line: "Crack the plates and the shelling stops. Mortars. Not wishes." },
      ],
      debrief: [
        { who: "kip", line: "The big gun is quiet. I am keeping the beep it made. For science." },
        { who: "moss", line: "Act two holds. The Legion still has a fortress. Of course they do." },
      ],
      fail: [
        { who: "voss", line: "My tank is still singing. Your line is not." },
      ],
      xp: 60,
    },
    {
      id: "m11", act: 3, name: "Canal Gnats", map: "basin", rounds: 14,
      twist: "The canal fills with gnats. Rifles cannot touch them.",
      air: true, cash: 300, lives: 20, livesGoal: 5, star: "sky",
      goal: "Plant a sky gun.",
      brief: [
        { who: "moss", line: "Canal Ward. Little rotors. A rifle is a rude gesture up there. Bring a sky gun." },
        { who: "kip", line: "I waved at one. It did not wave back. Rude rotors." },
      ],
      debrief: [
        { who: "moss", line: "The sky is empty. Leave it that way." },
      ],
      fail: [
        { who: "kip", line: "The gnats filed a complaint by landing on the gate." },
      ],
      xp: 48,
    },
    {
      id: "m12", act: 3, name: "Saddle Convoy", map: "pass", rounds: 12,
      twist: "A friendly truck walks the pass. Do not let the Legion touch it.",
      escort: true, cash: 300, lives: 22, livesGoal: 6, star: "convoy",
      goal: "Trusty finishes with half her hull.",
      brief: [
        { who: "kip", line: "White Pass. Our truck is named Trusty. Moss says that is a curse." },
        { who: "moss", line: "Keep the Legion off the truck. If Trusty dies, I will invent a worse name." },
      ],
      debrief: [
        { who: "kip", line: "Trusty made the saddle. I am putting a ribbon on the dent." },
      ],
      fail: [
        { who: "moss", line: "The truck is a memorial. Clear the road in front of it next time." },
      ],
      xp: 52,
    },
    {
      id: "m13", act: 3, name: "Red Ford", map: "ford", rounds: 14,
      twist: "One bridge, and the files send themselves. A few seconds between them.",
      clock: 6, rush: 1.08, cash: 270, lives: 20, livesGoal: 6, star: "stingy", leakMax: 8,
      goal: "Keep the leaks under nine.",
      brief: [
        { who: "moss", line: "Red Ford. One bridge, and they do not wait for your say-so. Plant so the bridge is a bad idea." },
        { who: "kip", line: "The river is closed. I checked. It was rude about it." },
      ],
      debrief: [
        { who: "moss", line: "The bridge is still ours. Wet, but ours." },
      ],
      fail: [
        { who: "moss", line: "They crossed. The bridge does not care who owns it. We should." },
      ],
      xp: 48,
    },
    {
      id: "m14", act: 3, name: "The Ironclad", map: "ford", rounds: 16,
      twist: "The fortress. Crack the shell, then the gates, then the core.",
      boss: "ironclad", bossScale: 1.15, purse: 0.62, cash: 300, lives: 20, livesGoal: 6, star: "boss",
      goal: "Drop the fortress before the gate.",
      brief: [
        { who: "voss", line: "I brought a fortress to a bridge. It seemed tidy." },
        { who: "moss", line: "Shell, then gates, then core. Kip, stop offering it tea." },
      ],
      debrief: [
        { who: "moss", line: "The fortress is a hill of scrap. Voss is still out there, talking." },
        { who: "kip", line: "He requested a rematch on our beach. I said we would pencil it in." },
      ],
      fail: [
        { who: "voss", line: "The shell held. Bring more than optimism." },
      ],
      xp: 64,
    },
    {
      id: "m15", act: 3, name: "Legate Voss", map: "maple", rounds: 15,
      twist: "Voss himself, on the beach. Break his radio and the calls stop.",
      boss: "voss", bossScale: 1.2, purse: 0.62, cash: 300, lives: 20, livesGoal: 6, star: "boss",
      goal: "Drop Voss before the gate.",
      rewardKit: "legend",
      brief: [
        { who: "voss", line: "You kept the maps. Annoyingly. I will collect them in person." },
        { who: "moss", line: "He calls squads until the mast snaps. Shoot the car. Then shoot the quiet." },
        { who: "kip", line: "I told him the beach is booked. He beeped again." },
      ],
      debrief: [
        { who: "moss", line: "Voss is done talking. The shore is quiet. I do not trust quiet, but I will sit in it." },
        { who: "kip", line: "Squad, this is Kip. We won. I am writing that down before Moss edits it." },
      ],
      fail: [
        { who: "voss", line: "The mast still sings. Your beach is a suggestion." },
      ],
      xp: 80,
    },
  ];

  function bossGroups(kind) {
    if (kind === "warden") return [{ type: "grunt", count: 4, interval: 0.8 }, { type: "warden", count: 1, interval: 0.3, speed: 18 }];
    if (kind === "siege") return [{ type: "heavy", count: 1, interval: 1.2 }, { type: "siege", count: 1, interval: 0.4 }];
    if (kind === "ironclad") return [{ type: "gnat", count: 2, interval: 1.0 }, { type: "heavy", count: 1, interval: 1.1 }, { type: "ironclad", count: 1, interval: 0.3 }];
    return [{ type: "grunt", count: 4, interval: 0.7 }, { type: "voss", count: 1, interval: 0.3 }];
  }

  function paceWave(r, m) {
    const reward = m.noIncome ? 0 : Math.round((42 + r * 7) * (m.purse || 1));
    const bite = m.bite || 1;
    function grp(type, count, interval, hp, speed) {
      const g = { type: type, count: Math.max(1, Math.round(count * (m.crowd || 1))), interval: interval };
      if (hp) g.hp = Math.max(1, Math.round(hp * bite));
      if (speed) g.speed = speed;
      return g;
    }
    if (m.air && r > 2) {
      const groups = [grp("gnat", 2 + Math.floor((r - 2) / 4), 0.9), grp("grunt", 4, 0.55)];
      if (r >= 6) groups.splice(1, 0, grp("heavy", r > 9 ? 2 : 1, 1.15));
      return {
        name: "Rotors " + r,
        hint: "Gnats. A rifle is a compliment they ignore.",
        reward: reward,
        groups: groups,
      };
    }
    if (r === 1) {
      return {
        name: "File 1",
        hint: "A short file. One gun on the lane can start.",
        reward: reward,
        groups: [grp("grunt", 5, 1.15, 8, 34)],
      };
    }
    if (r <= 3) {
      return {
        name: "File " + r,
        hint: "Grunts, then a few scouts.",
        reward: reward,
        groups: [grp("grunt", 4 + r, 0.7, 8, 40), grp("scout", r, 0.55)],
      };
    }
    if (r <= 6) {
      return {
        name: "Armor " + r,
        hint: "Heavies. Rifles tickle the coats.",
        reward: reward,
        groups: [grp("heavy", r <= 4 ? 1 : 2, 1.15), grp("grunt", 4, 0.55), grp("scout", 3, 0.45)],
      };
    }
    if (r <= 9) {
      return {
        name: "Push " + r,
        hint: "A jeep with the file.",
        reward: reward,
        groups: [grp("jeep", 1, 1.3), grp("heavy", 2, 1.0), grp("scout", 4, 0.4)],
      };
    }
    return {
      name: "Mixed " + r,
      hint: "Plates, then a half-track.",
      reward: reward,
      groups: [grp("halftrack", 1, 1.4), grp("plate", r > 12 ? 2 : 1, 0.95), grp("heavy", 2, 0.9), grp("dash", 3, 0.4)],
    };
  }

  function wavesFor(m) {
    const waves = [];
    for (let r = 1; r <= m.rounds; r++) {
      if (r === m.rounds && m.boss) {
        const names = { warden: "The Warden", siege: "Siege Tank", ironclad: "The Ironclad", voss: "Legate Voss" };
        waves.push({
          name: names[m.boss] || "Boss",
          hint: m.twist,
          reward: m.noIncome ? 0 : 90 + r * 6,
          boss: true,
          groups: bossGroups(m.boss),
        });
      } else {
        waves.push(paceWave(r, m));
      }
    }
    return waves;
  }

  function byId(id) {
    for (let i = 0; i < MISSIONS.length; i++) if (MISSIONS[i].id === id) return MISSIONS[i];
    return null;
  }

  root.BOTGCampaign = {
    missions: MISSIONS,
    acts: ACTS,
    cast: CAST,
    wavesFor: wavesFor,
    byId: byId,
  };
})(typeof window !== "undefined" ? window : globalThis);
