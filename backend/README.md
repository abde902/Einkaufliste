<<<<<<< HEAD
# Einkaufslisten-API

Eine einfache Node.js-basierte API zur Verwaltung von Einkaufslisten und Artikeln mit CRUD-Operationen und erweiterten Funktionen wie Filtern und Suchen.

## Projektübersicht

Diese API ermöglicht:
- Das Erstellen, Abrufen, Aktualisieren und Löschen von Einkaufslisten.
- Das Hinzufügen, Bearbeiten und Entfernen von Artikeln .
- Das Hinzufügen Artikeln zu Einkauflist .
- Das Filtern von Einkaufslisten nach einem bestimmten Artikelnamen.
- Die Suche nach Einkaufslisten anhand des Namens oder der Beschreibung.

## Installation

Abhängigkeiten
Produktionsabhängigkeiten:

express - RESTful API Framework.
cors - Unterstützung für CORS (Cross-Origin Resource Sharing).
axios - HTTP-Client für externe API-Aufrufe.
joi - Eingabevalidierung.
qrcode - Generierung von QR-Codes.
Entwicklungsabhängigkeiten:

typescript - TypeScript-Unterstützung.
ts-node - TypeScript-Ausführung.
jest - Test-Framework.
supertest - API-Testbibliothek.
@types/node, @types/express, @types/jest - Typdefinitionen für TypeScript.
nodemon - Automatischer Neustart bei Änderungen während der Entwicklung.

npm install
Ausführung des Servers
Entwicklungsmodus: Der Server kann im Entwicklungsmodus mit ts-node gestartet werden:

bash
npm run dev
Produktionsmodus: Um den Server für die Produktion zu bauen und auszuführen:

bash
npm run build
npm start
Der Server läuft standardmäßig auf http://localhost:3001.

Tests ausführen
Die Tests für das Projekt können mit folgendem Befehl ausgeführt werden:

bash
npm test
Die Test-Suite prüft die vollständige Funktionalität der API, einschließlich CRUD-Operationen und Fehlerbehandlung.

API-Dokumentation
Einkaufslisten-Endpunkte
Erstellen einer neuen Einkaufsliste

Datenvalidierung und Fehlerbehandlung
Diese API nutzt Joi für die Datenvalidierung und prüft Eingabedaten wie:

Einkaufsliste: name und description sind erforderlich und dürfen nicht leer sein.
Artikel: name, description und eine positive quantity sind erforderlich.
Bei ungültigen Eingaben werden 400-Bad Request-Fehler mit detaillierten Fehlermeldungen zurückgegeben.


1. CRUD-Operationen für Einkaufslisten
   Testfälle:
   Einkaufsliste erstellen:
   Vorgehen: Senden einer POST-Anfrage an /api/lists mit gültigen name- und description-Feldern.
   Erwartung: Antwort mit Status 201 und der neu erstellten Einkaufsliste, einschließlich einer eindeutigen ID.
   Alle Einkaufslisten abrufen:
   Vorgehen: Senden einer GET-Anfrage an /api/lists.
   Erwartung: Antwort mit Status 200 und einer Liste aller gespeicherten Einkaufslisten.
   Spezifische Einkaufsliste abrufen:
   Vorgehen: Senden einer GET-Anfrage an /api/lists/:id mit einer gültigen ID.
   Erwartung: Antwort mit Status 200 und den Details der angeforderten Einkaufsliste.
   Einkaufsliste aktualisieren:
   Vorgehen: Senden einer PUT-Anfrage an /api/lists/:id mit geänderten name- oder description-Feldern.
   Erwartung: Antwort mit Status 200 und den aktualisierten Daten.
   Einkaufsliste löschen:
   Vorgehen: Senden einer DELETE-Anfrage an /api/lists/:id mit einer gültigen ID.
   Erwartung: Antwort mit Status 200, die anzeigt, dass die Liste erfolgreich gelöscht wurde.
   Fehlerfälle:
   Ungültige Eingaben (name oder description fehlen).
   Anfrage an eine nicht existierende ID.
2. CRUD-Operationen für Artikel
   Testfälle:
   Artikel erstellen:
   Vorgehen: Senden einer POST-Anfrage an /api/items mit den Feldern name, description, quantity, und optional priority.
   Erwartung: Status 201 und der erstellte Artikel.
   Alle Artikel abrufen:
   Vorgehen: Senden einer GET-Anfrage an /api/items.
   Erwartung: Status 200 und eine Liste aller Artikel.
   Artikel aktualisieren:
   Vorgehen: Senden einer PUT-Anfrage an /api/items/:id mit geänderten Feldern (name, description, etc.).
   Erwartung: Status 200 und die aktualisierten Artikeldaten.
   Artikel löschen:
   Vorgehen: Senden einer DELETE-Anfrage an /api/items/:id.
   Erwartung: Status 200, der bestätigt, dass der Artikel gelöscht wurde.
   Fehlerfälle:
   Fehlende Felder wie name oder quantity.
   Ungültige ID.
3. Such- und Filterfunktionen
   Testfälle:
   Einkaufslisten durchsuchen:
   Vorgehen: Senden einer GET-Anfrage an /api/lists/search?query=<Suchbegriff>.
   Erwartung: Status 200 und eine Liste der Einkaufslisten, die den Suchbegriff enthalten.
   Einkaufslisten nach Artikeln filtern:
   Vorgehen: Senden einer GET-Anfrage an /api/lists/filter?itemName=<Artikelname>.
   Erwartung: Status 200 und eine Liste der Einkaufslisten, die den angegebenen Artikel enthalten.
   Fehlerfälle:
   Fehlende Query-Parameter (query oder itemName).
4. Prioritätensortierung (Freestyle Task #1)
   Testfälle:
   Sortierte Artikel einer Einkaufsliste abrufen:
   Vorgehen: Senden einer GET-Anfrage an /api/lists/:id/sorted-items mit einer gültigen ID.
   Erwartung: Status 200 und eine Liste der Artikel, sortiert von höchster zu niedrigster Priorität.
   Änderung der Artikelpriorität:
   Vorgehen: Aktualisieren eines Artikels und erneutes Abrufen der sortierten Liste.
   Erwartung: Die Artikel sind korrekt neu sortiert.
   Hinzufügen eines Artikels mit Priorität:
   Vorgehen: Hinzufügen eines neuen Artikels zu einer Einkaufsliste und Abrufen der sortierten Liste.
   Erwartung: Der neue Artikel wird entsprechend seiner Priorität einsortiert.
   5. QR-Code-Generierung (Freestyle Task #2)
      Testfälle:
      QR-Code für eine Einkaufsliste generieren:
      Vorgehen: Senden einer GET-Anfrage an /api/lists/:id/qrcode mit einer gültigen ID.
      Erwartung: Status 200 und ein Base64-String des generierten QR-Codes.
      Ungültige ID für QR-Code:
      Vorgehen: Senden einer GET-Anfrage an /api/lists/:id/qrcode mit einer ungültigen ID.
      Erwartung: Status 404 und eine Fehlermeldung.
      Fehlerfälle:
      TinyURL-API nicht erreichbar.
      Fehlerhafte Liste oder ungültige ID.

#Freestyle-Funktionen
# 1. Freestyle Task Documentation: Sortierung der Artikel nach Priorität
Beschreibung
Dieses Feature erweitert die Funktionalität der bestehenden Anwendung, indem Artikel in einer Einkaufsliste automatisch nach ihrer Priorität sortiert werden. Die Prioritäten werden nach folgendem Schema bewertet:

hoch: höchste Priorität
mittel: mittlere Priorität
niedrig: niedrigste Priorität
Die sortierten Artikel werden sowohl in der API als auch in der Frontend-Anzeige konsistent präsentiert.

Funktionalität
Sortierte Artikel in der Einkaufsliste:

Die Artikel in einer Einkaufsliste werden nach ihrer Priorität geordnet:
höchste Priorität zuerst, niedrigste zuletzt.
Die Sortierung wird zentral im Backend gehandhabt, um Konsistenz über alle Endpunkte hinweg zu gewährleisten.
Anzeige im Frontend:

Das Frontend ruft die Artikel über eine spezielle API-Funktion ab, die sicherstellt, dass die Artikel bereits korrekt sortiert sind.
Änderungen (Hinzufügen, Entfernen oder Aktualisieren von Artikeln) führen automatisch zu einer Neusortierung.
Endpunkte
1. Sortierte Artikel einer Einkaufsliste abrufen
   Route: GET /api/lists/:id/sorted-items
   Beschreibung:
   Gibt die Artikel einer Einkaufsliste zurück, sortiert nach ihrer Priorität.
   Parameter:
   id: Die eindeutige ID der Einkaufsliste.
   Erfolgreiche Antwort:
   Eine Liste von Artikeln, sortiert nach Priorität.
2. Reaktion auf Änderungen
   Dynamische Updates:
   Nach Änderungen (Hinzufügen, Entfernen, Aktualisieren von Artikeln) werden die sortierten Artikel erneut vom Backend abgerufen.
   Wie es getestet wurde
   Backend-Test mit Postman
   Endpunkt testen:
   GET /api/lists/:id/sorted-items
   Beispiele:
   Mit einer Liste, die Artikel mit unterschiedlichen Prioritäten enthält.
   Überprüfen, ob die Artikel korrekt nach Priorität sortiert sind.
   Frontend-Test
   Anzeigen der Einkaufsliste im Frontend:
   Sicherstellen, dass die Artikel korrekt nach Priorität angezeigt werden.
   Aktionen testen:
   Artikel hinzufügen: Überprüfen, ob der neue Artikel korrekt einsortiert wird.
   Artikelstatus ändern: Überprüfen, ob der Status des Artikels korrekt aktualisiert wird.
   Artikel entfernen: Überprüfen, ob die Liste korrekt aktualisiert wird.
# 2. Freestyle Task Dokumentation: QR-Code-Generierung für Einkaufslisten
   Beschreibung
   Dieses Feature ermöglicht es, einen QR-Code für jede Einkaufsliste zu generieren, der die URL zur Einkaufsliste enthält. Die URL wird mithilfe der TinyURL-API gekürzt, um den QR-Code kompakt und einfach scannbar zu machen. Der QR-Code kann genutzt werden, um die Einkaufsliste auf anderen Geräten schnell zu öffnen.

Funktionalität
QR-Code-Erstellung:

Ein Backend-Endpunkt (GET /api/lists/:id/qrcode) generiert den QR-Code für die angeforderte Einkaufsliste.
Die URL wird vorher durch die TinyURL-API gekürzt.
QR-Code-Anzeige im Frontend:

Der QR-Code wird in der Detailansicht der Einkaufsliste angezeigt.
Benutzer können den Code scannen, um die Einkaufsliste direkt zu öffnen.
Wie wurde es getestet?
1. Mit Postman
   Endpunkt: GET /api/lists/:id/qrcode

Vorgehen:

Starten Sie den Backend-Server.
Öffnen Sie Postman.
Senden Sie eine GET-Anfrage an den Endpunkt mit einer gültigen id der Einkaufsliste.
Überprüfen Sie die Antwort:
Erfolgreiche Antwort enthält den Base64-String des QR-Codes.
Fehlerhafte Anfragen liefern eine Fehlermeldung.
Beispiele:

Erfolgreiche Anfrage:
{
"qrCode": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAYAAAB1PADUAAAA..."
}
Fehlerhafte Anfrage:
{
"message": "Fehler beim Generieren des QR-Codes",
"error": "Liste nicht gefunden"
}
2. Im Frontend
   Vorgehen:
   Öffnen Sie die Detailansicht einer Einkaufsliste im Browser.
   Der QR-Code wird automatisch geladen und angezeigt.
   Testen Sie verschiedene Fälle:
   Gültige Liste: QR-Code wird korrekt angezeigt.
   Ungültige Liste: Fehlermeldung wird angezeigt.

# Datenvalidierung und Fehlerbehandlung
Diese API nutzt Joi für die Validierung von Eingabedaten:

Einkaufsliste: name und description sind erforderlich und dürfen nicht leer sein.
Artikel: name, description und eine positive quantity sind erforderlich; die Priorität muss eine der folgenden Werte sein: hoch, mittel, niedrig.
Ungültige Eingaben führen zu 400 Bad Request-Antworten mit detaillierten Fehlermeldungen, die den Grund für die Ablehnung erläutern.
=======


# Datenbank und Datenpersistenz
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
