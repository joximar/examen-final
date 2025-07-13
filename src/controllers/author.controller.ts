import { Request, Response } from "express";
import { AuthorService } from "../services/author.service.js";

class AuthorController {

    private service: AuthorService;

    constructor() {
        this.service = new AuthorService();
    }

    // Devuelve la lista de autores
    async getAll(req: Request, res: Response) {
        try {
            const data = await this.service.getAll()
            res.status(200).json(data);
        } catch (error: any) {
            res.status(500).json(error.message);
        }
    }

    // Devuelve un autor segun su id
    async getById(req: Request, res: Response) {

        try {
            // Recuperamos el id desde el parametro :id
            const id = req.params.id;

            // Buscamos el autor por su id
            const author = await this.service.getById(id);

            res.status(200).json(author);
        } catch (error: any) {
            if (error.message === 'Autor no encontrado')
                res.status(404).json(error.message)
            else
                res.status(400).json(error.message)
        }
    }

    // Inserta un nuevo usuario
    async create(req: Request, res: Response) {
        try {
            const newAuthor = await this.service.create(req.body)

            res.status(201).json(newAuthor);
        } catch (error: any) {
            res.status(500).json({ message: error.message });
        }
    }

    // Actualiza a un usuario
    async update(req: Request, res: Response) {
        try {
            // Recuperamos el id desde la url
            const id = req.params.id;

            // Buscamos al autor 
            const author = await this.service.update(id, req.body);

            // Respondemos con el autor actulizado
            res.status(200).json(author);
        } catch (error: any) {
            if (error.message === 'Autor no encontrado')
                res.status(404).json(error.message)
            else
                res.status(400).json(error.message)
        }
    }

    // Elimina usuaio
    async delete(req: Request, res: Response) {

        // Recuperamos el id desde la url
        const id = req.params.id;

        await this.service.delete(id);

        // Respondemos con el autor actulizado
        res.status(204).json('Autor eliminado');
    }

}

export default new AuthorController();