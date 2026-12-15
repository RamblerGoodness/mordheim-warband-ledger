const extraLists = {
  "Amazons (Mordheim)": [
    15,
    "Priestess:70:444331418:1:20|Champions:35:443331317:2:8|Totem Warriors:30:442331317:2:8|Amazon warriors:25:433331317:|Scouts:30:433331317:3",
  ],
  "Amazons (Lustria)": [
    15,
    "Serpent Priestess:70:444331418:1:20|Eagle Warriors:35:443331317:2:8|Piranha Warriors:30:434331417:2:8|Amazon warriors:25:433331317:|Jaguar Warriors:30:433331317:3",
  ],
  "Arabian Tomb Raiders": [
    15,
    "Sheikh:60:444331418:1:20|Champions:40:443331317:2:8|Mystic:40:422331317:1:8|Bedouin:35:433331317:2|Nomad Warriors:25:433331317:|Slaves:15:422331316:5",
  ],
  "Black Orcs": [
    12,
    "Black Orc Boss:90:444441318:1:20|Black Orcs:60:443441317:2:8|Young’uns:25:422341216:2:0|Orc Boyz:25:433341216:|Orc Shootaz:25:433341216:|Orc Nuttaz:40:432341210:4|Troll:200:631543134:1",
  ],
  Bretonnians: [
    12,
    "Questing Knight:80:443431418:1:20|Knights Errant:50:433331317:2:8|Squires:15:422331316:3:0|Men-at-Arms:25:433331317:8|Bowmen:20:433331316:",
  ],
  "Dark Elves": [
    12,
    "High Born:70:554331619:1:20|Beastmaster:45:544331618:1:8|Fellblades:40:554331618:2:12|Dark Elf Sorceress:55:544331618:1:12|Corsairs:35:544331618:|Shades:30:533331518:5|Cold One Beasthounds:30:630441114:2",
  ],
  "Dwarf Rangers": [
    12,
    "Runesmith:85:35434121A:1:20|Apprentice Runesmith:40:332341218:1:0|Dwarf Troll Slayers:50:343341219:2:8|Dwarf Longbeards:50:353341319:5|Dwarf Clansmen:40:343341219:|Dwarf Crossbowmen:40:343341219:5|Beardlings:25:332341218:",
  ],
  "Forest Goblins": [
    20,
    "Chieftain:50:434331417:1:17|Braves:20:423331316:4:6|Shaman:20:423331416:1:6|Forest Goblins:15:423331316:|Red Toof Goblins:25:423331316:5|Sluggas:20:423331316:5|Gigantic Spider:200:630553424:1",
  ],
  "Gunnery School of Nuln": [
    15,
    "Senior Gunnery Officer:60:444331418:1:20|Instructor:45:434331417:1:12|Senior Student:45:443331317:1:8|Underclassmen:20:432331316:2:0|Sons of the Guns:25:433331317:|Marksmen:30:434331317:7|Pistoliers:35:443331317:5",
  ],
  "Hochland Bandits": [
    12,
    "Bandit Prince:60:443331418:1:20|Footpads:45:433331317:2:8|Duelist:45:444331417:1:12|Huckster:40:423231316:1:8|Thugs:30:433431317:|Looters:25:424331316:4|Blackhearts:35:433331317:2|Poachers:35:434331317:2|Gutterscum:10:422331316:",
  ],
  "Horned Hunters": [
    12,
    "Horned Hunter:60:444331418:1:20|Priest of Taal:45:423331317:1:8|Initiates:40:433331317:3:12|Drunken Gang:30:433331317:5|Zealots:20:422331317:|Warhounds:15:640431415:5",
  ],
  "Imperial Outriders": [
    12,
    "Knight:85:443331418:1:20|Outriders:65:443331317:2:8|Scouts:45:422331316:2:0|Chasseurs:55:434331317:5|Hussars:60:433331317:5|Grooms:50:432331316:2",
  ],
  Lizardmen: [
    20,
    "Skink Priest:60:634331517:1:20|Saurus Totem Warrior:60:440441218:1:11|Skink Great Crests:30:633321417:2:8|Skink Braves:20:623321416:|Saurus Braves:40:430441117:4|Kroxigor:200:630543138:1",
  ],
  Mootlanders: [
    20,
    "Moot Elder:55:435221619:1:20|Master Chef:35:434321519:1:8|Halfling Thieves:25:434221519:3:0|Warriors:15:424221518:|Scouts:20:424221518:",
  ],
  "Norse Explorers": [
    15,
    "Jarl:70:443431428:1:20|Beserkers:50:443431317:2:11|Wulfen:90:640442427:1:11|Bondsmen:15:432331216:2:0|Marauders:25:443331317:|Hunters:25:433331317:5|Wolves:15:930331315:5",
  ],
  "Outlaws of Stirwood Forest": [
    15,
    "Bandit Leader:60:444331418:1:20|Champions:35:434331317:2:8|Cleric:35:433331317:1:8|Petty Thieves:20:423331316:2:0|Marksmen:25:434331317:7|Outlaws:25:433331317:",
  ],
  Pirates: [
    15,
    "Pirate Captain:60:443331418:1:20|Ship’s Mates:35:443331317:2:8|Cabin Boys:15:422331316:2:0|Crew:25:433331317:|Gunners:25:433331317:7|Boatswains:32:433331317:5|Swabbies:0:422331316:5",
  ],
  "Pit Fighters": [
    15,
    "Pit King:80:443441428:1:20|Dwarf Troll Slayer:50:343341219:1:8|Pit Veterans:35:443431417:2:8|Pit Fighters:35:443331317:|Pursuers:25:433331317:7|Ogre Pit Fighter:165:632443327:1",
  ],
  "Shadow Warriors": [
    12,
    "Shadow Master:70:555331619:1:20|Shadow Walker:45:554331618:3:12|Shadow Weaver:55:544331618:1:12|Shadow Warrior:35:544331618:|Shadow Warrior Novices:25:533331517:",
  ],
  "Skaven of Clan Pestilens": [
    15,
    "Plague Priest:85:544441517:1:20|Pestilens Sorcerer:45:533331416:1:8|Plague Monks:45:543341516:2:8|Monk Initiates:20:523221414:2:0|Plague Novices:20:533331415:|Giant rats:15:620331414:|Rat ogre:210:633553434:1",
  ],
  Tileans: [
    15,
    "Captain:60:444331428:1:20|Champions:35:443331417:2:8|Youngbloods:15:422331316:2:0|Warriors:25:433331317:|Marksmen:25:433331317:7|Duelists:35:443331417:5",
  ],
  "Tomb Guardians": [
    15,
    "Tomb Lord:150:443453328:1:20|Liche Priest:55:422331317:1:8|Acolytes:20:422331317:2:0|Skeleton warriors:20:422331215:|Tomb Guardians:30:432431315:2|Tomb Scorpions:15:520021414:3",
  ],
  "Battle Monks of Cathay": [
    15,
    "Emissary:60:434331418:1:20|Officer:40:443331417:1:12|Dragon Monks:55:443331418:3:15|Soldiers:25:433331317:|Warrior Monks:35:433331417:5|Raging Peasants:10:422331316:5",
  ],
  "Black Dwarfs": [
    15,
    "Sorcerer:85:343341219:1:20|Bull Centaur:100:843441329:1:10|Gaolers:50:343341219:2:8|Informers:15:433331317:|Chaos Dwarfs:40:343341219:5",
  ],
  "Bretonnian Chapel Guard": [
    15,
    "Questing Knight:75:443431418:1:20|Damsel:35:423331417:1:12|Knights Errant:35:433331317:3:8|Squires:25:433331317:5|Battle pilgrims:30:433331317:5|Bowmen:15:423331314:7",
  ],
  "Court of the Profane Pleasures": [
    15,
    "Slaaneshi Whipmaster:70:443331418:1:8|Slaaneshi Danseuse:70:444331417:1:8|Slaaneshi Flesh Merchant:65:443431317:1:8|Slaaneshi Priest of Obscene:50:433331418:1:8|Slaaneshi Devout:65:433331317:1:6|Slaaneshi Chaos Hounds:15:740431313:3|Slaaneshi Beastmen:35:543341416:3|Slaaneshi Wretches:10:422331315:|Cultists:25:433331317:5",
  ],
  "The Cursed Cavalcade": [
    10,
    "Aristocrat:70:444331418:1:20|Companions:45:444331417:2:8|Twisted Scholar:25:422331317:1:4|Cursed Piper:40:433331317:1:6|Thrall:25:433331316:|Captured Thrall:0:433331315:5|Great Bear:140:530552326:1|Wild Beasts:45:630441525:2|Fighting Ape:95:630441525:1|Nightmare:95:820331215:",
  ],
  "Lustrian Reavers": [
    10,
    "Conqueror:150:443442327:1:24|Saurus Slayer:135:443431428:1:20|Reaver Beastmaster:90:444431418:1:20|Estalian Warhound:25:640431415:2|Barbary Monkey:40:640331526:1|Tilean Hunting Hawk:30:C40431510:1|Jungle Shadow:90:444431418:1:20|Trapmaster:140:444331418:1:17|Prospects:35:433331317:5",
  ],
  Maneaters: [
    12,
    "Captain:145:643443328:1:20|Youngbloods:45:622342216:3:8|Mountain Guide:145:643443328:1:0|Bulls:140:632443237:2|Half-growns:85:632442227:|Sabretusks:125:840442434:2",
  ],
  "Marauders of Chaos": [
    15,
    "Marauder Chieftain:95:453441518:1:20|Seer:45:443331418:1:8|Champions:45:443431417:2:8|Condemned:55:403001407:1:8|Chaos Marauders:35:443331417:|Warhounds of Chaos:15:740431315:5|Spawn of Chaos:180:03045320A:1",
  ],
  "Merchant Caravans": [
    12,
    "Merchant:50:423331318:1:20|Apprentice:15:422331316:1:0|Knights Vanguard:45:443331417:2:8|Magician:40:422331418:1:8|Sell-swords:25:433331317:|Marksmen:30:434331317:5|Blackguards:35:433331317:3",
  ],
  "Night Goblins": [
    20,
    "Big Boss:45:433331317:1:17|Shaman:50:423331316:1:10|Bosses:25:433331316:4:6|Night Goblins:15:423331315:|Fanatics:20:423331315:2|Cave Squigs:15:040431415:5|Troll:200:631543134:1|Snotling Mob (consists of 5 Snotlings):50:422221314:1",
  ],
  "Night Goblins (web)": [
    20,
    "Boss:45:434331417:1:17|Squig Herder:35:433331416:1:6|Goonz:20:433331316:3:4|Shaman:25:423331416:1:6|Night Goblin Warriors:15:423331315:|Night Goblin Fanatics:20:433331315:3|Cave Squigs:15:040431415:5|Snotlings:10:422221314:5|Great Squig:210:040553435:1|Troll:200:631543134:1",
  ],
  "The Restless Dead": [
    12,
    "Liche:125:422224418:1:20|Necromancer:40:433331317:1:8|Grave Guards:35:432331216:3:6|Zombies:15:420331115:|Skeletons:20:422331215:8|Wights:30:422331216:3|Scarecrows:65:53030132A:2",
  ],
  "The Sons of Hashut": [
    14,
    "Apprentice Sorcerer:85:343341319:1:20|Bull Centaur:75:743441329:1:12|Chaos Dwarf Champions:50:353341219:2:8|Chaos Dwarf Warriors:40:343341219:6|Blunderbuss Chaos Dwarfs:40:343341219:3|Hobgoblins:15:423331316:",
  ],
  "Bretonnian Grail Companions": [
    15,
    "Grail Knight:125:440441419::24|Damsel of the Lady:35:432331317:1:11|Knight of the Realm:60:440431317:2:10|Battle Pilgrims:15:422331316:|Hunters:25:423331315:3|Hedge Knights:35:430341317:5|Grail Reliquae:75:42033424A:1",
  ],
  "Dreamwalkers, Cult of Morr": [
    12,
    "Dreamer:70:444331418:1:20|Priest Of Morr:35:422331419:1:8|Black Guards Of Morr:55:443431318:2:8|The Andanti:40:443331317:1:6|Death's Heads Of Ostermark:40:443331317:5|Morr Worshwishpers:25:433331317:",
  ],
  Druchii: [
    12,
    "Noble:75:554331619:1:20|Sorceress:45:533331518:1:8|Beastmaster:40:543331518:1:8|Lordlings:45:544331618:2:8|Corsairs:35:543331518:|Shades:35:534331518:5|Witch Elves:45:543331518:3|Slavehounds:25:740431415:3",
  ],
  "Dwarf Slayer Cult": [
    12,
    "Giant Slayer:85:354341319:1:20|Doomseeker:55:343341219:2:8|Rememberer:40:333341218:1:0|Troll Slayers:40:343341219:|Axe Hurlers:40:333341219:5|Stubbles:25:332341218:",
  ],
  "Grave Robbers": [
    15,
    "Graver:60:444331418:1:20|Grave Robbers:25:433331317:2:2|Junior Medic:40:422331316:1:4|Lookouts:15:422331317:2:0|Thugs:25:433331317:",
  ],
  Halflings: [
    20,
    "Halfling Elder:60:435331519:1:20|Halfling Cook:35:442331418:1:8|Halfling Thief:30:424221518:1:8|Halfling Youths:10:423221417:2:0|Halfling Scouts:20:424221418:7|Halfling Warriors:25:433331418:5|Piggies:20:540341314:4|Village Ogre:140:632443327:1",
  ],
  "Masters of Horror": [
    12,
    "Mad Scientist:60:433331418:1:20|Thrall:70:533441517:1:8|Wolfman:65:633432227:1:8|Hunchbacks:25:422331317:2:0|Zombies:20:420341115:|Flesh Construct:80:430452226:1|The Bitten:40:422431416:3",
  ],
  Mazzalupo: [
    15,
    "Wandering knight:70:444331418:1:20|Master of finances:25:422331317:1:0|Fallen noble:40:443331317:2:8|Squire:20:422331316:1:0|Sheepherders:30:433431317:2|Churl:20:422331416:|Black sheep:10:620331414:5",
  ],
  "Necrarchs, the Soul Stealers": [
    15,
    "Necrarch Vampire:110:633442618:1:20|Thrall:60:533441517:1:8|Acolytes:35:433331317:3:0|Skeletal Warriors:20:433331315:5|Zombies:15:420331115:|Abomination:190:430453235:1|Waifs:20:422331317:5",
  ],
  "Nipponese Expedition": [
    12,
    "Hatamoto:60:444331418:1:20|Vim-To Mage:45:432331417:1:8|Shinobi:70:444331417:1:15|Retainers:40:444331317:2:8|Ashigaru:20:422331316:|Onnabushi:30:433331317:2|Warrior Monks:30:433331417:3",
  ],
  "Ogre Hunting Party": [
    20,
    "Ogre Hunter:145:643443328:1:20|Trappers:30:424231316:3:8|Sabre-Baiter:20:423231415:1:0|Gnoblar Fighters:15:423231315:|Flingers:20:423231315:7|Sabretusk Cubs:50:630441414:3|Pigback Mount:50:520201315:",
  ],
  "Order of the Mare": [
    15,
    "Paragon:65:443431418::20|Dame of the Mare:55:433331318::8|Gallant:35:433431317::8|Esquiresses:15:422331316:2:0|Pilgrims:20:422331316:|Bowmen:20:433331316:7|Redeemed knights:35:443331317:5|Companion filly:45:840331425:1",
  ],
  "Outlaws of Stirwood Forest (Redux)": [
    15,
    "Bandit Leader:60:444331418:1:20|Champions:35:434331317:2:8|Cleric:35:433331317:1:8|Petty Thieves:20:423331317:2:0|Outlaws:25:433331317:|Marksmen:25:434331317:7",
  ],
  "Protectorate of Sigmar": [
    15,
    "Warrior Priest:80:443431418:1:20|Templars:45:443331317:2:12|Acolytes:25:432331317:2:8|Huntsman:45:434331317:1:2|Archers:35:434331317:5|Crusaders:25:433331317:5|Hounds:15:640431416:5",
  ],
  "Skaven of Clan Moulder": [
    20,
    "Packmaster:75:544331517:1:20|Stormvermin:40:543431416:2:8|Apprentices:25:533331415:2:4|Clanrats:20:533331415:5|Giant Rats:15:620331414:|Wolf Rats:30:930431414:3|Rat Ogres:200:633553434:2",
  ],
  "Snotling Warband": [
    30,
    "Bullied Goblin:35:433331416:1:20|Snotling BigSnotz:15:422221315:2:8|Snotling Scouts:20:512111514:2:4|Snotling Shaman:30:411111415:1:4|Snotling Shoota Team:25:423112324:5|Snotling Mobs:40:422223335:3|Snotling Wheelo:100:022432526:1|Runts:5:411111413:",
  ],
  "Sorcerous Society": [
    15,
    "Magus:75:433331418:1:20|Companions:45:444331318:2:8|Mages:35:422331317:2:8|Untrained:25:422331317:5|Grunts:25:433331317:",
  ],
  "Survivors of Strigos": [
    12,
    "Strigoi Vampire:115:644442628:1:20|Seer:40:423331317:1:12|Domnu:30:433331318:3:4|Strigany:25:433331317:5|Ghouls:40:422341325:|Giant Bats:40:630332316:2",
  ],
  "Vampire Hunters of Sylvania": [
    12,
    "Vampire Hunter:60:444331418:1:20|Priest of Morr:35:422331419:1:12|Slayers:25:433331318:3:8|Villagers:20:422331317:|Pilgrims:40:43344131A:4|Wolfhounds:15:640431415:4",
  ],
  "Wood Elves of Athel Loren": [
    12,
    "Hunt Master:60:545331619:1:20|Waywatchers:40:544331618:2:12|Forest mage:55:544331618:1:12|Deepwood Scouts:35:534331618:|Glade Guard:30:533331517:",
  ],
  Miragleans: [
    15,
    "Captain:60:444331428:1:20|Champions:35:443331417:2:8|Youngbloods:15:422331316:2:0|Warriors:25:433331317:|Marksmen:25:433331317:7|Duelists:35:443331417:5",
  ],
  Remasens: [
    15,
    "Captain:60:444331428:1:20|Champions:35:443331417:2:8|Youngbloods:15:422331316:2:0|Warriors:25:433331317:|Marksmen:25:433331317:7|Duelists:35:443331417:5",
  ],
  Trantios: [
    15,
    "Captain:60:444331428:1:20|Champions:35:443331417:2:8|Youngbloods:15:422331316:2:0|Warriors:25:433331317:|Marksmen:25:433331317:7|Duelists:35:443331417:5",
  ],
};
const sources = {
  "Amazons (Mordheim)": "/docs/warbands/grade-1b-warbands/amazons",
  "Amazons (Lustria)": "/docs/warbands/grade-1b-warbands/amazons-lustria",
  "Arabian Tomb Raiders":
    "/docs/warbands/grade-1b-warbands/arabian-tomb-raiders",
  "Black Orcs": "/docs/warbands/grade-1b-warbands/black-orcs",
  Bretonnians: "/docs/warbands/grade-1b-warbands/bretonnian",
  "Dark Elves": "/docs/warbands/grade-1b-warbands/dark-elves",
  "Dwarf Rangers": "/docs/warbands/grade-1b-warbands/dwarf-rangers",
  "Forest Goblins": "/docs/warbands/grade-1b-warbands/forest-goblins",
  "Gunnery School of Nuln":
    "/docs/warbands/grade-1b-warbands/gunnery-school-of-nuln",
  "Hochland Bandits": "/docs/warbands/grade-1b-warbands/hochland-bandits",
  "Horned Hunters": "/docs/warbands/grade-1b-warbands/horned-hunters",
  "Imperial Outriders": "/docs/warbands/grade-1b-warbands/imperial-outriders",
  Lizardmen: "/docs/warbands/grade-1b-warbands/lizardmen",
  Mootlanders: "/docs/warbands/grade-1b-warbands/mootlanders",
  "Norse Explorers": "/docs/warbands/grade-1b-warbands/norse",
  "Outlaws of Stirwood Forest":
    "/docs/warbands/grade-1b-warbands/outlaws-of-stirwood-forest",
  Pirates: "/docs/warbands/grade-1b-warbands/pirates",
  "Pit Fighters": "/docs/warbands/grade-1b-warbands/pit-fighters",
  "Shadow Warriors": "/docs/warbands/grade-1b-warbands/shadow-warriors",
  "Skaven of Clan Pestilens":
    "/docs/warbands/grade-1b-warbands/skaven-pestilens",
  Tileans: "/docs/warbands/grade-1b-warbands/tileans",
  "Tomb Guardians": "/docs/warbands/grade-1b-warbands/tomb-guardians",
  "Battle Monks of Cathay":
    "/docs/warbands/grade-1c-warbands/battle-monks-of-cathay",
  "Black Dwarfs": "/docs/warbands/grade-1c-warbands/black-dwarfs",
  "Bretonnian Chapel Guard":
    "/docs/warbands/grade-1c-warbands/bretonnian-chapel-guard",
  "Court of the Profane Pleasures":
    "/docs/warbands/grade-1c-warbands/court-of-the-profane-pleasures",
  "The Cursed Cavalcade": "/docs/warbands/grade-1c-warbands/cursed-cavalcade",
  "Lustrian Reavers": "/docs/warbands/grade-1c-warbands/lustrian-reavers",
  Maneaters: "/docs/warbands/grade-1c-warbands/maneaters",
  "Marauders of Chaos": "/docs/warbands/grade-1c-warbands/marauders-of-chaos",
  "Merchant Caravans": "/docs/warbands/grade-1c-warbands/merchant-caravans",
  "Night Goblins": "/docs/warbands/grade-1c-warbands/night-goblins",
  "Night Goblins (web)": "/docs/warbands/grade-1c-warbands/night-goblins-web",
  "The Restless Dead": "/docs/warbands/grade-1c-warbands/restless-dead",
  "The Sons of Hashut": "/docs/warbands/grade-1c-warbands/sons-of-hashut",
  "Bretonnian Grail Companions":
    "/docs/warbands/grade-2a-warbands/bretonnian-grail-companions",
  "Dreamwalkers, Cult of Morr":
    "/docs/warbands/grade-2a-warbands/dreamwalkers-cult-of-morr",
  Druchii: "/docs/warbands/grade-2a-warbands/druchii",
  "Dwarf Slayer Cult": "/docs/warbands/grade-2a-warbands/dwarf-slayer-cult",
  "Grave Robbers": "/docs/warbands/grade-2a-warbands/grave-robbers",
  Halflings: "/docs/warbands/grade-2a-warbands/halflings",
  "Masters of Horror": "/docs/warbands/grade-2a-warbands/masters-of-horror",
  Mazzalupo: "/docs/warbands/grade-2a-warbands/mazzalupo",
  "Necrarchs, the Soul Stealers":
    "/docs/warbands/grade-2a-warbands/necrarchs-the-soul-stealers",
  "Nipponese Expedition":
    "/docs/warbands/grade-2a-warbands/nipponese-expedition",
  "Ogre Hunting Party": "/docs/warbands/grade-2a-warbands/ogre-hunting-party",
  "Order of the Mare": "/docs/warbands/grade-2a-warbands/order-of-the-mare",
  "Outlaws of Stirwood Forest (Redux)":
    "/docs/warbands/grade-2a-warbands/outlaws-of-stirwood-forest-redux",
  "Protectorate of Sigmar":
    "/docs/warbands/grade-2a-warbands/protectorate-of-sigmar",
  "Skaven of Clan Moulder":
    "/docs/warbands/grade-2a-warbands/skaven-of-clan-moulder",
  "Snotling Warband": "/docs/warbands/grade-2a-warbands/snotlings",
  "Sorcerous Society": "/docs/warbands/grade-2a-warbands/sorcerous-society",
  "Survivors of Strigos":
    "/docs/warbands/grade-2a-warbands/survivors-of-strigos",
  "Vampire Hunters of Sylvania":
    "/docs/warbands/grade-2a-warbands/vampire-hunters-of-sylvania",
  "Wood Elves of Athel Loren":
    "/docs/warbands/grade-2a-warbands/wood-elves-of-athel-loren",
  Miragleans: "/docs/warbands/grade-1b-warbands/tileans",
  Remasens: "/docs/warbands/grade-1b-warbands/tileans",
  Trantios: "/docs/warbands/grade-1b-warbands/tileans",
};
const profileNotes = {
  "Orc Nuttaz":
    "Special profile (M through Ld) 4 3 2 3 4 1 2 1 5*. Resolve variable values with the faction rules.",
  "Saurus Totem Warrior":
    "Special profile (M through Ld) 4 4 0 4 4 1 2 1+1 8. Resolve variable values with the faction rules.",
  "Saurus Braves":
    "Special profile (M through Ld) 4 3 0 4 4 1 1 1+1 7. Resolve variable values with the faction rules.",
  "Tomb Scorpions":
    "Special profile (M through Ld) 5 2 - 2* 2 1 4 1 4. Resolve variable values with the faction rules.",
  "Tilean Hunting Hawk":
    "Special profile (M through Ld) 12 4 0 4 3 - 5 1 -. Resolve variable values with the faction rules.",
  Condemned:
    "Special profile (M through Ld) 4 D6 3 D6 D6 1 4 D3 7. Resolve variable values with the faction rules.",
  "Spawn of Chaos":
    "Special profile (M through Ld) 2D6 3 0 4 5 3 2 D6+1 10. Resolve variable values with the faction rules.",
  "Cave Squigs":
    "Special profile (M through Ld) 2d6 4 0 4 3 1 4 1 5. Resolve variable values with the faction rules.",
  "Great Squig":
    "Special profile (M through Ld) 3D6 4 0 5 5 3 4 3 5. Resolve variable values with the faction rules.",
  Scarecrows:
    "Special profile (M through Ld) 5 3 0 3 3(6) 1 3 2 10. Resolve variable values with the faction rules.",
  "Grail Knight":
    "Special profile (M through Ld) 4 4 -- 4 4 1 4 1 9. Resolve variable values with the faction rules.",
  "Knight of the Realm":
    "Special profile (M through Ld) 4 4 -- 4 3 1 3 1 7. Resolve variable values with the faction rules.",
  "Hedge Knights":
    "Special profile (M through Ld) 4 3 -- 3 4 1 3 1 7. Resolve variable values with the faction rules.",
  "Grail Reliquae":
    "Special profile (M through Ld) 4 2 -- 3 3 4 2 4 10. Resolve variable values with the faction rules.",
  "Pigback Mount":
    "Special profile (M through Ld) 5 2 - 2 - 1 3 1 5. Resolve variable values with the faction rules.",
  "Snotling Wheelo":
    "Special profile (M through Ld) * 2 2 4 3 2 5 2 6. Resolve variable values with the faction rules.",
};
const directory = {
  Averlanders: "downloads/warbands/official/Averland%20Mercenaries.pdf",
  "Beastmen Raiders":
    "downloads/warbands/unofficial/Beastmen%2C%20Errata%27d.pdf",
  "Carnival of Chaos": "downloads/rules/Empire%20In%20Flames.pdf#page=51",
  "Cult of the Possessed":
    "downloads/warbands/official/Cult%20of%20the%20Possessed.pdf",
  "Dwarf Treasure Hunters":
    "downloads/warbands/official/Dwarf%20Treasure%20Hunters.pdf",
  Kislevites: "downloads/warbands/official/Kislevites.pdf",
  Marienburgers: "downloads/warbands/official/Mercenaries.pdf",
  Middenheimers: "downloads/warbands/official/Mercenaries.pdf",
  "Orc Mob": "downloads/warbands/official/Orc%20Mob.pdf",
  Ostlanders: "downloads/warbands/official/Ostlanders.pdf",
  Reiklanders: "downloads/warbands/official/Mercenaries.pdf",
  "Sisters of Sigmar": "downloads/warbands/official/Sisters%20of%20Sigmar.pdf",
  Skaven: "downloads/warbands/official/Skaven.pdf",
  Undead: "downloads/warbands/official/Undead.pdf",
  "Witch Hunters": "downloads/warbands/official/Witch%20Hunters.pdf",
  "Amazons (Lustria)": "downloads/towncryer/TownCryer15.pdf#page=20",
  "Amazons (Mordheim)": "downloads/warbands/unofficial/Amazons.pdf",
  "Arabian Tomb Raiders": "downloads/towncryer/TownCryer20.pdf#page=16",
  "Black Orcs": "downloads/warbands/supplement/nemesiscrown/Black%20Orcs.pdf",
  "Bretonnian Knights":
    "downloads/warbands/unofficial/Bretonnian%20Knights.pdf",
  "Dark Elves":
    "downloads/warbands/unofficial/Dark%20Elves%2C%20Errata%27d.pdf",
  "Dwarf Rangers":
    "downloads/warbands/supplement/nemesiscrown/Dwarf%20Rangers.pdf",
  "Forest Goblins":
    "downloads/warbands/supplement/lustria/Forest%20Goblins.pdf",
  "Gunnery School of Nuln":
    "downloads/warbands/supplement/nemesiscrown/Gunnery%20School%20Of%20Nuln.pdf",
  "Hochland Bandits":
    "downloads/warbands/supplement/nemesiscrown/Hochland%20Bandits.pdf",
  "Horned Hunters":
    "downloads/warbands/supplement/nemesiscrown/Horned%20Hunters.pdf",
  "Imperial Outriders":
    "downloads/warbands/supplement/nemesiscrown/Imperial%20Outriders.pdf",
  Lizardmen: "downloads/warbands/supplement/lustria/Lizardmen.pdf",
  Miragleans: "downloads/towncryer/TownCryer14.pdf#page=22",
  Mootlanders: "downloads/warbands/experimental/Mootlanders.pdf",
  "Norse Explorers": "downloads/warbands/unofficial/Norse%20Explorers.pdf",
  Ostermarkers: "downloads/fo/19TheLeagueOfOstermark.pdf#page=3",
  "Outlaws of Stirwood Forest, The":
    "downloads/warbands/unofficial/The%20Outlaws%20of%20Stirwood%20Forest.pdf",
  Pirates: "downloads/warbands/unofficial/Pirates%2C%20Errata%27d.pdf",
  "Pit Fighters": "downloads/warbands/unofficial/Pit%20Fighters.pdf",
  "Pit Fighters (old)": "downloads/towncryer/TownCryer14.pdf#page=36",
  Remasens: "downloads/towncryer/TownCryer14.pdf#page=22",
  "Skaven of Clan Pestilens":
    "downloads/warbands/supplement/mousillon/Skaven%20of%20Clan%20Pestilens.pdf",
  "Shadow Warriors": "downloads/warbands/unofficial/Shadow%20Warriors.pdf",
  Tileans: "downloads/towncryer/TownCryer14.pdf#page=22",
  "Tomb Guardians": "downloads/towncryer/TownCryer18.pdf#page=8",
  Trantios: "downloads/towncryer/TownCryer14.pdf#page=22",
  "Battle Monks of Cathay":
    "downloads/warbands/supplement/btb/Battle%20Monks%20of%20Cathay.pdf",
  "Black Dwarfs": "downloads/warbands/supplement/btb/Black%20Dwarfs.pdf",
  "Bretonnian Chapel Guard":
    "downloads/warbands/web/Bretonnian%20Chapel%20Guard.pdf",
  "Court of Profane Pleasures":
    "downloads/warbands/experimental/Court%20of%20Profane%20Pleasures.pdf",
  "Cursed Cavalcade":
    "downloads/warbands/experimental/The%20Cursed%20Cavalcade.pdf",
  "Lustrian Reavers": "downloads/warbands/facebook/Lustrian-Reavers-V1.2.pdf",
  Maneaters: "downloads/warbands/supplement/btb/Maneaters.pdf",
  "Marauders of Chaos":
    "downloads/warbands/supplement/btb/Marauders%20of%20Chaos.pdf",
  "Merchant Caravans":
    "downloads/warbands/supplement/btb/Merchant%20Caravans.pdf",
  "Night Goblins": "downloads/campaigns/karakazgal/Karak%20Azgal.pdf#page=44",
  "Restless Dead, The":
    "downloads/warbands/supplement/btb/The%20Restless%20Dead.pdf",
  "Sons Of Hashut": "downloads/warbands/experimental/Sons%20of%20Hashut.pdf",
  "Bretonnian Grail Companions":
    "downloads/warbands/web/Bretonnian%20Grail%20CompanionsV0.7.pdf",
  "Dreamwalkers, Cult Of Morr":
    "downloads/warbands/web/Dreamwalkers%2C%20Cult%20Of%20Morr.pdf",
  Druchii: "downloads/warbands/experimental/Druchii.pdf",
  "Dwarf Slayer Cult": "downloads/warbands/web/Dwarf%20Slayer%20Cult%20v6.pdf",
  "Grave Robbers": "downloads/warbands/supplement/sylvania/Grave%20Robbers.pdf",
  Halflings: "downloads/warbands/experimental/Halflings.pdf",
  "Masters Of Horror":
    "downloads/warbands/supplement/sylvania/Masters%20Of%20Horror.pdf",
  "Necrarchs, the Soul Stealers": "downloads/lod/LOD1.pdf#page=5",
  "Nipponese Expedition":
    "downloads/warbands/web/Nipponese%20Expedition%20v2.2.pdf",
  "Ogre Hunting Party": "downloads/warbands/web/Ogre%20Hunting%20Party.pdf",
  "Order Of The Mare": "downloads/warbands/web/Order%20Of%20The%20Mare.pdf",
  "Outlaws of Stirwood Forest, Redux":
    "downloads/warbands/web/Outlaws%20of%20Stirwood%20Forest%2C%20Redux.pdf",
  "Protectorate Of Sigmar": "downloads/lod/LOD3.pdf#page=8",
  "Skaven of Clan Moulder": "downloads/warbands/web/Clan%20Moulder.pdf",
  Snotlings: "downloads/warbands/web/Snotlings.pdf",
  "Sorcerous Society": "downloads/lod/LOD4.pdf#page=6",
  "Survivors Of Strigos":
    "downloads/warbands/supplement/sylvania/Survivors%20Of%20Strigos.pdf",
  "Wood Elves of Athel Loren":
    "downloads/warbands/web/Wood%20Elves%20of%20Athel%20Loren.pdf",
  "Vampire Hunters of Sylvania": "downloads/lod/LOD5.pdf#page=9",
  Adventurers: "downloads/campaigns/karakazgal/Karak%20Azgal.pdf#page=19",
  "Araby Smugglers":
    "downloads/warbands/supplement/sartosa/Araby%20Smugglers.pdf",
  "Blood Dragons":
    "downloads/warbands/supplement/mousillon/Blood%20Dragons.pdf",
  "Bretonnian Brigands":
    "downloads/warbands/supplement/mousillon/Bretonnian%20Brigands.pdf",
  "Bretonnian Buccaneers":
    "downloads/warbands/supplement/sartosa/Human%20Pirates.pdf#page=2",
  "Bretonnian Knights-Errant":
    "downloads/warbands/supplement/mousillon/Bretonnian%20Knights%20Errant.pdf",
  "Brood Of Ghurash, The":
    "downloads/warbands/supplement/sealedcity/Brood%20Of%20Ghurash.pdf",
  "Call of the Night Haint":
    "downloads/warbands/supplement/mutinyinmarienburg/Call%20Of%20The%20Night%20Haint.pdf",
  "Channel Rats":
    "downloads/warbands/supplement/mutinyinmarienburg/Channel%20Rats.pdf",
  "Clan Angrund":
    "downloads/warbands/supplement/karakeightpeaks/Clan%20Angrund.pdf",
  Clockworkers: "downloads/warbands/supplement/sealedcity/Clockworkers.pdf",
  "Crooked Moon":
    "downloads/warbands/supplement/karakeightpeaks/Crooked%20Moon.pdf",
  "Dark Elf Corsairs":
    "downloads/warbands/supplement/mousillon/Dark%20Elf%20Corsairs.pdf",
  "Disciples of Maldred":
    "downloads/warbands/supplement/mousillon/Disciples%20of%20Maldred.pdf",
  "Dwarf Guildsmen": "downloads/campaigns/karakazgal/Karak%20Azgal.pdf#page=25",
  "Dwarf Slayers": "downloads/campaigns/karakazgal/Karak%20Azgal.pdf#page=32",
  "Estalian Corsairs":
    "downloads/warbands/supplement/sartosa/Human%20Pirates.pdf#page=2",
  "Fallen, The": "downloads/fo/97RelicsoftheCrusadesPt2.pdf#page=12",
  "Fen Guard":
    "downloads/warbands/supplement/mutinyinmarienburg/Fen%20Guard.pdf",
  "Ghost Pirates": "downloads/warbands/supplement/sartosa/Ghost%20Pirates.pdf",
  Ghutani: "downloads/fo/97RelicsoftheCrusadesPt2.pdf#page=2",
  "Guild of Disgraced Engineers":
    "downloads/warbands/supplement/mutinyinmarienburg/Guild%20Of%20Disgraced%20Engineers.pdf",
  "High Elves": "downloads/warbands/supplement/lustria/High%20Elves.pdf",
  "House Guard": "downloads/warbands/supplement/sealedcity/House%20Guard.pdf",
  "Khorne Raiders":
    "downloads/warbands/supplement/sartosa/Khorne%20Raiders.pdf",
  "Knights of the Bitter Moors":
    "downloads/warbands/supplement/mutinyinmarienburg/Knights%20Of%20The%20Bitter%20Moors.pdf",
  "Lords Of The Marsh":
    "downloads/warbands/supplement/mutinyinmarienburg/Lords%20Of%20The%20Marsh.pdf",
  "Lost, The": "downloads/warbands/supplement/mousillon/The%20Lost.pdf",
  "Lothern Sea Patrol":
    "downloads/warbands/supplement/sartosa/Lothern%20Sea%20Patrol.pdf",
  "Low Kings":
    "downloads/warbands/supplement/mutinyinmarienburg/Low%20Kings.pdf",
  "Metal Mongers":
    "downloads/warbands/supplement/mutinyinmarienburg/Metal%20Mongers.pdf",
  "Militiant Mootlanders":
    "downloads/warbands/supplement/mutinyinmarienburg/Militiant%20Mootlanders.pdf",
  Muzil: "downloads/fo/97RelicsoftheCrusadesPt2.pdf#page=2",
  Necrarchs: "downloads/warbands/supplement/mousillon/Necrarchs.pdf",
  "Orc Pirates & Savage Orcs":
    "downloads/warbands/supplement/sartosa/Orc%20Pirates%20%26%20Savage%20Orcs.pdf",
  "Pirates of the Cathayan Sea":
    "downloads/warbands/supplement/sartosa/Pirates%20of%20the%20Cathayan%20Sea.pdf",
  "Sartosan Pirates":
    "downloads/warbands/supplement/sartosa/Human%20Pirates.pdf",
  "Savage Orcs":
    "downloads/campaigns/athelloren/Athel%20Loren%20Campaign%20Rules.pdf#page=46",
  "Sea Ghosts":
    "downloads/warbands/supplement/mutinyinmarienburg/Sea%20Ghosts.pdf",
  "Shallows Beasts":
    "downloads/warbands/supplement/mutinyinmarienburg/Shallows%20Beasts.pdf",
  "Silent Brotherhood":
    "downloads/warbands/supplement/sealedcity/Silent%20Brotherhood.pdf",
  "Skaven of Clan Mors":
    "downloads/campaigns/karakazgal/Karak%20Azgal.pdf#page=36",
  "Skaven Of Clan Pristekk":
    "downloads/warbands/supplement/sealedcity/Clan%20Pristekk.pdf",
  "Skaven of Clan Skryre":
    "downloads/campaigns/athelloren/Athel%20Loren%20Campaign%20Rules.pdf#page=66",
  Slavers: "downloads/fo/97RelicsoftheCrusadesPt2.pdf#page=9",
  "Slave Uprising":
    "downloads/warbands/supplement/karakeightpeaks/Slave%20Uprising.pdf",
  "Slayer Pirates":
    "downloads/warbands/supplement/sartosa/Slayer%20Pirates.pdf",
  Strigoi: "downloads/campaigns/karakazgal/Karak%20Azgal.pdf#page=50",
  Turjuk: "downloads/fo/97RelicsoftheCrusadesPt2.pdf#page=2",
  "Underworld Alliance":
    "downloads/warbands/supplement/mutinyinmarienburg/Underworld%20Alliance.pdf",
  "Wasteland Privateers":
    "downloads/warbands/supplement/sartosa/Human%20Pirates.pdf#page=2",
  Watchmen: "downloads/warbands/supplement/mutinyinmarienburg/Watchmen.pdf",
  "Wood Elves of Arden":
    "downloads/warbands/supplement/mousillon/Wood%20Elves%20of%20Arden.pdf",
  "Woodsmen de Artois":
    "downloads/warbands/supplement/mousillon/Woodsmen%20de%20Artois.pdf",
  "Albion Barbarians":
    "downloads/warbands/experimental/Albion%20Barbarians.pdf",
  "Altdorf Expeditionary Party":
    "downloads/warbands/experimental/Altdorf%20Expeditionary%20Party.pdf",
  "Arabyan Nomads": "downloads/warbands/supplement/khemri/Arabyan%20Nomads.pdf",
  "Arabyan Theives":
    "downloads/warbands/supplement/khemri/Arabyan%20Theives.pdf",
  "Assassin Squad, Knives From The Dark":
    "downloads/warbands/experimental/Assassin%20Squad.pdf",
  "Circus Extraordinare":
    "downloads/warbands/experimental/Circus%20Extraordinaire.pdf",
  "Cursed Dwarves": "downloads/warbands/supplement/khemri/Cursed%20Dwarves.pdf",
  "Drowned Dead": "downloads/warbands/facebook/Drowned%20Dead.pdf",
  "Dwarf Grudgebearers":
    "downloads/warbands/experimental/Dwarf%20Grudgebearers.pdf",
  "Dwarf Troll Slayers":
    "downloads/campaigns/athelloren/Athel%20Loren%20Campaign%20Rules.pdf#page=56",
  "Goblin Raiders": "downloads/warbands/web/Goblin%20Raiders.pdf",
  Hobgoblins: "downloads/warbands/supplement/khemri/Hobgoblins.pdf",
  "Hobgoblin Horde": "downloads/warbands/web/Hobgoblin%20Horde.pdf",
  Lahmian: "downloads/warbands/supplement/khemri/Lahmian.pdf",
  Mages: "downloads/warbands/supplement/khemri/Mage.pdf",
  "Mordheimer's Fanatics":
    "downloads/warbands/experimental/Mordheimer%20Fanatics.pdf",
  Necromancer: "downloads/warbands/supplement/khemri/Necromancer.pdf",
  "Nehekhara Tomb Guards":
    "downloads/warbands/supplement/khemri/Nehekhara%20Tomb%20Guards.pdf",
  "Ostermark Roadwardens":
    "downloads/warbands/facebook/Ostermark%20Roadwardens.pdf",
  "The Innocents": "downloads/warbands/facebook/The%20Innocents.pdf",
  "Tilean Thespian Troupe":
    "downloads/warbands/facebook/Tilean%20Thespian%20Troupe.pdf",
  "Werewolf Hunting Pack":
    "downloads/warbands/web/Werewolf%20Hunting%20Pack.pdf",
  "Wood Elf Scouts":
    "downloads/campaigns/athelloren/Athel%20Loren%20Campaign%20Rules.pdf#page=52",
  "Wood Elves, The Asrai Way-farers":
    "downloads/warbands/experimental/Wood%20Elves%2C%20the%20Asrai%20Way-farers.pdf",
};
