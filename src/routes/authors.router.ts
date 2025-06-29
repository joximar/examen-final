import { Request, Response, Router } from "express";
import { authors } from "../database/db.js";

const authorsRouter = Router();

// Metodo GET: Lista de autores
// Ejemplo: http://localhost:3000/authors
authorsRouter.get('/', (req: Request, res: Response) => {
    res.json(authors);
})

// Metodo GET: Obtener un autor por su id
// Ejemplo: http://localhost:3000/authors/A1
authorsRouter.get('/:id', (req: Request, res: Response) => {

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

// Metodo POST: Crear un nuevo autor
authorsRouter.post('/', (req: Request, res: Response) => {

    // Recuperamos el nuevo autor desde el cuerpo de la petición
    const newAuthor = req.body;

    // Validamos
    if (!newAuthor.name) {
        res.status(400).send('El nombre del autor es obligatorio');
        return;
    }

    // Agregamos el nuevo autor a la lista
    authors.push(newAuthor);

    // Respondemos con el nuevo autor creado
    res.status(201).json(newAuthor);
})

// // Metodo PUT: Actualizar un autor existente
authorsRouter.put('/:id', (req: Request, res: Response) => {

    // Recuperamos el id desde la url
    const id = req.params.id;

    // Buscamos el indice del autor por su id
    const index = authors.findIndex(item => item.id === id);

    // Validamos si el autor existe
    if (index === -1) {
        res.status(404).send('Autor no encontrado');
        return;
    }

    // Recuperamos los datos del autor
    const { name, isActive } = req.body; // (desestructuración)

    // Actualizamos los datos del autor    
    authors[index].name = name;
    authors[index].isActive = isActive;

    // Respondemos con el autor actulizado
    res.json(authors[index]);
})


// Metodo DELETE: Eliminar un autor existente
authorsRouter.delete('/:id', (req: Request, res: Response) => {

    // Recuperamos el id desde la url
    const id = req.params.id;

    // Buscamos el indice del autor por su id
    const index = authors.findIndex(item => item.id === id);

    // Validamos si el autor existe
    if (index === -1) {
        res.status(404).send('Autor no encontrado');
        return;
    }

    // Eliminamos el autor
    authors.splice(index, 1);

    // Respondemos con el autor actulizado
    res.status(204).send('Autor eliminado');
})

export default authorsRouter;