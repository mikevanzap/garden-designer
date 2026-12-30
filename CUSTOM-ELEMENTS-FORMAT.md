# GardenDesigner — Open Custom Element Pack Format (`v1`)

Tento otevřený formát umožňuje tvořit, sdílet a importovat vlastní zahradní prvky z libovolného editoru (Inkscape, Figma, Illustrator, nebo budoucí samostatná aplikace pro tvorbu prvků).

## 1. Jednotlivý prvek (`.svg` nebo `.png`)
Aplikace umí přímo načíst libovolný standardní soubor **`.svg`** (ideálně půdorys shora s definovaným `viewBox`, např. `viewBox="0 0 100 100"`). Při importu stačí zadat název a skutečné rozměry v metrech (`Šířka × Výška`).

## 2. Balíček prvků (`gardendesigner-pack`, soubor `.json`)
Pro sdílení sady prvků nebo propojení s externí aplikací použijte tento otevřený JSON formát:

```json
{
  "format": "gardendesigner-pack",
  "version": 1,
  "packName": "Moje vlastní zahradní prvky",
  "author": "Volitelné jméno autora",
  "elements": [
    {
      "id": "custom-trampoline",
      "name": {
        "cs": "Trampolína (Ø 3,6 m)",
        "en": "Trampoline (Ø 3.6 m)"
      },
      "desc": {
        "cs": "průměr 3,6 m",
        "en": "diameter 3.6 m"
      },
      "w": 3.6,
      "h": 3.6,
      "keepRatio": true,
      "svg": "<svg viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"50\" cy=\"50\" r=\"46\" fill=\"#e2e8f0\" stroke=\"#1e2420\" stroke-width=\"2.5\"/><circle cx=\"50\" cy=\"50\" r=\"35\" fill=\"#334155\" stroke=\"#1e2420\" stroke-width=\"1.5\"/></svg>"
    },
    {
      "id": "custom-hot-tub",
      "name": {
        "cs": "Vířivka",
        "en": "Hot Tub"
      },
      "w": 2.2,
      "h": 2.2,
      "keepRatio": true,
      "svg": "<svg viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"92\" height=\"92\" rx=\"14\" fill=\"#c79c6d\" stroke=\"#1e2420\" stroke-width=\"2.5\"/><rect x=\"14\" y=\"14\" width=\"72\" height=\"72\" rx=\"10\" fill=\"#8ecae6\" stroke=\"#1e2420\" stroke-width=\"2\"/></svg>"
    }
  ]
}
```

## Popis polí prvku
| Pole | Typ | Povinné | Popis |
| :--- | :--- | :---: | :--- |
| `id` | `string` | Ne | Unikátní identifikátor (pokud chybí, vygeneruje se automaticky). |
| `name` | `string \| { cs, en }` | Ano | Název prvku (jednoduchý text nebo dvojjazyčný objekt). |
| `desc` | `string \| { cs, en }` | Ne | Krátký popisek v katalogu (jinak se doplní `W × H m`). |
| `w` | `number` | Ano | Výchozí šířka prvku v **metrech** (měřítko `1:100`). |
| `h` | `number` | Ano | Výchozí výška / délka prvku v **metrech**. |
| `keepRatio` | `boolean` | Ne | `true` pro kruhové a proporcionální prvky (výchozí `false`). |
| `svg` | `string` | Ano | Kompletní `<svg viewBox="...">...</svg>` (bez skriptů a externích odkazů). |

## Doporučení pro externí editor prvků
- Používejte čisté půdorysné vektorové tvary (pohled shora).
- Nastavte `viewBox` v poměru odpovídajícím `w : h` (např. `0 0 ${w * 20} ${h * 20}`), aby měly obrysové čáry jednotnou tloušťku.
- Nepoužívejte `<script>` ani inline event handlery (`onload`, `onclick`) — aplikace je při importu automaticky odstraňuje.
- Všechny použité vlastní prvky se automaticky ukládají i dovnitř projektu (`.json`), takže uložený plán zahrady funguje samostatně i na jiném počítači.
