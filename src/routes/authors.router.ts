import { Router } from "express";
import authorController from "../controllers/author.controller.js";

const authorsRouter = Router();

// Metodo GET: Lista de autores
// Ejemplo: http://localhost:3000/authors
authorsRouter.get('/', authorController.getAll.bind(authorController))

// Metodo GET: Obtener un autor por su id
// Ejemplo: http://localhost:3000/authors/A1
authorsRouter.get('/:id', authorController.getById.bind(authorController))

// Metodo POST: Crear un nuevo autor
authorsRouter.post('/', authorController.create.bind(authorController))

// Metodo PUT: Actualizar un autor existente
authorsRouter.put('/:id', authorController.update.bind(authorController))

// Metodo DELETE: Eliminar un autor existente
authorsRouter.delete('/:id', authorController.delete.bind(authorController))

export default authorsRouter;