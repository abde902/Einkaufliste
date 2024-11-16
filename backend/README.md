<<<<<<< HEAD
# Einkaufslisten-API

Eine einfache Node.js-basierte API zur Verwaltung von Einkaufslisten und Artikeln mit CRUD-Operationen und erweiterten Funktionen wie Filtern und Suchen.

## Projektübersicht

Diese API ermöglicht:
- Das Erstellen, Abrufen, Aktualisieren und Löschen von Einkaufslisten.
- Das Hinzufügen, Bearbeiten und Entfernen von Artikeln in den Einkaufslisten.
- Das Filtern von Einkaufslisten nach einem bestimmten Artikelnamen.
- Die Suche nach Einkaufslisten anhand des Namens oder der Beschreibung.

## Installation

1. **Repository klonen**:
   ```bash
   git clone <repository-url>
   cd <repository-name>
Abhängigkeiten installieren:
bash
Code kopieren
npm install
Ausführung des Servers
Entwicklungsmodus: Der Server kann im Entwicklungsmodus mit ts-node gestartet werden:

bash
Code kopieren
npm run dev
Produktionsmodus: Um den Server für die Produktion zu bauen und auszuführen:

bash
Code kopieren
npm run build
npm start
Der Server läuft standardmäßig auf http://localhost:3001.

Tests ausführen
Die Tests für das Projekt können mit folgendem Befehl ausgeführt werden:

bash
Code kopieren
npm test
Die Test-Suite prüft die vollständige Funktionalität der API, einschließlich CRUD-Operationen und Fehlerbehandlung.

API-Dokumentation
Einkaufslisten-Endpunkte
Erstellen einer neuen Einkaufsliste

POST /api/lists
Body:
json
Code kopieren
{
"name": "Wocheneinkauf",
"description": "Einkauf für die Woche"
}
Antwort:
Status 201 Created
JSON mit der neuen Einkaufsliste und id
Abrufen aller Einkaufslisten

GET /api/lists
Antwort:
Status 200 OK
JSON-Array aller Einkaufslisten
Einkaufsliste aktualisieren

PUT /api/lists/:id
Body:
json
Code kopieren
{
"name": "Geänderter Einkauf",
"description": "Geänderter Einkauf für die Woche"
}
Antwort:
Status 200 OK
JSON mit den aktualisierten Listendaten
Einkaufsliste löschen

DELETE /api/lists/:id
Antwort:
Status 204 No Content
Artikel-Endpunkte
Artikel zu einer Einkaufsliste hinzufügen

POST /api/lists/:id/items
Body:
json
Code kopieren
{
"name": "Milch",
"description": "1 Liter Milch",
"quantity": 1
}
Antwort:
Status 201 Created
JSON mit den Details des neuen Artikels
Artikel in einer Einkaufsliste aktualisieren

PUT /api/lists/:id/items/:itemId
Body:
json
Code kopieren
{
"name": "Hafermilch",
"description": "1 Liter Hafermilch",
"quantity": 2,
"purchased": true
}
Antwort:
Status 200 OK
JSON mit den aktualisierten Artikeldaten
Artikel aus der Einkaufsliste löschen

DELETE /api/lists/:id/items/:itemId
Antwort:
Status 204 No Content
Erweiterte Endpunkte
Filtern von Listen nach Artikelnamen

GET /api/lists/filter?itemName=Butter
Antwort:
Status 200 OK
JSON-Array mit Einkaufslisten, die den Artikel Butter enthalten
Suche nach Namen oder Beschreibung

GET /api/lists/search?query=Wocheneinkauf
Antwort:
Status 200 OK
JSON-Array mit Einkaufslisten, die den Suchbegriff enthalten
Datenvalidierung und Fehlerbehandlung
Diese API nutzt Joi für die Datenvalidierung und prüft Eingabedaten wie:

Einkaufsliste: name und description sind erforderlich und dürfen nicht leer sein.
Artikel: name, description und eine positive quantity sind erforderlich.
Bei ungültigen Eingaben werden 400-Bad Request-Fehler mit detaillierten Fehlermeldungen zurückgegeben.


Freestyle-Funktionen
1. Priorisierung von Artikeln
   Beschreibung: Artikel innerhalb einer Einkaufsliste können priorisiert werden (hoch, mittel, niedrig). Diese Funktion unterstützt die effiziente Organisation und das schnelle Auffinden wichtiger Artikel.
   Endpunkte:
   Priorität aktualisieren: /api/lists/:id/items/:itemId/priority
   Artikel nach Priorität filtern: /api/lists/:id/items/filter?priority=hoch
2. Archivierung und Wiederherstellung von Einkaufslisten
   Beschreibung: Einkaufslisten können archiviert oder wiederhergestellt werden. Archivierte Listen sind abgeschlossen und lassen sich von aktiven Listen trennen. Dies erleichtert das Management langfristiger Einkaufslisten.
   Endpunkte:
   Archivieren: /api/lists/:id/archive
   Wiederherstellen: /api/lists/:id/unarchive
   Archivierte Listen filtern: /api/lists/filter/archived
   Aktive Listen filtern: /api/lists/filter/active

Datenvalidierung und Fehlerbehandlung
Diese API nutzt Joi für die Validierung von Eingabedaten:

Einkaufsliste: name und description sind erforderlich und dürfen nicht leer sein.
Artikel: name, description und eine positive quantity sind erforderlich; die Priorität muss eine der folgenden Werte sein: hoch, mittel, niedrig.
Ungültige Eingaben führen zu 400 Bad Request-Antworten mit detaillierten Fehlermeldungen, die den Grund für die Ablehnung erläutern.
=======


Datenbank und Datenpersistenz
Diese Anwendung verwendet eine JSON-Datei (data.json) als Datenbankersatz für die Speicherung und Verwaltung von Daten zu Einkaufslisten und Artikeln. Die JSON-Datei wird zum Speichern und Abrufen der Daten im Backend verwendet, sodass die Daten auch nach einem Neustart des Servers erhalten bleiben.

Details zur Datenpersistenz
Datei-basierte Speicherung: Anstatt eine relationale Datenbank (wie MySQL) oder eine NoSQL-Datenbank (wie MongoDB) zu verwenden, werden die Daten in einer lokalen JSON-Datei gespeichert. Diese JSON-Datei dient als Datenbank für die Persistenz.
Speicherfunktionen: Mithilfe von zwei Funktionen (loadData und saveData) wird der Datenbestand beim Start des Servers aus der data.json geladen und bei jeder Änderung (z. B. Hinzufügen, Bearbeiten oder Löschen von Einkaufslisten oder Artikeln) in der Datei gespeichert.
Vorteile und Einschränkungen:
Vorteile: Für kleinere Projekte und Entwicklungszwecke ist diese Methode einfach und benötigt keine zusätzliche Datenbank-Installation.
Einschränkungen: Die JSON-Datei ist nur für einfache und kleinere Datensätze geeignet. In einer produktiven Umgebung sollte eine echte Datenbank (z. B. MongoDB oder PostgreSQL) genutzt werden.
Technische Implementierung
Die Datei dataStorage.ts enthält die loadData- und saveData-Funktionen, die für das Laden und Speichern der Daten aus bzw. in die data.json verantwortlich sind.
Bei jedem Neustart des Servers werden die Daten aus der JSON-Datei geladen und im Speicher des Servers gehalten. Änderungen an den Daten werden direkt in die JSON-Datei geschrieben, um eine einfache Persistenz zu gewährleisten.
