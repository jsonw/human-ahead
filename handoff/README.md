# Human Ahead — handoff voor Claude Code

## Wat zit hierin

| Bestand | Wat |
|---|---|
| `CLAUDE_CODE_PROMPT.md` | De opdracht: vijf fasen, alle componenten en schermen, controles |
| `globals.v2.css` | Vervangt `src/app/globals.css`: tokens (licht/donker), utilities, beweging |
| `reference/ha-iso.js` | Referentie-engine van het ontwerpbord: geometrie, 71 objecten, glyphs, labelplaatsing, scènes. Alleen om af te lezen, niet om te importeren |
| `reference/board.html` | Het ontwerpbord (openen in de browser; secties 2a–2c en 1a–1i) |

## Zo gebruik je het

1. Kopieer deze map `handoff/` naar de root van je repository.
2. Maak een branch: `git checkout -b design/visual-lab`.
3. Start Claude Code in de root: `claude`.
4. Geef als eerste bericht:

   > Lees handoff/CLAUDE_CODE_PROMPT.md en handoff/globals.v2.css volledig. Bekijk handoff/reference/ha-iso.js voor maten en vormen. Maak een plan per fase en voer daarna alleen fase 1 uit. Stop na de controles uit §9 en laat me de diff zien.

5. Controleer de wijzigingen, commit, en geef dan: `Ga door met fase 2.` Herhaal dit tot en met fase 5.

Tip: zet in `CLAUDE.md` van je repository één regel: `Ontwerpsysteem: zie handoff/CLAUDE_CODE_PROMPT.md; gebruik nooit losse hex-waarden.` Dan blijft dit gelden in latere sessies.
