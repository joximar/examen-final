import { Router } from "express";
import HabitsController from "../controllers/habits.controller.js";
import { authenticationMiddleware } from "../middlewares/authentication.middleware.js";

const HabitsRouter = Router()

//Metodo GET: Listar
HabitsRouter.get('/',authenticationMiddleware, HabitsController.getAll.bind(HabitsController))

//Metodo GET: Buscar
HabitsRouter.get('/:id',authenticationMiddleware, HabitsController.getById.bind(HabitsController))

//Metodo POST: crear
HabitsRouter.post('/',authenticationMiddleware, HabitsController.create.bind(HabitsController))

//Metodo PUT: Actualizar
HabitsRouter.put('/:id',authenticationMiddleware, HabitsController.update.bind(HabitsController))

//Metodo DELETE : Eliminar
HabitsRouter.delete('/:id',authenticationMiddleware, HabitsController.delete.bind(HabitsController))

export default HabitsRouter