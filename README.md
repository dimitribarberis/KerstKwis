# Kerstkwis

Een statische kerstkwis met vragen uit `quiz-data.js`. De vijf rondes zijn, in volgorde: **Kerst wereldwijd**, **Stop de banden**, **Raad de opdracht**, **Wie zei het: Trump of een tekenfilmfiguur?** en **Vul de Boma-quote aan**. Elke ronde heeft een eigen introductie, vragenfase en resultatenfase.

## Lokaal bekijken

Start vanuit deze map een lokale server: de pagina gebruikt JavaScript-modules en werkt niet betrouwbaar via `file://`.

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/` in een browser. Stop de server met Ctrl+C. Er is geen installatie of build nodig.

## Ploegen en punten

1. Begin bij **Wie speelt er mee?**. Vul een unieke teamnaam en minstens één deelnemer in (deelnemers gescheiden door komma’s of nieuwe regels) en kies **+ Ploeg toevoegen**. Herhaal dit voor alle ploegen en kies **Start de kwis →**.
2. Lees per ronde het nummer, de titel en de uitleg; kies **Begin de ronde →**. Tijdens de vragen staat de laatst onthulde stand naast het speelveld op brede schermen en eronder op smalle schermen.
3. Vink bij elke vraag de ploegen aan die het juist hadden. Elke vink levert één punt op, ook bij de bonusvraag in **Kerst wereldwijd**. Bij **Stop de banden** kan je bij *Adje voor de sfeer* daarnaast per ploeg een extra adje-bonuspunt aanvinken. Voor **Raad de opdracht** vul je op de vraagpagina de door de presentator toegekende punten per ploeg in (niet-negatieve hele getallen); de opdracht en de puntentelling worden mondeling uitgelegd. Niet-aangevinkt betekent nul punten. Ga gerust terug met **← Vorige vraag**: de ploegkeuzes blijven bewaard en zijn tot de onthulling aanpasbaar.
4. Na de laatste vraag kies je **Naar de resultaten →**. Gebruik **← Terug naar vragen** om nog keuzes te wijzigen. De tussenstand blijft ongewijzigd en de nieuwe rondepunten zijn nog niet zichtbaar. Kies **Onthul de punten ✦** om de berekende rondepunten en totalen tegelijk te tonen. Daarna zijn de keuzes definitief. De decoratieve onthulling vertraagt de leesbare cijfers niet en is uitgeschakeld als de browser minder beweging vraagt. Pas na onthulling wordt **Volgende ronde →** beschikbaar; na ronde vijf kies je **Bekijk de eindstand →**.

Na de vijfde onthulling opent **Bekijk de eindstand →** een apart, schermvullend feestpodium zonder tussenstand-zijbalk. De winnaar staat groot bovenaan, gevolgd door alle ploegen op totaalscore. Bij een gelijke hoogste score worden alle koplopers even groot als winnaar getoond en delen ploegen met gelijke punten dezelfde plaats. De vuurwerkdecoratie bedekt de cijfers niet en verdwijnt bij de browserinstelling voor minder beweging.

Scores worden alleen in de huidige pagina bewaard: opnieuw laden begint opnieuw bij de ploegindeling.

## Presenteren

Navigeer met **Volgende vraag →** en **← Vorige vraag**. Bij meerkeuzevragen klik je een antwoord aan (of gebruik je Tab en Enter/spatie); de gekozen optie krijgt feedback en het juiste antwoord verschijnt, ook bij een fout antwoord. Bij een vraag zonder keuzes maar mét antwoord activeer je de vraagknop om de oplossing te tonen. Teruggaan naar een vraag zet haar antwoordonthulling terug, maar niet de ploegkeuzes.

Bij **Stop de banden** speel je de fragmenten zelf apart af; de app levert geen audio. Bij **Raad de opdracht** legt de presentator de opdracht en puntentelling persoonlijk aan de ploegen uit. De opdracht zelf verschijnt nooit op het scherm; deze ronde bestaat uit één stap voor de resultaten.

## Lokaal controleren

Controleer de modulesyntaxis met `node --check app.js` (en eventueel `node --check quiz-data.js`). Start de server zoals hierboven en loop in een browser de volgende flow door: ploeg toevoegen, quiz starten, introducties en vragen van alle vijf rondes doorlopen, per vraag ploegkeuzes aanvinken (en voor de buitenronde punten invoeren), keuzes na terugnavigeren aanpassen, per ronde punten onthullen vóór het doorgaan, en de eindstand bekijken. Controleer dat de eindstand pas na onthulling van ronde vijf bereikbaar is en test zowel één winnaar als een gedeelde eerste plaats, lange ploegnamen, een smal scherm en de browserinstelling voor minder beweging. De totalen en plaatsen moeten meteen leesbaar zijn. Er is geen geautomatiseerde test- of buildopdracht in deze repository.
