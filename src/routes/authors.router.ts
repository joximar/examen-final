import { Router } from "express";
import authorController from "../controllers/author.controller.js";

const authorsRouter = Router();

// Metodo GET: Lista de autores
// Ejemplo: http://localhost:3000/authors
authorsRouter.get('/', authorController.getAll)

// Metodo GET: Obtener un autor por su id
// Ejemplo: http://localhost:3000/authors/A1
authorsRouter.get('/:id', authorController.getById)

// Metodo POST: Crear un nuevo autor
authorsRouter.post('/', authorController.create)

// Metodo PUT: Actualizar un autor existente
authorsRouter.put('/:id', authorController.update)

// Metodo DELETE: Eliminar un autor existente
authorsRouter.delete('/:id', authorController.delete)

export default authorsRouter;