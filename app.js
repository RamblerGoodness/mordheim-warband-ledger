const $ = (q) => document.querySelector(q),
  dlg = $("dialog"),
  esc = (v) =>
    String(v ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;"),
  icon = (n) => `<i data-lucide="${n}"></i>`,
  btn = (text, action, n = "", style = "", title = text) =>
    `<button type="button" class="${style}" onclick="${action}" title="${esc(title)}">${n ? icon(n) : ""}${text}</button>`,
  paint = () => lucide.createIcons(),
  uid = () => crypto.randomUUID(),
  today = () =>
    new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
const keys = ["M", "WS", "BS", "S", "T", "W", "I", "A", "Ld"],
  meaning = [
    "Movement",
    "Weapon skill",
    "Ballistic skill",
    "Strength",
    "Toughness",
    "Wounds",
    "Initiative",
    "Attacks",
    "Leadership",
  ],
  roles = ["Leader", "Hero", "Henchman", "Hired Sword", "Creature", "Other"],
  states = [
    "Healthy",
    "Injured",
    "Knocked down",
    "Stunned",
    "Out of action",
    "Recovering",
    "Dead",
    "Retired",
  ],
  tabs = ["Roster", "Trading Post", "Inventory", "Battle Log", "Treasury"],
  symbols = ["users", "store", "backpack", "scroll-text", "coins"],
  outcomes = ["Win", "Loss", "Draw"];
const warrior = (
  name = "",
  type = "",
  pic = 0,
  role = "Henchman",
  xp = 0,
  stats = "433331317",
) => ({
  id: uid(),
  name,
  type,
  pic,
  role,
  xp,
  stats: [...stats].map(Number),
  hp: +stats[5],
  status: "Healthy",
  base: 5,
  skills: "",
  notes: "",
  kills: 0,
});
const band = () => ({
  name: "",
  faction: "",
  gold: 500,
  stone: 0,
  notes: "",
  members: [],
  items: [],
  games: [],
  ledger: [],
  custom: [],
});
function demo() {
  let d = band();
  Object.assign(d, {
    name: "The Ashen Wolves",
    faction: "Reikland Mercenaries",
    gold: 186,
    stone: 7,
    notes: "Sample campaign. Create your own under Warbands.",
  });
  d.members = [
    "Konrad Voss",
    "Elsa Falk",
    "Otto Krieger",
    "Felix Bauer",
    "Lukas Weiss",
    "Heinrich Stahl",
    "Marta Klein",
    "Bruno Roth",
  ].map((n, i) =>
    warrior(
      n,
      [
        "Mercenary Captain",
        "Champion",
        "Champion",
        "Youngblood",
        "Youngblood",
        "Swordsman",
        "Marksman",
        "Warrior",
      ][i],
      i,
      i === 0 ? "Leader" : i < 5 ? "Hero" : "Henchman",
      [26, 14, 12, 6, 5, 3, 4, 3][i],
      [
        "454342429",
        "443331418",
        "443431317",
        "432331317",
        "422331317",
        "443331317",
        "434331317",
        "433331317",
      ][i],
    ),
  );
  d.members[2].status = "Injured";
  d.members[0].skills = "Leader, Step Aside";
  d.games = [
    "Skirmish",
    "Breakthrough",
    "Treasure Hunt",
    "Street Fight",
    "Defend the Find",
    "Surprise Attack",
  ].map((scenario, i) => ({
    scenario,
    date: "2026-11-" + (28 - i * 4),
    enemy: ["Witch Hunters", "Skaven", "Undead"][i % 3],
    result: ["Win", "Loss", "Win", "Draw", "Win", "Win"][i],
    gold: 0,
    stone: 0,
    notes: "Sample battle",
  }));
  d.items = ["Sword", "Shield", "Bow", "Helmet"].map((name, i) => ({
    name,
    cost: [10, 5, 10, 10][i],
    owner: d.members[[0, 0, 6, 2][i]].id,
  }));
  d.ledger = [{ date: today(), note: "Opening balance", gold: 186, stone: 7 }];
  return d;
}
const key = "mordheim.public.v1";
const hadLocal = !!localStorage.getItem(key);
let db = JSON.parse(localStorage.getItem(key) || "null") || {
    bands: [demo()],
    index: 0,
  },
  b,
  tab = 0,
  query = "",
  filter = "All roles",
  previous,
  timer;
function toast(s) {
  $("#toast").textContent = s;
  clearTimeout(timer);
  timer = setTimeout(() => ($("#toast").textContent = ""), 3000);
}
function save(msg = "Changes saved") {
  previous = localStorage.getItem(key);
  persist();
  dlg.close();
  render();
  toast(msg);
}
function change(i = 0) {
  tab = i;
  query = "";
  filter = "All roles";
  render();
}
function record(note, gold = 0, stone = 0, date = today()) {
  b.gold += gold;
  b.stone += stone;
  b.ledger.unshift({ note, gold, stone, date });
}
const alive = (m) => !states.slice(-2).includes(m.status),
  portrait = (m) => `<img class=portrait alt="" src="${Number(m.pic)}.webp">`;
function render() {
  b = db.bands[db.index];
  let party = b.members.filter(alive),
    results = outcomes.map((r) => b.games.filter((g) => g.result === r).length);
  $("main").innerHTML =
    `<header><section><div class="brand">${icon("skull")}Mordheim</div><span class=subbrand>Warband Ledger</span>${btn("Warbands " + icon("chevron-down"), "switcher()", "shield", "right", "Warbands")}${btn("", "settings()", "settings", "icon", "Settings and backups")}</section></header>
<div class=hero><section><div class=banner>${icon("sun") + icon("skull")}</div><div class=scroll><div class=eyebrow>Active warband</div><div class=identity><h1>${esc(b.name)}</h1>${btn("", "bandForm()", "pencil", "icon", "Edit warband")}</div><div class="row faction">${icon("flag")}${esc(b.faction)} · ${esc(b.setting || "Mordheim")}</div></div>${btn(b.live ? "Resume Battle" : "Start Battle", "live()", "swords", "gold right")}</section></div>
<section><div class=stats>${[
      ["users", "Warriors", party.length],
      ["shield", "Rating", party.reduce((s, m) => s + m.base + m.xp, 0)],
      [
        "coins",
        "Treasury",
        b.gold +
          ' <small style="display:inline" class=accent>' +
          esc(b.unit || "gc") +
          "</small>",
      ],
      ["gem", esc(b.resource || "Wyrdstone"), b.stone],
      [
        "trophy",
        "Record",
        `<div class=record><span class=win>${results[0]}W</span> · <span class=loss>${results[1]}L</span> · ${results[2]}D</div>`,
      ],
    ]
      .map(
        ([i, n, v]) =>
          `<div class=stat>${icon(i)}<div><div class=caps>${n}</div><div class=value>${v}</div></div></div>`,
      )
      .join("")}</div>
<nav>${tabs.map((n, i) => btn(innerWidth < 500 ? ["Roster", "Shop", "Inventory", "Battles", "Treasury"][i] : n, "change(" + i + ")", symbols[i], tab === i ? "active" : "")).join("")}</nav><div class="quick row">${btn("Campaign", "toolsMenu()", "book-open") + btn("Explore", "explore()", "gem") + btn("Log Battle", "battle()", "scroll-text") + btn("Print", "sheet()", "printer")}<button id=sync class="right plain" onclick="syncPanel()">${esc(cloudState)}</button></div><div id=page></div><footer class=row>${icon("check-check")} Local backup saved ${previous ? btn("Undo last change", "undo()", "undo-2", "right plain") : ""}</footer></section>`;
  page();
  paint();
}
function undo() {
  if (previous) {
    db = JSON.parse(previous);
    persist();
    previous = null;
    change();
    toast("Change undone");
  }
}
const options = (arr, v) =>
  arr
    .map((t) => `<option ${t === v ? "selected" : ""}>${esc(t)}</option>`)
    .join("");
function page() {
  let search = `<div class="search right">${icon("search")}<input type=search placeholder="Search ${tab ? "items" : "warriors"}…" aria-label="Search" value="${esc(query)}" oninput="query=this.value;list()"></div>`;
  $("#page").innerHTML =
    `<div class=tools><h2>${["Warrior Roster", "Trading Post", "Inventory", "Battle Log", "Treasury"][tab]} ${tab === 0 ? "<span class=badge>" + b.members.length + "</span>" : ""}</h2>${tab < 3 ? search : ""}${tab === 0 ? `<select aria-label="Role" onchange="filter=this.value;list()">${options(["All roles", ...roles, "Archived"], filter)}</select>` : ""}${[btn("Add Warrior", "recruit()", "plus", "gold"), btn("Custom Item", "custom()", "plus", "gold"), btn("Add Loot", "custom(true)", "plus", "gold"), btn("Log Battle", "battle()", "swords", "gold right"), btn("Adjust Funds", "funds()", "coins", "gold right")][tab]}</div><div id=list></div>`;
  list();
}
const stock = Object.entries({
  Axe: 5,
  Bow: 10,
  Buckler: 5,
  Club: 3,
  Crossbow: 25,
  Dagger: 2,
  Flail: 15,
  Halberd: 10,
  Hammer: 3,
  "Heavy armour": 50,
  Helmet: 10,
  "Light armour": 20,
  Longbow: 15,
  Mace: 3,
  Shield: 5,
  "Short bow": 5,
  Sling: 2,
  Spear: 10,
  Sword: 10,
  "Two-handed weapon": 15,
}).map(([name, cost]) => ({ name, cost }));
const status = (m) =>
    `<span class="status ${m.status === "Healthy" ? "" : m.hp === 0 || !alive(m) ? "down" : "hurt"}">${esc(m.status)}</span>`,
  signed = (n) => (n > 0 ? "+" + n : n);
function list() {
  let match = (x) => x.toLowerCase().includes(query.toLowerCase()),
    html = "";
  if (tab === 0) {
    let rows = b.members
      .map((m, i) =>
        match(m.name + " " + m.type + " " + m.role) &&
        (filter === "All roles" ||
          (filter === "Archived" ? !alive(m) : m.role === filter))
          ? `<tr onclick="fighter(${i})"><td><div class=row>${portrait(m)}<div><div class="row name">${esc(m.name)}${m.role === "Leader" ? icon("crown") : ""}</div><small>${esc(m.type || m.role)}</small></div></div></td>${m.stats.map((n, k) => `<td class=num data-key="${keys[k]}">${n}</td>`).join("")}<td class=health>${btn(m.hp + " / " + m.stats[5], "event.stopPropagation();health(" + i + ")", "heart", "hp plain", "Update wounds")}</td><td class=xp data-key=XP>${m.xp}</td><td class=condition>${status(m)}</td><td class=more>${btn("", "event.stopPropagation();actions(" + i + ")", "ellipsis", "icon", "Warrior actions")}</td></tr>`
          : "",
      )
      .join("");
    if (rows)
      html = `<div class=box><table><thead><tr><th>Warrior</th>${keys.map((k, i) => `<th title="${meaning[i]}">${k}</th>`).join("")}<th>HP</th><th>XP</th><th>Status</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
  } else if (tab < 3) {
    let items = tab === 1 ? [...stock, ...b.custom] : b.items;
    let cards = items
      .map((v, i) =>
        match(v.name)
          ? `<article><div class=row>${icon(tab === 1 ? "tag" : "package")}<div class=scroll><b>${esc(v.name)}</b><small>${tab === 1 ? v.cost + " gc" : esc(b.members.find((m) => m.id === v.owner)?.name || "Stash")}</small></div>${btn(tab === 1 ? "Buy" : "Manage", (tab === 1 ? "buy" : "manage") + "(" + i + ")", "", "right")}</div></article>`
          : "",
      )
      .join("");
    if (cards) html = "<div class=cards>" + cards + "</div>";
  } else if (tab === 3)
    html = b.games
      .map(
        (g, i) =>
          `<article><div class="row wrap"><b class="${g.result === "Win" ? "win" : g.result === "Loss" ? "loss" : ""}">${esc(g.result)}</b><strong>${esc(g.scenario)}${g.rounds ? " · " + Number(g.rounds) + " rounds" : ""} vs. ${esc(g.enemy)}</strong><small class=right>${esc(g.date)}</small>${btn("", "editGame(" + i + ")", "pencil", "icon", "Edit battle")}</div><p>${esc(g.notes)}</p><small>${signed(g.gold)} gc · ${signed(g.stone)} wyrdstone</small></article>`,
      )
      .join("");
  else
    html = b.ledger
      .map(
        (l) =>
          `<article class="row wrap"><small>${esc(l.date)}</small><b>${esc(l.note)}</b><span class="right accent">${signed(l.gold)} gc</span><span class=win>${signed(l.stone)} wyrdstone</span></article>`,
      )
      .join("");
  $("#list").innerHTML =
    html ||
    `<div class="box empty">${query || filter !== "All roles" ? "No matches. Try another search or filter." : ["Add your first warrior to start the roster.", "", "Buy at the Trading Post or add loot.", "Log your first battle to begin the campaign history.", "No transactions yet."][tab]}</div>`;
  paint();
}

const field = (label, name, v = "", type = "text", extra = "required") =>
    `<label>${label}<input name="${name}" type="${type}" value="${esc(v)}" ${extra}></label>`,
  num = (label, name, v = 0, min = 0, max = 999999) =>
    field(label, name, v, "number", `min="${min}" max="${max}" required`),
  select = (label, name, arr, v) =>
    `<label>${label}<select name="${name}">${options(arr, v)}</select></label>`,
  area = (label, name, v = "") =>
    `<label class=full>${label}<textarea name="${name}">${esc(v)}</textarea></label>`;
function modal(title, body, submit, action = "Save") {
  dlg.innerHTML = `<div class=row><h2>${esc(title)}</h2>${btn("", "dlg.close()", "x", "right icon", "Close")}</div><form><div class=grid>${body}</div><div class=danger id=error></div>${submit ? `<div class="row line">${btn("Cancel", "dlg.close()", "", "right plain")}<button class=gold>${action}</button></div>` : ""}</form>`;
  $("form").onsubmit = (e) => {
    e.preventDefault();
    let d = Object.fromEntries(new FormData(e.target));
    for (let el of e.target.elements) {
      if (el.type === "number") d[el.name] = Number(el.value);
      if (el.required && !el.value.trim())
        return fail("Please fill in all required fields.");
    }
    submit?.(d);
  };
  paint();
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
function fail(s) {
  $("#error").textContent = s;
  $("#error").scrollIntoView({ block: "nearest" });
}
function switcher() {
  modal(
    "Warbands",
    bList() + btn("New Warband", "bandForm(true)", "plus", "gold full"),
  );
}
function bList() {
  return db.bands
    .map((x, i) =>
      btn(
        esc(x.name) + " · " + esc(x.faction),
        "choose(" + i + ")",
        x === b ? "check" : "flag",
        "full wrap scroll",
      ),
    )
    .join("");
}
function choose(i) {
  db.index = i;
  dlg.close();
  persist();
  change();
}
function bandForm(fresh = false) {
  let x = fresh ? band() : b;
  modal(
    fresh ? "New Warband" : "Edit Warband",
    factionFields(x) +
      field("Warband name", "name", x.name) +
      field(
        "Faction or custom group",
        "faction",
        x.faction,
        "text",
        "required list=factions",
      ) +
      `<datalist id=factions>${options(["Reikland Mercenaries", "Middenheim Mercenaries", "Marienburg Mercenaries", "Cult of the Possessed", "Witch Hunters", "Sisters of Sigmar", "Undead", "Skaven", "Dwarf Treasure Hunters", "Orcs & Goblins"])}</datalist>` +
      (fresh
        ? num("Starting gold crowns", "gold", 500) + num("Wyrdstone", "stone")
        : "") +
      field("Resource name", "resource", x.resource || "Wyrdstone") +
      field("Gold / currency label", "unit", x.unit || "gc") +
      area("Campaign notes and house rules", "notes", x.notes) +
      (!fresh && db.bands.length > 1
        ? btn("Delete warband", "removeBand()", "trash-2", "danger")
        : ""),
    (d) => {
      Object.assign(x, d);
      if (fresh) {
        db.index = db.bands.push(x) - 1;
        b = x;
        let { gold, stone } = x;
        x.gold = x.stone = 0;
        record("Opening balance", gold, stone);
        tab = 0;
        filter = "All roles";
        query = "";
      }
      save();
    },
    fresh ? "Create Warband" : "Save",
  );
}
function removeBand() {
  if (confirm("Delete " + b.name + " and all its campaign records?")) {
    db.bands.splice(db.index, 1);
    db.index = 0;
    tab = 0;
    save();
  }
}
function actions(i) {
  let m = b.members[i];
  modal(
    m.name,
    btn("Edit profile", "fighter(" + i + ")", "pencil") +
      btn("Update wounds", "health(" + i + ")", "heart") +
      btn("Copy warrior", "fighter(" + i + ",true)", "copy") +
      btn("Advance", "rollAdvance(" + i + ")", "dices") +
      btn("Injury", "injury(" + i + ")", "heart") +
      btn("Save template", "saveTemplate(" + i + ")", "book") +
      btn("Remove", "removeWarrior(" + i + ")", "trash-2", "danger"),
  );
}
function removeWarrior(i) {
  let m = b.members[i];
  if (confirm("Remove " + m.name + "? Their gear will return to the stash.")) {
    b.items.forEach((v) => {
      if (v.owner === m.id) v.owner = "";
    });
    b.members.splice(i, 1);
    save();
  }
}
function normalize(m) {
  m.hp = Math.min(m.stats[5], m.hp);
  if (m.status === "Dead") m.hp = 0;
  if (m.hp === 0 && ["Healthy", "Injured"].includes(m.status))
    m.status = "Out of action";
  if (m.hp > 0 && m.hp < m.stats[5] && m.status === "Healthy")
    m.status = "Injured";
}
function health(i) {
  let m = b.members[i];
  modal(
    m.name,
    num("Current HP / " + m.stats[5], "hp", m.hp, 0, m.stats[5]) +
      select("Condition", "status", states, m.status) +
      area("Injuries and notes", "notes", m.notes) +
      btn("Fully heal", "heal()", "heart-pulse", "full"),
    (d) => {
      Object.assign(m, d);
      normalize(m);
      save();
    },
  );
}
function heal() {
  $("[name=hp]").value = $("[name=hp]").max;
  $("[name=status]").value = "Healthy";
}
function pick(i) {
  $("[name=pic]").value = i;
  document
    .querySelectorAll(".portraitBtn")
    .forEach((p, k) => p.classList.toggle("active", i === k));
}
function fighter(i, copy = false, preset) {
  let fresh = i === undefined || copy,
    m = i === undefined ? warrior() : structuredClone(b.members[i]);
  if (copy) {
    m.pending = 0;
    m.name += " II";
    m.id = uid();
  }
  let profile = templates()[preset];
  if (profile) {
    m = structuredClone(profile.m);
    m.id = uid();
  }
  let equipment = b.items.filter((v) => v.owner === m.id).map((v) => v.name);
  modal(
    fresh ? "Add Warrior" : "Warrior Profile",
    `<div class="full row wrap"><input type=hidden name=pic value="${m.pic}">${Array.from({ length: 12 }, (_, k) => btn(portrait({ pic: k }), "pick(" + k + ")", "", "portraitBtn " + (k === m.pic ? "active" : ""), "Portrait " + (k + 1))).join("")}</div>` +
      field("Name", "name", m.name) +
      field(
        "Warrior type or group",
        "type",
        m.type,
        "text",
        'placeholder="e.g. Champion"',
      ) +
      select("Role", "role", roles, m.role) +
      select("Condition", "status", states, m.status) +
      `<div class="full attrs">${keys.map((k, j) => num(k, "s" + j, m.stats[j], j === 5 ? 1 : 0, 999)).join("")}${num("HP", "hp", m.hp, 0, 999)}</div><small class=full>W sets maximum HP. Rating is base points plus XP. Use 20 base points for a large creature.</small>` +
      num("Experience", "xp", m.xp) +
      num("Base rating", "base", m.base, -999) +
      num("Enemies taken out", "kills", m.kills) +
      (fresh
        ? num("Recruitment cost (gc)", "cost", profile?.cost || 0)
        : `<div><small>Equipped via Inventory</small>${esc(equipment.join(", ") || "No items")}</div>`) +
      area("Skills, spells and advances", "skills", m.skills) +
      area("Injuries and notes", "notes", m.notes),
    (d) => {
      if (d.cost > b.gold) return fail("You need more gold crowns.");
      if (!fresh && d.xp > m.xp) gain(m, d.xp - m.xp);
      m.stats = keys.map((k, j) => d["s" + j]);
      for (let k of Object.keys(m)) if (k in d) m[k] = d[k];
      m.pic = +d.pic;
      normalize(m);
      if (fresh) {
        if (profile && limitIssue(m)) return fail(limitIssue(m));
        m.paid = d.cost;
        b.members.push(m);
        record("Recruited " + m.name, -d.cost);
        query = "";
        filter = "All roles";
      } else b.members[i] = m;
      save();
    },
    fresh ? "Add Warrior" : "Save Warrior",
  );
}
function owner(v = "") {
  return `<label class=full>Assign to<select name=owner><option value="">Warband stash</option>${b.members.map((m) => `<option value="${esc(m.id)}" ${m.id === v ? "selected" : ""}>${esc(m.name)}</option>`).join("")}</select></label>`;
}
function custom(loot = false) {
  modal(
    loot ? "Add Loot" : "Custom Item",
    field("Item name", "name") +
      num(loot ? "Value (gc)" : "Price (gc)", "cost") +
      (loot ? owner() : ""),
    (d) => {
      (loot ? b.items : b.custom).push(d);
      query = "";
      save();
    },
    loot ? "Add Loot" : "Add to Shop",
  );
}
function buy(i) {
  let v = [...stock, ...b.custom][i];
  modal(
    "Buy " + v.name,
    num("Unit price (gc)", "cost", v.cost) +
      num("Quantity", "qty", 1, 1, 100) +
      owner() +
      `<small class=full>Available balance · ${b.gold} gc. Adjust the price for faction discounts or variable costs.</small>`,
    (d) => {
      let total = d.cost * d.qty;
      if (total > b.gold)
        return fail("Insufficient funds. Total is " + total + " gc.");
      record("Bought " + d.qty + " × " + v.name, -total);
      for (let k = 0; k < d.qty; k++)
        b.items.push({ name: v.name, cost: d.cost, owner: d.owner });
      save("Added to inventory");
    },
    "Buy",
  );
}
function manage(i) {
  let v = b.items[i];
  modal(
    v.name,
    owner(v.owner) +
      num("Sale price (gc)", "price", Math.floor(v.cost / 2)) +
      btn("Sell item", "sell(" + i + ")", "coins"),
    (d) => {
      v.owner = d.owner;
      save();
    },
    "Save Assignment",
  );
}
function sell(i) {
  let price = $("[name=price]");
  if (!price.reportValidity()) return;
  if (confirm("Sell for " + price.value + " gc?")) {
    record("Sold " + b.items.splice(i, 1)[0].name, +price.value);
    save();
  }
}
function funds() {
  modal(
    "Adjust Funds",
    num("Gold change (gc)", "gold", 0, -b.gold) +
      num(esc(b.resource || "Wyrdstone") + " change", "stone", 0, -b.stone) +
      field("Reason", "note") +
      field("Date", "date", today(), "date") +
      "<small class=full>Use negative numbers for expenses or sold shards.</small>",
    (d) => {
      record(d.note, d.gold, d.stone, d.date);
      save();
    },
  );
}
function battle(i = -1) {
  let g = b.games[i] || {
      date: today(),
      scenario: b.live?.scenario || "Skirmish",
      enemy: b.live?.enemy,
      notes: b.live?.notes || "",
      result: "Win",
      gold: 0,
      stone: 0,
    },
    party = b.members.filter(alive);
  modal(
    i < 0 ? "Log Battle" : "Edit Battle",
    field("Opponent", "enemy", g.enemy) +
      field("Scenario", "scenario", g.scenario) +
      field("Battle date", "date", g.date, "date") +
      select("Result", "result", outcomes, g.result) +
      num("Net gold (gc)", "gold", g.gold, -999999) +
      num("Net " + esc(b.resource || "wyrdstone"), "stone", g.stone, -999999) +
      area("Battle notes", "notes", g.notes) +
      (i < 0 && party.length
        ? `<details class=full><summary>Warrior updates · XP, kills and HP</summary>${party.map((m, j) => `<div class=line>${esc(m.name)}<div class=attrs>${num("+ XP", "x" + j) + num("+ Kills", "k" + j, b.live?.kills[m.id] || 0) + num("HP", "h" + j, m.hp, 0, m.stats[5])}</div>${select("Condition", "c" + j, states, m.status)}</div>`).join("")}</details>`
        : ""),
    (d) => {
      let gold = d.gold - (i < 0 ? 0 : g.gold),
        stone = d.stone - (i < 0 ? 0 : g.stone);
      if (b.gold + gold < 0 || b.stone + stone < 0)
        return fail("This would leave a negative treasury.");
      let { enemy, scenario, date, result, notes } = d,
        entry = {
          enemy,
          scenario,
          date,
          result,
          notes,
          gold: d.gold,
          stone: d.stone,
        };
      if (i < 0) {
        entry.scouts = party.filter(
          (m, j) =>
            hero(m) &&
            !["Out of action", "Dead", "Recovering", "Retired"].includes(
              d["c" + j],
            ),
        ).length;
        entry.rounds = b.live?.round || 0;
        delete b.live;
        party.forEach((m, j) => {
          let xp = d["x" + j],
            kills = d["k" + j],
            hp = d["h" + j],
            status = d["c" + j];
          if (xp || kills || hp !== m.hp || status !== m.status) {
            gain(m, xp);
            Object.assign(m, { kills: m.kills + kills, hp, status });
            normalize(m);
            entry.notes +=
              "\n" +
              m.name +
              " · +" +
              xp +
              " XP, " +
              kills +
              " kills, " +
              m.hp +
              " HP, " +
              m.status;
          }
        });
        b.games.unshift(entry);
      } else b.games[i] = { ...g, ...entry };
      if (i < 0 || gold || stone)
        record(
          (i < 0 ? "Battle" : "Correction") + " vs. " + enemy,
          gold,
          stone,
          date,
        );
      save("Battle saved");
    },
    "Save Battle",
  );
}
function editGame(i) {
  battle(i);
}
function settings() {
  modal(
    "Campaign Data",
    "<p class=full>Campaigns save locally. Use export and import to switch devices. Export all warbands for an independent backup. Import adds warbands alongside existing ones.</p>" +
      btn("Export backup", "backup()", "download") +
      btn("Import backup", "upload.click()", "upload") +
      "<small class=full>Use Warbands to create a new group. Click a warrior to edit their profile, or the heart to update HP. Check your campaign rules for recruitment limits, advances and trading restrictions.</small>",
  );
}
function backup() {
  let a = document.createElement("a");
  a.download = "Mordheim-" + today() + ".json";
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(db, null, 2)], { type: "application/json" }),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}
$("#upload").onchange = async (e) => {
  let f = e.target.files[0];
  e.target.value = "";
  if (!f) return;
  try {
    let data = JSON.parse(await f.text()),
      valid = (v, pattern) =>
        Object.keys(pattern).every(
          (k) =>
            typeof v[k] === typeof pattern[k] &&
            (typeof v[k] !== "number" || Number.isSafeInteger(v[k])),
        );
    if (
      !Array.isArray(data.bands) ||
      !data.bands.length ||
      !data.bands.every(
        (x) =>
          valid(x, band()) &&
          Array.isArray(x.members) &&
          Array.isArray(x.games) &&
          Array.isArray(x.items) &&
          Array.isArray(x.custom) &&
          Array.isArray(x.ledger) &&
          (!x.patterns ||
            (Array.isArray(x.patterns) &&
              x.patterns.every(
                (t) =>
                  valid(t.m, warrior()) &&
                  t.m.stats.every(Number.isSafeInteger) &&
                  Number.isSafeInteger(t.cost) &&
                  Number.isSafeInteger(t.limit),
              ))) &&
          (!x.live ||
            (["Warband", "Opponent"].includes(x.live.side) &&
              Number.isSafeInteger(x.live.round) &&
              Array.isArray(x.live.original) &&
              typeof x.live.kills === "object")) &&
          x.members.every(
            (m) =>
              (m.pending === undefined || Number.isSafeInteger(m.pending)) &&
              valid(m, warrior()) &&
              Array.isArray(m.stats) &&
              m.stats.length === 9 &&
              m.stats.every(Number.isSafeInteger),
          ) &&
          x.items.every((a) => valid(a, { name: "", cost: 0, owner: "" })) &&
          x.custom.every((a) => valid(a, { name: "", cost: 0 })) &&
          x.games.every((a) =>
            valid(a, {
              scenario: "",
              enemy: "",
              result: "",
              date: "",
              gold: 0,
              stone: 0,
              notes: "",
            }),
          ) &&
          x.ledger.every((a) =>
            valid(a, { date: "", note: "", gold: 0, stone: 0 }),
          ),
      )
    )
      throw Error();
    db.index = db.bands.length;
    db.bands.push(...data.bands);
    tab = 0;
    query = "";
    filter = "All roles";
    save("Imported campaigns");
  } catch {
    fail("Select a valid Mordheim backup file.");
  }
};
if (!hadLocal) localStorage.setItem(key, JSON.stringify(db));
