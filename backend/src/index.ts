import express from 'express';
import cors from 'cors'; // Importiere cors

const app = express();
const PORT = 3001;

// Middleware
app.use(cors()); // CORS aktivieren für alle Routen
app.use(express.json());

// API-Routen importieren und anwenden
import listRoutes from './routes/listRoutes';
app.use('/api', listRoutes);

app.listen(PORT, () => {
    console.log(`Server läuft auf Port ${PORT}`);
});
