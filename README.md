# Kerstkwis

Een statische kerstkwis met vragen uit `quiz-data.js`. De vijf rondes zijn, in volgorde: **Kerst wereldwijd**, **Stop de banden**, **Raad de opdracht**, **Wie zei het: Trump of een tekenfilmfiguur?** en **Vul de Boma-quote aan**. Elke ronde heeft een eigen introductie, vragenfase en resultatenfase.

## Lokaal bekijken

De bestaande multi-file app gebruikt JavaScript-modules. Start daarom vanuit deze map een lokale server:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/> in een browser. Stop de server met Ctrl+C. Voor deze versie is geen installatie- of buildstap nodig.

### Standalone HTML

Om een zelfvoorzienende versie te maken die je rechtstreeks vanaf je computer kan openen, voer je uit:

```sh
node build-standalone.mjs
```

Dit genereert `standalone.html` in deze map, met de actuele inhoud van `index.html`, `styles.css`, `quiz-data.js` en `app.js` ingebed. De quiz werkt rechtstreeks vanaf schijf zonder server; YouTube-fragmenten openen dan in een nieuw tabblad en vereisen internet. Open `standalone.html` via de lokale webserver om de YouTube-speler in de vraag zelf te zien. Genereer het bestand opnieuw nadat je een van de bronbestanden hebt aangepast.

## Ploegen en punten

1. Begin bij **Wie speelt er mee?**. Vul een unieke teamnaam en minstens één deelnemer in (deelnemers gescheiden door komma’s of nieuwe regels) en kies **+ Ploeg toevoegen**. Herhaal dit voor alle ploegen en kies **Start de kwis →**.
2. Lees per ronde het nummer, de titel en de uitleg; kies **Begin de ronde →**. Tijdens de vragen staat de laatst onthulde stand naast het speelveld op brede schermen en eronder op smalle schermen.
3. Vink bij elke vraag de ploegen aan die het juist hadden. Elke vink levert één punt op, ook bij de bonusvraag in **Kerst wereldwijd**. Bij **Stop de banden** kan je bij *Adje voor de sfeer* daarnaast per ploeg een extra adje-bonuspunt aanvinken. Voor **Raad de opdracht** vul je op de vraagpagina de door de presentator toegekende punten per ploeg in (niet-negatieve hele getallen); de opdracht en de puntentelling worden mondeling uitgelegd. Niet-aangevinkt betekent nul punten. Ga gerust terug met **← Vorige vraag**: de ploegkeuzes blijven bewaard en zijn tot de onthulling aanpasbaar.
4. Na de laatste vraag kies je **Naar de resultaten →**. Gebruik **← Terug naar vragen** om nog keuzes te wijzigen. De tussenstand blijft ongewijzigd en de nieuwe rondepunten zijn nog niet zichtbaar. Kies **Onthul de punten** om de rondepunten te tonen. Pas daarna kan je naar de volgende ronde.

## Presenteren

Navigeer met **Volgende vraag →** en **← Vorige vraag**. Bij meerkeuzevragen klik je een antwoord aan (of gebruik je Tab en Enter/spatie); de gekozen optie krijgt feedback en het juiste antwoord verschijnt, ook bij een fout antwoord. Bij een vraag zonder keuzes maar mét antwoord activeer je de vraagknop om de oplossing te tonen. Teruggaan naar een vraag zet haar antwoordonthulling terug, maar niet de ploegkeuzes. Bij **Stop de banden** speel je vragen met een YouTube-fragment af in de speler of via **Open op YouTube**. Speel fragmenten zonder link apart af. Bij **Raad de opdracht** legt de presentator de opdracht en puntentelling persoonlijk aan de ploegen uit. De opdracht zelf verschijnt nooit op het scherm; deze ronde bestaat uit één stap voor de resultaten.

## Lokaal controleren

Controleer de modulesyntaxis met `node --check app.js` en `node --check quiz-data.js`. Voor de standaloneversie kan je ook `node --check build-standalone.mjs` uitvoeren en daarna `node build-standalone.mjs` om het bestand opnieuw te genereren. Start de server zoals hierboven voor de multi-file app, en controleer in een browser de volledige kwisflow: ploegen toevoegen, alle vijf rondes doorlopen, keuzes aanpassen vóór de puntenonthulling, per ronde punten onthullen en de eindstand bekijken. Controleer ook een smal scherm en de browserinstelling voor minder beweging. De standaloneversie kan je rechtstreeks als `file://` openen.
