import { Request, Response } from "express";
import { authors } from "../database/db.js";

class AuthorController {

    // Devuelve la lista de autores
    async getAll(req: Request, res: Response) {
        res.json(authors);
    }

    // Devuelve un autor segun su id
    getById(req: Request, res: Response) {

        // Recuperamos el id desde el parametro :id
        const id = req.params.id;

        // Buscamos el autor por su id
        const author = authors.find(item => item.id === id);

        // Validamos si el autor existe
        if (author)
            res.json(author);
        else
            res.status(404).send('Autor no encontrado');
    }

    // Inserta un nuevo usuario
    create(req: Request, res: Response) {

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
    }

    // Actualiza a un usuario
    update(req: Request, res: Response) {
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
    }

    // Elimina usuaio
    delete(req: Request, res: Response) {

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
    }

}

export default new AuthorController();