# Kerstkwis

Een statische kerstkwis met vragen uit `quiz-data.js`. Ze verschijnen één voor één in vijf rondes: **Kerst wereldwijd**, **Stop de banden**, **Raad de opdracht**, **Wie zei het: Trump of een tekenfilmfiguur?** en **Vul de Boma-quote aan**.

## Lokaal bekijken

Start vanuit deze map een lokale server (de pagina gebruikt JavaScript-modules):

```sh
python3 -m http.server 8000
```

Open vervolgens `http://localhost:8000/` in een browser. Stop de server met Ctrl+C.

## Presenteren

Navigeer met **Volgende vraag** en **Vorige vraag**. Bij vragen met keuzes klik je een antwoord aan (of gebruik je Tab en Enter/spatie). De gekozen optie krijgt feedback en het juiste antwoord wordt zichtbaar, ook bij een fout antwoord. Bij een vraag zonder keuzes maar mét antwoord klik je op de vraag zelf (of activeer je die met Tab en Enter/spatie) om het antwoord één keer te tonen; er is geen aparte onthulknop. Als je naar een andere vraag gaat, worden keuze en antwoord weer verborgen. Vragen zonder antwoord zijn niet aanklikbaar.

Bij **Kerst wereldwijd** staan de antwoordmogelijkheden op het scherm; de bonusvraag heeft geen keuzes. In **Wie zei het: Trump of een tekenfilmfiguur?** raad je wie het Engelse citaat uitsprak. Bij **Vul de Boma-quote aan** staat het begin van de quote op het scherm en onthul je daarna het vervolg. Bij **Stop de banden** dienen de titels en citaten als geheugensteuntjes voor de presentator; de app speelt zelf geen fragmenten af. Zorg zelf voor het audio- en videomateriaal en speel het apart af. De notities vermelden aanwijzingen, waaronder een bonuspunt voor een spontaan adje en de keuze van het beste accent.

Leg bij **Raad de opdracht** de opdracht en puntentelling persoonlijk aan de teams uit. De app toont alleen een neutrale melding: de opdracht wordt niet op het scherm ingevuld of onthuld. Deze ronde beslaat één stap; ga daarna met **Volgende vraag** door naar de citatenronde.
