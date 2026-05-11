# D-03: Dockerfile und Image-Erstellung

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new?quickstart=1)

## NovaTech-Szenario
Nina hat einen Prototyp der NovaTech-IoT-API als Node.js-Anwendung geschrieben. Tom soll diese als Docker-Image verpacken, damit sie auf jedem Server identisch läuft. Lisa fragt: "Können wir das Image kleiner und sicherer machen?"

## Lernziele
- Dockerfile-Syntax verstehen (FROM, COPY, RUN, CMD, EXPOSE)
- Eigene Docker-Images bauen (`docker build`)
- Multi-Stage-Builds für kleinere Images einsetzen
- Best Practices: .dockerignore, Non-Root-User, Layer-Caching

## 🚀 Schnellstart mit GitHub Codespaces

1. Klicke auf **"Open in GitHub Codespaces"**
2. Die Umgebung installiert automatisch Node.js 18 und Docker
3. Die npm-Pakete werden beim Start automatisch installiert
4. Starte direkt mit dem Dockerfile in `aufgaben/novatech-api/`

### Was ist vorinstalliert?
- Docker Engine + Compose
- Node.js 18 (zum lokalen Testen der App)
- npm-Dependencies (automatisch installiert)
- Port-Forwarding für Ports 3000, 3001

## Aufgaben

### Aufgabe 1: Basis-Dockerfile vervollständigen
Öffne `aufgaben/novatech-api/Dockerfile` und ergänze die fehlenden Anweisungen (TODO-Kommentare).

```bash
cd aufgaben/novatech-api
docker build -t novatech-api:v1 .
docker run -d -p 3000:3000 --name novatech novatech-api:v1
```

### Aufgabe 2: Multi-Stage-Build
Öffne `aufgaben/novatech-api/Dockerfile.multistage` und implementiere einen zweistufigen Build.

### Aufgabe 3: Vergleich
Vergleiche die Image-Größen beider Varianten mit `docker images`.

## Lösung
Die Musterlösungen findest du im Ordner `loesung/`.
