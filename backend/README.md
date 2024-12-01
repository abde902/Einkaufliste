
# Einkaufslisten-API

Eine einfache Node.js-basierte API zur Verwaltung von Einkaufslisten und Artikeln mit CRUD-Operationen und erweiterten Funktionen wie Filtern und Suchen.

## Projektübersicht

Diese API ermöglicht:
- Das Erstellen, Abrufen, Aktualisieren und Löschen von Einkaufslisten.
- Das Hinzufügen, Bearbeiten und Entfernen von Artikeln .
- Das Hinzufügen Artikeln zu Einkauflist .
- Das Filtern von Einkaufslisten nach einem bestimmten Artikelnamen.
- Die Suche nach Einkaufslisten anhand des Namens oder der Beschreibung.

## Entwicklungsumgebung
IDE: WebStorm (von JetBrains)
Sprache: TypeScript (Node.js-basierte Anwendung)
Framework: Express.js
WebStorm wurde verwendet, da es leistungsstarke Tools für TypeScript, Debugging und Projektmanagement bietet. Es ist ideal für Backend-Entwicklung mit klarer Dateistruktur und automatisierten Tests.

# Projektstruktur
Wichtige Verzeichnisse und Dateien
### Projektstruktur
- **`src/controllers`**: Beinhaltet die Logik für die Verarbeitung von API-Anfragen.
   - **`listController.ts`**: Kernlogik für Einkaufslisten und Artikel (CRUD, Filter, Validierung).
- **`src/models`**: Enthält Datenstrukturen und Typdefinitionen.
   - **`list.ts`**: Definition der Einkaufslisten- und Artikel-Typen.
- **`src/routes`**: Definiert API-Endpunkte und Zuordnung zu Controllern.
   - **`listRoutes.ts`**: Ordnet HTTP-Methoden (GET, POST, PUT, DELETE) zu.

Persistente Datenspeicherung (ersetzt eine Datenbank).
data.json: Speichert Einkaufslisten und deren Artikel.
items.json: Speichert unabhängige Artikel.
dataStorage.ts

Funktionen zum Laden und Speichern der JSON-Daten.
Verwendet File-System-Operationen (fs), um Daten bei Änderungen zu aktualisieren.
index.ts

Einstiegspunkt der Anwendung.
Startet den Express-Server und bindet die API-Routen ein.
tsconfig.json

Konfigurationsdatei für TypeScript.
Definiert Compiler-Einstellungen, wie Ziel-ES-Version ("target": "ES6") und Moduleinstellungen.
package.json

Listet alle Abhängigkeiten und Skripte des Projekts auf.
Enthält Entwicklungs- und Produktionspakete, z. B. jest, typescript, express.
.gitignore

Definiert Dateien und Ordner, die nicht in Git einbezogen werden sollen.
Beispiele: node_modules/, data.json.
## Abhängigkeiten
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
Fehlerbehandlung und Validierung
Die API nutzt Joi, um die Eingaben zu validieren und sicherzustellen, dass sie den vorgegebenen Anforderungen entsprechen. Jede Anfrage, die ungültige oder unvollständige Daten enthält, wird mit einer detaillierten Fehlermeldung beantwortet.

Validierungsregeln
Einkaufslisten:
name: Muss mindestens 3 Zeichen lang sein.
description: Muss mindestens 5 Zeichen lang sein.
Artikel:
name: Muss mindestens 3 Zeichen lang sein.
description: Muss mindestens 5 Zeichen lang sein.
quantity: Muss eine positive Ganzzahl sein.
priority: Muss einer der Werte hoch, mittel oder niedrig sein (optional).
purchased: Optional, falls vorhanden, muss es ein boolescher Wert sein.
Beispiele für Validierungsfehler
Ungültige Einkaufsliste:

Anfrage:
{ "name": "Ei", "description": "abc" }
Antwort:
{
"message": "\"description\" length must be at least 5 characters long"
}
Ungültiger Artikel:

Anfrage:
{ "name": "A", "description": "Short", "quantity": -1 }
Antwort:
{
"message": "\"name\" length must be at least 3 characters long. \"quantity\" must be a positive number."
}
Fehlerfälle, die abgedeckt sind
Fehlende Felder:
Felder wie name, description oder quantity dürfen nicht fehlen.
Beispiel: Fehlende description führt zu einer Fehlermeldung.
Ungültige Datenformate:
Nicht erfüllte Mindestlänge (min) bei name oder description.
Ungültige Werte für priority, die nicht hoch, mittel, niedrig sind.
Nicht-positive Zahlen für quantity.
Fehlende oder ungültige Anfrageparameter:
Fehlerhafte IDs oder fehlende Query-Parameter führen zu einer Fehlermeldung.
Die API wurde mit automatisierten Tests validiert in listRoutes.test.ts:
- **Tools:** Jest, Supertest.

CRUD-Operationen für Einkaufslisten
Die CRUD-Operationen (Create, Read, Update, Delete) stellen die Grundfunktionen der API bereit, um Einkaufslisten zu verwalten. Dieser Abschnitt beschreibt jeden Endpunkt, seine Funktionalität und die möglichen Fehlerfälle.

1. Einkaufslisten abrufen (GET /api/lists)
   Beschreibung: Ruft alle verfügbaren Einkaufslisten ab.
   HTTP-Methode: GET
   Route: /api/lists
   Rückgabewert: Ein Array von Einkaufslisten im JSON-Format.
   Beispiel:
   [
   {
   "id": "2023-10-30T12:00:00.000Z",
   "name": "Wocheneinkauf",
   "description": "Einkauf für die Woche",
   "createdAt": "2023-10-30T12:00:00.000Z",
   "items": []
   }
   ]
   Fehlerfälle:
   Keine Fehler zu erwarten.
2. Spezifische Einkaufsliste abrufen (GET /api/lists/:id)
   Beschreibung: Ruft eine bestimmte Einkaufsliste anhand ihrer ID ab.
   HTTP-Methode: GET
   Route: /api/lists/:id
   Rückgabewert: Die angeforderte Einkaufsliste im JSON-Format.
   Beispiel:
   {
   "id": "2023-10-30T12:00:00.000Z",
   "name": "Wocheneinkauf",
   "description": "Einkauf für die Woche",
   "createdAt": "2023-10-30T12:00:00.000Z",
   "items": []
   }
   Fehlerfälle:
   404 Not Found: Wenn die ID nicht existiert.
   { "message": "Einkaufsliste nicht gefunden." }
3. Neue Einkaufsliste erstellen (POST /api/lists)
   Beschreibung: Erstellt eine neue Einkaufsliste.
   HTTP-Methode: POST
   Route: /api/lists
   Eingabe: JSON-Objekt mit name und description.
   {
   "name": "Wocheneinkauf",
   "description": "Einkauf für die Woche"
   }
   Rückgabewert: Die erstellte Einkaufsliste mit einer eindeutigen ID.
   {
   "id": "2023-10-30T12:00:00.000Z",
   "name": "Wocheneinkauf",
   "description": "Einkauf für die Woche",
   "createdAt": "2023-10-30T12:00:00.000Z",
   "items": []
   }
   Fehlerfälle:
   400 Bad Request: Wenn die Eingabe nicht den Validierungsregeln entspricht (z. B. name oder description fehlt oder zu kurz ist).
   { "message": "\"name\" muss mindestens 3 Zeichen lang sein." }
4. Einkaufsliste aktualisieren (PUT /api/lists/:id)
   Beschreibung: Aktualisiert den Namen, die Beschreibung oder die Artikel einer Einkaufsliste.
   HTTP-Methode: PUT
   Route: /api/lists/:id
   Eingabe: JSON-Objekt mit optionalen Feldern (name, description, items).
   {
   "name": "Wocheneinkauf Aktualisiert",
   "description": "Aktualisierte Beschreibung",
   "items": [
   {
   "id": "item123",
   "name": "Äpfel",
   "description": "Granny Smith",
   "quantity": 5,
   "priority": "hoch"
   }
   ]
   }
   Rückgabewert: Die aktualisierte Einkaufsliste.
   {
   "id": "2023-10-30T12:00:00.000Z",
   "name": "Wocheneinkauf Aktualisiert",
   "description": "Aktualisierte Beschreibung",
   "createdAt": "2023-10-30T12:00:00.000Z",
   "items": [
   {
   "id": "item123",
   "name": "Äpfel",
   "description": "Granny Smith",
   "quantity": 5,
   "priority": "hoch"
   }
   ]
   }
   Fehlerfälle:
   404 Not Found: Wenn die ID nicht existiert.
   { "message": "Einkaufsliste nicht gefunden." }
   400 Bad Request: Wenn die Eingabedaten ungültig sind.
5. Einkaufsliste löschen (DELETE /api/lists/:id)
   Beschreibung: Löscht eine Einkaufsliste dauerhaft.
   HTTP-Methode: DELETE
   Route: /api/lists/:id
   Rückgabewert: Status 200 OK, keine zusätzlichen Daten.
   Fehlerfälle:
   404 Not Found: Wenn die ID nicht existiert.
   { "message": "Einkaufsliste nicht gefunden." }
6. Artikel zu einer Einkaufsliste hinzufügen (POST /api/lists/:id/items)
   Beschreibung: Fügt einen bestehenden Artikel zu einer Einkaufsliste hinzu.
   HTTP-Methode: POST
   Route: /api/lists/:id/items
   Eingabe: JSON-Objekt mit der itemId des Artikels.
   { "itemId": "item123" }
   Rückgabewert: Der hinzugefügte Artikel.
   {
   "id": "item123",
   "name": "Äpfel",
   "description": "Granny Smith",
   "quantity": 5,
   "priority": "hoch"
   }
   Fehlerfälle:
   404 Not Found: Wenn die Liste oder der Artikel nicht existiert.
   { "message": "Einkaufsliste nicht gefunden." }
   { "message": "Artikel nicht gefunden." }
   7. QR-Code-Generierung (Freestyle Task #2)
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
Die Datei data.json speichert Einkaufslisten, während items.json Artikelinformationen enthält. Änderungen an der API führen zu einer Aktualisierung dieser Dateien.
### Frontend 
# Produktionsabhängigkeiten
Die Produktionsabhängigkeiten sind Bibliotheken und Frameworks, die benötigt werden, um die Kernfunktionen der Anwendung bereitzustellen.

React (^18.3.1)

Beschreibung: React ist eine JavaScript-Bibliothek zur Erstellung von Benutzeroberflächen.
Verwendung im Projekt:
Verwaltung und Anzeige von Komponenten (z. B. ShoppingListPage, ShoppingListDetailPage).
Ermöglicht ein reaktives Verhalten, indem Änderungen im Zustand (State) direkt im UI reflektiert werden.
Installation:
npm install react react-dom
React Router Dom (^6.28.0)

Beschreibung: React Router Dom ermöglicht das Routing innerhalb der Anwendung.
Verwendung im Projekt:
Navigation zwischen verschiedenen Seiten (/, /artikel, /list/:id).
Ermöglicht die Verwendung von Komponenten wie <Route> und <Link> für eine benutzerfreundliche Navigation.
Installation:
npm install react-router-dom
Axios (^1.7.7)

Beschreibung: Axios ist ein HTTP-Client für API-Aufrufe.
Verwendung im Projekt:
Kommuniziert mit dem Backend, um Einkaufslisten und Artikel zu erstellen, zu aktualisieren, abzurufen und zu löschen.
Wird in der Datei src/services/api.ts verwendet.
Installation:
npm install axios
TypeScript (^4.9.5)

Beschreibung: TypeScript ist ein auf JavaScript basierendes Typisierungssystem.
Verwendung im Projekt:
Stellt statische Typprüfungen bereit und verbessert die Code-Qualität.
Hilft dabei, Typen für komplexe Strukturen wie ShoppingList und Item zu definieren.
Installation:
npm install typescript
Entwicklungsabhängigkeiten
Die Entwicklungsabhängigkeiten sind Bibliotheken, die während der Entwicklung hilfreich sind, aber nicht für die Laufzeit benötigt werden.

@types/react und @types/react-dom (^18.3.x)

Beschreibung: Typdefinitionen für React und React-DOM in TypeScript.
Verwendung im Projekt:
Erlaubt IntelliSense und Typprüfungen für React-Komponenten und DOM-Operationen.
Installation:
npm install @types/react @types/react-dom --save-dev
@types/node (^16.18.119)

Beschreibung: Typdefinitionen für Node.js.
Verwendung im Projekt:
Unterstützt TypeScript in serverseitigen Operationen (z. B. API-Definitionen und HTTP-Module).
Installation:
npm install @types/node --save-dev
React Scripts (5.0.1)

Beschreibung: Bietet Skripte und Konfigurationen für die React-App.
Verwendung im Projekt:
Wird für grundlegende Befehle wie npm start, npm run build und npm test verwendet.
Installation:
npm install react-scripts
Funktionsübersicht
# Kernfunktionalitäten
Einkaufslisten-Management:

Erstellen, Bearbeiten und Löschen von Einkaufslisten.
Dynamische Suche und Filterung nach Listenname, Beschreibung oder Artikelnamen.
Artikel-Management:

Hinzufügen, Bearbeiten und Löschen von Artikeln.
Sortieren von Artikeln innerhalb einer Liste basierend auf Prioritäten.
QR-Code-Generierung:

Automatische Erstellung eines QR-Codes für jede Einkaufsliste.
Einfaches Scannen, um Einkaufslisten auf anderen Geräten anzuzeigen.
Benutzerfreundliche Navigation:

Verwendung von react-router für die Navigation zwischen verschiedenen Seiten:
Startseite mit allen Einkaufslisten.
Detailseite für eine spezifische Einkaufsliste.
Seite zur Verwaltung von Artikeln.
Fehlerbehandlung und Validierung:

Validierung von Benutzereingaben, um leere oder ungültige Daten zu verhindern.
Anzeige von Fehlermeldungen bei Problemen, wie z. B. Netzwerkfehlern.
# Projektstruktur
Die Anwendung ist modular aufgebaut, um Lesbarkeit, Wiederverwendbarkeit und Wartbarkeit zu gewährleisten. Der Code folgt modernen Standards und Best Practices für React- und TypeScript-Anwendungen.

src/
├── components/          # Enthält alle React-Komponenten
│   ├── ShoppingItem.tsx           # Komponente für einzelne Artikel
│   ├── ShoppingList.tsx           # Komponente für eine Einkaufsliste
│   ├── ShoppingListDetailPage.tsx # Detailansicht für eine Einkaufsliste
│   ├── ShoppingListPage.tsx       # Hauptseite für Einkaufslisten
│   ├── ShppingArtikelpage.tsx     # Seite für die Verwaltung von Artikeln
├── models/             # Typdefinitionen und Modelle
│   └── list.ts          # Datenstrukturen für Artikel und Einkaufslisten
├── services/           # API-Integration
│   └── api.ts           # Schnittstelle zur Backend-API
├── App.tsx             # Hauptkomponente der Anwendung
├── App.css             # Globale CSS-Stile
Installation
Voraussetzungen
Stellen Sie sicher, dass folgende Software installiert ist:

Node.js (Version >= 16)
npm (Version >= 7) oder yarn
Einrichtung
Repository klonen:

git clone <repository-url>
cd shopping-list-frontend
Abhängigkeiten installieren:

npm install
Entwicklungsserver starten:

npm start
Produktions-Build erstellen:

npm run build

# Funktionsweise
1. Einkaufslisten verwalten
   Die Hauptseite zeigt eine Liste aller vorhandenen Einkaufslisten. Benutzer können neue Listen erstellen oder vorhandene Listen bearbeiten und löschen.

Neue Liste erstellen
Geben Sie einen Namen und eine Beschreibung ein.
Drücken Sie auf "Hinzufügen". Der Name muss mindestens 3 Zeichen und die Beschreibung mindestens 5 Zeichen lang sein.
Liste bearbeiten
Klicken Sie auf die Schaltfläche "Bearbeiten" neben einer Liste.
Bearbeiten Sie den Namen oder die Beschreibung und speichern Sie die Änderungen.
Liste löschen
Klicken Sie auf die Schaltfläche "Löschen" neben einer Liste, um diese dauerhaft zu entfernen.
2. Artikel verwalten
   Auf der Artikelseite können Artikel unabhängig von Einkaufslisten verwaltet werden.

Neuen Artikel hinzufügen
Geben Sie den Namen, die Beschreibung, die Menge und die Priorität ein.
Klicken Sie auf "Hinzufügen". Der Name muss mindestens 3 Zeichen lang sein, die Beschreibung mindestens 5 Zeichen, und die Menge muss größer als 0 sein.
Artikel bearbeiten
Klicken Sie auf "Bearbeiten", um die Details eines Artikels zu ändern.
Speichern Sie die Änderungen.
Artikel löschen
Klicken Sie auf "Löschen", um einen Artikel zu entfernen.
3. Detailseite für Einkaufslisten
   Die Detailseite zeigt alle Artikel in einer spezifischen Einkaufsliste sowie alle verfügbaren Artikel, die zur Liste hinzugefügt werden können.

Artikel zur Liste hinzufügen
Wählen Sie einen Artikel aus der Liste der verfügbaren Artikel aus und klicken Sie auf "Zur Liste hinzufügen".
Eine Erfolgsmeldung wird angezeigt.
Artikel aus der Liste entfernen
Klicken Sie auf "Entfernen", um einen Artikel aus der Liste zu löschen.
Status eines Artikels ändern
Klicken Sie auf "Als gekauft markieren" oder "Als nicht gekauft markieren", um den Status eines Artikels zu ändern.
4. QR-Code-Generierung
   Auf der Detailseite jeder Einkaufsliste wird ein QR-Code angezeigt. Dieser QR-Code enthält einen Link zur Liste und ermöglicht es, die Liste auf anderen Geräten zu öffnen.
5. Suche und Filterung
      Suche nach Name oder Beschreibung: Einkaufslisten können nach Namen oder Beschreibung durchsucht werden.
      Filterung nach Artikelnamen: Zeigt alle Einkaufslisten an, die einen bestimmten Artikel enthalten.

# Validierung und Fehlerbehandlung
Eingabevalidierung
Name und Beschreibung: Name muss mindestens 3 Zeichen und Beschreibung mindestens 5 Zeichen enthalten.
Menge: Muss eine positive Zahl sein.
Fehlerbehandlung
Netzwerkfehler: Zeigt eine Fehlermeldung, wenn die API nicht erreichbar ist.
Ungültige Eingaben: Zeigt Warnungen, wenn Felder leer oder ungültig sind.
Fehlerfälle
Ungültige Eingaben:
Fehlende oder zu kurze Felder führen zu 400 Bad Request-Antworten.
Nicht gefundene Ressourcen:
404 Not Found, wenn Einkaufslisten oder Artikel nicht existieren.
Ungültige Anfragen:
400 Bad Request, wenn Abfrageparameter fehlen oder fehlerhaft sind.

Technologie-Stack
React: Für die Erstellung der Benutzeroberfläche.
TypeScript: Für statische Typisierung und bessere Codequalität.
React Router: Für Navigation zwischen verschiedenen Seiten.
Axios: Für API-Anfragen.
