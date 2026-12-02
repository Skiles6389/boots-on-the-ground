// Progress and difficulty, stored on this phone only.
(function (root) {
  const KEY = "botg-progress";
  const DIFFS = ["easy", "medium", "hard"];

  function blankMap() {
    return {
      best: { easy: 0, medium: 0, hard: 0 },
      wins: { easy: false, medium: false, hard: false },
    };
  }

  const Save = {
    data: { difficulty: "medium", maps: {}, tutorial: false },

    load() {
      try {
        const raw = root.localStorage.getItem(KEY);
        if (!raw) {
          this.ensure();
          return;
        }
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") this.data = parsed;
      } catch (err) {
        /* private mode or bad json */
      }
      if (!this.data.maps) this.data.maps = {};
      if (!this.data.difficulty) this.data.difficulty = "medium";
      if (this.data.tutorial == null) this.data.tutorial = false;
      this.ensure();
    },

    ensure() {
      if (typeof this.data.medals !== "number" || this.data.medals < 0) this.data.medals = 0;
      if (!Array.isArray(this.data.kits)) this.data.kits = ["field"];
      if (this.data.kits.indexOf("field") < 0) this.data.kits.push("field");
      if (!this.data.skin) this.data.skin = "field";
      if (typeof this.data.xp !== "number" || this.data.xp < 0) this.data.xp = 0;
      if (!this.data.challenge) this.data.challenge = "normal";
      if (!this.data.challenges) this.data.challenges = {};
      if (!Array.isArray(this.data.unlockedTowers)) this.data.unlockedTowers = this.legacyUnlocks();
      if (!Array.isArray(this.data.seenFoes)) this.data.seenFoes = [];
      if (!Array.isArray(this.data.seenTips)) this.data.seenTips = [];
      if (!this.data.achievements || typeof this.data.achievements !== "object") this.data.achievements = {};
      if (!this.data.campaign || typeof this.data.campaign !== "object") this.data.campaign = { done: {} };
      if (!this.data.campaign.done) this.data.campaign.done = {};
      if (!this.data.daily || typeof this.data.daily !== "object") {
        this.data.daily = { streak: 0, last: "", bestRound: 0, bestLives: 0, today: "", todayRound: 0, todayWon: false };
      }
    },

    save() {
      try {
        root.localStorage.setItem(KEY, JSON.stringify(this.data));
      } catch (err) {
        /* private mode */
      }
    },

    map(id) {
      if (!this.data.maps[id]) this.data.maps[id] = blankMap();
      const m = this.data.maps[id];
      if (!m.best) m.best = { easy: 0, medium: 0, hard: 0 };
      if (!m.wins) m.wins = { easy: false, medium: false, hard: false };
      return m;
    },

    record(mapId, diff, round, won) {
      const d = DIFFS.indexOf(diff) >= 0 ? diff : "medium";
      const m = this.map(mapId || "maple");
      m.best[d] = Math.max(m.best[d] || 0, round || 0);
      if (won) m.wins[d] = true;
      this.save();
    },

    noteRound(mapId, diff, round) {
      const d = DIFFS.indexOf(diff) >= 0 ? diff : "medium";
      const m = this.map(mapId || "maple");
      m.best[d] = Math.max(m.best[d] || 0, round || 0);
      if ((round || 0) >= 50) m.endless = true;
      this.save();
    },

    recordMission(id, stars, lives) {
      this.ensure();
      const prev = this.data.campaign.done[id] || { stars: 0, lives: 0 };
      this.data.campaign.done[id] = {
        stars: Math.max(prev.stars || 0, stars || 0),
        lives: Math.max(prev.lives || 0, lives || 0),
      };
      const kits = (root.BOTG_BALANCE && root.BOTG_BALANCE.kits) || [];
      for (let i = 0; i < kits.length; i++) {
        if (kits[i].campaign === id && (stars || 0) > 0) this.own(kits[i].id);
      }
      this.save();
    },

    missionOpen(index) {
      this.ensure();
      if (index <= 0) return true;
      const list = (root.BOTGCampaign && root.BOTGCampaign.missions) || [];
      const prev = list[index - 1];
      if (!prev) return true;
      const row = this.data.campaign.done[prev.id];
      return !!(row && row.stars > 0);
    },

    missionStars(id) {
      this.ensure();
      const row = this.data.campaign.done[id];
      return row ? row.stars || 0 : 0;
    },

    grantAchievement(id, xp) {
      this.ensure();
      if (this.data.achievements[id]) return 0;
      this.data.achievements[id] = true;
      if (xp) this.addXp(xp);
      else this.save();
      return xp || 0;
    },

    stars(mapId) {
      const m = this.data.maps[mapId];
      if (!m || !m.wins) return 0;
      return DIFFS.filter((d) => m.wins[d]).length;
    },

    best(mapId, diff) {
      const m = this.data.maps[mapId];
      if (!m || !m.best) return 0;
      if (diff && DIFFS.indexOf(diff) >= 0) return m.best[diff] || 0;
      return Math.max(m.best.easy || 0, m.best.medium || 0, m.best.hard || 0);
    },

    played() {
      const maps = this.data.maps || {};
      return Object.keys(maps).some((id) => {
        const best = maps[id] && maps[id].best;
        return best && ((best.easy || 0) + (best.medium || 0) + (best.hard || 0) > 0);
      });
    },

    award(n) {
      this.ensure();
      this.data.medals += Math.max(0, n | 0);
      this.save();
      return this.data.medals;
    },

    spend(n) {
      this.ensure();
      const cost = Math.max(0, n | 0);
      if (this.data.medals < cost) return false;
      this.data.medals -= cost;
      this.save();
      return true;
    },

    owns(id) {
      this.ensure();
      return this.data.kits.indexOf(id) >= 0;
    },

    own(id) {
      this.ensure();
      if (this.data.kits.indexOf(id) < 0) this.data.kits.push(id);
      this.save();
    },

    equip(id) {
      if (!this.owns(id)) return;
      this.data.skin = id;
      this.save();
    },

    skin() {
      this.ensure();
      return this.data.skin || "field";
    },

    recordDaily(dateStr, round, lives, won) {
      this.ensure();
      const d = this.data.daily;
      const same = d.today === dateStr;
      const prevRound = same ? d.todayRound || 0 : 0;
      const nextRound = Math.max(prevRound, round || 0);
      d.today = dateStr;
      d.todayRound = nextRound;
      if (!same || (round || 0) >= prevRound) d.todayLives = lives || 0;
      d.todayWon = (same && !!d.todayWon) || !!won;
      if (nextRound > (d.bestRound || 0) || (nextRound === (d.bestRound || 0) && (d.todayLives || 0) > (d.bestLives || 0))) {
        d.bestRound = nextRound;
        d.bestLives = d.todayLives || 0;
      }
      let fresh = false;
      let xp = 0;
      if (won && d.last !== dateStr) {
        const y = new Date();
        y.setDate(y.getDate() - 1);
        const ys = y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" + String(y.getDate()).padStart(2, "0");
        d.streak = d.last === ys ? (d.streak || 0) + 1 : 1;
        d.last = dateStr;
        fresh = true;
        xp = 24 + Math.min(8, d.streak) * 4;
      }
      this.save();
      return { fresh: fresh, xp: xp, streak: d.streak || 0 };
    },

    wonAny(mapId) {
      const m = this.data.maps[mapId];
      return !!(m && m.wins && DIFFS.some((d) => m.wins[d]));
    },

    xp() {
      this.ensure();
      return this.data.xp || 0;
    },

    addXp(n) {
      this.ensure();
      this.data.xp = (this.data.xp || 0) + Math.max(0, n | 0);
      this.save();
      return this.data.xp;
    },

    challenge() {
      return this.data.challenge || "normal";
    },

    setChallenge(id) {
      this.data.challenge = id || "normal";
      this.save();
    },

    markChallenge(mapId, challenge) {
      if (!challenge || challenge === "normal") return;
      if (!this.data.challenges) this.data.challenges = {};
      if (!this.data.challenges[mapId]) this.data.challenges[mapId] = {};
      this.data.challenges[mapId][challenge] = true;
      this.save();
    },

    challengeWon(mapId, challenge) {
      const bag = this.data.challenges && this.data.challenges[mapId];
      return !!(bag && bag[challenge]);
    },

    legacyUnlocks() {
      const xp = this.data.xp || 0;
      const list = ["trooper", "gatling", "longshot"];
      const old = (root.BOTG_BALANCE && root.BOTG_BALANCE.legacyRanks) || [];
      old.forEach(function (row) {
        if (xp < row.xp) return;
        row.towers.forEach(function (type) {
          if (list.indexOf(type) < 0) list.push(type);
        });
      });
      return list;
    },

    hasTower(type) {
      this.ensure();
      return this.data.unlockedTowers.indexOf(type) >= 0;
    },

    rememberTower(type) {
      this.ensure();
      if (this.data.unlockedTowers.indexOf(type) >= 0) return;
      this.data.unlockedTowers.push(type);
      this.save();
    },
  };

  Save.load();
  root.BOTGSave = Save;
})(typeof window !== "undefined" ? window : globalThis);
