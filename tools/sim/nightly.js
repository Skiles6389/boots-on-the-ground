// Reference-build self-test. No network, no secrets.
//
//   node tools/sim/nightly.js
//
// Exits 1 and writes tools/sim/nightly-report.md when a check fails.
// A fresh Node process is used for every map so rank XP does not leak across runs.

const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "../..");
const REPORT = path.join(__dirname, "nightly-report.md");
const MAPS = ["maple", "cactus", "frost", "atoll", "ridge", "quarter", "basin", "pass", "ford"];
// Broken Quarter Hard dies during round 28 on main. Anything earlier is a regression.
const HARD_MIN = {
  maple: 30, cactus: 30, frost: 30, atoll: 30, ridge: 30,
  quarter: 28, basin: 30, pass: 30, ford: 30,
};

const failures = [];
const notes = [];

function runNode(args) {
  const result = spawnSync(process.execPath, args, {
    cwd: ROOT,
    encoding: "utf8",
    maxBuffer: 8 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  return { code: result.status, out: result.stdout || "", err: result.stderr || "" };
}

function simLine(stdout) {
  const lines = stdout.split("\n").map((l) => l.trim()).filter(Boolean);
  return lines.find((l) => l.indexOf("\t") >= 0 && l.indexOf("wrote ") !== 0) || "";
}

function parseSim(line) {
  const p = line.split("\t");
  return {
    map: p[0] || "",
    diff: p[1] || "",
    tower: p[2] || "",
    mode: p[3] || "",
    cleared: Number(p[4] || 0),
    screen: p[5] || "",
    towers: Number(p[6] || 0),
    raw: line,
  };
}

function checkMaps() {
  MAPS.forEach((map) => {
    ["medium", "hard"].forEach((diff) => {
      const ran = runNode(["tools/sim/run.js", "--map", map, "--diff", diff, "--mode", "mixed"]);
      const row = parseSim(simLine(ran.out));
      if (ran.code !== 0 || !row.map) {
        failures.push(map + " " + diff + " did not finish. " + ran.err.slice(0, 400));
        return;
      }
      if (diff === "medium") {
        if (row.screen !== "win" || row.cleared < 30) {
          failures.push(map + " Medium is no longer winnable (" + row.screen + " round " + row.cleared + ").");
        } else {
          notes.push(map + " Medium win");
        }
        return;
      }
      const min = HARD_MIN[map] || 30;
      if (row.cleared < min) {
        failures.push(map + " Hard fell to round " + row.cleared + " (floor " + min + ").");
      } else {
        notes.push(map + " Hard round " + row.cleared + " " + row.screen);
      }
    });
  });
}

function checkCampaign() {
  const ran = runNode(["tools/sim/campaign.js"]);
  if (ran.code !== 0) {
    failures.push("Campaign sim crashed. " + ran.err.slice(0, 400));
    return;
  }
  const lines = ran.out.split("\n").map((l) => l.trim()).filter((l) => /^m\d+\t/.test(l));
  if (lines.length < 12) {
    failures.push("Campaign sim returned " + lines.length + " missions.");
  }
  lines.forEach((line) => {
    const p = line.split("\t");
    const id = p[0];
    const name = p[1];
    const screen = p[2];
    const stars = Number((line.match(/stars=(\d+)/) || [])[1] || 0);
    if (screen !== "debrief" || stars < 3) {
      failures.push(id + " " + name + " is no longer a 3-star (" + screen + " stars=" + stars + ").");
    } else {
      notes.push(id + " 3 stars");
    }
  });
}

function towerBook() {
  const text = fs.readFileSync(path.join(ROOT, "js/paths.js"), "utf8");
  const parts = text.split(/\n    ([a-z]+): \[/);
  const book = [];
  for (let i = 1; i < parts.length; i += 2) {
    const body = parts[i + 1] || "";
    const paths = [];
    body.replace(/path\("([a-z]+)"/g, function (_, id) {
      paths.push(id);
      return _;
    });
    if (paths.length) book.push({ type: parts[i], paths: paths });
  }
  return book;
}

function checkSolos(book) {
  book.forEach((tower) => {
    const ran = runNode(["tools/sim/run.js", "--map", "maple", "--diff", "medium", "--only", tower.type, "--mode", "upgrade"]);
    const row = parseSim(simLine(ran.out));
    if (row.screen === "win" || row.cleared >= 30) {
      failures.push(tower.type + " solos Medium Normandy (upgrade).");
    } else {
      notes.push(tower.type + " solo dies round " + row.cleared);
    }
    tower.paths.forEach((pathId) => {
      const one = runNode([
        "tools/sim/run.js", "--map", "maple", "--diff", "medium",
        "--only", tower.type, "--mode", "upgrade", "--branch", pathId,
      ]);
      const branch = parseSim(simLine(one.out));
      if (branch.screen === "win" || branch.cleared >= 30) {
        failures.push(tower.type + " branch " + pathId + " solos Medium Normandy.");
      }
    });
  });
}

function checkAssets() {
  const index = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const refs = [];
  index.replace(/(?:src|href)="([^"]+)"/g, function (_, href) {
    refs.push(href.split("?")[0]);
    return _;
  });
  const art = fs.readFileSync(path.join(ROOT, "js/art.js"), "utf8");
  const mapLine = art.match(/\["maple"[^\]]+\]/);
  if (mapLine) {
    mapLine[0].replace(/"([a-z]+)"/g, function (_, id) {
      refs.push("assets/art/maps/" + id + ".webp");
      return _;
    });
  }
  art.replace(/^\s{4}([a-z]+): \{ w:/gm, function (_, id) {
    refs.push("assets/art/sprites/" + id + ".webp");
    return _;
  });
  refs.forEach((rel) => {
    if (!rel || rel.indexOf("http") === 0) return;
    const file = path.join(ROOT, rel);
    if (!fs.existsSync(file)) failures.push("Missing asset " + rel);
  });
  notes.push(refs.length + " asset paths checked");
}

function writeReport() {
  const when = new Date().toISOString();
  const lines = [
    "Nightly self-test " + when,
    "",
    failures.length ? "Failures" : "All checks passed.",
    "",
  ];
  failures.forEach((f) => lines.push("- " + f));
  if (notes.length) {
    lines.push("", "Checks");
    notes.forEach((n) => lines.push("- " + n));
  }
  const text = lines.join("\n") + "\n";
  fs.writeFileSync(REPORT, text);
  console.log(text);
}

checkAssets();
checkMaps();
checkCampaign();
checkSolos(towerBook());
writeReport();
process.exit(failures.length ? 1 : 0);
