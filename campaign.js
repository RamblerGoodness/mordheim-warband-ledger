const merc =
  "Mercenary Captain:60:444331418:1:20|Champion:35:443331317:2:8|Youngblood:15:422331316:2:0|Warrior:25:433331317|Marksman:25:433331317:7|Swordsman:35:443331317:5";
const lists = {
  "Reikland Mercenaries": [
    15,
    merc.replace("Marksman:25:433", "Marksman:25:434"),
  ],
  "Middenheim Mercenaries": [
    15,
    merc.replace("444331", "444431").replace("443331", "443431"),
  ],
  "Marienburg Mercenaries": [15, merc],
  "Cult of the Possessed": [
    15,
    "Magister:70:444331318:1:20|Possessed:90:540442427:2:8|Mutant:25:433331317:2:0|Darksoul:35:422431316:5|Beastman:45:443342317:3|Brethren:25:433331317",
  ],
  "Witch Hunters": [
    12,
    "Witch Hunter Captain:60:444331418:1:20|Witch Hunter:25:433331317:3:8|Warrior-Priest:40:433331318:1:12|Flagellant:40:43344131A:5|Zealot:20:422331317|Warhound:15:640431415:5",
  ],
  "Sisters of Sigmar": [
    15,
    "Matriarch:70:444331418:1:20|Sister Superior:35:443331317:3:8|Augur:25:422331317:1:0|Sister:25:433331317|Novice:15:422331316:10",
  ],
  Undead: [
    15,
    "Vampire:110:644442528:1:20|Necromancer:35:433331317:1:8|Dreg:20:422331317:3:0|Ghoul:40:422341325|Dire Wolf:50:930431214:5|Zombie:15:420331115",
  ],
  Skaven: [
    20,
    "Assassin Adept:60:644431517:1:20|Black Skaven:40:643431516:2:8|Eshin Sorcerer:45:533331416:1:8|Night Runner:20:623331414:2:0|Verminkin:20:533331415|Giant Rat:15:620331414|Rat Ogre:210:633553434:1",
  ],
  "Dwarf Treasure Hunters": [
    12,
    "Dwarf Noble:85:354341219:1:20|Engineer:50:343341219:1:10|Troll Slayer:50:343341219:2:8|Clansman:40:343341219|Thunderer:40:343341219:5|Beardling:25:332341218",
  ],
  "Orcs & Goblins": [
    20,
    "Orc Boss:80:444441318:1:20|Orc Shaman:40:433341317:1:10|Orc Big Un:40:443341317:2:15|Orc Boy:25:433341217|Goblin Warrior:15:423331315|Cave Squig:15:040431415:5|Troll:200:631543134:1",
  ],
  Averlanders: [
    15,
    "Captain:60:444331418:1:20|Sergeant:35:443331317:1:8|Bergjaeger:35:424331317:2:4|Youngblood:15:422331316:1:0|Mountainguard:30:443331317|Marksman:25:433331317|Halfling Scout:20:424221418:3",
  ],
  "Beastmen Raiders": [
    15,
    "Chieftain:65:543441417:1:20|Beastmen Shaman:45:543341316:1:11|Bestigor:45:543441317:2:8|Centigor:80:843441217:1:8|Ungor:25:533331316|Gor:35:543341316:5|Chaos Warhound:15:740431315:5|Minotaur:200:643443438:1",
  ],
  "Carnival of Chaos": [
    15,
    "Carnival Master:70:444331318:1:20|Brute:60:440441227:2:8|Tainted One:25:433331317:2:0|Plague Bearer:50:44344142A:2|Nurgling:15:43032131A|Brethren:25:433331317|Plague Cart:120:800084000:1",
  ],
  Kislevites: [
    15,
    "Druzhina Captain:60:444331418:1:20|Esaul:35:443331317:1:8|Bear Tamer:35:433431317:1:8|Youth:15:422331316:2:0|Warrior:25:433331317|Cossack:30:433331317|Streltsi:25:433331317:3|Trained Bear:125:630552226:1",
  ],
  Ostlanders: [
    15,
    "Elder:60:444331418:1:20|Blood-Brother:35:443331317:2:12|Priest of Taal:45:423331317:1:12|Kin:25:433331317|Jaeger:25:433331317:7|Ruffian:25:42233121A:5|Ogre:160:632443327:1",
  ],
};
const special = {
  "Cave Squig": "Movement is 2D6. The zero in M is a placeholder.",
  Centigor: "Extra attack from trample.",
  "Plague Cart":
    "Combined profile uses horse movement and cart durability. Resolve guardian and horses separately.",
  Mutant: "Choose and pay for a mutation when hiring.",
  "Tainted One": "Include the cost of your blessings.",
  Possessed: "Add any chosen mutations to the price.",
  "Trained Bear": "Deploy only with the Bear Tamer.",
};
function templates(f = b.faction) {
  if (!Object.hasOwn(lists, f)) return b.patterns || [];
  return lists[f][1]
    .split("|")
    .map((s, i) => {
      let [type, cost, line, limit, xp] = s.split(":"),
        role = !i ? "Leader" : xp !== undefined ? "Hero" : "Henchman";
      let pic =
        {
          "Dwarf Treasure Hunters": 8,
          "Orcs & Goblins": 11,
          Skaven: 10,
          Undead: 9,
          "Sisters of Sigmar": 1,
        }[f] ?? i;
      let m = warrior(type, type, pic, role, +xp || 0, line.replace("A", "9"));
      m.stats = [...line].map((v) => parseInt(v, 36));
      m.hp = m.stats[5];
      m.notes = special[type] || profileNotes[type] || "";
      m.base = ["Minotaur", "Ogre", "Rat Ogre", "Troll"].includes(type)
        ? 20
        : 5;
      return { m, cost: +cost, limit: +limit || lists[f][0] };
    })
    .concat(b.patterns || []);
}
const hero = (m) => ["Leader", "Hero"].includes(m.role),
  active = () => b.members.filter(alive);
function limitIssue(m, ignore) {
  let pool = active().filter((x) => x !== ignore && x.role !== "Hired Sword"),
    t = templates().find((t) => t.m.type === m.type);
  if (!t) return "";
  let count = (type) => pool.filter((x) => x.type === type).length;
  if (
    pool.length >=
    (Object.hasOwn(lists, b.faction) ? lists[b.faction][0] : Infinity)
  )
    return "Roster full";
  if (count(m.type) >= t.limit) return "Type limit reached";
  if (m.role === "Leader" && pool.some((x) => x.role === "Leader"))
    return "Leader already hired";
  if (hero(m) && pool.filter(hero).length >= 6) return "Six heroes already";
  if (
    m.type === "Goblin Warrior" &&
    count(m.type) >= pool.filter((x) => x.type.startsWith("Orc ")).length * 2
  )
    return "Recruit another Orc first";
  if (m.type === "Cave Squig" && count(m.type) >= count("Goblin Warrior"))
    return "Needs a Goblin";
  return "";
}
function rosterCheck() {
  let pool = active().filter((m) => m.role !== "Hired Sword"),
    issues = [];
  if (pool.length < 3) issues.push("Recruit at least three warriors");
  if (pool.filter((m) => m.role === "Leader").length !== 1)
    issues.push("Choose one leader");
  if (pool.filter(hero).length > 6) issues.push("Over six heroes");
  if (Object.hasOwn(lists, b.faction)) {
    if (pool.length > lists[b.faction][0]) issues.push("Over the roster limit");
    for (let m of pool) {
      let reason = limitIssue(m, m);
      if (reason) issues.push(m.type + " · " + reason);
    }
    if (
      pool.some((x) => x.type === "Trained Bear") &&
      !pool.some((x) => x.type === "Bear Tamer")
    )
      issues.push("Bear needs a tamer to deploy");
  }
  return [...new Set(issues)];
}
function recruit() {
  let arr = templates();
  if (!arr.length)
    return modal(
      "Custom recruitment",
      `<div class=full><b>${esc(b.faction)}</b><p>Use the faction rules to enter a profile. Open the warrior’s menu and select Save template to recruit that type again.</p>${sourceLinks()}</div>` +
        btn("Add Warrior", "fighter()", "plus", "gold full"),
    );
  let issues = rosterCheck();
  modal(
    "Recruit warriors",
    `<div class=full><b>${esc(b.faction)}</b><small>${active().length} / ${lists[b.faction]?.[0] || "∞"} warriors · ${b.gold} gc available</small><small>${sourceLinks()}</small><div class=accent>${issues.map(esc).join(" · ")}</div></div>` +
      btn("Custom warrior", "fighter()", "pencil", "full") +
      arr
        .map(({ m, cost, limit }, i) => {
          let reason =
            limitIssue(m) || (cost > b.gold ? "Insufficient gold" : "");
          return `<button type=button class="full recruit" ${reason ? "disabled" : ""} onclick="fighter(undefined,false,${i})">${portrait(m)}<span>${esc(m.type)}<small>${reason || esc(m.role) + " · " + m.xp + " XP · " + active().filter((x) => x.type === m.type).length + "/" + limit}</small></span><b class="accent right">${cost} gc</b></button>`;
        })
        .join("") +
      "<small class=full>Custom profiles allow house rules. Check equipment, magic, and special requirements against your faction rules.</small>",
  );
}
function presetChange(el) {
  let f = $("[name=faction]");
  f.value = el.value;
  if ($("[name=gold]"))
    $("[name=gold]").value = el.value.startsWith("Marienburg") ? 600 : 500;
  if (!el.value) f.focus();
}

Object.assign(lists, extraLists);
const aliases = {
  Reiklanders: "Reikland Mercenaries",
  Middenheimers: "Middenheim Mercenaries",
  Marienburgers: "Marienburg Mercenaries",
  "Orc Mob": "Orcs & Goblins",
  "Bretonnian Knights": "Bretonnians",
  "Outlaws of Stirwood Forest, The": "Outlaws of Stirwood Forest",
  "Restless Dead, The": "The Restless Dead",
  "Sons Of Hashut": "The Sons of Hashut",
  Snotlings: "Snotling Warband",
};
for (let n of Object.keys(directory)) {
  let original =
    aliases[n] ||
    Object.keys(lists).find((v) => v.toLowerCase() === n.toLowerCase());
  if (original && original !== n) {
    directory[original] ??= directory[n];
    delete directory[n];
  }
}
const settingsList =
  "Mordheim|Lustria|Albion|Athel Loren|Border Town Burning|Chaos Wastes|Desolation|Empire in Flames|The Enemy Within|Karak Azgal|Karak Eight Peaks|Khemri|Mousillon|Mutiny in Marienburg|The Nemesis Crown|The Procession of Morr|Relics of the Crusades|Sartosa|The Sealed City|Sylvania|Vampire Hunters|The WarpStones Belong to Us".split(
    "|",
  );
function sourceLinks() {
  let f = b.faction,
    url = Object.hasOwn(sources, f)
      ? "https://mordheimer.net" + sources[f]
      : Object.hasOwn(directory, f)
        ? "https://broheim.net/" + directory[f]
        : "https://mordheimer.net/docs/warbands";
  return `<a target=_blank rel=noopener href="${esc(url)}">Faction rules</a> · <a target=_blank rel=noopener href="https://broheim.net/campaigns.html">Setting rules</a>`;
}
function factionFields(x) {
  return `<label class=full>Setting<input name=setting list=settings value="${esc(x.setting || "Mordheim")}"><datalist id=settings>${options(settingsList)}</datalist></label><label class=full>Recruitment list<select onchange="presetChange(this)"><option value="">Custom faction</option>${[
    "Core & Grade 1a",
    "Extended profiles · review special rules",
    "Community directory · enter stats manually",
  ]
    .map(
      (v, i) =>
        `<optgroup label="${v}">${options(
          [
            Object.keys(lists).slice(0, 15),
            Object.keys(extraLists).sort(),
            Object.keys(directory)
              .filter((n) => !Object.hasOwn(lists, n))
              .sort(),
          ][i],
          x.faction,
        )}</optgroup>`,
    )
    .join("")}</select></label>`;
}
const die = (s = 6) => {
  let a = new Uint32Array(1);
  do crypto.getRandomValues(a);
  while (a[0] >= 4294967296 - (4294967296 % s));
  return (a[0] % s) + 1;
};
const progress = (m) =>
  hero(m)
    ? [
        2, 4, 6, 8, 11, 14, 17, 20, 24, 28, 32, 36, 41, 46, 51, 57, 63, 69, 76,
        83, 90,
      ]
    : [2, 5, 9, 14];
const noXp = (m) =>
  /^(warhound|giant rat|rat ogre|cave squig|zombie|dire wolf|troll|chaos warhound|trained bear|plague bearer|nurgling|plague cart)s?$/i.test(
    m.type,
  );
function gain(m, n) {
  if (!noXp(m))
    m.pending =
      (m.pending || 0) +
      progress(m).filter((t) => t > m.xp && t <= m.xp + n).length;
  m.xp += n;
}
function rollAdvance(i) {
  let m = b.members[i],
    a = die(),
    c = die(),
    t = a + c,
    r = die(),
    result,
    roll = a + " + " + c + " = " + t;
  if (hero(m)) {
    result =
      t === 6
        ? [r < 4 ? "S" : "A"]
        : t === 7
          ? ["WS", "BS"]
          : t === 8
            ? [r < 4 ? "I" : "Ld"]
            : t === 9
              ? [r < 4 ? "W" : "T"]
              : ["Skill or spell"];
    if ([6, 8, 9].includes(t)) roll += " · D6 " + r;
  } else
    result =
      t < 5
        ? ["I"]
        : t === 5
          ? ["S"]
          : t < 8
            ? ["WS", "BS"]
            : t === 8
              ? ["A"]
              : t === 9
                ? ["Ld"]
                : ["Promote to Hero"];
  let skill = result[0] === "Skill or spell",
    promotion = t >= 10 && !hero(m);
  modal(
    "Advance · " + m.name,
    `<div class=full><b class=accent>${roll}</b><p>${esc(result.join(" or "))}</p><small>${promotion ? "Promotion grants a Hero roll. Reroll if ineligible." : "Check racial caps and previous increases. Apply the same result to eligible group members manually."}</small></div>` +
      (skill
        ? field("New skill or spell", "choice")
        : select("Increase", "choice", result)) +
      btn("Reroll", "rollAdvance(" + i + ")", "dices"),
    (d) => {
      if (promotion && active().filter(hero).length >= 6)
        return fail("Six heroes already. Reroll this result.");
      if (promotion) m.role = "Hero";
      else if (skill) m.skills += (m.skills ? ", " : "") + d.choice;
      else {
        m.stats[keys.indexOf(d.choice)]++;
        if (d.choice === "W") m.hp++;
      }
      m.pending = Math.max(0, (m.pending || 0) - 1) + (promotion ? 1 : 0);
      m.notes += "\nAdvance at " + m.xp + " XP · " + roll + " · " + d.choice;
      save("Advance recorded");
    },
    "Apply advance",
  );
}
function injuryRoll(m) {
  let results = [],
    changes = [],
    lost = false,
    condition = "Healthy",
    xp = 0,
    miss = 0;
  function one(n) {
    let r = die(),
      s = "",
      d = " (" + r + ")";
    if (n <= 15) {
      s = "Dead";
      condition = "Dead";
      lost = true;
    } else if (n <= 21) {
      results.push(n + " · Multiple injuries × " + r);
      for (let j = 0; j < r; j++) {
        let t;
        do t = die() * 10 + die();
        while (t <= 21 || t === 61);
        one(t);
      }
      return;
    } else if ([22, 26, 31, 33, 34].includes(n)) {
      let k = { 22: "M", 26: "T", 31: "BS", 33: "I", 34: "WS" }[n];
      changes.push(k);
      s = (n === 31 ? "Lost eye · " : "") + "−1 " + k;
      if (
        n === 31 &&
        (m.notes.includes("Lost eye") ||
          changes.filter((k) => k === "BS").length > 1)
      )
        condition = "Retired";
    } else if (n === 23 || n === 25) {
      if (r > 1) miss++;
      s =
        (n === 23 ? "Arm · " : "Leg · ") +
        (r > 1
          ? "miss next battle"
          : n === 23
            ? "one arm lost"
            : "cannot run") +
        d;
    } else if (n === 24) s = (r <= 3 ? "Stupidity" : "Frenzy") + d;
    else if (n === 32) s = "Old wound · test before each battle";
    else if (n === 35) {
      let turns = die(3);
      miss += turns;
      s = "Deep wound · miss " + turns + " battle(s)";
    } else if (n === 36) {
      lost = true;
      s = "Robbed · lose equipment";
    } else if (n <= 55) s = "Full recovery";
    else if (n === 56)
      s =
        "Hatred · " +
        (r < 4
          ? "attacker or their leader"
          : r === 4
            ? "enemy leader"
            : r === 5
              ? "enemy warband"
              : "enemy faction") +
        d;
    else if (n === 61 || n === 65) {
      condition = "Recovering";
      s =
        n === 61
          ? "Captured · resolve ransom"
          : "Pit fight · resolve separately";
    } else if (n <= 63) s = "Immune to fear";
    else if (n === 64) s = "Scars · causes fear";
    else {
      xp++;
      s = "Survived · +1 XP";
    }
    results.push(n + " · " + s);
  }
  if (hero(m) || m.role === "Hired Sword") one(die() * 10 + die());
  else {
    let r = die();
    if (r < 3) {
      condition = "Dead";
      lost = true;
    }
    results.push(r + " · " + (lost ? "Dead" : "Full recovery"));
  }
  if (miss && condition === "Healthy") condition = "Recovering";
  return { results, condition, xp, lost, changes, miss };
}
function injury(i) {
  let m = b.members[i],
    o = injuryRoll(m);
  modal(
    "Injury · " + m.name,
    `<article class=full><small>${hero(m) || m.role === "Hired Sword" ? "D66" : "D6"}</small><p>${o.results.join("\n")}</p><b>${o.condition}</b>${o.lost ? "<p class=danger>Assigned gear will be removed.</p>" : ""}</article>` +
      btn("Reroll", "injury(" + i + ")", "dices"),
    () => {
      m.status = o.condition;
      m.hp = alive(m) ? m.stats[5] : 0;
      gain(m, o.xp);
      if (o.lost) b.items = b.items.filter((x) => x.owner !== m.id);
      o.changes.forEach((k) => {
        let j = keys.indexOf(k);
        m.stats[j] = Math.max(0, m.stats[j] - 1);
      });
      m.notes += "\n" + today() + " · " + o.results.join(" / ");
      save("Injury recorded");
    },
    "Apply result",
  );
}
const prices = [
  [45, 40, 35, 30, 30, 25],
  [60, 55, 50, 45, 40, 35],
  [75, 70, 65, 60, 55, 50],
  [90, 80, 70, 65, 60, 55],
  [110, 100, 90, 80, 70, 65],
  [120, 110, 100, 90, 80, 70],
  [145, 130, 120, 110, 100, 90],
  [155, 140, 130, 120, 110, 100],
];
const finds = [
  "Well|Shop|Corpse|Straggler|Cart|Hovels",
  "Tavern|Smithy|Prisoners|Fletcher|Market hall|Favour",
  "Gunsmith|Shrine|Townhouse|Armourer|Graveyard|Catacombs",
  "Moneylender|Laboratory|Jewelsmith|Merchant|Shattered building|Catacomb entrance",
  "Pit|Treasure|Dwarf smithy|Fallen warband|Arena|Noble villa",
];
function alternateIncome() {
  modal(
    "Setting income",
    field("Location or event", "event", "Exploration") +
      num("Dice to roll", "qty", 1, 1, 30) +
      num("Sides per die", "sides", 6, 2, 100) +
      btn("Roll", "altRoll()", "dices") +
      "<div class=full id=rolled></div>" +
      num("Net " + esc(b.unit || "gc"), "gold", 0, -b.gold) +
      num("Net " + esc(b.resource || "shards"), "stone", 0, -b.stone) +
      area("Finds and special results", "notes") +
      "<small class=full>" +
      sourceLinks() +
      "</small>",
    (d) => {
      let note = d.event + " · " + $("#rolled").textContent + " " + d.notes;
      record(note, d.gold, d.stone);
      if (b.games[0]) b.games[0].notes += "\n" + note;
      save("Income recorded");
    },
    "Record income",
  );
}
function altRoll() {
  let f = $("form").elements;
  if (!f.qty.reportValidity() || !f.sides.reportValidity()) return;
  let a = Array.from({ length: +f.qty.value }, () => die(+f.sides.value));
  $("#rolled").textContent =
    a.join(" + ") + " = " + a.reduce((x, y) => x + y, 0);
}
function explore() {
  let g = b.games[0],
    count =
      g?.scouts ??
      active().filter(
        (m) => hero(m) && !["Recovering", "Out of action"].includes(m.status),
      ).length;
  modal(
    "Exploration & income",
    btn("Use setting-specific rewards", "alternateIncome()", "map", "full") +
      `<small class=full>Standard Mordheim tables · adjust dice for your scenario. Keep up to six, choose one matching set and resolve special finds separately. Sell once per post-battle sequence.</small>` +
      num(
        "Exploration dice",
        "dice",
        g?.explored ? 0 : count + (g?.result === "Win" ? 1 : 0),
        0,
        20,
      ) +
      btn("Roll dice", "exploreDice()", "dices") +
      `<label class=full>Kept dice · editable<input name=kept placeholder="e.g. 5 5 5 3"></label>` +
      num(
        "Bonus shards",
        "bonus",
        b.faction === "Dwarf Treasure Hunters" && !g?.explored ? 1 : 0,
        0,
        100,
      ) +
      num("Warriors for sale", "size", Math.max(1, active().length), 1) +
      num("Shards to sell", "sell", 0) +
      num("Gold adjustment", "adjust", 0, -b.gold) +
      `<article id=calc class=full></article><small class=full><a href="https://mordheimer.net/docs/campaigns/income" target=_blank rel=noopener>Exploration results</a> · ${sourceLinks()}</small>`,
    (d) => {
      let o = calc();
      if (!o || d.sell > b.stone + o.amount)
        return fail("Check kept dice and available shards.");
      if (!o.amount && !d.sell && !d.adjust)
        return fail("Enter dice, a sale or an adjustment.");
      if (g && ((g.explored && o.amount) || (g.sold && d.sell)))
        return fail(
          "Already recorded for this battle. Use Adjust Funds for corrections.",
        );
      if (g) {
        if (o.amount) g.explored = true;
        if (d.sell) g.sold = true;
        g.notes += "\n" + o.note;
      }
      record(o.note, o.gold, o.amount - d.sell);
      save("Treasury updated");
    },
    "Update treasury",
  );
  $("form").oninput = calc;
  calc();
}
function exploreDice() {
  let f = $("form").elements;
  if (!f.dice.reportValidity()) return;
  let r = Array.from({ length: +f.dice.value }, () => die());
  f.kept.value = r.slice(0, 6).join(" ");
  f.kept.dataset.roll = r.join(" ");
  calc();
}
function calc() {
  let f = $("form").elements,
    values = f.kept.value.trim(),
    r = values ? values.split(/[ ,]+/).map(Number) : [],
    out = $("#calc");
  if (r.length > 6 || r.some((n) => !Number.isInteger(n) || n < 1 || n > 6)) {
    out.textContent = "Keep up to six dice between 1 and 6.";
    return;
  }
  let t = r.reduce((a, v) => a + v, 0),
    amount =
      [1, 6, 12, 18, 25, 31, 36].filter((n) => n <= t).length +
      (t ? +f.bonus.value : 0),
    sell = +f.sell.value,
    gold =
      (sell > 0 && +f.size.value >= 1 && Number.isInteger(sell)
        ? prices[Math.min(8, sell) - 1][
            Math.min(5, Math.floor((+f.size.value - 1) / 3))
          ]
        : 0) + Number(f.adjust.value);
  let found = [...new Set(r)]
    .map((v) => finds[r.filter((x) => v === x).length - 2]?.split("|")[v - 1])
    .filter(Boolean)
    .join(" or ");
  let note =
    (t
      ? "Exploration " +
        r.join("+") +
        " = " +
        t +
        " · " +
        amount +
        " shards" +
        (found ? " · " + found : "") +
        " · "
      : "") +
    "Sold " +
    sell +
    " shards · " +
    gold +
    " gc";
  out.innerHTML = `<small>Rolled ${esc(f.kept.dataset.roll || "—")}</small><p>${note}</p><b class=accent>Balance · ${b.stone + amount - sell} shards · ${b.gold + gold} gc</b>`;
  return { amount, gold, note };
}

function toolsMenu() {
  let issues = rosterCheck();
  modal(
    "Campaign tools",
    btn(b.live ? "Resume battle" : "Start battle", "live()", "swords", "gold") +
      btn("Exploration", "explore()", "gem") +
      btn("Print roster", "sheet()", "printer") +
      btn("Edit warband", "bandForm()", "pencil") +
      `<div class=full><small>${sourceLinks()}</small><p class=accent>${esc(issues.join("\n") || "Roster basics checked")}</p><small>Review special restrictions and equipment separately. Advances track XP gained after recruitment. Use the warrior menu for manual rolls.</small></div>` +
      b.members
        .map((m, i) =>
          alive(m)
            ? `<div class="full row line wrap"><b class=scroll>${esc(m.name)}<small>${m.xp} XP · ${m.pending ? esc(m.pending) + " pending" : noXp(m) ? "No XP" : "Next " + (progress(m).find((n) => n > m.xp) || "—")}</small></b>${btn("Injury", "injury(" + i + ")", "heart-pulse", m.status === "Out of action" ? "right gold" : "right") + btn("Advance", "rollAdvance(" + i + ")", "dices", m.pending ? "gold" : "")}</div>`
            : "",
        )
        .join(""),
  );
}
function live() {
  if (!b.live) {
    modal(
      "Start battle",
      field("Opponent", "enemy") +
        field("Scenario", "scenario", "Skirmish") +
        select("First side", "side", ["Warband", "Opponent"]) +
        `<p class="full muted">${esc(rosterCheck().join("\n"))}\nCurrent HP and conditions carry into battle. Each turn saves automatically.</p>`,
      (d) => {
        b.live = {
          ...d,
          round: 1,
          notes: "",
          original: b.members.map((m) => [m.id, m.hp, m.status]),
          kills: {},
        };
        save("Battle started");
        live();
      },
      "Start battle",
    );
    return;
  }
  let l = b.live;
  modal(
    "Round " + l.round + " · " + l.side,
    `<div class="full row wrap"><b class=scroll>${esc(l.scenario)} vs. ${esc(l.enemy)}</b>${btn("Next turn", "turn()", "hourglass", "right gold")}</div>` +
      b.members
        .map((m, i) =>
          alive(m)
            ? `<div class="row full line wrap"><div class=scroll><b>${esc(m.name)}</b><small>${esc(m.status)} · ${m.hp}/${m.stats[5]} HP · ${Number(l.kills[m.id] || 0)} kills</small></div>${btn("", "hit(" + i + ",-1)", "minus", "right", "Lose HP") + btn("", "hit(" + i + ",1)", "plus", "", "Restore HP") + btn("Edit", "combatant(" + i + ")")}</div>`
            : "",
        )
        .join("") +
      `<label class=full>Battle notes<textarea onchange="b.live.notes=this.value;persist()">${esc(l.notes)}</textarea></label>` +
      btn("Cancel battle", "abandon()", "", "danger") +
      btn("Finish & log", "battle()", "scroll-text", "gold"),
  );
}
function turn() {
  let l = b.live;
  l.ticks = (l.ticks || 0) + 1;
  l.round = 1 + Math.floor(l.ticks / 2);
  l.side = l.side === "Warband" ? "Opponent" : "Warband";
  persist();
  render();
  live();
}
function hit(i, n) {
  let m = b.members[i];
  m.hp = Math.max(0, Math.min(m.stats[5], m.hp + n));
  m.status =
    m.hp === 0 ? "Knocked down" : m.hp < m.stats[5] ? "Injured" : "Healthy";
  let y = dlg.scrollTop;
  persist();
  render();
  live();
  dlg.scrollTop = y;
}
function combatant(i) {
  let m = b.members[i];
  modal(
    m.name,
    num("HP", "hp", m.hp, 0, m.stats[5]) +
      num("Kills this battle", "kills", b.live.kills[m.id] || 0) +
      select("Condition", "status", states.slice(0, -2), m.status),
    (d) => {
      m.hp = d.hp;
      m.status = d.status;
      b.live.kills[m.id] = d.kills;
      persist();
      render();
      live();
    },
  );
}
function abandon() {
  if (!confirm("Discard battle and restore starting HP and conditions?"))
    return;
  for (let [id, hp, status] of b.live.original) {
    let m = b.members.find((x) => x.id === id);
    if (m) {
      m.hp = hp;
      m.status = status;
    }
  }
  delete b.live;
  save("Battle discarded");
}
function sheet() {
  let el = document.createElement("div");
  el.id = "paper";
  el.innerHTML = `<h2>${esc(b.name)} · ${esc(b.faction)}</h2><p>${esc(b.setting || "Mordheim")} · ${today()} · ${b.gold} gc · ${b.stone} shards · Rating ${active().reduce((a, m) => a + m.xp + m.base, 0)} · ${outcomes.map((r) => r + " " + b.games.filter((g) => g.result === r).length).join(" / ")}</p>${active()
    .map(
      (m) =>
        `<article><b>${esc(m.name)} · ${esc(m.type)} · ${esc(m.role)}</b> · ${esc(m.status)} · HP ${m.hp}/${m.stats[5]} · ${m.xp} XP · ${m.kills} kills<br>${keys.map((k, i) => k + " " + m.stats[i]).join("　 ")}<br>Gear · ${esc(
          b.items
            .filter((x) => x.owner === m.id)
            .map((x) => x.name)
            .join(", ") || "—",
        )}<br>Skills · ${esc(m.skills || "—")}<br>${esc(m.notes)}</article>`,
    )
    .join("")}<p>Stash · ${esc(
    b.items
      .filter((x) => !x.owner)
      .map((x) => x.name)
      .join(", "),
  )}\n${esc(b.notes)}</p>`;
  $("#paper")?.remove();
  document.body.append(el);
  dlg.close();
  window.print();
}
function saveTemplate(i) {
  let m = structuredClone(b.members[i]);
  modal(
    "Save recruitment template",
    field("Profile name", "type", m.type || m.name) +
      num("Cost (gc)", "cost", m.paid || 0) +
      num("Starting XP", "xp", m.xp) +
      num("Limit", "limit", 99, 1),
    (d) => {
      m.type = m.name = d.type;
      m.hp = m.stats[5];
      m.kills = m.pending = 0;
      m.status = "Healthy";
      m.xp = d.xp;
      (b.patterns ??= []).push({ m, cost: d.cost, limit: d.limit });
      save("Template added to recruitment");
    },
  );
}
function persist() {
  try {
    localStorage.setItem(key, JSON.stringify(db));
    scheduleSync();
  } catch {
    alert("Storage unavailable. Export a backup before leaving.");
  }
}
