import express, { Request, Response } from 'express';
import { authors } from './database/db.js';

const app = express();

const HOST = 'localhost';
const PORT = 3000;

app.get('/', (req: Request, res: Response) => {
    res.send('Hola mundo, desde Express!');
})

app.get('/authors', (req: Request, res: Response) => {
    res.json(authors);
})

app.get('/authors/:id', (req: Request, res: Response) => {

    // Recuperamos el id desde el parametro :id
    const id = req.params.id;

    // Buscamos el autor por su id
    const author = authors.find(item => item.id === id);

    // Validamos si el autor existe
    if (author)
        res.json(author);
    else
        res.status(404).send('Autor no encontrado');
})

app.listen(PORT, HOST, () => {
    console.log(`Servidor ejecutándose en http://${HOST}:${PORT}`);
});

