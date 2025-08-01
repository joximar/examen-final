import { Router } from "express";
import UserController from "../controllers/user.controller.js";
import { authenticationMiddleware } from "../middlewares/authentication.middleware.js";

const UserRouter = Router()

//Metodo GET : Listar
UserRouter.get('/', UserController.getAll.bind(UserController))

//Metodo GET : Buscar

UserRouter.get('/:id',UserController.getById.bind(UserController))

//Metodo POST : Crear
UserRouter.post('/',UserController.create.bind(UserController))

//Metodo PUT: Actualizar
UserRouter.put('/:id', UserController.update.bind(UserController))

//Metodo DELETE : Eliminar
UserRouter.delete('/:id', UserController.delete.bind(UserController))

export default UserRouter