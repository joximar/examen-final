import express, { Request, Response } from 'express';
import authorsRouter from './routes/authors.router.js';

const app = express();

const HOST = 'localhost';
const PORT = 3000;

// Middleware para parsear el cuerpo de las peticiones como JSON
app.use(express.json());

// Middleware para configurar el ruteo
app.use('/authors', authorsRouter);

app.listen(PORT, HOST, () => {
    console.log(`Servidor ejecutándose en http://${HOST}:${PORT}`);
});

