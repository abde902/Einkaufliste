// index.ts
import express from 'express';
import listRoutes from './routes/listRoutes';

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// API-Routen
app.use('/api', listRoutes);

app.listen(PORT, () => {
    console.log(`Server läuft auf Port ${PORT}`);
});
