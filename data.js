/* ============================================================
   EUREKA LOGOS PLANNER – STRUKTURDATEN
   ------------------------------------------------------------
   Diese Datei enthält NUR sprachneutrale Daten:
   Icons, interne IDs (immer Englisch) und Kombinationen.

   Alle Namen, Beschreibungen, UI-Texte und Quellen stehen in
   lang/<code>.js. Eine neue Sprache = eine neue Datei dort.

   Regeln für alle Tabellen:
   - Jede Zeile: Spalten getrennt durch  |
   - Werte in doppelte Anführungszeichen:  "wert"
   - KEINE doppelten Anführungszeichen IM Text selbst
   - Leere Zeilen und Zeilen mit // oder # am Anfang werden ignoriert
   ============================================================ */

// Icon-Größe für Klassen- und Oberklassen-Icons (Pixel):
const CLASS_ICON_PX = 22;

/* ------------------------------------------------------------
   TABELLE 1 – AKTIONEN (LOGOS/MNEMEN)
   FORMAT: "datei.png" | "Name EN" | "Kombi 1" | "Kombi 2" | ...
   Die englischen Namen sind gleichzeitig die internen IDs.
   Kombis: Fragmentnamen mit + getrennt, Vielfache mit x2/x3.
   ------------------------------------------------------------ */
const DATA_LINES = [
    "Wisdom of the Aetherweaver.png | Wisdom of the Aetherweaver | Wisdom of the Aetherweaver",
    "Wisdom of the Martialist.png | Wisdom of the Martialist | Wisdom of the Martialist",
    "Wisdom of the Platebearer.png | Wisdom of the Platebearer | Wisdom of the Platebearer",
    "Wisdom of the Guardian.png | Wisdom of the Guardian | Wisdom of the Guardian | Wisdom of the Platebearer + Protect L | Wisdom of the Platebearer + Stoneskin L | Wisdom of the Platebearer + Incense L + Incense L | Stoneskin L + Stoneskin L + Stoneskin L",
    "Wisdom of the Ordained.png | Wisdom of the Ordained | Wisdom of the Ordained | Wisdom of the Aetherweaver + Esuna L | Wisdom of the Aetherweaver + Cure L + Cure L | Cure L II + Cure L II + Cure L II",
    "Wisdom of the Skirmisher.png | Wisdom of the Skirmisher | Wisdom of the Skirmisher | Wisdom of the Martialist + Feint L | Wisdom of the Martialist + Wisdom of the Martialist + Wisdom of the Martialist",
    "Wisdom of the Watcher.png | Wisdom of the Watcher | Stealth L + Stealth L",
    "Wisdom of the Templar.png | Wisdom of the Templar | Wisdom of the Skirmisher + Cure L II | Wisdom of the Skirmisher + Stoneskin L | Wisdom of the Platebearer + Cure L + Stoneskin L",
    "Wisdom of the Irregular.png | Wisdom of the Irregular | Wisdom of the Skirmisher + Wisdom of the Guardian | Wisdom of the Martialist + Incense L + Wisdom of the Skirmisher",
    "Wisdom of the Breathtaker.png | Wisdom of the Breathtaker | Wisdom of the Breathtaker | Featherfoot L + Stealth L | Stealth L + Stealth L + Stealth L | Featherfoot L + Featherfoot L + Featherfoot L",
    "Spirit of the Remembered.png | Spirit of the Remembered | Spirit of the Remembered | Wisdom of the Martialist + Wisdom of the Guardian | Wisdom of the Aetherweaver + Wisdom of the Martialist + Wisdom of the Platebearer",
    "Protect L.png | Protect L | Protect L",
    "Shell L.png | Shell L | Shell L | Esuna L + Protect L",
    "Death L.png | Death L | Raise L + Dispel L | Raise L + Tranquilizer L + Tranquilizer L",
    "Focus L.png | Focus L | Wisdom of the Skirmisher + Bloodbath L | Bloodbath L + Bloodbath L + Bloodbath L",
    "Paralyze L.png | Paralyze L | Paralyze L",
    "Paralyze L III.png | Paralyze L III | Paralyze L + Spirit Dart L | Paralyze L + Paralyze L + Paralyze L | Wisdom of the Aetherweaver + Paralyze L + Paralyze L",
    "Swift L.png | Swift L | Featherfoot L + Featherfoot L | Backstep L + Backstep L + Featherfoot L",
    "Featherfoot L.png | Featherfoot L | Featherfoot L | Feint L + Feint L",
    "Spirit Dart L.png | Spirit Dart L | Spirit Dart L | Tranquilizer L + Wisdom of the Ordained | Wisdom of the Aetherweaver + Paralyze L + Tranquilizer L",
    "Catastrophe L.png | Catastrophe L | Wisdom of the Guardian + Spirit Dart L | Bloodbath L + Bloodbath L | Spirit Dart L + Spirit Dart L + Spirit Dart L",
    "Dispel L.png | Dispel L | Dispel L | Esuna L + Wisdom of the Ordained | Esuna L + Esuna L + Esuna L | Tranquilizer L + Tranquilizer L + Tranquilizer L",
    "Feint L.png | Feint L | Feint L",
    "Stealth L.png | Stealth L | Stealth L | Wisdom of the Ordained + Shell L",
    "Aetherial Manipulation L.png | Aetherial Manipulation L | Backstep L + Stealth L | Wisdom of the Martialist + Backstep L + Feint L",
    "Backstep L.png | Backstep L | Backstep L",
    "Tranquilizer L.png | Tranquilizer L | Tranquilizer L",
    "Bloodbath L.png | Bloodbath L | Bloodbath L | Cure L + Wisdom of the Skirmisher | Wisdom of the Martialist + Wisdom of the Martialist + Cure L",
    "Rejuvenate L.png | Rejuvenate L | Bloodbath L + Shell L | Spirit of the Remembered + Spirit Dart L | Wisdom of the Aetherweaver + Wisdom of the Martialist + Cure L",
    "Haymaker L.png | Haymaker L | Wisdom of the Skirmisher + Featherfoot L | Wisdom of the Martialist + Incense L + Featherfoot L",
    "Rapid Recast L.png | Rapid Recast L | Esuna L + Dispel L | Cure L + Esuna L + Feint L",
    "Cure L.png | Cure L | Cure L",
    "Cure L II.png | Cure L II | Cure L + Wisdom of the Ordained | Cure L + Cure L + Cure L | Raise L + Raise L + Raise L",
    "Stoneskin L.png | Stoneskin L | Stoneskin L | Protect L + Shell L | Protect L + Protect L + Protect L | Shell L + Shell L + Shell L",
    "Cure L III.png | Cure L III | Bloodbath L + Wisdom of the Ordained | Cure L II + Cure L II | Cure L + Cure L + Wisdom of the Ordained",
    "Regen L.png | Regen L | Cure L II + Tranquilizer L | Feint L + Cure L III | Cure L + Cure L + Feint L",
    "Esuna L.png | Esuna L | Esuna L",
    "Incense L.png | Incense L | Incense L",
    "Raise L.png | Raise L | Raise L",
    "Bravery L.png | Bravery L | Wisdom of the Skirmisher + Wisdom of the Guardian + Wisdom of the Ordained",
    "Solid Shield L.png | Solid Shield L | Protect L + Wisdom of the Guardian + Stoneskin L",
    "Spell Shield L.png | Spell Shield L | Wisdom of the Guardian + Shell L + Stoneskin L",
    "Reflect L.png | Reflect L | Protect L + Wisdom of the Ordained + Shell L",
    "Smite L.png | Smite L | Tranquilizer L + Wisdom of the Skirmisher + Spirit Dart L",
    "Refresh L.png | Refresh L | Wisdom of the Aetherweaver + Wisdom of the Ordained + Cure L II",
    "Banish L.png | Banish L | Wisdom of the Aetherweaver + Dispel L + Dispel L",
    "Banish L III.png | Banish L III | Wisdom of the Ordained + Dispel L + Dispel L",
    "Magic Burst L.png | Magic Burst L | Magic Burst L | Spirit of the Remembered + Wisdom of the Ordained + Stoneskin L",
    "Double Edge L.png | Double Edge L | Double Edge L | Wisdom of the Skirmisher + Bloodbath L + Wisdom of the Guardian",
    "Eagle Eye Shot L.png | Eagle Eye Shot L | Eagle Eye Shot L | Wisdom of the Skirmisher + Spirit of the Remembered + Spirit Dart L",
    "Perception L.png | Perception L | Wisdom of the Breathtaker + Wisdom of the Breathtaker | Stealth L + Dispel L + Wisdom of the Breathtaker",
    "Wisdom of the Elder.png | Wisdom of the Elder | Wisdom of the Aetherweaver + Wisdom of the Ordained + Magic Burst L | Wisdom of the Guardian + Stoneskin L + Magic Burst L",
    "Wisdom of the Duelist.png | Wisdom of the Duelist | Wisdom of the Skirmisher + Wisdom of the Skirmisher + Double Edge L | Bloodbath L + Bloodbath L + Double Edge L",
    "Wisdom of the Fiendhunter.png | Wisdom of the Fiendhunter | Featherfoot L + Spirit Dart L + Eagle Eye Shot L | Feint L + Tranquilizer L + Eagle Eye Shot L",
    "Wisdom of the Indomitable.png | Wisdom of the Indomitable | Wisdom of the Platebearer + Incense L + Double Edge L | Protect L + Spirit of the Remembered + Double Edge L",
    "Sacrifice L.png | Sacrifice L | Esuna L + Raise L + Magic Burst L",
];

// Fallback-Liste: Skills, die nur über den Namen (ohne eigene Zeile oben)
// bekannt sind. Normalerweise leer lassen!
const NAMES = [];

/* ------------------------------------------------------------
   TABELLE 2 – MNEMEN
   FORMAT: "datei.png" | "Name EN"
   ------------------------------------------------------------ */
const MNEMEN_LINES = [
    "mneme_inimical.png | Paralyze L",
    "mneme_inimical.png | Tranquilizer L",
    "mneme_inimical.png | Spirit Dart L",
    "mneme_inimical.png | Dispel L",
    "mneme_offensive.png | Wisdom of the Aetherweaver",
    "mneme_offensive.png | Wisdom of the Martialist",
    "mneme_offensive.png | Wisdom of the Skirmisher",
    "mneme_offensive.png | Bloodbath L",
    "mneme_offensive.png | Magic Burst L",
    "mneme_offensive.png | Eagle Eye Shot L",
    "mneme_offensive.png | Double Edge L",
    "mneme_protective.png | Wisdom of the Platebearer",
    "mneme_protective.png | Incense L",
    "mneme_protective.png | Wisdom of the Guardian",
    "mneme_protective.png | Spirit of the Remembered",
    "mneme_curative.png | Cure L",
    "mneme_curative.png | Esuna L",
    "mneme_curative.png | Raise L",
    "mneme_curative.png | Wisdom of the Ordained",
    "mneme_curative.png | Cure L II",
    "mneme_tactical.png | Backstep L",
    "mneme_tactical.png | Feint L",
    "mneme_tactical.png | Featherfoot L",
    "mneme_tactical.png | Stealth L",
    "mneme_tactical.png | Wisdom of the Breathtaker",
    "mneme_mitigative.png | Protect L",
    "mneme_mitigative.png | Shell L",
    "mneme_mitigative.png | Stoneskin L",
];

/* ------------------------------------------------------------
   TABELLE 2b – FRAGMENT-ZUORDNUNG
   FORMAT: "datei.png" | "Name EN" | "Mnemen 1" | "Mnemen 2" | ...
   Sagt zu jedem Fragment/Eintrag, in welchen Mnemen es verwendet wird.
   ------------------------------------------------------------ */
const LOGOGRAM_LINES = [
    "Conceptual.png | Conceptual Logogram | Wisdom of the Aetherweaver | Wisdom of the Martialist | Wisdom of the Platebearer | Incense L | Cure L | Backstep L | Paralyze L | ",
    "Fundamental.png | Fundamental Logogram | Esuna L | Raise L | Feint L | Tranquilizer L | Protect L",
    "Offensive.png | Offensive Logogram | Bloodbath L | Wisdom of the Skirmisher",
    "Protective.png | Protective Logogram | Wisdom of the Guardian | Spirit of the Remembered",
    "Curative.png | Curative Logogram | Cure L II | Wisdom of the Ordained",
    "Tactical.png | Tactical Logogram | Stealth L | Featherfoot L",
    "Inimical.png | Inimical Logogram | Spirit Dart L | Dispel L",
    "Mitigative.png | Mitigative Logogram | Shell L | Stoneskin L",
    "Obscure.png | Obscure Logogram | Double Edge L | Wisdom of the Breathtaker | Eagle Eye Shot L | Magic Burst L",
];

/* ------------------------------------------------------------
   TABELLE 3 – BESCHREIBUNGEN + KLASSEN
   FORMAT: "Name EN" | "Klassen (EN, mit + getrennt)"
   Beschreibungstexte stehen in lang/<code>.js.
   Rollennamen wie "Healer" expandieren automatisch zu allen Klassen
   der Rolle, mischbar mit Einzelklassen (z. B. "Healer+Warrior").
   ------------------------------------------------------------ */
const DESCRIPTION_LINES = [
    "Wisdom of the Aetherweaver | Healer",
    "Wisdom of the Martialist | Tank",
    "Wisdom of the Platebearer | Meele + Ranged + Healer + Magic",
    "Wisdom of the Guardian | Tank",
    "Wisdom of the Ordained | Healer",
    "Wisdom of the Skirmisher | Meele + Ranged + Magic",
    "Wisdom of the Watcher | Tank",
    "Wisdom of the Templar | Healer",
    "Wisdom of the Irregular | Meele + Ranged + Magic",
    "Wisdom of the Breathtaker | Tank + Meele + Ranged + Healer + Magic",
    "Spirit of the Remembered | Tank + Meele + Ranged + Healer + Magic",
    "Protect L | Tank + Meele + Ranged + Healer + Magic",
    "Shell L | Tank + Meele + Ranged + Healer + Magic",
    "Death L | Tank + Meele + Magic + Healer + Ranged",
    "Focus L | Tank + Meele + Ranged + Healer + Magic",
    "Paralyze L | Tank + Meele + Healer + Ranged + Magic",
    "Paralyze L III | Tank + Meele + Ranged + Healer + Magic",
    "Swift L | Tank + Meele + Ranged + Healer + Magic",
    "Featherfoot L | Tank + Meele + Ranged + Healer + Magic",
    "Spirit Dart L | Meele + Ranged + Magic",
    "Catastrophe L | Tank + Meele + Ranged",
    "Dispel L | Meele + Ranged + Healer + Magic",
    "Feint L | Tank + Healer",
    "Stealth L | Tank + Meele + Ranged + Magic + Healer",
    "Aetherial Manipulation L | Tank + Meele + Magic + Healer + Ranged",
    "Backstep L | Tank + Meele + Ranged + Healer + Magic",
    "Tranquilizer L | Tank + Meele + Ranged + Healer + Magic",
    "Bloodbath L | Tank + Meele + Ranged + Healer + Magic",
    "Rejuvenate L | Tank + Meele + Ranged + Healer + Magic",
    "Haymaker L | Tank",
    "Rapid Recast L | Tank + Meele + Ranged + Magic",
    "Cure L | Tank + Meele + Ranged",
    "Cure L II | Meele + Magic + Ranged",
    "Stoneskin L | Tank + Meele + Magic + Healer + Ranged",
    "Cure L III | Tank + Meele + Ranged",
    "Regen L | Tank + Meele + Ranged + Magic",
    "Esuna L | Tank + Meele + Ranged + Magic",
    "Incense L | Meele + Ranged + Healer + Magic",
    "Raise L | Tank + Meele + Ranged",
    "Bravery L | Healer + Magic",
    "Solid Shield L | Meele + Magic + Healer + Ranged",
    "Spell Shield L | Tank + Meele + Ranged + Magic",
    "Reflect L | Tank + Meele + Ranged + Magic + Healer",
    "Smite L | Tank",
    "Refresh L | Healer",
    "Banish L | Healer",
    "Banish L III | Healer",
    "Magic Burst L | Healer + Magic",
    "Double Edge L | Tank + Meele",
    "Eagle Eye Shot L | Ranged",
    "Perception L | Meele + Ranged",
    "Wisdom of the Elder | Magic",
    "Wisdom of the Duelist | Meele",
    "Wisdom of the Fiendhunter | Ranged",
    "Wisdom of the Indomitable | Tank",
    "Sacrifice L | Healer",
];

/* ------------------------------------------------------------
   TABELLE 4 – OBERKLASSEN (Rollen)
   FORMAT: "datei.png" | "Rolle EN"
   Die REIHENFOLGE dieser Zeilen bestimmt die Anzeige-Reihenfolge.
   ------------------------------------------------------------ */
const ROLE_LINES = [
    "role_Tank.png | Tank",
    "role_Healer.png | Healer",
    "role_Meele.png | Meele",
    "role_Ranged.png | Ranged",
    "role_Magic.png | Magic",
];

/* ------------------------------------------------------------
   TABELLE 5 – KLASSEN
   FORMAT: "datei.png" | "Klasse EN" | "Rolle EN"
   Klassen ohne passende Rolle werden unter "Ohne Rolle" gesammelt.
   ------------------------------------------------------------ */
const CLASS_LINES = [
    "Paladin.png | Paladin | Tank",
    "Warrior.png | Warrior | Tank",
    "DarkKnight.png | Dark Knight | Tank",
    "Gunbreaker.png | Gunbreaker | Tank",
    "WhiteMage.png | White Mage | Healer",
    "Scholar.png | Scholar | Healer",
    "Astrologian.png | Astrologian | Healer",
    "Sage.png | Sage | Healer",
    "Monk.png | Monk | Meele",
    "Dragoon.png | Dragoon | Meele",
    "Ninja.png | Ninja | Meele",
    "Samurai.png | Samurai | Meele",
    "Reaper.png | Reaper | Meele",
    "Bard.png | Bard | Ranged",
    "Machinist.png | Machinist | Ranged",
    "Dancer.png | Dancer | Ranged",
    "BlackMage.png | Black Mage | Magic",
    "Summoner.png | Summoner | Magic",
    "RedMage.png | Red Mage | Magic",
];
