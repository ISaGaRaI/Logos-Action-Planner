# Localization Guide: Adding a New Language

The planner now cleanly separates **structure** from **language**:

| File | Content | Translate? |
|---|---|---|
| `data.js` | Icons, English IDs, combinations, class/role mapping | ❌ **no** |
| `lang/en.js` | English names, descriptions, UI text (fallback + template) | ❌ no (template) |
| `lang/de.js` | German | ✅ yes |
| `lang/fr.js` | French | ✅ yes |
| `lang/ja.js` | Japanese | ✅ yes |
| `lang/xx.js` | your new language | ✅ yes |

**Important:** The English names in `data.js` are also the internal IDs.
They are **never** translated – not in combinations and not as keys in
the language files. The displayed text always comes from `lang/<code>.js`.

If an entry is missing in a language, the English text from `lang/en.js`
is used automatically. This means a partially finished translation works right away.

---

## 1. Add a New Language in 3 Steps

### Step 1: Copy the file

Copy `lang/en.js` to e.g. `lang/es.js` and change the top part:

```js
L.es = {
  code: "es",
  label: "Español",
  ...
```

`code` is the value stored in `localStorage` (lowercase, no special
characters). `label` is shown on the language button.

### Step 2: Translate the values

The file contains these blocks:

```js
ui: { ... },               // all interface text
skills: { ... },           // action name + description
fragments: { ... },        // mneme / logos action fragment names
logograms: { ... },        // logogram names
logogramSources: { ... },  // sources / locations (optional)
logoShort: { ... },        // short logogram titles for cards (optional)
roles: { ... },            // Tank, Healer, ...
classes: { ... }           // Paladin, Warrior, ...
```

The **keys on the left** (e.g. `"Wisdom of the Aetherweaver"`) always stay
in English. Only translate the values on the right.

Examples:

```js
skills: {
  "Wisdom of the Aetherweaver": {
    name: "Wisdom of the Aetherweaver",
    desc: "Increases magic damage dealt by 60%.\n..."
  }
},
fragments: {
  "Paralyze L": "Logos Paralyze"
},
logograms: {
  "Conceptual Logogram": "Conceptual Logogram"
},
roles: {
  "Tank": "Tank"
},
classes: {
  "Paladin": "Paladin"
}
```

`logogramSources` is optional. If the block or an individual entry is missing,
the English sources are used. In `en`, `de`, `fr` and `ja` the block is already
fully maintained:

```js
logogramSources: {
  "Conceptual Logogram": ["Pyros: bronze chest", "Sprites"]
}
```

`logoShort` is also optional. It provides short titles for the logogram cards
in the Logos Manipulator (e.g. a shorter label than the full in-game item name).
If missing, the full logogram name is used.

### Step 3: Load the language

Add the file in `index.html` after the other language files:

```html
<script src="lang/en.js"></script>
<script src="lang/de.js"></script>
<script src="lang/fr.js"></script>
<script src="lang/ja.js"></script>
<script src="lang/es.js"></script>
```

Done. The language button (🌐) now cycles through all loaded languages –
in the order of the `<script>` tags. **No** additional code is needed.

---

## 2. The UI Texts (`ui`)

Most values are plain strings. Some are **functions** and must remain functions:

```js
ui: {
  panelTitle: function(n) { return "Logos-Actions (" + n + ")"; },
  rows: function(r, cap) { return r + " rows · " + cap + " skills"; },
  combo: function(i) { return "Combo " + i + ":"; },
  times: function(n) { return n + "×"; },
  rowLbl: function(i) { return "Row " + i + ":"; }
}
```

The most important keys:

| Key | Where it appears |
|---|---|
| `subtitle` | line below the title |
| `panelTitle(n)` | heading above the action grid |
| `clear`, `resetConfirm` | clear button and confirmation prompt |
| `emptyHint`, `emptyHintM` | hint in the empty bar (M = mobile) |
| `full`, `rowFull`, `alreadyList` | warnings |
| `btnExpPng`, `btnCopyPng`, `shareLink`, `linkCopied` | export/share buttons and feedback |
| `pngOk`, `pngCopied`, `pngCopyFail`, `pngNoShare`, `pngAskFolder`, `pngFail` | export messages |
| `selTitle`, `selEmpty` | "selected actions" section |
| `lblDesc`, `lblRole`, `lblCombo` | section headings |
| `noData`, `noDesc`, `noRole`, `hintRemove` | placeholders / hints |
| `combo(i)`, `comboQ`, `comboWord` | combo labels |
| `times(n)` | quantity, e.g. "2×" |
| `src` | source in the logogram popup |
| `splTitle`, `splEmpty`, `takeTip` | logos fragment list |
| `addBar`, `rmList` | buttons in the selection |
| `barHead1`, `barHead2` | bar headings (also in PNGs) |
| `pickTitle` | combo picker |
| `exp*` | export menu |
| `cmdTitle`, `rowLbl(i)` | PNG "Commands & Combos" |
| `logoTitle`, `hide`, `afterUse`, `comboListTitle` | logograms and PNG titles |
| `splToggle`, `moreRows`, `fewerRows`, `clearBar`, `bar2Title` | toolbar tooltips (splitter, rows, clear, BA bar) |
| `rebuildSameOn`, `rebuildSameOff`, `barRowCopy`, `barRowCopied`, `barTransfer`, `barTransferFull` | row rebuild/copy/transfer actions |
| `manip*` | Logos Manipulator UI (window titles, palette, buttons, messages) |
| `langLabel` | tooltip of the language button |

The copyright text is intentionally not stored in the language files, but as the
`COPYRIGHT` constant in `index.html`.

---

## 3. Highlighted Keywords in Descriptions

Action descriptions are automatically highlighted when displayed. The
rules are defined in `index.html` in `DESC_HIGHLIGHT_RULES`:

```js
const DESC_HIGHLIGHT_RULES = [
  { cls: "hl-g", words: ["Duration", "Dauer", "Durée", "効果時間", ...] },
  { cls: "hl-r", words: ["Generates", "Feindseligkeit", "Enmity", "Génère", ...] },
  { cls: "hl-y", words: ["Additional Effect", "Zusatzeffekt", "Effet additionnel", ...] }
];
```

- `hl-g` = green (duration, cure potency)
- `hl-r` = red (enmity generation)
- `hl-y` = yellow (additional effect, affinity, override)

When adding a language, include the matching terms in the corresponding line.
The search is case-insensitive; spaces match any whitespace. Latin words are
matched as whole words only, while Japanese terms are also matched inside
compound words (e.g. `敵視` inside `敵視上昇率`). The order of the words does
not matter.

---

## 4. Editing Rules

- Always save files as **UTF-8**.
- **Never** translate or rename keys (English names).
- Inside a JS string, a `"` must be written as `\"`.
- Write line breaks in descriptions as `\n`.
- Do not alter the file structure: commas, brackets, and the
  `(function () { ... })();` wrapper must remain intact.
- No translations are entered in `data.js`. Names, descriptions, and sources
  belong exclusively in `lang/<code>.js`.
- Combinations in `data.js` always contain English mneme names.

---

## 5. Where to Get the Official Terms

The data in `lang/de.js`, `lang/fr.js` and `lang/ja.js` was generated from the
official FFXIV game data. For additional languages, good sources are:

- the official Square Enix glossary,
- XIVAPI (`https://v2.xivapi.com`) for action, item, and class names,
- the in-game language setting (action names and descriptions).

The quality does not have to be perfect: missing entries automatically fall
back to English, and the file can be extended at any time.
