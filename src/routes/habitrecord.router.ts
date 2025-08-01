import { Router } from "express";
import HabitrecordController from "../controllers/habitrecord.controller.js";
import { authenticationMiddleware } from "../middlewares/authentication.middleware.js";

const HabitsRecordRouter = Router()

//Metodo GET: Listar
HabitsRecordRouter.get('/',authenticationMiddleware, HabitrecordController.getAll.bind(HabitrecordController))

//Metodo GET: Buscar
HabitsRecordRouter.get('/:id',authenticationMiddleware, HabitrecordController.getById.bind(HabitrecordController))

//Metodo POST: crear
HabitsRecordRouter.post('/',authenticationMiddleware, HabitrecordController.create.bind(HabitrecordController))

//Metodo PUT: Actualizar
HabitsRecordRouter.put('/:id',authenticationMiddleware, HabitrecordController.update.bind(HabitrecordController))

//Metodo DELETE : Eliminar
HabitsRecordRouter.delete('/:id',authenticationMiddleware, HabitrecordController.delete.bind(HabitrecordController))

export default HabitsRecordRouter