# Objecttaal in de vlakke weergave

Elke familie heeft een eigen silhouet, met dezelfde lijn (`EDGE`, `SW`), plint (3 px, materiaal "left"), materiaal "top" en pigment. Icoon in het midden blijft.

| Familie | Silhouet | Voorbeelden |
|---|---|---|
| people | rond (pil) | klant, medewerker, team |
| ai | module met poorten links en rechts | assistent, model, antwoord, agent |
| data | papier met omgeslagen hoek, tweede vel erachter | document, documenten, passages |
| store | cilinder | database, kennisbank, vector, archief |
| apps | venster met titelbalk en drie stipjes | website, chat, e-mail, CRM |
| auto | pijlvorm | trigger, workflow, wachtrij |
| gov | schild | kwaliteitslijst, goedkeuring, grens |
| infra | blok op een voet | server, gateway |
| design | kaart met schuine hoek | artikel, beeld |

Labels: naam (wat het is) in mono onder het object, ondertitel (wat het hier doet). Diepere uitleg in de objectinspector (`about`, `example`, `roles`). Code: `familyPath` en `drawFlatNode` in `src/engine/visuals/shapes.ts`.
