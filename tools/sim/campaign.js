// Plays each story mission with a mixed build that respects the order.
//   node tools/sim/campaign.js
//   node tools/sim/campaign.js m12
//
// Does not write tools/sim/last-run.json.

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const QUOTA = { trooper: 4, gatling: 2, flame: 2, longshot: 2, mortar: 2, sky: 2, engineer: 1, tent: 1, tread: 1, chopper: 1, gunner: 1 };
const MIX = ["gatling", "longshot", "trooper", "flame", "mortar", "sky", "engineer", "tent", "tread", "chopper", "gunner"];

function boot() {
  const g = global;
  g.window = g;
  g.self = g;
  g.devicePixelRatio = 1;
  g.performance = { now: () => Date.now() };
  g.requestAnimationFrame = function () { return 0; };
  g.cancelAnimationFrame = function () {};
  g.matchMedia = function () { return { matches: false, addEventListener: function () {} }; };
  g.addEventListener = function () {};
  g.removeEventListener = function () {};
  const mem = {
    "botg-muted": "1",
    "botg-music": "0",
    "botg-sfx": "0",
    "botg-progress": JSON.stringify({
      tutorial: true,
      difficulty: "medium",
      xp: 0,
      medals: 0,
      kits: ["field"],
      skin: "field",
      maps: {},
      campaign: { done: {} },
    }),
  };
  g.localStorage = {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; },
    setItem: function (k, v) { mem[k] = String(v); },
    removeItem: function (k) { delete mem[k]; },
  };
  const ctx = new Proxy({}, { get: function () { return function () {}; } });
  const canvas = {
    width: 390,
    height: 844,
    style: {},
    getContext: function () { return ctx; },
    getBoundingClientRect: function () {
      return { width: 390, height: 844, left: 0, top: 0, right: 390, bottom: 844 };
    },
    addEventListener: function () {},
    setPointerCapture: function () {},
  };
  g.document = {
    getElementById: function (id) { return id === "game" ? canvas : { textContent: "" }; },
    addEventListener: function () {},
    documentElement: { style: {} },
  };
  g.location = { search: "?debug=1&unlockall=1", href: "http://sim.local/" };
  g.navigator = { userAgent: "node-sim" };
  const dir = path.join(__dirname, "../../js");
  ["balance.js", "campaign.js", "paths.js", "audio.js", "save.js", "game.js"].forEach(function (file) {
    vm.runInThisContext(fs.readFileSync(path.join(dir, file), "utf8"), { filename: file });
  });
  g.BOTGAudio.muted = true;
}

function laneHits(x, y, range) {
  const B = global.BOTG_BALANCE;
  const lines = B.routes && B.routes.length ? B.routes : [B.route];
  return lines.map(function (route, li) {
    let n = 0;
    for (let d = 0; d < route.total; d += 16) {
      const p = B.pointAt(d, li);
      if (Math.hypot(p.x - x, p.y - y) <= range) n += 1;
    }
    return n;
  });
}

function cover(x, y, range) {
  return laneHits(x, y, range).reduce(function (a, b) { return a + b; }, 0);
}

function countType(type) {
  return global.BOTG.state.towers.filter(function (t) { return t.type === type; }).length;
}

function bestSpot(type, range) {
  const bot = global.BOTG;
  let best = null;
  for (let y = 108; y <= 520; y += 20) {
    for (let x = 28; x <= 372; x += 20) {
      const check = bot.canPlace(x, y, type);
      if (!check.ok) continue;
      const score = cover(x, y, range);
      if (!best || score > best.score) best = { x: x, y: y, score: score };
    }
  }
  return best;
}

function orderFor(m) {
  let order = MIX.slice();
  if (m.towers) order = order.filter(function (t) { return m.towers.indexOf(t) >= 0; });
  if (m.air) {
    const ground = order.filter(function (t) { return t !== "sky" && t !== "chopper"; });
    order = ["sky"].concat(ground).concat(["chopper"]);
  }
  if (m.fog) {
    order.sort(function (a, b) {
      const rank = function (t) { return t === "longshot" ? 0 : t === "engineer" ? 1 : 2; };
      return rank(a) - rank(b);
    });
  }
  return order;
}

function repairFirst() {
  const bot = global.BOTG;
  const s = bot.state;
  for (let i = 0; i < s.towers.length; i++) {
    if (!s.towers[i].broken) continue;
    s.selectedId = s.towers[i].id;
    bot.repairTower();
  }
}

function nextBuy(order) {
  const B = global.BOTG_BALANCE;
  const s = global.BOTG.state;
  const passes = [0, 1];
  for (let pass = 0; pass < passes.length; pass++) {
    for (let i = 0; i < order.length; i++) {
      const type = order[i];
      const have = countType(type);
      const cap = pass === 0 ? 1 : (QUOTA[type] || 1);
      if (have >= cap) continue;
      const cost = B.pay(B.towers[type].cost);
      return { type: type, cost: cost, ready: s.cash >= cost };
    }
  }
  return null;
}

function spend(m) {
  const B = global.BOTG_BALANCE;
  const bot = global.BOTG;
  const s = bot.state;
  repairFirst();
  const order = orderFor(m);
  let guard = 0;
  while (guard++ < 48) {
    const next = nextBuy(order);
    if (!next || !next.ready) break;
    const def = B.towers[next.type];
    const reach = m.fog && next.type !== "longshot" ? ((def.base && def.base.range) || 100) * 0.62 : ((def.base && def.base.range) || 100);
    const spot = bestSpot(next.type, reach);
    if (!spot || spot.score < 1) break;
    bot.place(spot.x, spot.y, next.type);
  }
  const saving = nextBuy(order);
  function wouldMissGoal(cost) {
    if (!saving || saving.ready) return false;
    return s.cash - cost < saving.cost * 0.82;
  }
  let bought = true;
  let guard2 = 0;
  while (bought && guard2++ < 160) {
    bought = false;
    const towers = s.towers.slice().sort(function (a, b) {
      if (!m.fog) return 0;
      const rank = function (t) { return t.type === "longshot" ? 0 : t.type === "engineer" ? 1 : 2; };
      return rank(a) - rank(b);
    });
    for (let i = 0; i < towers.length && !bought; i++) {
      const tower = towers[i];
      if (tower.broken) continue;
      const paths = (B.towers[tower.type].paths || []).slice();
      if (m.fog && (tower.type === "longshot" || tower.type === "engineer")) {
        paths.sort(function (a, b) {
          const detect = function (p) { return /spotter|radar/.test(p.id) ? 0 : 1; };
          return detect(a) - detect(b);
        });
      }
      for (let p = 0; p < paths.length; p++) {
        const pathDef = paths[p];
        const cur = (tower.ranks && tower.ranks[pathDef.id]) || 0;
        if (cur >= pathDef.tiers.length) continue;
        const need = cur >= 3 ? 2 : 1;
        if (B.chevronsUsed(tower.type, tower.ranks) + need > B.chevronCap) continue;
        const cost = B.pay(pathDef.tiers[cur].cost);
        if (s.cash < cost) continue;
        if (wouldMissGoal(cost)) continue;
        s.selectedId = tower.id;
        bot.upgrade(pathDef.id);
        bought = true;
        break;
      }
    }
  }
}

function playMission(id) {
  const bot = global.BOTG;
  const m = global.BOTGCampaign.byId(id);
  bot.startMission(id);
  const s = bot.state;
  let hops = 0;
  const cap = () => (s.missionWaves ? s.missionWaves.length : 99);
  while (s.screen === "play" && s.rewarded < cap() && hops < 40) {
    spend(m);
    if (!s.waveActive && s.launchLock <= 0 && s.started < cap()) bot.launch();
    let t = 0;
    while (s.screen === "play" && (s.waveActive || s.launchLock > 0) && t < 90) {
      global.__BOTG.tick(0.5);
      t += 0.5;
    }
    if (s.screen === "play" && !s.waveActive) global.__BOTG.tick(0.2);
    hops += 1;
  }
  const d = s.debrief || {};
  const c = s.convoy;
  return {
    id: id,
    name: m.name,
    map: m.map,
    rounds: m.rounds,
    twist: m.twist,
    screen: s.screen,
    stars: d.stars || 0,
    lives: s.lives,
    leaked: s.leaked || 0,
    towers: s.towers.length,
    repaired: !!s.repaired,
    bossEarly: !!s.bossEarly,
    bossDist: s.bossDist != null ? s.bossDist.toFixed(2) : "",
    convoy: c ? Math.round(c.hp) : "",
    convoyDone: c ? !!c.done : "",
  };
}

boot();
const only = process.argv[2] || "";
const list = global.BOTGCampaign.missions.filter(function (m) { return !only || m.id === only; });
const started = Date.now();
list.forEach(function (m) {
  const row = playMission(m.id);
  if (!(row.stars > 0) && global.BOTGSave) global.BOTGSave.recordMission(m.id, 1, 1);
  console.log([
    row.id, row.name, row.screen, "stars=" + row.stars, "lives=" + row.lives,
    "leaked=" + row.leaked, "towers=" + row.towers,
    row.convoy !== "" ? "truck=" + row.convoy + (row.convoyDone ? "/out" : "") : "",
    row.repaired ? "repaired" : "",
    row.bossEarly ? "early" : (row.bossDist != null ? "boss@" + row.bossDist : ""),
  ].filter(Boolean).join("\t"));
});
console.error("done in " + ((Date.now() - started) / 1000).toFixed(1) + "s");
