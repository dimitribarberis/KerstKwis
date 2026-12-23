# Kerstkwis

Een statische quiz voor de kerstquiz. De vragen staan in `quiz-data.js` en verschijnen één voor één in vijf rondes: Kerst wereldwijd, Stop de banden ronden, Rondje the objective, Who said it Trump or Cartoon character?, en Vul de boma quote aan.

## Lokaal bekijken

Start vanuit deze map een lokale server (de pagina gebruikt JavaScript-modules):

```sh
python3 -m http.server 8000
```

Open vervolgens `http://localhost:8000/` in een browser. Stop de server met Ctrl+C.

## Presenteren

Gebruik **Volgende vraag** en **Vorige vraag** om te navigeren. Toon bij vragen met een antwoord pas na het raden **Toon antwoord**. Bij de Boma-ronde staat telkens één begin van een quote op het scherm; het vervolg is het te onthullen antwoord. Vul bij de buitenronde de opdracht voor de teams in het tekstveld in en kies **Toon opdracht**.

De nummers en memes in **Stop de banden ronden** zijn uitsluitend cues voor de presentator. Er zijn geen audio-, video- of memebestanden meegeleverd: zorg zelf voor de fragmenten en speel ze apart af. De cues vermelden ook de punten- en presentatoraanwijzingen (zoals het bonuspunt voor een spontaan Adje en de prijs voor het beste accent).
