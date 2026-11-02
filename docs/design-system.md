# Designsysteem

Korte referentie voor wie een pagina of component bouwt. De waarheid staat in
`src/app/globals.css` en `src/components/ui/`; dit bestand vertelt wat je waar
moet pakken.

## Uitgangspunten

1. **Rust boven decoratie.** Premium komt uit compositie, witruimte en
   consistente verhoudingen, niet uit schaduwen, verlopen of animatie.
2. **Eén primaire actie per scherm.** Al het andere is secundair of ghost.
3. **Niet alles in een los afgerond blok.** Groepeer met achtergrond en
   witruimte; een rand is de uitzondering, geen standaard.

## Canvas versus oppervlak

De pagina-achtergrond (`--bg`, warm gebroken wit) verschilt van een blok
(`--bg-elevated`, wit). Daardoor leest een wit vlak al als groep en heb je
meestal geen rand nodig. Dit is de spil van het hele systeem.

| Utility           | Gebruik                                                      |
| ----------------- | ------------------------------------------------------------ |
| `surface`         | standaardblok: wit, zachte schaduw, `radius-card`              |
| `surface-raised`  | het ene blok dat mag opvallen op een scherm                    |
| `surface-outline` | groep die alleen begrensd hoeft te worden, geen hoogte         |
| `surface-quiet`   | terzijde: gedempte vulling, geen rand, geen schaduw            |
| `measure`         | leesbreedte van 68 tekens voor lopende tekst                   |
| `field`           | elk tekstveld, textarea en select; focusring zit erin          |

In dark mode vervangt een inset-rand de schaduw; dat regelt `globals.css` zelf.

## Typografie

Gebruik de semantische schaal, nooit `text-[1.0625rem]`:

`text-display` · `text-h1` · `text-h2` · `text-h3` · `text-lead` ·
`text-copy` · `text-label` · `text-micro`

Regelhoogte en letterafstand zitten in het token. `text-label` is al
uppercase-afstand; zet er geen extra `tracking` bij tenzij je ervan afwijkt.

> **Let op:** voeg je een nieuw `text-*` formaattoken toe aan `globals.css`,
> registreer het dan ook in de `font-size`-groep in `src/lib/utils.ts`. Anders
> ziet tailwind-merge het aan voor een tekstkleur en verdwijnt stil de
> kleurklasse die ervoor staat.

## Componenten

| Component                         | Waarvoor                                                     |
| --------------------------------- | ------------------------------------------------------------ |
| `Card`                            | het enige groepeerelement; varianten `plain quiet outline card raised` |
| `Section` / `SectionHeading`      | paginasectie met toon `default surface muted inverse`          |
| `PageHeader`                      | kop van elke app-pagina: kruimelpad, titel, één regel, één actie |
| `Breadcrumbs`                     | zodra een pagina genest is                                     |
| `FilterPills`                     | filteren met aantallen erbij                                   |
| `EmptyState`                      | nooit "geen data": zeg wat ontbreekt en wat de volgende stap is |
| `Skeleton` / `SkeletonText`       | laadtoestanden; gebruik de vorm van de pagina die komt         |
| `Curriculum`                      | modulelijst, `mode="preview"` publiek of `mode="learn"` in de app |
| `Button`                          | varianten `primary secondary ghost inverse coral`              |
| `Badge` / `Eyebrow` / `MetaRow`   | labels en metagegevens zonder extra kaders                     |

## Afstand, radius, schaduw

Spacing volgt de Tailwind-schaal; secties gebruiken `py-16 sm:py-24` via
`Section`. Radius: `radius-sm` (klein), `radius-field` (invoer), `radius-card`
(blok), `radius-xl` (groot vlak). Schaduw heeft drie niveaus — `shadow-card`,
`shadow-raised`, `shadow-float` — en meer dan één niveau per scherm is bijna
altijd te veel.

## Toegankelijkheid

- Elke pagina heeft precies één `<h1>`.
- De focusring komt uit `:focus-visible` in `globals.css`. Zet nooit
  `focus:outline-none` op een bedienbaar element.
- Beweging zit achter `prefers-reduced-motion` (`motion-reduce:` of de
  globale media query).
- `tests/e2e/responsive.spec.ts` bewaakt dat geen pagina horizontaal scrolt op
  390, 768 en 1280 pixels; `tests/e2e/a11y.spec.ts` draait axe op de
  belangrijkste pagina's.
